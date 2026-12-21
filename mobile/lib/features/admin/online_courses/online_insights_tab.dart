import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../core/api/api_client.dart';
import '../../../core/constants/app_colors.dart';
import '../../../core/constants/app_typography.dart';
import '../../../core/localization/translations.dart';
import '../common/admin_kit.dart';
import 'online_parts.dart';

/// Online courses → Insights: how the website learners learn. The funnel of
/// the last 90 days, retention by sign-up week, study habits, learning
/// emails, invitations and countries. Counts only: no name, no email.
class OnlineInsightsTab extends ConsumerStatefulWidget {
  /// Counts up when the screen is pulled to refresh.
  final int refreshSignal;

  /// Opens the settings where the learning emails are switched on or off.
  final VoidCallback? onConfigure;

  const OnlineInsightsTab({super.key, this.refreshSignal = 0, this.onConfigure});

  @override
  ConsumerState<OnlineInsightsTab> createState() => _OnlineInsightsTabState();
}

class _OnlineInsightsTabState extends ConsumerState<OnlineInsightsTab> {
  Map<String, dynamic>? _data;
  bool _loading = true;
  String? _error;

  @override
  void initState() {
    super.initState();
    _load();
  }

  @override
  void didUpdateWidget(OnlineInsightsTab old) {
    super.didUpdateWidget(old);
    if (old.refreshSignal != widget.refreshSignal) _load(fresh: true);
  }

