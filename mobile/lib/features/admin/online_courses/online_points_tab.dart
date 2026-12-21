import 'dart:math' as math;
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../core/api/api_client.dart';
import '../../../core/constants/app_colors.dart';
import '../../../core/constants/app_typography.dart';
import '../../../core/localization/translations.dart';
import '../common/admin_kit.dart';
import 'points_learner_panel.dart';
import 'points_model.dart';
import 'points_people_view.dart';
import 'points_rules_view.dart';
import 'online_courses_model.dart';

/// Points tab inside [OnlineCoursesScreen]: the points program for administrators.
///   Overview   totals, owed Premium days, ledger check, funnel, sources, ambassadors, activity
///   Review     invitations held by the fraud checks (approve / reject)
///   People     everyone who has points; a touch opens one person's panel
///   Rules      every amount of the program, saved as a new version
class OnlinePointsTab extends ConsumerStatefulWidget {
  final int refreshSignal;

  const OnlinePointsTab({super.key, this.refreshSignal = 0});

  @override
  ConsumerState<OnlinePointsTab> createState() => _OnlinePointsTabState();
}

class _OnlinePointsTabState extends ConsumerState<OnlinePointsTab> {
  String _sub = 'overview'; // 'overview' | 'review' | 'people' | 'rules'
  bool _loading = true;
  bool _running = false;
  String? _error;

  Map<String, dynamic>? _overview;
  List<Map<String, dynamic>> _reviewRows = const [];

  /// The invitation being approved or rejected.
  int? _reviewBusy;

  /// Tells the People list to read its figures again after a change in a panel.
  int _peopleSignal = 0;

  @override
  void initState() {
    super.initState();
    _loadAll();
  }

  @override
  void didUpdateWidget(covariant OnlinePointsTab oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (widget.refreshSignal != oldWidget.refreshSignal) _loadAll();
  }

  Future<void> _loadAll() async {
    setState(() {
      _loading = _overview == null;
      _error = null;
    });
    try {
      final api = ref.read(apiClientProvider);
      final results = await Future.wait([
        api.get('/admin/learn-points/overview'),
        api.get('/admin/learn-points/review'),
      ]);
      if (!mounted) return;
      setState(() {
        _overview = J.map(results[0].data);
        _reviewRows = J.list(results[1].data, ['rows']);
        _loading = false;
      });
    } catch (e) {
      if (!mounted) return;
      setState(() {
        _error = apiErrorText(context, e);
        _loading = false;
      });
    }
  }

  /// One person's points, in a panel over this screen.
  void _openPerson(int id) {
    if (id <= 0) return;
    showAdminPanel<void>(
      context,
      builder: (_) => PointsLearnerPanel(
        userId: id,
        onChanged: () {
          if (!mounted) return;
          setState(() => _peopleSignal++);
          _loadAll();
        },
      ),
    );
  }

  Future<void> _runNow() async {
    final fr = context.isFrench;
    setState(() => _running = true);
    try {
      final res = await ref.read(apiClientProvider).post('/admin/learn-points/run', data: {});
      if (!mounted) return;
      final out = J.map(res.data);
      if (out['skipped'] == true) {
        adminToast(context, fr ? 'Un traitement est déjà en cours. Réessayez dans une minute.' : 'A pass is already running. Try again in a minute.');
      } else {
        final settled = AdminFmt.number(context, J.i(out['settled']));
        final invitations = AdminFmt.number(context, J.i(out['invitations']));
        final learning = AdminFmt.number(context, J.i(out['learning']));
        adminToast(
          context,
          fr
              ? 'Terminé : $settled lignes comptées, $invitations étapes d’invitation, $learning points d’apprentissage.'
              : 'Done: $settled lines counted, $invitations invitation steps, $learning learning points.',
        );
      }
      setState(() => _peopleSignal++);
      await _loadAll();
    } catch (e) {
      if (mounted) adminToast(context, apiErrorText(context, e), error: true);
    } finally {
      if (mounted) setState(() => _running = false);
    }
  }

  Future<void> _reviewAct(int referralId, Future<void> Function() fn, String done) async {
    setState(() => _reviewBusy = referralId);
    try {
      await fn();
      if (!mounted) return;
      adminToast(context, done);
      setState(() => _peopleSignal++);
      await _loadAll();
    } catch (e) {
      if (mounted) adminToast(context, apiErrorText(context, e), error: true);
    } finally {
      if (mounted) setState(() => _reviewBusy = null);
    }
  }

