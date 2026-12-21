import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../core/api/api_client.dart';
import '../../../core/constants/app_colors.dart';
import '../../../core/constants/app_typography.dart';
import '../../../core/localization/translations.dart';
import '../common/admin_kit.dart';
import 'points_model.dart';
import 'online_courses_model.dart';

/// One person's points for administrators: balance, freeze, correction of
/// the balance, every line of the history (approve, release, cancel, take
/// back) and the friends invited (approve or reject the invitation).
///
/// Open it with `showAdminPanel(context, builder: (_) => PointsLearnerPanel(userId: id))`.
class PointsLearnerPanel extends ConsumerStatefulWidget {
  final int userId;

  /// Called after every change, so the screen behind can reload its figures.
  final VoidCallback? onChanged;

  const PointsLearnerPanel({super.key, required this.userId, this.onChanged});

  @override
  ConsumerState<PointsLearnerPanel> createState() => _PointsLearnerPanelState();
}

class _PointsLearnerPanelState extends ConsumerState<PointsLearnerPanel> {
  static const _pageSize = 15;

  late int _userId = widget.userId;

  /// The people opened before this one (an inviter, a friend), to come back.
  final List<int> _trail = [];

  Map<String, dynamic>? _d;
  bool _loading = true;
  String? _error;
  bool _busy = false;

  bool _remove = false;
  final _amountCtrl = TextEditingController();
  final _reasonCtrl = TextEditingController();

  String _tab = 'history';
  int _shownEntries = _pageSize;
  int _shownFriends = _pageSize;

  @override
  void initState() {
    super.initState();
    _load();
  }

  @override
  void dispose() {
    _amountCtrl.dispose();
    _reasonCtrl.dispose();
    super.dispose();
  }

  Future<void> _load() async {
    setState(() {
      _loading = _d == null;
      _error = null;
    });
    final asked = _userId;
    try {
      final res = await ref.read(apiClientProvider).get('/admin/learn-points/learners/$asked');
      if (!mounted || asked != _userId) return;
      setState(() {
        _d = J.map(res.data);
        _loading = false;
      });
    } catch (e) {
      if (!mounted || asked != _userId) return;
      setState(() {
        _error = apiErrorText(context, e);
        _loading = false;
      });
    }
  }

  /// Shows another person in the same panel (the inviter, a friend).
  void _open(int id, {bool back = false}) {
    if (id <= 0 || id == _userId) return;
    setState(() {
      if (!back) _trail.add(_userId);
      _userId = id;
      _d = null;
      _loading = true;
      _error = null;
      _remove = false;
      _tab = 'history';
      _shownEntries = _pageSize;
      _shownFriends = _pageSize;
    });
    _amountCtrl.clear();
    _reasonCtrl.clear();
    _load();
  }