  Future<void> _load({bool fresh = false}) async {
    setState(() {
      _loading = true;
      _error = null;
    });
    try {
      final res = await ref.read(apiClientProvider).get(
        '/admin/learn-insights',
        queryParameters: fresh ? {'fresh': 1} : null,
      );
      if (!mounted) return;
      setState(() {
        _data = J.map(res.data);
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

  static String _pct(dynamic v) => v == null ? '–' : '${J.n(v).round()}%';

  String _funnelLabel(String key, bool fr) {
    switch (key) {
      case 'signed_up':
        return fr ? 'Inscrits' : 'Signed up';
      case 'started':
        return fr ? 'Ont commencé' : 'Started learning';
      case 'three_activities':
        return fr ? '3 activités ou plus' : '3+ activities';
      case 'returned':
        return fr ? 'Sont revenus' : 'Came back';
      case 'active_week2':
        return fr ? 'Actifs en 2ᵉ semaine' : 'Active in week 2';
      case 'module':
        return fr ? 'Quiz de module réussi' : 'Passed a module quiz';
      case 'certificate':
        return fr ? 'Certificat obtenu' : 'Earned a certificate';
    }
    return key;
  }

  String _reasonLabel(String key, bool fr) {
    switch (key) {
      case 'exam':
        return fr ? 'Examen (TCF, TEF, DELF, DALF)' : 'Exam (TCF, TEF, DELF, DALF)';
      case 'work':
        return fr ? 'Travail' : 'Work';
      case 'travel':
        return fr ? 'Voyage' : 'Travel';
      case 'life':
        return fr ? 'Vivre dans un pays francophone' : 'Living in a French-speaking place';
      case 'school':
        return fr ? 'École / études' : 'School / studies';
      case 'culture':
        return fr ? 'Plaisir / culture' : 'Pleasure / culture';
    }
    return key;
  }

  String _emailKind(String kind, bool fr) {
    switch (kind) {
      case 'streak':
        return fr ? 'Rappel de série' : 'Streak reminder';
      case 'comeback':
        return fr ? 'Retour après une pause' : 'Comeback email';
      case 'weekly':
        return fr ? 'Bilan du lundi' : 'Monday report';
    }
    return kind;
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final data = _data;
    if (data == null) {
      if (_loading) return const AdminLoading();
      return AdminError(message: _error ?? '', onRetry: () => _load(fresh: true));
    }

    final accounts = J.map(data['accounts']);
    final habits = J.map(data['habits']);
    final emails = J.map(data['emails']);
    final referrals = J.map(data['referrals']);
    final funnel = J.list(data['funnel']);
    final retention = J.list(data['retention']);
    final countries = J.list(data['countries']);
    final sentKinds = J.list(emails['last7']);
    final sent = sentKinds.fold<int>(0, (a, e) => a + J.i(e['n']));
    final remindersOn = J.s(J.map(data['settings'])['reminders']) == 'on';
    final total = J.i(accounts['total']);
    final onboarded = J.i(habits['onboarded']);
    final reasons = J.map(habits['reasons']).entries.toList()..sort((a, b) => J.i(b.value).compareTo(J.i(a.value)));
    final goals = J.map(habits['goals']).entries.toList()..sort((a, b) => J.i(a.key).compareTo(J.i(b.key)));
    final funnelTop = funnel.isEmpty ? 0 : J.i(funnel.first['n']);
    final muted = AppTypography.caption.copyWith(color: AppColors.textMuted, height: 1.4);

    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Row(
          children: [
            Expanded(
              child: Text(
                fr
                    ? 'Apprenants du site uniquement · mis à jour à ${AdminFmt.time(context, J.date(data['generatedAt']))}'
                    : 'Website learners only · updated at ${AdminFmt.time(context, J.date(data['generatedAt']))}',
                style: muted,
              ),
            ),
            if (_loading)
              const SizedBox(width: 16, height: 16, child: CircularProgressIndicator(strokeWidth: 2, color: AppColors.adminAccent))
            else
              AdminLink(fr ? 'Actualiser' : 'Refresh', onTap: () => _load(fresh: true)),
          ],
        ),
        const SizedBox(height: 10),
        AdminGrid(
          minTileWidth: 150,
          maxColumns: 4,
          spacing: 10,
          children: [
            StatTile(
              label: fr ? 'Comptes apprenants' : 'Learner accounts',
              value: AdminFmt.number(context, total),
              sub: fr
                  ? '${J.i(accounts['last7'])} cette semaine · ${J.i(accounts['last30'])} en 30 jours'
                  : '${J.i(accounts['last7'])} this week · ${J.i(accounts['last30'])} in 30 days',
              icon: Icons.person_outline,
            ),
            StatTile(
              label: fr ? 'Actifs aujourd’hui' : 'Active today',
              value: AdminFmt.number(context, J.i(habits['activeToday'])),
              sub: fr
                  ? '${J.i(habits['active7'])} en 7 jours · ${J.i(habits['active30'])} en 30 jours'
                  : '${J.i(habits['active7'])} in 7 days · ${J.i(habits['active30'])} in 30 days',
              icon: Icons.bolt_outlined,
              color: AppColors.good,
            ),
            StatTile(
              label: fr ? 'Minutes par apprenant actif' : 'Minutes / active learner',
              value: AdminFmt.number(context, J.n(habits['avgMinutes7'])),
              sub: fr ? 'Moyenne des 7 derniers jours' : 'Average over the last 7 days',
              icon: Icons.timer_outlined,
            ),
            StatTile(
              label: fr ? 'Ont réglé leur programme' : 'Set up their plan',
              value: AdminFmt.number(context, onboarded),
              sub: fr
                  ? '${(onboarded * 100 / (total < 1 ? 1 : total)).round()} % des apprenants'
                  : '${(onboarded * 100 / (total < 1 ? 1 : total)).round()}% of learners',
              icon: Icons.flag_outlined,
            ),
          ],
        ),
        const SizedBox(height: 14),
        AdminGrid(
          minTileWidth: 320,
          maxColumns: 2,
          children: [
            AdminCard(
              title: fr ? 'Parcours des nouveaux inscrits' : 'Funnel',
              icon: Icons.filter_alt_outlined,
              child: funnelTop == 0
                  ? Text(fr ? 'Aucune inscription ces 90 derniers jours.' : 'No sign-ups in the last 90 days.', style: muted)
                  : Column(
                      crossAxisAlignment: CrossAxisAlignment.stretch,
                      children: [
                        Text(
                          fr ? 'Apprenants inscrits au cours des 90 derniers jours.' : 'Learners who signed up in the last 90 days.',
                          style: muted,
                        ),
                        const SizedBox(height: 6),
                        for (final f in funnel)
                          Padding(
                            padding: const EdgeInsets.symmetric(vertical: 5),
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.stretch,
                              children: [
                                Row(
                                  children: [
                                    Expanded(
                                      child: Text(_funnelLabel(J.s(f['key']), fr), style: AppTypography.bodySmall.copyWith(color: AppColors.text)),
                                    ),
                                    Text(
                                      AdminFmt.number(context, J.i(f['n'])),
                                      style: AppTypography.bodySmall.copyWith(
                                        fontWeight: FontWeight.w700,
                                        color: AppColors.ink,
                                        fontFeatures: const [FontFeature.tabularFigures()],
                                      ),
                                    ),
                                    SizedBox(
                                      width: 44,
                                      child: Text(_pct(f['pct']), textAlign: TextAlign.right, style: AppTypography.caption.copyWith(color: AppColors.textMuted)),
                                    ),
                                  ],
                                ),
                                const SizedBox(height: 5),
                                ClipRRect(
                                  borderRadius: BorderRadius.circular(4),
                                  child: LinearProgressIndicator(
                                    value: f['pct'] == null ? 0 : (J.n(f['pct']) / 100).clamp(0, 1).toDouble(),
                                    minHeight: 8,
                                    backgroundColor: AppColors.borderSoft,
                                    valueColor: const AlwaysStoppedAnimation(AppColors.frenchNavy),
                                  ),
                                ),
                              ],
                            ),
                          ),
                      ],
                    ),
            ),
            AdminCard(
              title: fr ? 'Fidélité par semaine d’inscription' : 'Retention by sign-up week',
              icon: Icons.event_repeat_outlined,
              child: retention.isEmpty
                  ? Text(fr ? 'Aucune inscription ces 8 dernières semaines.' : 'No sign-ups in the last 8 weeks.', style: muted)
                  : Column(
                      crossAxisAlignment: CrossAxisAlignment.stretch,
                      children: [
                        _RetentionTable(rows: retention, fr: fr),
                        const SizedBox(height: 8),
                        Text(
                          fr
                              ? 'Part des nouveaux de chaque semaine qui ont étudié de nouveau : la 1ʳᵉ semaine, la 2ᵉ, puis un mois plus tard. « – » tant que la semaine est trop récente.'
                              : 'Share of each week’s new learners who studied again: in their first week, their second week, and a month later. “–” until the week is old enough.',
                          style: muted,
                        ),
                      ],
                    ),
            ),
          ],
        ),
        const SizedBox(height: 14),
        AdminGrid(
          minTileWidth: 300,
          maxColumns: 3,
          children: [
            AdminCard(
              title: fr ? 'Pourquoi ils apprennent' : 'Why they learn',
              icon: Icons.emoji_objects_outlined,
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  if (reasons.isEmpty)
                    Text(fr ? 'Pas encore de réponse.' : 'No answers yet.', style: muted)
                  else
                    for (final r in reasons) FactLine(_reasonLabel(r.key, fr), AdminFmt.number(context, J.i(r.value))),
                  const SizedBox(height: 8),
                  Text(
                    '${fr ? 'Objectifs quotidiens' : 'Daily goals'} : ${goals.isEmpty ? '–' : goals.map((g) => '${g.key} min : ${J.i(g.value)}').join(' · ')}',
                    style: muted,
                  ),
                ],
              ),
            ),
            AdminCard(
              title: fr ? 'E-mails d’apprentissage' : 'Learning emails',
              icon: Icons.mail_outline,
              action: Row(
                mainAxisSize: MainAxisSize.min,
                children: [
                  Pill(
                    remindersOn ? (fr ? 'Activés' : 'On') : (fr ? 'Désactivés' : 'Off'),
                    color: remindersOn ? AppColors.good : AppColors.textMuted,
                  ),
                  if (widget.onConfigure != null) AdminLink(fr ? 'Régler' : 'Change', onTap: widget.onConfigure!),
                ],
              ),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  FactLine(fr ? 'Envoyés en 7 jours' : 'Sent in 7 days', AdminFmt.number(context, sent)),
                  for (final e in sentKinds)
                    FactLine(
                      '   ${_emailKind(J.s(e['kind']), fr)}',
                      J.i(e['failed']) > 0
                          ? (fr ? '${J.i(e['n'])} (${J.i(e['failed'])} en échec)' : '${J.i(e['n'])} (${J.i(e['failed'])} failed)')
                          : '${J.i(e['n'])}',
                      valueColor: J.i(e['failed']) > 0 ? AppColors.bad : null,
                    ),
                  FactLine(
                    fr ? 'Rappels coupés par les apprenants' : 'Reminders turned off by learners',
                    AdminFmt.number(context, J.i(emails['remindersOff'])),
                  ),
                  FactLine(fr ? 'Bilan hebdomadaire coupé' : 'Weekly report turned off', AdminFmt.number(context, J.i(emails['weeklyOff']))),
                ],
              ),
            ),
            AdminCard(
              title: fr ? 'Mots et erreurs' : 'Words & mistakes',
              icon: Icons.spellcheck_outlined,
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  FactLine(
                    fr ? 'Mots par apprenant qui a une liste (moyenne)' : 'Average words per learner with a deck',
                    AdminFmt.number(context, J.n(habits['avgWords'])),
                  ),
                  FactLine(
                    fr ? 'Erreurs en attente de révision' : 'Mistakes waiting to be practised',
                    AdminFmt.number(context, J.i(habits['mistakesOpen'])),
                  ),
                ],
              ),
            ),
            AdminCard(
              title: fr ? 'Invitations' : 'Invitations',
              icon: Icons.group_add_outlined,
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  FactLine(
                    fr ? 'Apprenants avec un lien d’invitation' : 'Learners with an invitation link',
                    AdminFmt.number(context, J.i(referrals['codes'])),
                  ),
                  FactLine(fr ? 'Amis inscrits' : 'Friends who joined', AdminFmt.number(context, J.i(referrals['invited']))),
                  FactLine(fr ? 'Validés (3 leçons)' : 'Qualified (3 lessons)', AdminFmt.number(context, J.i(referrals['qualified']))),
                  FactLine(fr ? 'Récompensés' : 'Rewarded', AdminFmt.number(context, J.i(referrals['rewarded']))),
                ],
              ),
            ),
            AdminCard(
              title: fr ? 'Pays des apprenants' : 'Countries (learners)',
              icon: Icons.public_outlined,
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  if (countries.isEmpty)
                    Text(fr ? 'Pas encore renseigné.' : 'Not filled yet.', style: muted)
                  else
                    for (final c in countries) FactLine(J.s(c['country']), AdminFmt.number(context, J.i(c['n']))),
                  const SizedBox(height: 8),
                  Text(
                    fr
                        ? 'Inscriptions : ${J.i(accounts['google'])} avec Google · ${J.i(accounts['verified'])} vérifiées'
                        : 'Sign-ups: ${J.i(accounts['google'])} with Google · ${J.i(accounts['verified'])} verified',
                    style: muted,
                  ),
                ],
              ),
            ),
          ],
        ),
      ],
    );
  }
}