  Future<void> _approveReferral(int referralId) => _reviewAct(
        referralId,
        () => ref.read(apiClientProvider).post('/admin/learn-points/referrals/$referralId/approve', data: {}),
        context.isFrench ? 'Invitation validée : les points reprennent leur attente' : 'Approved: the points continue their hold',
      );

  Future<void> _rejectReferral(Map<String, dynamic> row) async {
    final fr = context.isFrench;
    final referralId = J.i(row['referralId']);
    final friend = J.map(row['friend']);
    final who = J.s(friend['name']).trim().isNotEmpty ? J.s(friend['name']).trim() : J.s(friend['email']);
    final answer = await askPointsNote(
      context,
      title: fr ? 'Refuser l’invitation de $who ?' : 'Reject the invitation of $who?',
      message: fr ? 'Les points retenus pour cette invitation sont annulés.' : 'The points held for this invitation are cancelled.',
      confirmLabel: fr ? 'Refuser' : 'Reject',
      required: true,
      checkLabel: fr ? 'Reprendre aussi les points déjà comptés pour cette invitation' : 'Also take back points already counted for this invitation',
    );
    if (answer == null || !mounted) return;
    await _reviewAct(
      referralId,
      () => ref.read(apiClientProvider).post('/admin/learn-points/referrals/$referralId/reject', data: {'reason': answer.note, 'takeBack': answer.checked}),
      fr ? 'Invitation refusée' : 'Invitation rejected',
    );
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final toReview = _overview == null ? _reviewRows.length : math.max(J.i(J.map(_overview!['funnel'])['to_review']), _reviewRows.length);

    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        _buildStatus(fr),
        const SizedBox(height: 12),
        AdminFilterChips<String>(
          selected: _sub,
          options: [
            FilterOption('overview', fr ? 'Vue d’ensemble' : 'Overview'),
            FilterOption('review', fr ? 'À vérifier' : 'Review', count: toReview > 0 ? toReview : null),
            FilterOption('people', fr ? 'Personnes' : 'People'),
            FilterOption('rules', fr ? 'Règles' : 'Rules'),
          ],
          onSelected: (v) => setState(() => _sub = v),
        ),
        const SizedBox(height: 12),
        switch (_sub) {
          'people' => PointsPeopleView(onPerson: _openPerson, refreshSignal: widget.refreshSignal + _peopleSignal),
          'rules' => PointsRulesView(refreshSignal: widget.refreshSignal, onSaved: _loadAll),
          _ when _loading && _overview == null => const AdminLoading(),
          _ when _overview == null => AdminError(message: _error ?? '', onRetry: _loadAll),
          'review' => _buildReview(fr),
          _ => _buildOverview(fr),
        },
      ],
    );
  }

  /// What the program is doing right now, and the button that runs a pass.
  Widget _buildStatus(bool fr) {
    final ov = _overview;
    final pol = J.map(ov?['policy']);
    final shop = J.map(ov?['shop']);
    final enabled = pol['enabled'] == true;
    final shopOpen = shop['open'] == true;
    final shopMode = J.s(pol['shopMode']);
    final shopModeName = switch (shopMode) {
      'open' => fr ? 'Ouverte' : 'Open',
      'closed' => fr ? 'Fermée' : 'Closed',
      _ => shopMode,
    };

    return AdminCard(
      padding: const EdgeInsets.all(14),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Text(
            fr
                ? 'Les invitations et l’apprentissage rapportent des points ; les points s’échangent contre des jours Premium. Tous les montants se règlent dans Règles.'
                : 'Invitations and learning earn points; points become Premium days. Every amount is set in Rules.',
            style: AppTypography.bodySmall.copyWith(color: AppColors.textMuted, height: 1.4),
          ),
          if (ov != null) ...[
            const SizedBox(height: 10),
            Wrap(
              spacing: 6,
              runSpacing: 6,
              children: [
                FitPill(
                  enabled ? (fr ? 'Programme activé' : 'Program on') : (fr ? 'Programme en pause' : 'Program paused'),
                  color: enabled ? AppColors.good : AppColors.textMuted,
                  icon: enabled ? Icons.check_circle_outline : Icons.lock_outline,
                ),
                Tooltip(
                  message: shopMode == 'auto'
                      ? (fr ? 'Automatique : ouvertes tant que les cours sont en mode Premium' : 'Automatic: open while the courses are in Premium mode')
                      : (fr ? 'Réglé sur « $shopModeName » dans Règles' : 'Set to “$shopModeName” in Rules'),
                  child: FitPill(
                    shopOpen
                        ? (fr ? 'Récompenses ouvertes' : 'Rewards open')
                        : J.s(shop['reason']) == 'free_mode'
                            ? (fr ? 'Récompenses : ouvertes en mode Premium' : 'Rewards open with Premium')
                            : (fr ? 'Récompenses fermées' : 'Rewards closed'),
                    color: shopOpen ? const Color(0xFFB45309) : AppColors.textMuted,
                    icon: Icons.card_giftcard,
                  ),
                ),
                FitPill(fr ? 'Règles v${J.i(pol['id'])}' : 'Rules v${J.i(pol['id'])}', color: AppColors.textMuted, icon: Icons.tune),
              ],
            ),
          ],
          const SizedBox(height: 12),
          Align(
            alignment: Alignment.centerLeft,
            child: Tooltip(
              message: fr
                  ? 'Traite tout de suite les attentes, les invitations, les points d’apprentissage et les expirations (se lance aussi toutes les 10 minutes)'
                  : 'Process holds, invitations, learning points and expiry now (also runs every 10 minutes)',
              child: AdminButton(
                fr ? 'Lancer maintenant' : 'Run now',
                key: const Key('points-run-now'),
                icon: Icons.play_arrow_rounded,
                primary: false,
                busy: _running,
                onPressed: _runNow,
              ),
            ),
          ),
        ],
      ),
    );
  }

  // ── Overview ─────────────────────────────────────────────────────────────

  Widget _buildOverview(bool fr) {
    final ov = _overview ?? const <String, dynamic>{};
    final totals = J.map(ov['totals']);
    final wallets = J.map(ov['wallets']);
    final integrity = J.map(ov['integrity']);
    final f = J.map(ov['funnel']);
    final byKind = J.list(ov, ['byKind']);
    final top = J.list(ov, ['top']);
    final recent = J.list(ov, ['recent']);
    final toReview = J.i(f['to_review']);
    final integrityOk = integrity['ok'] != false;
    final mismatches = J.i(integrity['mismatches']);
    final owedDays = ov['owedDays'] == null ? null : J.i(ov['owedDays']);
    String n(dynamic v) => AdminFmt.number(context, J.i(v));

    final steps = <({String label, int n, String? hint})>[
      (label: fr ? 'Visites du lien' : 'Link visits', n: J.i(f['clicks']), hint: fr ? '${n(f['links'])} liens créés' : '${n(f['links'])} links created'),
      (label: fr ? 'Comptes créés' : 'Accounts created', n: J.i(f['invited']), hint: null),
      (label: fr ? 'E-mail confirmé' : 'Email confirmed', n: J.i(f['verified']), hint: null),
      (label: fr ? 'Apprennent (étape des leçons)' : 'Learning (lessons step)', n: J.i(f['learning']), hint: null),
      (label: fr ? 'Ont réussi un module' : 'Passed a module', n: J.i(f['module']), hint: null),
      (label: fr ? 'Ont pris un forfait payant' : 'Took a paid plan', n: J.i(f['paid']), hint: null),
    ];
    final stepMax = math.max(1, steps.map((s) => s.n).fold<int>(0, math.max));
    final kindMax = math.max(1, byKind.map((k) => J.i(k['points']).abs()).fold<int>(0, math.max));
    final rejected = J.i(f['rejected']);

    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        if (toReview > 0) ...[
          PointsNotice(
            icon: Icons.flag_outlined,
            title: fr
                ? '$toReview invitation${toReview > 1 ? 's' : ''} en attente de votre vérification'
                : '$toReview invitation${toReview == 1 ? '' : 's'} waiting for your review',
            text: fr ? 'Leurs points restent retenus tant que vous ne les avez pas validées ou refusées.' : 'Their points stay held until you approve or reject them.',
            action: AdminButton(
              fr ? 'Ouvrir la vérification' : 'Open the review',
              primary: false,
              onPressed: () => setState(() => _sub = 'review'),
            ),
          ),
          const SizedBox(height: 12),
        ],
        AdminGrid(
          minTileWidth: 155,
          maxColumns: 5,
          spacing: 10,
          children: [
            StatTile(
              label: fr ? 'Points détenus' : 'Points in wallets',
              value: n(wallets['outstanding']),
              sub: owedDays != null
                  ? (fr ? '≈ ${n(owedDays)} jours Premium si tout était échangé' : '≈ ${n(owedDays)} Premium days if all exchanged')
                  : (fr ? 'Aucune récompense active' : 'No active reward'),
              icon: Icons.account_balance_wallet_outlined,
              color: const Color(0xFFB45309),
            ),
            StatTile(
              label: fr ? 'En attente' : 'On hold',
              value: n(J.i(totals['pending']) + J.i(totals['review'])),
              sub: fr ? 'dont ${n(totals['review'])} en vérification' : '${n(totals['review'])} in review',
              icon: Icons.schedule,
              color: const Color(0xFFEA580C),
            ),
            StatTile(
              label: fr ? 'Gagnés (depuis le début)' : 'Earned (all time)',
              value: n(totals['earned']),
              sub: fr ? '${n(totals['taken_back'])} repris ou expirés' : '${n(totals['taken_back'])} taken back or expired',
              icon: Icons.trending_up,
              color: AppColors.good,
            ),
            StatTile(
              label: fr ? 'Échangés' : 'Exchanged',
              value: n(totals['spent']),
              sub: fr
                  ? '${n(totals['exchanges'])} échange${J.i(totals['exchanges']) > 1 ? 's' : ''} · ${n(totals['days_given'])} jours offerts'
                  : '${n(totals['exchanges'])} exchange${J.i(totals['exchanges']) == 1 ? '' : 's'} · ${n(totals['days_given'])} days given',
              icon: Icons.workspace_premium_outlined,
              color: const Color(0xFF4F46E5),
            ),
            StatTile(
              label: fr ? 'Personnes avec des points' : 'People with points',
              value: n(wallets['holders']),
              sub: fr ? '${n(wallets['frozen'])} gelés · ${n(wallets['negative'])} sous zéro' : '${n(wallets['frozen'])} frozen · ${n(wallets['negative'])} below zero',
              icon: Icons.groups_outlined,
              color: AppColors.textMuted,
              onTap: () => setState(() => _sub = 'people'),
            ),
          ],
        ),
        const SizedBox(height: 12),
        if (integrityOk)
          PointsNotice.good(
            text: fr
                ? 'Contrôle réussi : chaque solde est égal à la somme de ses lignes comptées.'
                : 'Ledger check passed: every wallet equals the sum of its counted lines.',
          )
        else
          PointsNotice.bad(
            text: fr
                ? '$mismatches solde${mismatches > 1 ? 's ne correspondent' : ' ne correspond'} pas à l’historique. Lancez le programme une fois ; si l’écart reste, contactez le développeur.'
                : '$mismatches wallet${mismatches == 1 ? '' : 's'} differ from the ledger. Run the program once; if it stays, contact the developer.',
          ),
        const SizedBox(height: 14),
        AdminCard(
          title: fr ? 'Parcours des invitations' : 'Invitation funnel',
          icon: Icons.person_add_alt_outlined,
          action: Text(fr ? 'Depuis le début' : 'All time', style: AppTypography.caption.copyWith(color: AppColors.textSubtle)),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              for (var i = 0; i < steps.length; i++) ...[
                if (i > 0) const SizedBox(height: 12),
                _BarRow(
                  label: steps[i].label,
                  value: n(steps[i].n),
                  fraction: steps[i].n / stepMax,
                  color: AppColors.adminAccent,
                  hint: steps[i].hint ??
                      (i > 1 && steps[i - 1].n > 0
                          ? (fr
                              ? '${(steps[i].n / steps[i - 1].n * 100).round()} % de l’étape précédente'
                              : '${(steps[i].n / steps[i - 1].n * 100).round()}% of the step before')
                          : null),
                ),
              ],
              if (rejected > 0) ...[
                const SizedBox(height: 12),
                Text(
                  fr ? '${n(rejected)} invitation${rejected > 1 ? 's refusées' : ' refusée'}.' : '${n(rejected)} invitation${rejected == 1 ? '' : 's'} rejected.',
                  style: AppTypography.caption.copyWith(color: AppColors.textMuted),
                ),
              ],
            ],
          ),
        ),
        const SizedBox(height: 14),
        AdminCard(
          title: fr ? 'Points par origine' : 'Points by source',
          icon: Icons.card_giftcard,
          action: Text(fr ? '30 derniers jours' : 'Last 30 days', style: AppTypography.caption.copyWith(color: AppColors.textSubtle)),
          child: byKind.isEmpty
              ? Text(
                  fr ? 'Aucun point sur les 30 derniers jours.' : 'No points in the last 30 days.',
                  style: AppTypography.bodySmall.copyWith(color: AppColors.textMuted),
                )
              : Column(
                  crossAxisAlignment: CrossAxisAlignment.stretch,
                  children: [
                    for (var i = 0; i < byKind.length; i++) ...[
                      if (i > 0) const SizedBox(height: 12),
                      _BarRow(
                        label: PointsText.kind(J.s(byKind[i]['kind']), fr),
                        value: PointsText.signed(context, J.i(byKind[i]['points'])),
                        valueColor: J.i(byKind[i]['points']) < 0 ? AppColors.bad : null,
                        fraction: J.i(byKind[i]['points']).abs() / kindMax,
                        color: J.i(byKind[i]['points']) < 0 ? AppColors.bad : AppColors.good,
                        hint: fr
                            ? '${n(byKind[i]['n'])} ligne${J.i(byKind[i]['n']) > 1 ? 's' : ''}'
                            : '${n(byKind[i]['n'])} line${J.i(byKind[i]['n']) == 1 ? '' : 's'}',
                      ),
                    ],
                  ],
                ),
        ),
        const SizedBox(height: 14),
        AdminCard(
          title: fr ? 'Meilleurs ambassadeurs' : 'Top ambassadors',
          icon: Icons.emoji_events_outlined,
          padding: const EdgeInsets.fromLTRB(16, 8, 10, 8),
          child: top.isEmpty
              ? Padding(
                  padding: const EdgeInsets.symmetric(vertical: 8),
                  child: Text(fr ? 'Aucune invitation pour le moment.' : 'No invitation yet.', style: AppTypography.bodySmall.copyWith(color: AppColors.textMuted)),
                )
              : Column(
                  children: [
                    Align(
                      alignment: Alignment.centerLeft,
                      child: Text(
                        fr ? 'Classés selon les amis qui apprennent' : 'By friends learning',
                        style: AppTypography.caption.copyWith(color: AppColors.textSubtle),
                      ),
                    ),
                    for (var i = 0; i < top.length; i++) ...[
                      if (i > 0) const Divider(height: 1, color: AppColors.borderSoft),
                      _buildAmbassador(top[i], fr),
                    ],
                  ],
                ),
        ),
        const SizedBox(height: 14),
        AdminCard(
          title: fr ? 'Dernière activité' : 'Latest activity',
          icon: Icons.history,
          padding: const EdgeInsets.fromLTRB(16, 8, 10, 8),
          child: recent.isEmpty
              ? Padding(
                  padding: const EdgeInsets.symmetric(vertical: 8),
                  child: Text(fr ? 'Rien pour le moment.' : 'Nothing yet.', style: AppTypography.bodySmall.copyWith(color: AppColors.textMuted)),
                )
              : Column(
                  children: [
                    for (var i = 0; i < recent.length; i++) ...[
                      if (i > 0) const Divider(height: 1, color: AppColors.borderSoft),
                      _buildActivity(recent[i], fr),
                    ],
                  ],
                ),
        ),
      ],
    );
  }

  Widget _buildAmbassador(Map<String, dynamic> a, bool fr) {
    final name = J.s(a['name']).trim().isNotEmpty ? J.s(a['name']).trim() : J.s(a['email']);
    final invited = J.i(a['invited']);
    final learning = J.i(a['learning']);
    final paid = J.i(a['paid']);
    return InkWell(
      onTap: () => _openPerson(J.i(a['id'])),
      child: ConstrainedBox(
        constraints: const BoxConstraints(minHeight: 56),
        child: Padding(
          padding: const EdgeInsets.symmetric(vertical: 8),
          child: Row(
            children: [
              InitialsAvatar(name, size: 34),
              const SizedBox(width: 10),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    Text(name, style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink), maxLines: 1, overflow: TextOverflow.ellipsis),
                    Text(
                      fr
                          ? '$invited invité${invited > 1 ? 's' : ''} · $learning ${learning > 1 ? 'apprennent' : 'apprend'} · $paid ${paid > 1 ? 'ont' : 'a'} payé'
                          : '$invited invited · $learning learning · $paid paid',
                      style: AppTypography.caption.copyWith(color: AppColors.textMuted),
                    ),
                  ],
                ),
              ),
              const SizedBox(width: 8),
              Text('${AdminFmt.number(context, J.i(a['balance']))} pts', style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w800, color: AppColors.ink)),
              const Icon(Icons.chevron_right, size: 20, color: AppColors.textSubtle),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildActivity(Map<String, dynamic> r, bool fr) {
    final delta = J.i(r['delta']);
    final status = J.s(r['status']);
    final who = J.s(r['name']).trim().isNotEmpty ? J.s(r['name']).trim() : J.s(r['email']);
    return InkWell(
      onTap: () => _openPerson(J.i(r['userId'])),
      child: ConstrainedBox(
        constraints: const BoxConstraints(minHeight: 56),
        child: Padding(
          padding: const EdgeInsets.symmetric(vertical: 8),
          child: Row(
            children: [
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    Text(PointsText.kind(J.s(r['kind']), fr), style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink)),
                    Text(
                      '$who · ${AdminFmt.relative(context, J.date(r['createdAt']))}',
                      style: AppTypography.caption.copyWith(color: AppColors.textMuted),
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                    ),
                    const SizedBox(height: 4),
                    FitPill(PointsText.status(status, fr), color: PointsText.statusColor(status)),
                  ],
                ),
              ),
              const SizedBox(width: 8),
              Text(
                PointsText.signed(context, delta),
                style: AppTypography.bodyMedium.copyWith(
                  fontWeight: FontWeight.w800,
                  color: status == 'cancelled' ? AppColors.textSubtle : (delta < 0 ? AppColors.bad : AppColors.good),
                  decoration: status == 'cancelled' ? TextDecoration.lineThrough : null,
                ),
              ),
              const Icon(Icons.chevron_right, size: 20, color: AppColors.textSubtle),
            ],
          ),
        ),
      ),
    );
  }

  // ── Review ───────────────────────────────────────────────────────────────

  Widget _buildReview(bool fr) {
    return AdminCard(
      title: fr ? 'Invitations retenues pour vérification' : 'Invitations held for review',
      icon: Icons.verified_user_outlined,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Text(
            fr
                ? 'Le programme retient une invitation quand l’ami s’est connecté depuis le même réseau que le parrain, ou quand beaucoup de comptes ont été créés avec un même lien dans la journée. '
                    'Validez si vous connaissez ces personnes (famille, camarades de classe) ; refusez si les comptes ne sont pas réels.'
                : 'The program holds an invitation when the friend signed in from the same network as the inviter, or when many accounts were created with one link in a day. '
                    'Approve when you know the people (family, classmates); reject when the accounts are not genuine.',
            style: AppTypography.bodySmall.copyWith(color: AppColors.textMuted, height: 1.45),
          ),
          const SizedBox(height: 12),
          if (_reviewRows.isEmpty)
            PointsNotice.good(
              text: fr ? 'Rien à vérifier. Les nouvelles invitations retenues apparaîtront ici.' : 'Nothing to review. New flagged invitations appear here.',
            )
          else
            for (final row in _reviewRows) _buildReviewRow(row, fr),
        ],
      ),
    );
  }

  Widget _buildReviewRow(Map<String, dynamic> row, bool fr) {
    final referralId = J.i(row['referralId']);
    final inviter = J.map(row['inviter']);
    final friend = J.map(row['friend']);
    final steps = J.map(row['steps']);
    final flaggedAt = J.date(row['flaggedAt']);
    final invitations = J.i(inviter['invitations']);
    final busy = _reviewBusy == referralId;
    final reached = [
      if (steps['lessons'] != null) PointsText.step('lessons', fr),
      if (steps['module'] != null) PointsText.step('module', fr),
      if (steps['paid'] != null) PointsText.step('paid', fr),
    ];

    return Container(
      margin: const EdgeInsets.only(bottom: 10),
      padding: const EdgeInsets.fromLTRB(12, 12, 12, 12),
      decoration: BoxDecoration(
        color: AppColors.pureWhite,
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: AppColors.warnBorder),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Wrap(
            spacing: 6,
            runSpacing: 6,
            crossAxisAlignment: WrapCrossAlignment.center,
            children: [
              FitPill(PointsText.flag(J.s(row['flag']), fr), color: const Color(0xFFEA580C), icon: Icons.flag_outlined),
              Tooltip(
                message: fr
                    ? 'Points qui attendent cette décision, pour le parrain et l’ami réunis'
                    : 'Points waiting for this decision, for the inviter and the friend together',
                child: FitPill(
                  fr ? '${AdminFmt.number(context, J.i(row['held']))} pts retenus' : '${AdminFmt.number(context, J.i(row['held']))} pts held',
                  color: const Color(0xFF4F46E5),
                ),
              ),
              if (flaggedAt != null) Text(AdminFmt.relative(context, flaggedAt), style: AppTypography.caption.copyWith(color: AppColors.textMuted)),
            ],
          ),
          const SizedBox(height: 4),
          _ReviewPerson(
            role: fr ? 'Parrain' : 'Inviter',
            name: J.s(inviter['name']).trim().isNotEmpty ? J.s(inviter['name']).trim() : J.s(inviter['email']),
            detail: '${J.s(inviter['email'])} · $invitations invitation${invitations == 1 ? '' : 's'}',
            onTap: () => _openPerson(J.i(inviter['id'])),
          ),
          const Divider(height: 1, color: AppColors.borderSoft),
          _ReviewPerson(
            role: fr ? 'Ami' : 'Friend',
            name: J.s(friend['name']).trim().isNotEmpty ? J.s(friend['name']).trim() : J.s(friend['email']),
            detail: '${J.s(friend['email'])} · ${fr ? 'inscrit le' : 'joined'} ${AdminFmt.day(context, J.date(friend['createdAt']))}',
            onTap: () => _openPerson(J.i(friend['id'])),
          ),
          const SizedBox(height: 6),
          Text(
            '${fr ? 'Étapes atteintes :' : 'Steps reached:'} ${reached.isEmpty ? PointsText.step('signup', fr) : reached.join(' · ')}',
            style: AppTypography.caption.copyWith(color: AppColors.textMuted),
          ),
          const SizedBox(height: 10),
          Wrap(
            spacing: 8,
            runSpacing: 8,
            children: [
              AdminButton(
                fr ? 'Valider' : 'Approve',
                icon: Icons.check,
                busy: busy,
                onPressed: _reviewBusy != null ? null : () => _approveReferral(referralId),
              ),
              AdminButton(
                fr ? 'Refuser' : 'Reject',
                icon: Icons.close,
                primary: false,
                danger: true,
                onPressed: _reviewBusy != null ? null : () => _rejectReferral(row),
              ),
            ],
          ),
        ],
      ),
    );
  }
}

