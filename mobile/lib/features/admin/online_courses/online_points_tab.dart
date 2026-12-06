import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../core/api/api_client.dart';
import '../../../core/constants/app_colors.dart';
import '../../../core/constants/app_typography.dart';
import '../../../core/localization/translations.dart';
import '../common/admin_kit.dart';

/// Points & Referrals Admin tab inside [OnlineCoursesScreen].
/// Mirrors Web PointsAdmin: Overview KPIs + Engine Run, Fraud Referral Review Queue,
/// and Versioned Points Policy Editor.
class OnlinePointsTab extends ConsumerStatefulWidget {
  final int refreshSignal;

  const OnlinePointsTab({super.key, this.refreshSignal = 0});

  @override
  ConsumerState<OnlinePointsTab> createState() => _OnlinePointsTabState();
}

class _OnlinePointsTabState extends ConsumerState<OnlinePointsTab> {
  String _sub = 'overview'; // 'overview' | 'review' | 'rules'
  bool _loading = true;
  bool _running = false;
  bool _savingPolicy = false;
  String? _error;

  Map<String, dynamic>? _overview;
  List<Map<String, dynamic>> _reviewRows = const [];
  Map<String, dynamic>? _policy;
  String _savedPolicyJson = '';

  // Editable rules controllers
  final _noteCtrl = TextEditingController();
  final _signupCtrl = TextEditingController();
  final _lessonsCtrl = TextEditingController();
  final _moduleCtrl = TextEditingController();
  final _welcomeCtrl = TextEditingController();
  final _learningCapCtrl = TextEditingController();
  final _inviteCapCtrl = TextEditingController();
  final _holdDaysCtrl = TextEditingController();
  final _payHoldCtrl = TextEditingController();
  final _expiryCtrl = TextEditingController();

  @override
  void initState() {
    super.initState();
    _loadAll();
  }

  @override
  void didUpdateWidget(covariant OnlinePointsTab oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (widget.refreshSignal != oldWidget.refreshSignal) {
      _loadAll();
    }
  }