/// Week of sign-up, how many joined, and the share who studied again.
class _RetentionTable extends StatelessWidget {
  final List<Map<String, dynamic>> rows;
  final bool fr;
  const _RetentionTable({required this.rows, required this.fr});

  @override
  Widget build(BuildContext context) {
    final head = AppTypography.caption.copyWith(color: AppColors.textMuted, fontWeight: FontWeight.w700, fontSize: 11.5);
    final cell = AppTypography.bodySmall.copyWith(color: AppColors.ink, fontFeatures: const [FontFeature.tabularFigures()]);
    Widget right(String text, TextStyle style) => Padding(
          padding: const EdgeInsets.symmetric(vertical: 7),
          child: Text(text, textAlign: TextAlign.right, style: style),
        );
    Widget left(String text, TextStyle style) => Padding(
          padding: const EdgeInsets.symmetric(vertical: 7),
          child: Text(text, style: style),
        );
    String pct(dynamic v) => v == null ? '–' : '${J.n(v).round()}%';
    String week(dynamic v) {
      final day = J.date(v);
      return day == null ? J.s(v) : AdminFmt.dayShort(context, day);
    }

    return Table(
      columnWidths: const {0: FlexColumnWidth(1.5), 1: FlexColumnWidth(), 2: FlexColumnWidth(), 3: FlexColumnWidth(), 4: FlexColumnWidth()},
      border: const TableBorder(horizontalInside: BorderSide(color: AppColors.borderSoft)),
      children: [
        TableRow(
          children: [
            left(fr ? 'Semaine du' : 'Week of', head),
            right(fr ? 'Nouveaux' : 'New', head),
            right(fr ? 'Sem. 1' : 'Week 1', head),
            right(fr ? 'Sem. 2' : 'Week 2', head),
            right(fr ? 'Mois' : 'Month', head),
          ],
        ),
        for (final r in rows)
          TableRow(
            children: [
              left(week(r['week']), cell),
              right('${J.i(r['size'])}', cell),
              right(pct(r['day1']), cell),
              right(pct(r['week2']), cell),
              right(pct(r['month']), cell),
            ],
          ),
      ],
    );
  }
}