/// A label, its figure, a bar and a small remark under it.
class _BarRow extends StatelessWidget {
  final String label;
  final String value;
  final Color? valueColor;
  final double fraction;
  final Color color;
  final String? hint;

  const _BarRow({required this.label, required this.value, this.valueColor, required this.fraction, required this.color, this.hint});

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Expanded(child: Text(label, style: AppTypography.bodySmall.copyWith(color: AppColors.text))),
            const SizedBox(width: 8),
            Text(value, style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w800, color: valueColor ?? AppColors.ink)),
          ],
        ),
        const SizedBox(height: 5),
        LinearProgressIndicator(
          value: fraction.isFinite ? fraction.clamp(0.02, 1.0).toDouble() : 0.02,
          minHeight: 6,
          backgroundColor: AppColors.surfaceSoft,
          color: color,
          borderRadius: BorderRadius.circular(99),
        ),
        if (hint != null)
          Padding(
            padding: const EdgeInsets.only(top: 3),
            child: Text(hint!, style: AppTypography.caption.copyWith(color: AppColors.textSubtle)),
          ),
      ],
    );
  }
}

/// The inviter or the friend of a held invitation: a touch opens the person.
class _ReviewPerson extends StatelessWidget {
  final String role;
  final String name;
  final String detail;
  final VoidCallback onTap;
  const _ReviewPerson({required this.role, required this.name, required this.detail, required this.onTap});

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(8),
      child: ConstrainedBox(
        constraints: const BoxConstraints(minHeight: 52),
        child: Padding(
          padding: const EdgeInsets.symmetric(vertical: 6),
          child: Row(
            children: [
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    Text(
                      '$role · $name',
                      style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink),
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                    ),
                    Text(detail, style: AppTypography.caption.copyWith(color: AppColors.textMuted)),
                  ],
                ),
              ),
              const Icon(Icons.chevron_right, size: 20, color: AppColors.textSubtle),
            ],
          ),
        ),
      ),
    );
  }
}