  Future<void> _act(Future<void> Function() fn, String done) async {
    setState(() => _busy = true);
    try {
      await fn();
      if (!mounted) return;
      adminToast(context, done);
      await _load();
      widget.onChanged?.call();
    } catch (e) {
      if (mounted) adminToast(context, apiErrorText(context, e), error: true);
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  Future<void> _entryAction(int id, String action, String done, {String note = ''}) =>
      _act(() => ref.read(apiClientProvider).post('/admin/learn-points/entries/$id/$action', data: {'note': note}), done);

  Future<void> _adjust() async {
    final fr = context.isFrench;
    final pts = int.tryParse(_amountCtrl.text.trim()) ?? 0;
    final reason = _reasonCtrl.text.trim();
    if (pts <= 0 || pts > 100000) {
      adminToast(context, fr ? 'Indiquez un nombre de points, de 1 à 100 000.' : 'Enter a number of points, from 1 to 100,000.', error: true);
      return;
    }
    if (reason.length < 4) {
      adminToast(context, fr ? 'Écrivez un motif : l’apprenant le voit dans son historique.' : 'Write a reason: the learner sees it in their history.', error: true);
      return;
    }
    final delta = _remove ? -pts : pts;
    final shown = PointsText.signed(context, delta);
    await _act(
      () async {
        await ref.read(apiClientProvider).post('/admin/learn-points/learners/$_userId/adjust', data: {'points': delta, 'reason': reason});
        _amountCtrl.clear();
        _reasonCtrl.clear();
      },
      fr ? '$shown points enregistrés' : '$shown points saved',
    );
  }

  Future<void> _setFrozen(bool on) async {
    final fr = context.isFrench;
    if (!on) {
      await _act(
        () => ref.read(apiClientProvider).post('/admin/learn-points/learners/$_userId/freeze', data: {'frozen': false, 'reason': ''}),
        fr ? 'Points dégelés' : 'Points unfrozen',
      );
      return;
    }
    final answer = await askPointsNote(
      context,
      title: fr ? 'Geler les points de cette personne ?' : 'Freeze the points of this person?',
      message: fr
          ? 'La personne ne pourra plus échanger ses points ; elle continue d’en gagner.'
          : 'The person can no longer exchange points; new points still arrive.',
      confirmLabel: fr ? 'Geler' : 'Freeze',
      hint: fr ? 'Pourquoi (conservé dans l’historique)' : 'Why (kept in the history)',
      required: true,
    );
    if (answer == null || !mounted) return;
    await _act(
      () => ref.read(apiClientProvider).post('/admin/learn-points/learners/$_userId/freeze', data: {'frozen': true, 'reason': answer.note}),
      fr ? 'Points gelés' : 'Points frozen',
    );
  }

  Future<void> _cancelEntry(int id) async {
    final fr = context.isFrench;
    final answer = await askPointsNote(
      context,
      title: fr ? 'Annuler cette ligne ?' : 'Cancel this line?',
      confirmLabel: fr ? 'Annuler les points' : 'Cancel the points',
    );
    if (answer == null || !mounted) return;
    await _entryAction(id, 'cancel', fr ? 'Ligne annulée' : 'Cancelled', note: answer.note);
  }

  Future<void> _reverseEntry(int id, int delta) async {
    final fr = context.isFrench;
    final n = AdminFmt.number(context, delta);
    final answer = await askPointsNote(
      context,
      title: fr ? 'Reprendre $n points ?' : 'Take back $n points?',
      confirmLabel: fr ? 'Reprendre' : 'Take back',
    );
    if (answer == null || !mounted) return;
    await _entryAction(id, 'reverse', fr ? 'Points repris' : 'Taken back', note: answer.note);
  }

  Future<void> _rejectInvitation(int referralId) async {
    final fr = context.isFrench;
    final answer = await askPointsNote(
      context,
      title: fr ? 'Refuser cette invitation ?' : 'Reject this invitation?',
      message: fr
          ? 'Les points en attente sont annulés et ceux déjà comptés sont repris.'
          : 'Points on hold are cancelled, counted ones are taken back.',
      confirmLabel: fr ? 'Refuser' : 'Reject',
      required: true,
    );
    if (answer == null || !mounted) return;
    await _act(
      () => ref.read(apiClientProvider).post('/admin/learn-points/referrals/$referralId/reject', data: {'reason': answer.note, 'takeBack': true}),
      fr ? 'Invitation refusée' : 'Invitation rejected',
    );
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final d = _d;
    if (_loading && d == null) {
      return AdminPanel(title: fr ? 'Chargement…' : 'Loading…', children: const [AdminLoading()]);
    }
    if (d == null) {
      return AdminPanel(
        title: 'Points',
        children: [AdminError(message: _error ?? (fr ? 'Introuvable' : 'Not found'), onRetry: _load)],
      );
    }

    final u = J.map(d['user']);
    final wallet = J.map(d['wallet']);
    final totals = J.map(d['totals']);
    final entries = J.list(d, ['entries']);
    final friends = J.list(d, ['friends']);
    final name = J.s(u['name']).trim().isNotEmpty ? J.s(u['name']).trim() : J.s(u['email']);
    final balance = J.i(wallet['balance']);
    final frozen = wallet['frozen'] == true;
    final integrityOk = J.map(d['integrity'])['ok'] != false;
    final joined = J.date(u['created_at']);

    return AdminPanel(
      title: name,
      subtitle: '${J.s(u['email'])}${joined != null ? (fr ? ' · inscrit le ${AdminFmt.day(context, joined)}' : ' · joined ${AdminFmt.day(context, joined)}') : ''}',
      leading: InitialsAvatar(name, size: 44),
      children: [
        if (_trail.isNotEmpty)
          Align(
            alignment: Alignment.centerLeft,
            child: TextButton.icon(
              onPressed: () => _open(_trail.removeLast(), back: true),
              icon: const Icon(Icons.arrow_back, size: 17),
              label: Text(fr ? 'Revenir à la personne précédente' : 'Back to the previous person'),
              style: TextButton.styleFrom(foregroundColor: AppColors.adminAccent, minimumSize: const Size(0, 44)),
            ),
          ),
        AdminCard(
          padding: const EdgeInsets.all(14),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              Text(
                (fr ? 'Programme de points' : 'Points program').toUpperCase(),
                style: AppTypography.caption.copyWith(color: AppColors.textMuted, fontWeight: FontWeight.w800, letterSpacing: 0.8, fontSize: 11),
              ),
              const SizedBox(height: 4),
              Wrap(
                spacing: 8,
                runSpacing: 6,
                crossAxisAlignment: WrapCrossAlignment.center,
                children: [
                  Text(
                    balance < 0 ? '−${AdminFmt.number(context, balance.abs())}' : AdminFmt.number(context, balance),
                    style: AppTypography.headlineMedium.copyWith(fontWeight: FontWeight.w800, color: balance < 0 ? AppColors.bad : AppColors.ink),
                  ),
                  Text(fr ? 'points disponibles' : 'points available', style: AppTypography.bodySmall.copyWith(color: AppColors.textMuted)),
                  if (frozen) FitPill(fr ? 'Gelés' : 'Frozen', color: AppColors.bad, icon: Icons.lock_outline),
                  if (u['is_active'] == false) FitPill(fr ? 'Compte suspendu' : 'Suspended', color: AppColors.bad, solid: true),
                ],
              ),
              const SizedBox(height: 12),
              AdminGrid(
                minTileWidth: 130,
                maxColumns: 4,
                spacing: 10,
                children: [
                  PointsMiniStat(label: fr ? 'En attente' : 'On hold', value: AdminFmt.number(context, J.i(totals['pending']))),
                  PointsMiniStat(label: fr ? 'En vérification' : 'In review', value: AdminFmt.number(context, J.i(totals['review']))),
                  PointsMiniStat(label: fr ? 'Gagnés' : 'Earned', value: AdminFmt.number(context, J.i(totals['earned']))),
                  PointsMiniStat(
                    label: fr ? 'Échangés' : 'Exchanged',
                    value: AdminFmt.number(context, J.i(totals['spent'])),
                    sub: fr ? '${J.i(totals['days'])} jours' : '${J.i(totals['days'])} days',
                  ),
                ],
              ),
            ],
          ),
        ),
        if (!integrityOk) ...[
          const SizedBox(height: 10),
          PointsNotice.bad(
            title: fr ? 'Le solde et l’historique ne concordent pas' : 'Wallet and ledger differ',
            text: fr
                ? 'Le solde affiche ${AdminFmt.number(context, balance)}, mais les lignes comptées donnent ${AdminFmt.number(context, J.i(totals['ledger_balance']))}. Lancez le programme une fois (Vue d’ensemble → Lancer maintenant) ; si l’écart reste, contactez le développeur.'
                : 'The wallet shows ${AdminFmt.number(context, balance)} but the counted lines add up to ${AdminFmt.number(context, J.i(totals['ledger_balance']))}. Run the program once (Overview → Run now); if it stays, contact the developer.',
          ),
        ],
        if (frozen) ...[
          const SizedBox(height: 10),
          PointsNotice(
            icon: Icons.lock_outline,
            title: fr ? 'Points gelés' : 'Points frozen',
            text: '${J.s(wallet['frozenReason']).trim().isNotEmpty ? J.s(wallet['frozenReason']).trim() : (fr ? 'Aucun motif écrit' : 'No reason written')}'
                '${J.date(wallet['frozenAt']) != null ? (fr ? ' · depuis le ${AdminFmt.day(context, J.date(wallet['frozenAt']))}' : ' · since ${AdminFmt.day(context, J.date(wallet['frozenAt']))}') : ''}. '
                '${fr ? 'La personne ne peut pas échanger ses points ; elle continue d’en gagner.' : 'The person cannot exchange points; new points still arrive.'}',
          ),
        ],
        PanelSection(fr ? 'Lien d’invitation' : 'Invitation link'),
        AdminCard(padding: const EdgeInsets.all(14), child: _buildInvitation(d, friends, fr)),
        PanelSection(fr ? 'Gel des points' : 'Freeze'),
        AdminCard(
          padding: const EdgeInsets.fromLTRB(14, 6, 8, 6),
          child: Row(
            children: [
              Expanded(
                child: Text(
                  frozen
                      ? (fr ? 'Les échanges sont bloqués.' : 'Exchanges are blocked.')
                      : (fr ? 'Bloquez les échanges le temps de vérifier ce compte.' : 'Block exchanges while you check this account.'),
                  style: AppTypography.bodySmall.copyWith(color: AppColors.textMuted, height: 1.4),
                ),
              ),
              const SizedBox(width: 8),
              SizedBox(
                height: 48,
                child: Switch.adaptive(
                  key: const Key('points-freeze'),
                  value: frozen,
                  activeTrackColor: AppColors.bad,
                  onChanged: _busy ? null : _setFrozen,
                ),
              ),
            ],
          ),
        ),
        PanelSection(fr ? 'Corriger le solde' : 'Adjust the balance'),
        AdminCard(padding: const EdgeInsets.all(14), child: _buildAdjust(fr)),
        const SizedBox(height: 18),
        AdminFilterChips<String>(
          selected: _tab,
          options: [
            FilterOption('history', fr ? 'Historique' : 'History', count: entries.length),
            FilterOption('friends', fr ? 'Amis invités' : 'Friends invited', count: friends.length),
          ],
          onSelected: (v) => setState(() => _tab = v),
        ),
        const SizedBox(height: 10),
        if (_tab == 'history') ..._buildHistory(entries, fr) else ..._buildFriends(friends, fr),
      ],
    );
  }