  @override
  void dispose() {
    for (final c in [
      _noteCtrl,
      _signupCtrl,
      _lessonsCtrl,
      _moduleCtrl,
      _welcomeCtrl,
      _learningCapCtrl,
      _inviteCapCtrl,
      _holdDaysCtrl,
      _payHoldCtrl,
      _expiryCtrl,
    ]) {
      c.dispose();
    }
    super.dispose();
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
        api.get('/admin/learn-points/policy'),
      ]);
      if (!mounted) return;
      final ov = J.map(results[0].data);
      final revRows = J.list(results[1].data, ['rows']).map((e) => J.map(e)).toList();
      final polData = J.map(results[2].data);
      final pol = jsonDecode(jsonEncode(J.map(polData['policy']))) as Map<String, dynamic>;

      setState(() {
        _overview = ov;
        _reviewRows = revRows;
        _policy = pol;
        _savedPolicyJson = jsonEncode(pol);
        _loading = false;
      });
      _syncPolicyControllers(pol);
    } catch (e) {
      if (!mounted) return;
      setState(() {
        _error = apiErrorText(context, e);
        _loading = false;
      });
    }
  }

  void _syncPolicyControllers(Map<String, dynamic> pol) {
    final invite = J.map(pol['invite']);
    final learning = J.map(pol['learning']);
    _signupCtrl.text = '${J.i(invite['signup'])}';
    _lessonsCtrl.text = '${J.i(invite['lessons'])}';
    _moduleCtrl.text = '${J.i(invite['module'])}';
    _welcomeCtrl.text = '${J.i(invite['welcome'])}';
    _learningCapCtrl.text = '${J.i(learning['monthlyCap'])}';
    _inviteCapCtrl.text = '${J.i(pol['inviteMonthlyCap'])}';
    _holdDaysCtrl.text = '${J.i(pol['holdDays'])}';
    _payHoldCtrl.text = '${J.i(pol['paymentHoldDays'])}';
    _expiryCtrl.text = '${J.i(pol['expiryMonths'])}';
  }

  Future<void> _runNow() async {
    final fr = context.isFrench;
    setState(() => _running = true);
    try {
      await ref.read(apiClientProvider).post('/admin/learn-points/run', data: {});
      if (!mounted) return;
      adminToast(context, fr ? 'Traitement des points exécuté' : 'Points batch processed');
      await _loadAll();
    } catch (e) {
      if (mounted) adminToast(context, apiErrorText(context, e), error: true);
    } finally {
      if (mounted) setState(() => _running = false);
    }
  }

  Future<void> _approveReferral(int id) async {
    final fr = context.isFrench;
    try {
      await ref.read(apiClientProvider).post('/admin/learn-points/referrals/$id/approve', data: {});
      if (!mounted) return;
      adminToast(context, fr ? 'Parrainage approuvé' : 'Referral approved');
      await _loadAll();
    } catch (e) {
      if (mounted) adminToast(context, apiErrorText(context, e), error: true);
    }
  }

  Future<void> _rejectReferral(int id) async {
    final fr = context.isFrench;
    final reasonCtrl = TextEditingController();
    final confirmed = await showDialog<bool>(
      context: context,
      builder: (ctx) => AlertDialog(
        title: Text(fr ? 'Rejeter ce parrainage ?' : 'Reject this referral?'),
        content: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Text(
              fr ? 'Les points en attente ou déjà gagnés pour cette invitation seront retirés.' : 'Held and granted points for this referral will be taken back.',
              style: AppTypography.bodySmall.copyWith(color: AppColors.textMuted),
            ),
            const SizedBox(height: 10),
            TextField(
              controller: reasonCtrl,
              decoration: adminInputDecoration(fr ? 'Motif (optionnel)' : 'Reason (optional)'),
            ),
          ],
        ),
        actions: [
          TextButton(onPressed: () => Navigator.of(ctx).pop(false), child: Text(fr ? 'Annuler' : 'Cancel')),
          FilledButton(
            style: FilledButton.styleFrom(backgroundColor: AppColors.bad),
            onPressed: () => Navigator.of(ctx).pop(true),
            child: Text(fr ? 'Rejeter' : 'Reject'),
          ),
        ],
      ),
    );
    final reason = reasonCtrl.text.trim();
    reasonCtrl.dispose();
    if (confirmed != true || !mounted) return;

    try {
      await ref.read(apiClientProvider).post('/admin/learn-points/referrals/$id/reject', data: {
        if (reason.isNotEmpty) 'reason': reason,
        'takeBack': true,
      });
      if (!mounted) return;
      adminToast(context, fr ? 'Parrainage rejeté' : 'Referral rejected');
      await _loadAll();
    } catch (e) {
      if (mounted) adminToast(context, apiErrorText(context, e), error: true);
    }
  }

  void _setNestedInt(String section, String key, String raw) {
    final p = _policy;
    if (p == null) return;
    final val = int.tryParse(raw.trim());
    if (val == null || val < 0) return;
    setState(() {
      if (section.isEmpty) {
        p[key] = val;
      } else {
        final sub = Map<String, dynamic>.from(J.map(p[section]));
        sub[key] = val;
        p[section] = sub;
      }
    });
  }

  Future<void> _savePolicy() async {
    final p = _policy;
    if (p == null) return;
    final fr = context.isFrench;
    setState(() => _savingPolicy = true);
    try {
      await ref.read(apiClientProvider).put('/admin/learn-points/policy', data: {
        'policy': p,
        if (_noteCtrl.text.trim().isNotEmpty) 'note': _noteCtrl.text.trim(),
      });
      if (!mounted) return;
      _noteCtrl.clear();
      adminToast(context, fr ? 'Règles de points enregistrées' : 'Points rules saved');
      await _loadAll();
    } catch (e) {
      if (mounted) adminToast(context, apiErrorText(context, e), error: true);
    } finally {
      if (mounted) setState(() => _savingPolicy = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    if (_loading && _overview == null) return const AdminLoading();
    if (_error != null && _overview == null) return AdminError(message: _error!, onRetry: _loadAll);

    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        AdminFilterChips<String>(
          selected: _sub,
          options: [
            FilterOption('overview', fr ? 'Vue d’ensemble' : 'Overview'),
            FilterOption('review', fr ? 'À vérifier' : 'Review queue', count: _reviewRows.isNotEmpty ? _reviewRows.length : null),
            FilterOption('rules', fr ? 'Règles du programme' : 'Rules & policy'),
          ],
          onSelected: (v) => setState(() => _sub = v),
        ),
        const SizedBox(height: 12),
        if (_sub == 'overview') _buildOverview(fr) else if (_sub == 'review') _buildReview(fr) else _buildRules(fr),
      ],
    );
  }

  Widget _buildOverview(bool fr) {
    final ov = _overview ?? const {};
    final pol = J.map(ov['policy']);
    final totals = J.map(ov['totals']);
    final wallets = J.map(ov['wallets']);
    final integrity = J.map(ov['integrity']);
    final funnel = J.map(ov['funnel']);
    final top = J.list(ov, ['top']);
    final recent = J.list(ov, ['recent']);
    final enabled = pol['enabled'] == true;
    final integrityOk = integrity['ok'] != false;

    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        AdminCard(
          padding: const EdgeInsets.all(14),
          child: Wrap(
            spacing: 10,
            runSpacing: 10,
            alignment: WrapAlignment.spaceBetween,
            crossAxisAlignment: WrapCrossAlignment.center,
            children: [
              Wrap(
                spacing: 6,
                runSpacing: 6,
                crossAxisAlignment: WrapCrossAlignment.center,
                children: [
                  Pill(enabled ? (fr ? 'Programme actif' : 'Program enabled') : (fr ? 'En pause' : 'Paused'), color: enabled ? AppColors.good : AppColors.textMuted),
                  Pill(
                    integrityOk ? (fr ? 'Grand livre cohérent' : 'Ledger OK') : (fr ? 'Écart détecté' : 'Ledger mismatch'),
                    color: integrityOk ? const Color(0xFF0F766E) : AppColors.bad,
                  ),
                ],
              ),
              AdminButton(
                fr ? 'Exécuter maintenant' : 'Run batch now',
                icon: Icons.play_arrow_rounded,
                busy: _running,
                onPressed: _runNow,
              ),
            ],
          ),
        ),
        const SizedBox(height: 12),
        AdminGrid(
          minTileWidth: 155,
          maxColumns: 4,
          spacing: 10,
          children: [
            StatTile(
              label: fr ? 'Points en circulation' : 'Outstanding points',
              value: AdminFmt.number(context, J.i(wallets['outstanding'])),
              sub: fr ? '${J.i(wallets['holders'])} portefeuilles' : '${J.i(wallets['holders'])} holders',
              icon: Icons.stars_outlined,
              color: const Color(0xFF4F46E5),
            ),
            StatTile(
              label: fr ? 'Total gagné' : 'Points earned',
              value: AdminFmt.number(context, J.i(totals['earned'])),
              sub: fr ? '${J.i(totals['pending'])} en attente' : '${J.i(totals['pending'])} pending',
              icon: Icons.trending_up,
              color: AppColors.good,
            ),
            StatTile(
              label: fr ? 'Échangés en jours' : 'Redeemed',
              value: AdminFmt.number(context, J.i(totals['spent'])),
              sub: fr ? '${J.i(totals['days_given'])} jours accordés' : '${J.i(totals['days_given'])} days given',
              icon: Icons.card_giftcard,
              color: const Color(0xFF2563EB),
            ),
            StatTile(
              label: fr ? 'Signalés / à revoir' : 'Flagged review',
              value: '${_reviewRows.length}',
              sub: fr ? '${J.i(funnel['invited'])} invitations' : '${J.i(funnel['invited'])} invites sent',
              icon: Icons.flag_outlined,
              color: _reviewRows.isNotEmpty ? AppColors.warn : AppColors.textMuted,
              onTap: () => setState(() => _sub = 'review'),
            ),
          ],
        ),
        const SizedBox(height: 14),
        AdminCard(
          title: fr ? 'Entonnoir de parrainage' : 'Referral Funnel',
          icon: Icons.filter_alt_outlined,
          child: Wrap(
            spacing: 8,
            runSpacing: 8,
            children: [
              Pill('${J.i(funnel['clicks'])} ${fr ? 'clics' : 'clicks'}', color: AppColors.textMuted),
              Pill('${J.i(funnel['invited'])} ${fr ? 'invités' : 'invited'}', color: const Color(0xFF2563EB)),
              Pill('${J.i(funnel['verified'])} ${fr ? 'vérifiés' : 'verified'}', color: const Color(0xFF4F46E5)),
              Pill('${J.i(funnel['learning'])} ${fr ? 'actifs' : 'learning'}', color: const Color(0xFF0F766E)),
              Pill('${J.i(funnel['paid'])} ${fr ? 'abonnés' : 'paid'}', color: AppColors.good),
            ],
          ),
        ),
        if (top.isNotEmpty) ...[
          const SizedBox(height: 14),
          AdminCard(
            title: fr ? 'Meilleurs ambassadeurs' : 'Top Ambassadors',
            icon: Icons.leaderboard_outlined,
            child: Column(
              children: [
                for (var i = 0; i < top.length && i < 10; i++) ...[
                  if (i > 0) const Divider(height: 14, color: AppColors.borderSoft),
                  Builder(builder: (_) {
                    final a = J.map(top[i]);
                    return Row(
                      children: [
                        InitialsAvatar(J.s(a['name']).isNotEmpty ? J.s(a['name']) : J.s(a['email']), size: 34),
                        const SizedBox(width: 10),
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(J.s(a['name']).isNotEmpty ? J.s(a['name']) : J.s(a['email']), style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700)),
                              Text('${J.i(a['invited'])} ${fr ? 'invités' : 'invited'} · ${J.i(a['paid'])} ${fr ? 'payés' : 'paid'}', style: AppTypography.caption.copyWith(color: AppColors.textMuted)),
                            ],
                          ),
                        ),
                        Pill('${J.i(a['balance'])} pts', color: const Color(0xFF4F46E5)),
                      ],
                    );
                  }),
                ],
              ],
            ),
          ),
        ],
        if (recent.isNotEmpty) ...[
          const SizedBox(height: 14),
          AdminCard(
            title: fr ? 'Derniers mouvements de points' : 'Recent Ledger Entries',
            icon: Icons.history,
            child: Column(
              children: [
                for (var i = 0; i < recent.length && i < 12; i++) ...[
                  if (i > 0) const Divider(height: 12, color: AppColors.borderSoft),
                  Builder(builder: (ctx) {
                    final r = J.map(recent[i]);
                    final delta = J.i(r['delta']);
                    return Row(
                      children: [
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(J.s(r['name']).isNotEmpty ? J.s(r['name']) : J.s(r['email']), style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700)),
                              Text('${J.s(r['kind'])} · ${J.s(r['status'])} · ${AdminFmt.relative(ctx, J.date(r['createdAt']))}', style: AppTypography.caption.copyWith(color: AppColors.textMuted)),
                            ],
                          ),
                        ),
                        Pill(delta > 0 ? '+$delta' : '$delta', color: delta >= 0 ? AppColors.good : AppColors.bad),
                      ],
                    );
                  }),
                ],
              ],
            ),
          ),
        ],
      ],
    );
  }

  Widget _buildReview(bool fr) {
    if (_reviewRows.isEmpty) {
      return AdminCard(
        child: AdminEmpty(
          icon: Icons.verified_user_outlined,
          title: fr ? 'Aucun parrainage à vérifier' : 'No referrals flagged for review',
          message: fr ? 'Les invitations suspectes apparaîtront ici.' : 'Flagged invitations waiting for manual approval appear here.',
        ),
      );
    }

    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        for (final row in _reviewRows) ...[
          Builder(builder: (ctx) {
            final refId = J.i(row['referralId']);
            final inv = J.map(row['inviter']);
            final fri = J.map(row['friend']);
            return Container(
              margin: const EdgeInsets.only(bottom: 10),
              padding: const EdgeInsets.all(14),
              decoration: BoxDecoration(
                color: AppColors.pureWhite,
                borderRadius: BorderRadius.circular(14),
                border: Border.all(color: AppColors.warnBorder),
              ),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  Wrap(
                    spacing: 6,
                    runSpacing: 4,
                    children: [
                      Pill(J.s(row['flag']), color: AppColors.warn),
                      Pill('${J.i(row['held'])} ${fr ? 'pts retenus' : 'pts held'}', color: const Color(0xFF4F46E5)),
                    ],
                  ),
                  const SizedBox(height: 8),
                  Text(
                    '${fr ? 'Parrain :' : 'Inviter:'} ${J.s(inv['name'])} (${J.s(inv['email'])})',
                    style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink),
                  ),
                  const SizedBox(height: 2),
                  Text(
                    '${fr ? 'Ami :' : 'Friend:'} ${J.s(fri['name'])} (${J.s(fri['email'])})',
                    style: AppTypography.caption.copyWith(color: AppColors.textMuted),
                  ),
                  const SizedBox(height: 10),
                  Wrap(
                    spacing: 8,
                    runSpacing: 8,
                    children: [
                      AdminButton(
                        fr ? 'Approuver' : 'Approve',
                        icon: Icons.check,
                        onPressed: () => _approveReferral(refId),
                      ),
                      AdminButton(
                        fr ? 'Rejeter' : 'Reject',
                        icon: Icons.close,
                        primary: false,
                        danger: true,
                        onPressed: () => _rejectReferral(refId),
                      ),
                    ],
                  ),
                ],
              ),
            );
          }),
        ],
      ],
    );
  }

  Widget _buildRules(bool fr) {
    final p = _policy;
    if (p == null) return const AdminLoading();
    final isDirty = jsonEncode(p) != _savedPolicyJson || _noteCtrl.text.trim().isNotEmpty;
    final shop = J.map(p['shop']);
    final shopMode = J.s(shop['mode']).isEmpty ? 'auto' : J.s(shop['mode']);

    return AdminCard(
      title: fr ? 'Règles du programme de points' : 'Points Program Rules',
      icon: Icons.tune,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          SwitchListTile.adaptive(
            contentPadding: EdgeInsets.zero,
            title: Text(fr ? 'Programme de points actif' : 'Points & Referrals enabled', style: AppTypography.bodyMedium.copyWith(fontWeight: FontWeight.w700)),
            value: p['enabled'] == true,
            onChanged: (v) => setState(() => p['enabled'] = v),
          ),
          const SizedBox(height: 6),
          AdminSelect<String>(
            label: fr ? 'Boutique de récompenses' : 'Reward shop availability',
            value: shopMode,
            options: [
              FilterOption('auto', fr ? 'Auto (ouverte en mode Payant)' : 'Auto (open in Paid Plans mode)'),
              FilterOption('open', fr ? 'Toujours ouverte' : 'Always open'),
              FilterOption('closed', fr ? 'Fermée' : 'Closed'),
            ],
            onChanged: (v) {
              if (v == null) return;
              setState(() {
                final nextShop = Map<String, dynamic>.from(J.map(p['shop']));
                nextShop['mode'] = v;
                p['shop'] = nextShop;
              });
            },
          ),
          AdminGrid(
            minTileWidth: 145,
            maxColumns: 2,
            spacing: 10,
            children: [
              _numRuleField(fr ? 'Inscription ami' : 'Friend signup pts', _signupCtrl, (v) => _setNestedInt('invite', 'signup', v)),
              _numRuleField(fr ? '3 leçons terminées' : 'Friend 3 lessons pts', _lessonsCtrl, (v) => _setNestedInt('invite', 'lessons', v)),
              _numRuleField(fr ? '1er module réussi' : 'Friend first module pts', _moduleCtrl, (v) => _setNestedInt('invite', 'module', v)),
              _numRuleField(fr ? 'Bonus bienvenue ami' : 'Friend welcome pts', _welcomeCtrl, (v) => _setNestedInt('invite', 'welcome', v)),
              _numRuleField(fr ? 'Plafond perso / mois' : 'Self-learning monthly cap', _learningCapCtrl, (v) => _setNestedInt('learning', 'monthlyCap', v)),
              _numRuleField(fr ? 'Plafond parrainage / mois' : 'Invite monthly cap', _inviteCapCtrl, (v) => _setNestedInt('', 'inviteMonthlyCap', v)),
              _numRuleField(fr ? 'Délai sécurité (j)' : 'Safety hold (days)', _holdDaysCtrl, (v) => _setNestedInt('', 'holdDays', v)),
              _numRuleField(fr ? 'Délai paiement (j)' : 'Payment hold (days)', _payHoldCtrl, (v) => _setNestedInt('', 'paymentHoldDays', v)),
            ],
          ),
          _numRuleField(
            fr ? 'Expiration sans activité (mois, 0 = jamais)' : 'Inactive expiry (months, 0 = never)',
            _expiryCtrl,
            (v) => _setNestedInt('', 'expiryMonths', v),
          ),
          Padding(
            padding: const EdgeInsets.only(bottom: 12),
            child: TextFormField(
              controller: _noteCtrl,
              style: AppTypography.bodyMedium,
              decoration: adminInputDecoration(
                fr ? 'Note de version (optionnelle)' : 'Change note (optional)',
                hint: fr ? 'ex. Ajustement plafond mensuel' : 'e.g. Updated monthly caps',
              ),
              onChanged: (_) => setState(() {}),
            ),
          ),
          Align(
            alignment: Alignment.centerRight,
            child: AdminButton(
              fr ? 'Enregistrer les règles' : 'Save rules version',
              icon: Icons.save_outlined,
              busy: _savingPolicy,
              onPressed: isDirty ? _savePolicy : null,
            ),
          ),
        ],
      ),
    );
  }

  Widget _numRuleField(String label, TextEditingController controller, ValueChanged<String> onChanged) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 12),
      child: TextFormField(
        controller: controller,
        keyboardType: TextInputType.number,
        style: AppTypography.bodyMedium,
        decoration: adminInputDecoration(label),
        onChanged: onChanged,
      ),
    );
  }
}