  Widget _buildInvitation(Map<String, dynamic> d, List<Map<String, dynamic>> friends, bool fr) {
    final code = d['code'] is Map ? J.map(d['code']) : null;
    final by = d['invitedBy'] is Map ? J.map(d['invitedBy']) : null;
    final learning = friends.where((f) => J.map(f['steps'])['lessons'] != null && J.s(f['status']) != 'rejected').length;
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        if (code == null)
          Text(
            fr ? 'Pas encore de lien (il est créé quand la personne ouvre son tableau de bord).' : 'No link yet (created when the person opens their dashboard).',
            style: AppTypography.bodySmall.copyWith(color: AppColors.textMuted, height: 1.4),
          )
        else ...[
          Row(
            children: [
              Expanded(
                child: SelectableText(
                  J.s(code['code']),
                  style: AppTypography.titleSmall.copyWith(fontWeight: FontWeight.w800, color: AppColors.ink, letterSpacing: 0.6),
                ),
              ),
              IconButton(
                tooltip: fr ? 'Copier le code' : 'Copy the code',
                constraints: const BoxConstraints(minWidth: 44, minHeight: 44),
                icon: const Icon(Icons.copy_outlined, size: 18, color: AppColors.textMuted),
                onPressed: () {
                  Clipboard.setData(ClipboardData(text: J.s(code['code'])));
                  adminToast(context, fr ? 'Code copié' : 'Code copied');
                },
              ),
            ],
          ),
          Text(
            fr
                ? '${AdminFmt.number(context, J.i(code['clicks']))} visite${J.i(code['clicks']) > 1 ? 's' : ''} · ${friends.length} inscrit${friends.length > 1 ? 's' : ''} · $learning ${learning > 1 ? 'apprennent' : 'apprend'}'
                : '${AdminFmt.number(context, J.i(code['clicks']))} visit${J.i(code['clicks']) == 1 ? '' : 's'} · ${friends.length} joined · $learning learning',
            style: AppTypography.caption.copyWith(color: AppColors.textMuted),
          ),
        ],
        if (by != null) ...[
          const SizedBox(height: 8),
          const Divider(height: 1, color: AppColors.borderSoft),
          InkWell(
            onTap: () => _open(J.i(by['userId'])),
            borderRadius: BorderRadius.circular(8),
            child: ConstrainedBox(
              constraints: const BoxConstraints(minHeight: 48),
              child: Row(
                children: [
                  Expanded(
                    child: Column(
                      mainAxisAlignment: MainAxisAlignment.center,
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          '${fr ? 'Invité par' : 'Invited by'} ${J.s(by['name']).trim().isNotEmpty ? J.s(by['name']).trim() : J.s(by['email'])}',
                          style: AppTypography.bodySmall.copyWith(color: AppColors.adminAccent, fontWeight: FontWeight.w700),
                        ),
                        Text(
                          '${J.s(by['email'])} · ${PointsText.referral(J.s(by['status']), fr)}',
                          style: AppTypography.caption.copyWith(color: AppColors.textMuted),
                        ),
                      ],
                    ),
                  ),
                  const Icon(Icons.chevron_right, size: 20, color: AppColors.textSubtle),
                ],
              ),
            ),
          ),
          if (J.s(by['flag']).isNotEmpty && by['reviewed'] != true)
            Align(
              alignment: Alignment.centerLeft,
              child: FitPill(PointsText.flag(J.s(by['flag']), fr), color: const Color(0xFFEA580C), icon: Icons.flag_outlined),
            ),
        ],
      ],
    );
  }

  Widget _buildAdjust(bool fr) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        AdminFilterChips<bool>(
          selected: _remove,
          options: [
            FilterOption(false, fr ? 'Ajouter' : 'Add'),
            FilterOption(true, fr ? 'Retirer' : 'Remove'),
          ],
          onSelected: (v) => setState(() => _remove = v),
        ),
        const SizedBox(height: 12),
        TextField(
          key: const Key('points-adjust-amount'),
          controller: _amountCtrl,
          keyboardType: TextInputType.number,
          inputFormatters: [FilteringTextInputFormatter.digitsOnly, LengthLimitingTextInputFormatter(6)],
          style: AppTypography.bodyMedium,
          decoration: adminInputDecoration('Points', hint: fr ? 'de 1 à 100 000' : '1 to 100,000'),
        ),
        const SizedBox(height: 12),
        TextField(
          key: const Key('points-adjust-reason'),
          controller: _reasonCtrl,
          maxLength: 200,
          style: AppTypography.bodyMedium,
          decoration: adminInputDecoration(fr ? 'Motif (l’apprenant le voit)' : 'Reason (the learner sees it)'),
        ),
        Align(
          alignment: Alignment.centerLeft,
          child: AdminButton(
            fr ? 'Enregistrer' : 'Save',
            key: const Key('points-adjust-save'),
            icon: _remove ? Icons.remove : Icons.add,
            danger: _remove,
            busy: _busy,
            onPressed: _adjust,
          ),
        ),
        const SizedBox(height: 8),
        Text(
          fr
              ? 'Compté tout de suite. Un retrait peut rendre le solde négatif : la personne le regagne alors en premier.'
              : 'Counted at once. A removal can make the balance negative; the person then earns it back first.',
          style: AppTypography.caption.copyWith(color: AppColors.textMuted, height: 1.4),
        ),
      ],
    );
  }

  List<Widget> _buildHistory(List<Map<String, dynamic>> entries, bool fr) {
    if (entries.isEmpty) {
      return [
        AdminCard(child: AdminEmpty(icon: Icons.stars_outlined, title: fr ? 'Pas encore de points' : 'No points yet')),
      ];
    }
    final shown = entries.take(_shownEntries).toList();
    return [
      AdminCard(
        padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 4),
        child: Column(
          children: [
            for (var i = 0; i < shown.length; i++) ...[
              if (i > 0) const Divider(height: 1, color: AppColors.borderSoft),
              _buildEntry(shown[i], fr),
            ],
          ],
        ),
      ),
      if (entries.length > shown.length) ...[
        const SizedBox(height: 10),
        Center(
          child: AdminButton(
            fr ? 'Afficher plus (${entries.length - shown.length})' : 'Show more (${entries.length - shown.length})',
            primary: false,
            onPressed: () => setState(() => _shownEntries += _pageSize),
          ),
        ),
      ],
    ];
  }

  Widget _buildEntry(Map<String, dynamic> e, bool fr) {
    final id = J.i(e['id']);
    final delta = J.i(e['delta']);
    final kind = J.s(e['kind']);
    final status = J.s(e['status']);
    final days = J.i(e['days']);
    final friend = e['friend'] is Map ? J.map(e['friend']) : null;
    final friendName = friend == null ? '' : (J.s(friend['name']).trim().isNotEmpty ? J.s(friend['name']).trim() : J.s(friend['email']));
    final note = J.s(e['note']).trim();
    final by = J.s(e['by']).trim();
    final availableAt = J.date(e['availableAt']);
    final details = [
      if (friendName.isNotEmpty) friendName,
      if (note.isNotEmpty) note,
      if (by.isNotEmpty) fr ? 'par $by' : 'by $by',
    ].join(' · ');
    final canTakeBack = status == 'available' && delta > 0 && !const ['redeem', 'reversal', 'expiry'].contains(kind);
    final hasActions = status == 'review' || status == 'pending' || canTakeBack;

    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 10),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Expanded(
                child: Text(
                  '${PointsText.kind(kind, fr)}${days > 0 ? (fr ? ' · $days jours' : ' · $days days') : ''}',
                  style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink),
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
            ],
          ),
          if (details.isNotEmpty)
            Padding(
              padding: const EdgeInsets.only(top: 2),
              child: Text(details, style: AppTypography.caption.copyWith(color: AppColors.text, height: 1.35)),
            ),
          const SizedBox(height: 6),
          Wrap(
            spacing: 8,
            runSpacing: 4,
            crossAxisAlignment: WrapCrossAlignment.center,
            children: [
              FitPill(PointsText.status(status, fr), color: PointsText.statusColor(status)),
              Text(
                '${AdminFmt.day(context, J.date(e['createdAt']))}'
                '${status == 'pending' ? (availableAt != null ? (fr ? ' · jusqu’au ${AdminFmt.day(context, availableAt)}' : ' · until ${AdminFmt.day(context, availableAt)}') : (fr ? ' · attend les leçons de l’ami' : ' · waits for lessons')) : ''}',
                style: AppTypography.caption.copyWith(color: AppColors.textMuted),
              ),
            ],
          ),
          if (hasActions) ...[
            const SizedBox(height: 8),
            Wrap(
              spacing: 8,
              runSpacing: 8,
              children: [
                if (status == 'review')
                  Tooltip(
                    message: fr ? 'Faire confiance à cette ligne : elle reprend son attente normale' : 'Trust this line: it continues its normal hold',
                    child: AdminButton(
                      fr ? 'Valider' : 'Approve',
                      icon: Icons.check,
                      primary: false,
                      onPressed: _busy ? null : () => _entryAction(id, 'approve', fr ? 'Ligne validée' : 'Approved'),
                    ),
                  ),
                if (status == 'pending')
                  Tooltip(
                    message: availableAt != null ? (fr ? 'Mettre fin à l’attente maintenant' : 'End the hold now') : (fr ? 'Compter maintenant, sans attendre' : 'Count it now, without waiting'),
                    child: AdminButton(
                      fr ? 'Compter maintenant' : 'Release',
                      primary: false,
                      onPressed: _busy ? null : () => _entryAction(id, 'release', fr ? 'Points comptés' : 'Released'),
                    ),
                  ),
                if (status == 'pending' || status == 'review')
                  AdminButton(
                    fr ? 'Annuler' : 'Cancel',
                    icon: Icons.block,
                    primary: false,
                    danger: true,
                    onPressed: _busy ? null : () => _cancelEntry(id),
                  ),
                if (canTakeBack)
                  AdminButton(
                    fr ? 'Reprendre' : 'Take back',
                    primary: false,
                    danger: true,
                    onPressed: _busy ? null : () => _reverseEntry(id, delta),
                  ),
              ],
            ),
          ],
        ],
      ),
    );
  }

  List<Widget> _buildFriends(List<Map<String, dynamic>> friends, bool fr) {
    if (friends.isEmpty) {
      return [
        AdminCard(child: AdminEmpty(icon: Icons.group_add_outlined, title: fr ? 'Aucun ami invité pour le moment' : 'No friend invited yet')),
      ];
    }
    final shown = friends.take(_shownFriends).toList();
    return [
      AdminCard(
        padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 4),
        child: Column(
          children: [
            for (var i = 0; i < shown.length; i++) ...[
              if (i > 0) const Divider(height: 1, color: AppColors.borderSoft),
              _buildFriend(shown[i], fr),
            ],
          ],
        ),
      ),
      if (friends.length > shown.length) ...[
        const SizedBox(height: 10),
        Center(
          child: AdminButton(
            fr ? 'Afficher plus (${friends.length - shown.length})' : 'Show more (${friends.length - shown.length})',
            primary: false,
            onPressed: () => setState(() => _shownFriends += _pageSize),
          ),
        ),
      ],
    ];
  }

  Widget _buildFriend(Map<String, dynamic> f, bool fr) {
    final referralId = J.i(f['referralId']);
    final status = J.s(f['status']);
    final flag = J.s(f['flag']);
    final reviewed = f['reviewed'] == true;
    final steps = J.map(f['steps']);
    final name = J.s(f['name']).trim().isNotEmpty ? J.s(f['name']).trim() : J.s(f['email']);
    final note = J.s(f['note']).trim();

    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 6),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          InkWell(
            onTap: () => _open(J.i(f['userId'])),
            borderRadius: BorderRadius.circular(8),
            child: ConstrainedBox(
              constraints: const BoxConstraints(minHeight: 48),
              child: Row(
                children: [
                  Expanded(
                    child: Column(
                      mainAxisAlignment: MainAxisAlignment.center,
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(name, style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700, color: AppColors.adminAccent)),
                        Text(
                          '${J.s(f['email'])}${f['active'] == false ? (fr ? ' · suspendu' : ' · suspended') : ''} · ${AdminFmt.day(context, J.date(f['createdAt']))}',
                          style: AppTypography.caption.copyWith(color: AppColors.textMuted),
                        ),
                      ],
                    ),
                  ),
                  const SizedBox(width: 8),
                  Text(
                    PointsText.signed(context, J.i(f['points'])),
                    style: AppTypography.bodyMedium.copyWith(fontWeight: FontWeight.w800, color: AppColors.ink),
                  ),
                  const Icon(Icons.chevron_right, size: 20, color: AppColors.textSubtle),
                ],
              ),
            ),
          ),
          const SizedBox(height: 4),
          Wrap(
            spacing: 6,
            runSpacing: 6,
            children: [
              for (final k in PointsText.steps)
                Tooltip(
                  message: steps[k] != null
                      ? '${PointsText.step(k, fr)} · ${AdminFmt.day(context, J.date(steps[k]))}'
                      : (fr ? '${PointsText.step(k, fr)} : pas encore' : '${PointsText.step(k, fr)}: not yet'),
                  child: FitPill(
                    PointsText.step(k, fr),
                    color: steps[k] != null ? AppColors.good : AppColors.textSubtle,
                    icon: steps[k] != null ? Icons.check : null,
                  ),
                ),
            ],
          ),
          const SizedBox(height: 6),
          Wrap(
            spacing: 6,
            runSpacing: 6,
            children: [
              FitPill(PointsText.referral(status, fr), color: PointsText.referralColor(status)),
              if (flag.isNotEmpty && !reviewed && status != 'rejected') FitPill(PointsText.flag(flag, fr), color: const Color(0xFFEA580C), icon: Icons.flag_outlined),
              if (flag.isNotEmpty && reviewed) FitPill(fr ? 'Vérifiée' : 'Reviewed', color: AppColors.textMuted),
            ],
          ),
          if (status == 'rejected') ...[
            if (note.isNotEmpty)
              Padding(
                padding: const EdgeInsets.only(top: 6),
                child: Text(note, style: AppTypography.caption.copyWith(color: AppColors.textMuted, height: 1.35)),
              ),
          ] else ...[
            const SizedBox(height: 8),
            Wrap(
              spacing: 8,
              runSpacing: 8,
              children: [
                if (flag.isNotEmpty && !reviewed)
                  AdminButton(
                    fr ? 'Valider' : 'Approve',
                    icon: Icons.check,
                    primary: false,
                    onPressed: _busy
                        ? null
                        : () => _act(
                              () => ref.read(apiClientProvider).post('/admin/learn-points/referrals/$referralId/approve', data: {}),
                              fr ? 'Invitation validée' : 'Invitation approved',
                            ),
                  ),
                AdminButton(
                  fr ? 'Refuser' : 'Reject',
                  primary: false,
                  danger: true,
                  onPressed: _busy ? null : () => _rejectInvitation(referralId),
                ),
              ],
            ),
          ],
          const SizedBox(height: 4),
        ],
      ),
    );
  }
}
