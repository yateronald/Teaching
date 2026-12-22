import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:url_launcher/url_launcher.dart';
import '../../../core/api/api_client.dart';
import '../../../core/constants/app_colors.dart';
import '../../../core/constants/app_typography.dart';
import '../../../core/localization/translations.dart';
import '../common/admin_kit.dart';
import 'help_words.dart';
import 'offers/offers_model.dart' show OfferWords;
import 'online_courses_model.dart';
import 'points_learner_panel.dart';

/// Shared form for activating or changing a Standard / Exam Simulator / Premium license
/// (used inside [LearnerDetailPanel] and the Company plan modal).
class GrantPlanForm extends StatefulWidget {
  final String initialTier;
  final DateTime? initialEnd;
  final bool defaultNoEnd;
  final bool allowExam;
  final bool busy;
  final String? submitLabel;
  final Future<void> Function(
    String tier,
    String? endsAtIso,
    String reason,
    int? eeCredits,
    int? eoCredits,
  ) onSubmit;

  const GrantPlanForm({
    super.key,
    this.initialTier = 'premium',
    this.initialEnd,
    this.defaultNoEnd = false,
    this.allowExam = true,
    required this.busy,
    this.submitLabel,
    required this.onSubmit,
  });

  @override
  State<GrantPlanForm> createState() => _GrantPlanFormState();
}

class _GrantPlanFormState extends State<GrantPlanForm> {
  late String _tier = _normalizeInitialTier();
  late DateTime? _end = widget.initialEnd ?? _addMonths(DateTime.now(), 1);
  late bool _noEnd = widget.defaultNoEnd;
  final _reason = TextEditingController();
  late final _eeCtrl = TextEditingController(text: _defaultCreditsFor(_tier));
  late final _eoCtrl = TextEditingController(text: _defaultCreditsFor(_tier));

  String _normalizeInitialTier() {
    if (widget.initialTier == 'standard') return 'standard';
    if (widget.initialTier == 'exam' && widget.allowExam) return 'exam';
    return 'premium';
  }

  static String _defaultCreditsFor(String tier) => tier == 'exam' ? '15' : (tier == 'premium' ? '30' : '0');

  static DateTime _addMonths(DateTime d, int months) {
    final targetMonth = d.month + months;
    final y = d.year + ((targetMonth - 1) ~/ 12);
    final m = ((targetMonth - 1) % 12) + 1;
    final maxDay = DateTime(y, m + 1, 0).day;
    return DateTime(y, m, d.day.clamp(1, maxDay), 23, 59, 59);
  }

  @override
  void dispose() {
    _reason.dispose();
    _eeCtrl.dispose();
    _eoCtrl.dispose();
    super.dispose();
  }

  void _pickPreset(int months) {
    setState(() {
      _noEnd = false;
      _end = _addMonths(DateTime.now(), months);
    });
  }

  Future<void> _pickDate() async {
    final now = DateTime.now();
    final minDate = DateTime(now.year, now.month, now.day).add(const Duration(days: 1));
    final initial = _end != null && !_end!.isBefore(minDate) ? _end! : minDate.add(const Duration(days: 29));
    final picked = await showDatePicker(
      context: context,
      initialDate: initial,
      firstDate: minDate,
      lastDate: DateTime(now.year + 10, now.month, now.day),
    );
    if (picked == null || !mounted) return;
    setState(() {
      _noEnd = false;
      _end = DateTime(picked.year, picked.month, picked.day, 23, 59, 59);
    });
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final buttonText = widget.submitLabel ??
        switch (_tier) {
          'standard' => fr ? 'Activer Standard' : 'Activate Standard',
          'exam' => fr ? 'Activer Simulateur' : 'Activate Exam Pass',
          _ => fr ? 'Activer Premium' : 'Activate Premium',
        };
    final hasCredits = _tier == 'exam' || _tier == 'premium';

    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        SegmentedButton<String>(
          showSelectedIcon: false,
          selected: {_tier},
          onSelectionChanged: widget.busy
              ? null
              : (v) => setState(() {
                    _tier = v.first;
                    final def = _defaultCreditsFor(_tier);
                    _eeCtrl.text = def;
                    _eoCtrl.text = def;
                  }),
          segments: [
            ButtonSegment(
              value: 'standard',
              label: Text(fr ? 'Standard' : 'Standard', overflow: TextOverflow.ellipsis),
            ),
            if (widget.allowExam)
              ButtonSegment(
                value: 'exam',
                label: Text(fr ? 'Simulateur' : 'Exam Only', overflow: TextOverflow.ellipsis),
              ),
            const ButtonSegment(
              value: 'premium',
              label: Text('Premium', overflow: TextOverflow.ellipsis),
            ),
          ],
        ),
        const SizedBox(height: 10),
        Wrap(
          spacing: 8,
          runSpacing: 6,
          children: [
            _presetChip(fr ? '+1 mois' : '+1 month', () => _pickPreset(1)),
            _presetChip(fr ? '+3 mois' : '+3 months', () => _pickPreset(3)),
            _presetChip(fr ? '+6 mois' : '+6 months', () => _pickPreset(6)),
            _presetChip(fr ? '+1 an' : '+1 year', () => _pickPreset(12)),
            _presetChip(fr ? 'Sans fin' : 'No end date', () => setState(() => _noEnd = true), selected: _noEnd),
          ],
        ),
        const SizedBox(height: 10),
        Row(
          children: [
            Expanded(
              child: InkWell(
                onTap: widget.busy || _noEnd ? null : _pickDate,
                borderRadius: BorderRadius.circular(10),
                child: InputDecorator(
                  decoration: adminInputDecoration(fr ? 'Date de fin' : 'End date'),
                  child: Row(
                    children: [
                      const Icon(Icons.event_outlined, size: 17, color: AppColors.textMuted),
                      const SizedBox(width: 8),
                      Expanded(
                        child: Text(
                          _noEnd ? (fr ? 'Illimité / Sans fin' : 'Lifetime / No end') : AdminFmt.day(context, _end),
                          style: AppTypography.bodyMedium.copyWith(color: _noEnd ? AppColors.textMuted : AppColors.ink),
                          overflow: TextOverflow.ellipsis,
                        ),
                      ),
                    ],
                  ),
                ),
              ),
            ),
            const SizedBox(width: 8),
            InkWell(
              onTap: widget.busy ? null : () => setState(() => _noEnd = !_noEnd),
              borderRadius: BorderRadius.circular(8),
              child: Padding(
                padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 6),
                child: Row(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    Checkbox(
                      value: _noEnd,
                      onChanged: widget.busy ? null : (v) => setState(() => _noEnd = v == true),
                      visualDensity: VisualDensity.compact,
                    ),
                    Text(fr ? 'Illimité' : 'No end', style: AppTypography.caption.copyWith(fontWeight: FontWeight.w600)),
                  ],
                ),
              ),
            ),
          ],
        ),
        const SizedBox(height: 12),
        if (hasCredits && widget.allowExam) ...[
          Row(
            children: [
              Expanded(
                child: AdminField(
                  label: _tier == 'exam'
                      ? (fr ? 'Crédits EE (total)' : 'EE credits (upfront)')
                      : (fr ? 'Crédits EE / mois' : 'EE credits / mo'),
                  controller: _eeCtrl,
                  keyboardType: TextInputType.number,
                ),
              ),
              const SizedBox(width: 10),
              Expanded(
                child: AdminField(
                  label: _tier == 'exam'
                      ? (fr ? 'Crédits EO (total)' : 'EO credits (upfront)')
                      : (fr ? 'Crédits EO / mois' : 'EO credits / mo'),
                  controller: _eoCtrl,
                  keyboardType: TextInputType.number,
                ),
              ),
            ],
          ),
          Text(
            _tier == 'exam'
                ? (fr
                    ? 'Simulateur seul : crédits ajoutés en totalité dès l’activation.'
                    : 'Exam Simulator Only: total credits unlocked immediately.')
                : (fr
                    ? 'Premium : cycle 1 versé immédiatement, puis renouvellement tous les 30 jours.'
                    : 'Premium: Cycle 1 unlocked immediately, renewing every 30 days.'),
            style: AppTypography.caption.copyWith(color: AppColors.textMuted),
          ),
          const SizedBox(height: 10),
        ],
        AdminField(
          label: fr ? 'Motif (optionnel)' : 'Reason (optional)',
          controller: _reason,
          hint: fr ? 'ex. virement bancaire, bourse' : 'e.g. bank transfer, scholarship',
        ),
        AdminButton(
          buttonText,
          icon: _tier == 'premium'
              ? Icons.workspace_premium_outlined
              : _tier == 'exam'
                  ? Icons.assignment_turned_in_outlined
                  : Icons.layers_outlined,
          busy: widget.busy,
          onPressed: (!_noEnd && _end == null)
              ? null
              : () => widget.onSubmit(
                    _tier,
                    _noEnd ? null : _end!.toUtc().toIso8601String(),
                    _reason.text.trim(),
                    hasCredits ? int.tryParse(_eeCtrl.text.trim()) : null,
                    hasCredits ? int.tryParse(_eoCtrl.text.trim()) : null,
                  ),
        ),
      ],
    );
  }

  Widget _presetChip(String label, VoidCallback onTap, {bool selected = false}) => ActionChip(
        label: Text(label, style: AppTypography.caption.copyWith(fontWeight: FontWeight.w700, color: selected ? AppColors.adminAccent : AppColors.text)),
        backgroundColor: selected ? AppColors.adminAccentBg : AppColors.surfaceSoft,
        side: BorderSide(color: selected ? AppColors.adminAccent : AppColors.border),
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(18)),
        visualDensity: VisualDensity.compact,
        onPressed: widget.busy ? null : onTap,
      );
}

/// Detail panel for a single website learner or portal account: profile,
/// quick email/WhatsApp contact, current access, plan activation/revocation,
/// portal access, account suspension, and access history timeline.
class LearnerDetailPanel extends ConsumerStatefulWidget {
  final int userId;
  final VoidCallback onChanged;

  const LearnerDetailPanel({super.key, required this.userId, required this.onChanged});

  @override
  ConsumerState<LearnerDetailPanel> createState() => _LearnerDetailPanelState();
}

class _LearnerDetailPanelState extends ConsumerState<LearnerDetailPanel> {
  LearnerDetail? _d;
  bool _loading = true;
  String? _error;
  bool _busy = false;

  /// Points and invitations of this learner (null until read).
  Map<String, dynamic>? _points;

  @override
  void initState() {
    super.initState();
    _load();
  }

  /// The four figures of the "Points & invitations" card. Never blocks the panel.
  Future<void> _loadPoints() async {
    try {
      final res = await ref.read(apiClientProvider).get(
        '/admin/learn-points/summary',
        queryParameters: {'ids': '${widget.userId}'},
      );
      if (!mounted) return;
      final people = J.map(J.map(res.data)['people']);
      setState(() => _points = J.map(people['${widget.userId}']));
    } catch (_) {
      // The card says the figures could not be read; the rest of the panel stays.
      if (mounted) setState(() => _points = const {'failed': true});
    }
  }

  Future<void> _load() async {
    setState(() {
      _loading = _d == null;
      _error = null;
    });
    try {
      final res = await ref.read(apiClientProvider).get('/admin/learners/${widget.userId}');
      if (!mounted) return;
      final detail = LearnerDetail.fromJson(J.map(res.data));
      setState(() {
        _d = detail;
        _loading = false;
      });
      if (detail.role == 'learner') _loadPoints();
    } catch (e) {
      if (!mounted) return;
      setState(() {
        _error = apiErrorText(context, e);
        _loading = false;
      });
    }
  }

  Future<void> _act(Future<void> Function() fn, String done) async {
    setState(() => _busy = true);
    try {
      await fn();
      if (!mounted) return;
      adminToast(context, done);
      await _load();
      widget.onChanged();
    } catch (e) {
      if (mounted) adminToast(context, apiErrorText(context, e), error: true);
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  /// Makes a website learner a student of the school, or a former learner a
  /// learner again, after the administrator confirmed.
  Future<void> _switchStudent(LearnerDetail d, bool on) async {
    final fr = context.isFrench;
    final s = d.student;
    if (s == null || _busy) return;
    final first = d.firstName.trim().isNotEmpty ? d.firstName.trim() : d.fullName;
    final noPassword = !s.hasPassword;
    final String title, message, confirm;
    if (on) {
      title = fr ? 'Donner l’accès étudiant à $first ?' : 'Give $first student access?';
      message = (fr
              ? '$first garde son compte, ses cours et son forfait, et reçoit en plus la plateforme étudiant : cours en groupe, réunions et devoirs. Un e-mail le lui annonce.'
              : '$first keeps the account, courses and plan, and also gets the student platform: classes, meetings and homework. An email tells them.') +
          (noPassword
              ? (fr
                  ? '\n\nCe compte n’a pas de mot de passe (connexion Google) : l’e-mail explique comment en créer un avec « Mot de passe oublié ? ».'
                  : '\n\nThis account has no password (Google sign-in): the email explains how to create one with “Forgot password?”.')
              : '');
      confirm = fr ? 'Donner l’accès' : 'Give access';
    } else {
      title = fr ? 'Retirer l’accès étudiant ?' : 'Turn off student access?';
      message = (fr
              ? '$first repasse au statut d’apprenant du site : ses sessions sur la plateforme étudiant se ferment tout de suite. Ses cours et son forfait restent.'
              : '$first becomes a website learner again: their student platform sessions end at once. Courses and plan stay.') +
          (s.batches > 0
              ? (fr
                  ? '\n\nCe compte est inscrit dans ${s.batches} promotion${s.batches > 1 ? 's' : ''} et n’y aura plus accès.'
                  : '\n\nThis account is in ${s.batches} batch${s.batches > 1 ? 'es' : ''} and will lose access to ${s.batches > 1 ? 'them' : 'it'}.')
              : '');
      confirm = fr ? 'Retirer l’accès' : 'Turn off';
    }
    final ok = await confirmAdmin(context, title: title, message: message, confirmLabel: confirm, danger: !on);
    if (!ok || !mounted) return;
    setState(() => _busy = true);
    try {
      final res = await ref.read(apiClientProvider).put('/admin/learners/${d.id}/student', data: {'student': on});
      if (!mounted) return;
      final body = J.map(res.data);
      final ended = J.i(body['ended']);
      final String done;
      if (body['unchanged'] == true) {
        done = on ? (fr ? 'Ce compte était déjà étudiant.' : 'This account was already a student.') : (fr ? 'Ce compte était déjà apprenant.' : 'This account was already a learner.');
      } else if (on) {
        done = noPassword
            ? (fr ? 'Accès étudiant donné. L’e-mail explique comment créer un mot de passe.' : 'Student access on. The email explains how to create a password.')
            : (fr ? 'Accès étudiant donné : un e-mail a été envoyé.' : 'Student access on: an email was sent.');
      } else {
        done = ended > 0
            ? (fr ? 'Accès étudiant retiré. Sessions fermées : $ended.' : 'Student access turned off. Sessions ended: $ended.')
            : (fr ? 'Accès étudiant retiré.' : 'Student access turned off.');
      }
      adminToast(context, done);
      await _load();
      widget.onChanged();
    } catch (e) {
      if (!mounted) return;
      adminToast(context, _studentRefusal(e, fr), error: true);
      // The server knows better: show what it says now.
      if (HelpWords.code(e).isNotEmpty) await _load();
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  String _studentRefusal(Object e, bool fr) {
    switch (HelpWords.code(e)) {
      case 'COMPANY_ACCOUNT':
        return fr ? 'Compte d’entreprise : son accès est géré par l’entreprise.' : 'Company account: its access is managed by the company.';
      case 'NOT_A_LEARNER':
        return fr ? 'Seul un apprenant du site peut devenir étudiant ici.' : 'Only a website learner can be made a student here.';
      case 'SCHOOL_STUDENT':
        return fr ? 'Cet étudiant a été créé par l’école : modifiez son compte depuis Utilisateurs.' : 'This student was created by the school: change the account from Users.';
      case 'SUSPENDED':
        return fr ? 'Ce compte est suspendu : réactivez-le d’abord.' : 'This account is suspended: restore it first.';
      case 'NOT_READY':
        return fr
            ? 'La mise à jour de la base de données qui permet ce passage n’a pas encore été appliquée sur ce serveur.'
            : 'The database update that allows this has not been applied on this server yet.';
      case 'CHANGED':
        return fr ? 'Ce compte vient de changer. Rechargez et réessayez.' : 'This account changed meanwhile. Reload and try again.';
    }
    return apiErrorText(context, e);
  }

  Future<void> _launch(Uri uri) async {
    if (!await launchUrl(uri, mode: LaunchMode.externalApplication) && mounted) {
      adminToast(context, context.isFrench ? "Impossible d'ouvrir ce lien." : 'Could not open this link.', error: true);
    }
  }

  /// Why the plan is Premium, and what is left when the first of the two plans ends.
  /// The free trial of a new account: what it opens, its dates, and the way to end it.
  Widget _trialLine(LearnerDetail d, bool fr) {
    final t = d.trial!;
    final running = d.trialRunning;
    final ce = J.i(t['ce']), co = J.i(t['co']), ee = J.i(t['ee']), eo = J.i(t['eo']);
    final parts = [
      fr ? 'tous les cours' : 'every course',
      if (ce > 0 || co > 0) OfferWords.series(ce, co, fr),
      if (ee > 0) fr ? '$ee crédit${ee > 1 ? 's' : ''} IA à l’écrit' : '$ee writing AI credit${ee == 1 ? '' : 's'}',
      if (eo > 0) fr ? '$eo crédit${eo > 1 ? 's' : ''} IA à l’oral' : '$eo speaking AI credit${eo == 1 ? '' : 's'}',
    ].join(', ');
    final beside = running && d.accessPlan != 'trial';
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        const SizedBox(height: 10),
        const Divider(height: 1, color: AppColors.borderSoft),
        Row(
          children: [
            Expanded(
              child: Padding(
                padding: const EdgeInsets.only(top: 10),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      '${running ? (fr ? 'Essai gratuit' : 'Free trial') : (fr ? 'Essai gratuit, terminé' : 'Free trial, ended')}${fr ? ' : ' : ': '}${OfferWords.days(J.i(t['days']), fr)}, $parts',
                      style: AppTypography.bodySmall.copyWith(color: AppColors.ink, fontWeight: FontWeight.w600, height: 1.4),
                    ),
                    Text(
                      '${fr ? 'Du' : 'From'} ${AdminFmt.day(context, J.date(t['starts_at']))} ${fr ? 'au' : 'to'} ${AdminFmt.day(context, J.date(t['until']))}'
                      '${beside ? (fr ? ', à côté de la formule' : ', beside the plan') : ''}',
                      style: AppTypography.caption.copyWith(color: AppColors.textMuted),
                    ),
                  ],
                ),
              ),
            ),
            if (running)
              TextButton(
                onPressed: _busy
                    ? null
                    : () async {
                        final ok = await confirmAdmin(
                          context,
                          title: fr ? 'Terminer cet essai gratuit maintenant ?' : 'End this free trial now?',
                          message: fr
                              ? 'Ce qu’il ouvrait se ferme tout de suite et les crédits IA restants sont repris. La personne ne reçoit pas d’e-mail.'
                              : 'What it opened closes at once and the unused AI credits are taken back. They are not emailed.',
                          confirmLabel: fr ? 'Terminer l’essai' : 'End the trial',
                        );
                        if (!ok || !mounted) return;
                        await _act(
                          () => ref.read(apiClientProvider).post('/admin/learners/${d.id}/trial/end', data: const <String, dynamic>{}),
                          fr ? 'Essai gratuit terminé' : 'Free trial ended',
                        );
                      },
                child: Text(fr ? 'Terminer' : 'End', style: AppTypography.bodySmall.copyWith(color: AppColors.adminAccent, fontWeight: FontWeight.w700)),
              ),
          ],
        ),
      ],
    );
  }

  String _combinedNote(BuildContext context, LearnerDetail d, bool fr) {
    final after = switch (d.planAfter) {
      'exam' => fr ? 'Simulateur d’examen' : 'Exam Simulator',
      'standard' => 'Standard',
      'premium' => fr ? 'Premium (cours)' : 'Premium (courses)',
      _ => fr ? 'Gratuit' : 'Free',
    };
    final why = fr
        ? 'Premium, car l’apprenant détient les cours et un forfait Simulateur d’examen séparé.'
        : 'Premium because the learner holds the courses and a separate Exam Simulator plan.';
    if (d.planUntil == null || d.planAfter.isEmpty) return why;
    return fr
        ? '$why À partir du ${AdminFmt.day(context, d.planUntil)}, le forfait sera : $after.'
        : '$why From ${AdminFmt.day(context, d.planUntil)} the plan is $after.';
  }

  /// One person's points, on top of this panel.
  void _openPoints(LearnerDetail d) {
    showAdminPanel<void>(
      context,
      builder: (_) => PointsLearnerPanel(
        userId: d.id,
        onChanged: () {
          if (mounted) _loadPoints();
          widget.onChanged();
        },
      ),
    );
  }

  Widget _buildPointsCard(LearnerDetail d, bool fr) {
    final pts = _points;
    final failed = pts != null && pts['failed'] == true;
    final balance = J.i(pts?['balance']);
    final frozen = pts?['frozen'] == true;
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        if (pts == null)
          Text(fr ? 'Chargement…' : 'Loading…', style: AppTypography.bodySmall.copyWith(color: AppColors.textSubtle))
        else if (failed)
          Text(
            fr ? 'Les points n’ont pas pu être lus.' : 'The points could not be read.',
            style: AppTypography.bodySmall.copyWith(color: AppColors.textMuted),
          )
        else
          AdminGrid(
            minTileWidth: 130,
            maxColumns: 2,
            spacing: 10,
            children: [
              _MetaMiniBox(
                label: fr ? 'Solde' : 'Balance',
                value: '${AdminFmt.number(context, balance)} pts${frozen ? (fr ? ' · gelés' : ' · frozen') : ''}',
                valueColor: balance < 0 ? AppColors.bad : null,
              ),
              _MetaMiniBox(
                label: fr ? 'En attente' : 'On hold',
                value: '${AdminFmt.number(context, J.i(pts['pending']))} pts',
              ),
              _MetaMiniBox(label: fr ? 'Amis invités' : 'Friends invited', value: '${J.i(pts['invited'])}'),
              _MetaMiniBox(label: fr ? 'Amis qui apprennent' : 'Friends learning', value: '${J.i(pts['learning'])}'),
            ],
          ),
        const SizedBox(height: 12),
        Align(
          alignment: Alignment.centerLeft,
          child: AdminButton(
            fr ? 'Ouvrir les points' : 'Open points',
            key: const Key('learner-open-points'),
            icon: Icons.stars_outlined,
            primary: false,
            onPressed: () => _openPoints(d),
          ),
        ),
      ],
    );
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    if (_loading) {
      return AdminPanel(
        title: fr ? 'Chargement…' : 'Loading…',
        children: const [AdminLoading()],
      );
    }
    if (_error != null || _d == null) {
      return AdminPanel(
        title: fr ? 'Compte' : 'Account',
        children: [AdminError(message: _error ?? (fr ? 'Introuvable' : 'Not found'), onRetry: _load)],
      );
    }

    final d = _d!;
    final isPortal = d.role != 'learner';
    final openReq = d.requests.where((r) => r.status == 'open').firstOrNull;
    final hasDirectActiveLicense = d.licenses.any((l) => l.active && !l.viaCompany);
    final waDigits = OnlineFmt.whatsappDigits(d.whatsapp);

    return AdminPanel(
      title: d.fullName,
      subtitle: d.email,
      leading: InitialsAvatar(d.fullName, size: 44, color: OnlineFmt.roleColor(d.role)),
      children: [
        Wrap(
          spacing: 6,
          runSpacing: 6,
          children: [
            FitPill(OnlineFmt.roleLabel(d.role, fr), color: OnlineFmt.roleColor(d.role)),
            FitPill(d.emailVerified ? (fr ? 'Vérifié' : 'Verified') : (fr ? 'Non vérifié' : 'Unverified'), color: d.emailVerified ? AppColors.good : AppColors.textMuted),
            if (d.googleLinked) const FitPill('Google', color: Color(0xFF2563EB)),
            if (!d.isActive) FitPill(fr ? 'Suspendu' : 'Suspended', color: AppColors.bad, solid: true),
          ],
        ),
        const SizedBox(height: 12),
        Wrap(
          spacing: 8,
          runSpacing: 8,
          children: [
            AdminButton(
              fr ? 'Copier e-mail' : 'Copy email',
              icon: Icons.copy_outlined,
              primary: false,
              onPressed: () {
                Clipboard.setData(ClipboardData(text: d.email));
                adminToast(context, fr ? 'E-mail copié' : 'Email copied');
              },
            ),
            AdminButton(
              'E-mail',
              icon: Icons.mail_outline,
              primary: false,
              onPressed: () => _launch(Uri(scheme: 'mailto', path: d.email)),
            ),
            if (waDigits.length >= 7)
              OutlinedButton.icon(
                onPressed: () => _launch(Uri.parse('https://wa.me/$waDigits')),
                icon: const Icon(Icons.chat_outlined, size: 17),
                label: Text(d.whatsapp),
                style: OutlinedButton.styleFrom(
                  foregroundColor: const Color(0xFF15803D),
                  backgroundColor: const Color(0xFFF0FDF4),
                  side: const BorderSide(color: Color(0xFFBBF7D0)),
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
                  padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
                  minimumSize: const Size(0, 44),
                  textStyle: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700),
                ),
              ),
          ],
        ),
        const SizedBox(height: 14),
        AdminGrid(
          minTileWidth: 145,
          maxColumns: 2,
          spacing: 10,
          children: [
            _MetaMiniBox(
              label: fr ? 'Niveau de français' : 'French level',
              value: d.frenchLevel.isNotEmpty ? OnlineFmt.levelLabel(d.frenchLevel, fr) : (fr ? 'Non défini' : 'Not set'),
            ),
            _MetaMiniBox(
              label: fr ? 'Inscription' : 'Joined',
              value: AdminFmt.day(context, d.createdAt),
            ),
            _MetaMiniBox(
              label: fr ? 'Appareils connectés' : 'Signed-in devices',
              value: fr ? '${d.devices} actif${d.devices > 1 ? 's' : ''}' : '${d.devices} active device${d.devices == 1 ? '' : 's'}',
            ),
            _MetaMiniBox(
              label: fr ? 'Activité 30 jours' : '30-day activity',
              value: fr ? '${d.lessonsOpened30d} chargements' : '${d.lessonsOpened30d} protected loads',
            ),
          ],
        ),
        if (d.goal.isNotEmpty) ...[
          PanelSection(fr ? 'Son objectif, avec ses propres mots' : 'Goal, in the learner’s words'),
          AdminCard(
            padding: const EdgeInsets.all(14),
            child: SelectableText(
              d.goal,
              style: AppTypography.bodyMedium.copyWith(color: AppColors.text, height: 1.5),
            ),
          ),
        ],
        if (d.orgName.isNotEmpty || d.country.isNotEmpty || d.lang.isNotEmpty) ...[
          PanelSection(fr ? 'Profil' : 'Profile context'),
          AdminCard(
            padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 6),
            child: Column(
              children: [
                if (d.orgName.isNotEmpty) InfoRow(icon: Icons.apartment_outlined, label: fr ? 'Entreprise' : 'Company', value: d.orgName),
                if (d.country.isNotEmpty) InfoRow(icon: Icons.public, label: fr ? 'Pays' : 'Country', value: d.country),
                if (d.lang.isNotEmpty) InfoRow(icon: Icons.translate, label: fr ? 'Langue' : 'Interface', value: d.lang.toUpperCase()),
                InfoRow(
                  icon: Icons.mark_email_read_outlined,
                  label: fr ? 'Leçon de français quotidienne par e-mail' : 'Daily French lesson email',
                  value: d.marketingOptIn ? (fr ? 'Abonné' : 'Opted in') : (fr ? 'Non' : 'No'),
                ),
              ],
            ),
          ),
        ],
        PanelSection(fr ? 'Accès actuel au site' : 'Current website access'),
        AdminCard(
          padding: const EdgeInsets.all(14),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              if (d.accessPlan == 'trial') ...[
                Wrap(
                  spacing: 8,
                  runSpacing: 6,
                  crossAxisAlignment: WrapCrossAlignment.center,
                  children: [
                    FitPill(OnlineFmt.tierLabel('trial', fr), color: OnlineFmt.tierColor('trial'), solid: true),
                    Text(
                      fr ? 'Actif jusqu’au ${AdminFmt.day(context, J.date(d.trial?['until']))}' : 'Active until ${AdminFmt.day(context, J.date(d.trial?['until']))}',
                      style: AppTypography.caption.copyWith(color: AppColors.textMuted),
                    ),
                  ],
                ),
              ] else if (d.accessLevel == 'premium' || d.accessPlan == 'exam' || d.hasExamAccess) ...[
                Wrap(
                  spacing: 8,
                  runSpacing: 6,
                  crossAxisAlignment: WrapCrossAlignment.center,
                  children: [
                    FitPill(
                      OnlineFmt.tierLabel(d.accessPlan == 'free' || d.accessPlan == 'visitor' ? d.accessTier : d.accessPlan, fr),
                      color: OnlineFmt.tierColor(d.accessPlan == 'free' || d.accessPlan == 'visitor' ? d.accessTier : d.accessPlan),
                      icon: d.accessPlan == 'standard'
                          ? Icons.layers_outlined
                          : d.accessPlan == 'exam'
                              ? Icons.assignment_turned_in_outlined
                              : Icons.workspace_premium,
                      solid: true,
                    ),
                    Text(
                      (d.accessCombined
                              ? (d.coursesUntil != null
                                  ? (fr
                                      ? 'Cours : actifs jusqu’au ${AdminFmt.day(context, d.coursesUntil)}'
                                      : 'Courses: active until ${AdminFmt.day(context, d.coursesUntil)}')
                                  : (fr ? 'Cours : sans date de fin' : 'Courses: no end date'))
                              : (d.accessUntil ?? d.examUntil) != null
                                  ? (fr
                                      ? 'Actif jusqu’au ${AdminFmt.day(context, d.accessUntil ?? d.examUntil)}'
                                      : 'Active until ${AdminFmt.day(context, d.accessUntil ?? d.examUntil)}')
                                  : (fr ? 'Sans date de fin' : 'No end date')) +
                          ((d.accessCombined ? d.coursesVia : d.accessVia) == 'company' ? (fr ? ' (via entreprise)' : ' (via company)') : ''),
                      style: AppTypography.caption.copyWith(color: AppColors.textMuted),
                    ),
                  ],
                ),
                if (d.accessCombined) ...[
                  const SizedBox(height: 8),
                  Text(
                    _combinedNote(context, d, fr),
                    style: AppTypography.caption.copyWith(color: AppColors.textMuted, height: 1.45),
                  ),
                ],
                if ((d.accessPlan == 'standard' || d.accessCombined) && d.hasExamAccess) ...[
                  const SizedBox(height: 8),
                  Wrap(
                    spacing: 8,
                    runSpacing: 6,
                    crossAxisAlignment: WrapCrossAlignment.center,
                    children: [
                      FitPill(
                        fr ? 'Portail Simulateur d’examen' : 'Exam Simulator Portal',
                        color: const Color(0xFF0F766E),
                        icon: Icons.assignment_turned_in_outlined,
                      ),
                      Text(
                        d.examUntil != null
                            ? (fr ? 'Actif jusqu’au ${AdminFmt.day(context, d.examUntil)}' : 'Active until ${AdminFmt.day(context, d.examUntil)}')
                            : (fr ? 'Sans date de fin' : 'No end date'),
                        style: AppTypography.caption.copyWith(color: AppColors.textMuted),
                      ),
                    ],
                  ),
                ],
                if (d.accessPlan == 'exam') ...[
                  const SizedBox(height: 6),
                  Text(
                    fr
                        ? 'Accès portail Simulateur uniquement (les cours payants du site nécessitent Standard ou Premium).'
                        : 'Exam Simulator Portal access only (paid website courses require Standard or Premium).',
                    style: AppTypography.caption.copyWith(color: const Color(0xFF0F766E), fontWeight: FontWeight.w600),
                  ),
                ],
              ] else if (d.accessWebsite) ...[
                Wrap(
                  spacing: 8,
                  runSpacing: 6,
                  crossAxisAlignment: WrapCrossAlignment.center,
                  children: [
                    FitPill(fr ? 'Compte gratuit' : 'Free account', color: AppColors.good),
                    Text(
                      fr ? 'Accès Module 1 (A1–C2)' : 'Starter Module 1 access across A1–C2 paths',
                      style: AppTypography.caption.copyWith(color: AppColors.textMuted),
                    ),
                  ],
                ),
              ] else ...[
                Wrap(
                  spacing: 8,
                  runSpacing: 6,
                  crossAxisAlignment: WrapCrossAlignment.center,
                  children: [
                    FitPill(fr ? 'Site désactivé' : 'Website off', color: AppColors.textMuted),
                    Text(
                      fr ? 'Portail étudiant / entreprise uniquement' : 'Student / company portal only',
                      style: AppTypography.caption.copyWith(color: AppColors.textMuted),
                    ),
                  ],
                ),
              ],
              if (d.trial != null) _trialLine(d, fr),
              for (final s in d.examSeries) ...[
                const SizedBox(height: 10),
                const Divider(height: 1, color: AppColors.borderSoft),
                Row(
                  children: [
                    Expanded(
                      child: Padding(
                        padding: const EdgeInsets.only(top: 10),
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(
                              '${fr ? 'Séries d’examen offertes : ' : 'Exam series offered: '}${OfferWords.series(J.i(s['ce']), J.i(s['co']), fr)}',
                              style: AppTypography.bodySmall.copyWith(color: AppColors.ink, fontWeight: FontWeight.w600),
                            ),
                            Text(
                              '${J.s(s['name'])}, ${fr ? 'jusqu’au' : 'until'} ${AdminFmt.day(context, J.date(s['ends_at']))}',
                              style: AppTypography.caption.copyWith(color: AppColors.textMuted),
                            ),
                          ],
                        ),
                      ),
                    ),
                    TextButton(
                      onPressed: _busy
                          ? null
                          : () async {
                              final ok = await confirmAdmin(
                                context,
                                title: fr ? 'Fermer ces séries maintenant ?' : 'Close these series now?',
                                message: fr ? 'Les résultats restent enregistrés.' : 'The results stay saved.',
                                confirmLabel: fr ? 'Fermer les séries' : 'Close the series',
                              );
                              if (!ok || !mounted) return;
                              await _act(
                                () => ref.read(apiClientProvider).post('/admin/offers/gifts/${J.i(s['gift_id'])}/people/${d.id}/end-series', data: const <String, dynamic>{}),
                                fr ? 'Séries fermées' : 'Series closed',
                              );
                            },
                      child: Text(fr ? 'Fermer' : 'Close', style: AppTypography.bodySmall.copyWith(color: AppColors.adminAccent, fontWeight: FontWeight.w700)),
                    ),
                  ],
                ),
              ],
              if (openReq != null) ...[
                const SizedBox(height: 12),
                Container(
                  padding: const EdgeInsets.all(12),
                  decoration: BoxDecoration(
                    color: AppColors.warnBg,
                    borderRadius: BorderRadius.circular(10),
                    border: Border.all(color: AppColors.warnBorder),
                  ),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        fr ? 'Demande envoyée le ${AdminFmt.day(context, openReq.createdAt)}' : 'Requested access on ${AdminFmt.day(context, openReq.createdAt)}',
                        style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700, color: const Color(0xFF92400E)),
                      ),
                      if (openReq.message.isNotEmpty) ...[
                        const SizedBox(height: 4),
                        Text('“${openReq.message}”', style: AppTypography.bodySmall.copyWith(color: const Color(0xFF78350F))),
                      ],
                      const SizedBox(height: 8),
                      AdminButton(
                        fr ? 'Classer la demande' : 'Dismiss request',
                        primary: false,
                        busy: _busy,
                        onPressed: () => _act(
                          () => ref.read(apiClientProvider).post('/admin/learners/requests/${openReq.id}/dismiss', data: {}),
                          fr ? 'Demande classée' : 'Request dismissed',
                        ),
                      ),
                    ],
                  ),
                ),
              ],
            ],
          ),
        ),
        if (d.student != null && (d.role == 'learner' || d.role == 'student')) ...[
          PanelSection(fr ? 'Plateforme étudiant' : 'Student platform'),
          AdminCard(
            padding: const EdgeInsets.all(14),
            child: _StudentAccessCard(detail: d, busy: _busy, onSwitch: (on) => _switchStudent(d, on)),
          ),
        ],
        if (d.aiCreditsEe != null || d.creditSchedule != null) ...[
          PanelSection(fr ? 'Crédits IA & renouvellement' : 'AI Credits & Drip Schedule'),
          AdminCard(
            padding: const EdgeInsets.all(14),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                if (d.aiCreditsEe != null || d.aiCreditsEo != null)
                  Wrap(
                    spacing: 8,
                    runSpacing: 6,
                    children: [
                      FitPill('EE: ${d.aiCreditsEe ?? 0}', color: const Color(0xFF4F46E5)),
                      FitPill('EO: ${d.aiCreditsEo ?? 0}', color: const Color(0xFF0F766E)),
                    ],
                  ),
                if (d.creditSchedule != null) ...[
                  const SizedBox(height: 8),
                  Text(
                    d.creditSchedule!.grantMode == 'monthly_drip'
                        ? (fr
                            ? 'Renouvellement mensuel (${d.creditSchedule!.cyclesGranted}/${d.creditSchedule!.totalCycles} cycles · +${d.creditSchedule!.monthlyEe} EE / +${d.creditSchedule!.monthlyEo} EO)'
                            : 'Monthly drip (${d.creditSchedule!.cyclesGranted}/${d.creditSchedule!.totalCycles} cycles · +${d.creditSchedule!.monthlyEe} EE / +${d.creditSchedule!.monthlyEo} EO per cycle)')
                        : (fr
                            ? 'Attribution immédiate (${d.creditSchedule!.monthlyEe} EE / ${d.creditSchedule!.monthlyEo} EO)'
                            : 'Upfront credit allocation (${d.creditSchedule!.monthlyEe} EE / ${d.creditSchedule!.monthlyEo} EO)'),
                    style: AppTypography.caption.copyWith(color: AppColors.text, fontWeight: FontWeight.w600),
                  ),
                  if (d.creditSchedule!.nextRenewalAt != null) ...[
                    const SizedBox(height: 4),
                    Text(
                      fr
                          ? 'Prochain versement le ${AdminFmt.day(context, d.creditSchedule!.nextRenewalAt)}'
                          : 'Next credit drop: ${AdminFmt.day(context, d.creditSchedule!.nextRenewalAt)}',
                      style: AppTypography.caption.copyWith(color: AppColors.textMuted),
                    ),
                  ],
                ],
              ],
            ),
          ),
        ],
        PanelSection(fr ? 'Portail Simulateur & Crédits IA' : 'Exam Simulator Portal & AI Credits'),
        AdminCard(
          padding: const EdgeInsets.all(14),
          child: _ManualExamAccessCard(
            key: ValueKey('exam-${d.id}-${d.examUntil?.millisecondsSinceEpoch ?? 0}-${d.hasExamAccess}-${d.aiCreditsEe ?? 0}-${d.aiCreditsEo ?? 0}'),
            detail: d,
            busy: _busy,
            onGrant: (endsAtIso, creditMode, eeCredits, eoCredits, reason) => _act(
              () => ref.read(apiClientProvider).post('/admin/learners/${d.id}/exam-access', data: {
                'ends_at': endsAtIso,
                'credit_mode': creditMode,
                'ee_credits': eeCredits,
                'eo_credits': eoCredits,
                'reason': reason,
              }),
              fr ? 'Accès Simulateur & crédits enregistrés' : 'Exam Simulator Portal & credits updated',
            ),
            onRevoke: () async {
              final ok = await confirmAdmin(
                context,
                title: fr ? 'Désactiver le Simulateur d’examen ?' : 'Disable standalone Exam Simulator access?',
                message: fr
                    ? 'Met fin à l’accès manuel/Simulateur seul sans toucher aux cours Standard ou Premium.'
                    : 'Ends their manual/exam-only pass right now. Any Standard or Premium courses stay untouched.',
                confirmLabel: fr ? 'Désactiver' : 'Disable Exam Access',
              );
              if (!ok || !mounted) return;
              await _act(
                () => ref.read(apiClientProvider).post('/admin/learners/${d.id}/exam-access/revoke', data: {
                  'reason': 'Exam access revoked by administrator',
                }),
                fr ? 'Accès Simulateur désactivé' : 'Exam Portal access disabled',
              );
            },
          ),
        ),
        PanelSection(fr ? 'Activer ou changer le forfait' : 'Activate or change plan license'),
        AdminCard(
          padding: const EdgeInsets.all(14),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              GrantPlanForm(
                initialTier: d.accessPlan == 'standard' || d.accessPlan == 'exam' ? d.accessPlan : 'premium',
                busy: _busy,
                onSubmit: (tier, endsAtIso, reason, eeCredits, eoCredits) => _act(
                  () => ref.read(apiClientProvider).post('/admin/learners/${d.id}/premium', data: {
                    'tier': tier,
                    'ends_at': endsAtIso,
                    'reason': reason,
                    'ee_credits': ?eeCredits,
                    'eo_credits': ?eoCredits,
                  }),
                  switch (tier) {
                    'standard' => fr ? 'Standard activé' : 'Standard activated',
                    'exam' => fr ? 'Simulateur activé' : 'Exam Simulator activated',
                    _ => fr ? 'Premium activé' : 'Premium activated',
                  },
                ),
              ),
              if (hasDirectActiveLicense) ...[
                const SizedBox(height: 10),
                AdminButton(
                  fr ? 'Mettre fin au forfait actif' : 'End active plan now',
                  icon: Icons.block,
                  primary: false,
                  danger: true,
                  busy: _busy,
                  onPressed: () async {
                    final ok = await confirmAdmin(
                      context,
                      title: fr ? 'Terminer ce forfait maintenant ?' : 'End this person’s active plan now?',
                      message: fr ? 'L’accès payant prend fin immédiatement.' : 'Paid website access will end immediately.',
                      confirmLabel: fr ? 'Mettre fin' : 'End Plan',
                    );
                    if (!ok || !mounted) return;
                    await _act(
                      () => ref.read(apiClientProvider).post('/admin/learners/${d.id}/premium/revoke', data: {
                        'reason': 'Ended by an administrator',
                      }),
                      fr ? 'Forfait terminé' : 'Plan ended',
                    );
                  },
                ),
              ],
            ],
          ),
        ),
        if (isPortal) ...[
          PanelSection(fr ? 'Accès site du portail' : 'Portal website access'),
          AdminCard(
            padding: const EdgeInsets.all(14),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  fr
                      ? 'Détermine si ce compte étudiant/entreprise peut se connecter sur le site.${d.orgName.isNotEmpty ? ' Défaut entreprise : ${d.orgLearnAccess}.' : ''}'
                      : 'Controls whether this student or company account can also sign in on the website.${d.orgName.isNotEmpty ? ' Company default: “${d.orgLearnAccess}”.' : ''}',
                  style: AppTypography.caption.copyWith(color: AppColors.textMuted),
                ),
                const SizedBox(height: 12),
                AdminSelect<String>(
                  label: fr ? 'Accès site web' : 'Website access',
                  value: d.learnAccess,
                  options: [
                    FilterOption('off', fr ? 'Désactivé (portail uniquement)' : 'Off (portal only)'),
                    FilterOption('free', fr ? 'Compte gratuit (Module 1)' : 'Free website account (Module 1 starter paths)'),
                  ],
                  onChanged: (v) {
                    if (v == null || v == d.learnAccess || _busy) return;
                    _act(
                      () => ref.read(apiClientProvider).put('/admin/learners/${d.id}/website', data: {'learn_access': v}),
                      fr ? 'Accès site enregistré' : 'Website access saved',
                    );
                  },
                ),
              ],
            ),
          ),
        ],
        if (d.role == 'learner') ...[
          PanelSection(fr ? 'Points et invitations' : 'Points & invitations'),
          AdminCard(
            padding: const EdgeInsets.all(14),
            child: _buildPointsCard(d, fr),
          ),
        ],
        if (d.role == 'learner') ...[
          PanelSection(fr ? 'Statut du compte' : 'Account status'),
          AdminCard(
            padding: const EdgeInsets.all(14),
            child: Row(
              children: [
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        d.isActive ? (fr ? 'Compte actif' : 'Account active') : (fr ? 'Compte suspendu' : 'Account suspended'),
                        style: AppTypography.bodyMedium.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink),
                      ),
                      const SizedBox(height: 2),
                      Text(
                        d.isActive ? (fr ? 'Connexion autorisée.' : 'Allowed to sign in.') : (fr ? 'Accès bloqué.' : 'Currently blocked from signing in.'),
                        style: AppTypography.caption.copyWith(color: AppColors.textMuted),
                      ),
                    ],
                  ),
                ),
                const SizedBox(width: 10),
                AdminButton(
                  d.isActive ? (fr ? 'Suspendre' : 'Suspend') : (fr ? 'Réactiver' : 'Restore'),
                  primary: !d.isActive,
                  danger: d.isActive,
                  busy: _busy,
                  onPressed: () async {
                    final ok = await confirmAdmin(
                      context,
                      title: d.isActive ? (fr ? 'Suspendre ce compte ?' : 'Suspend this account?') : (fr ? 'Réactiver ce compte ?' : 'Restore this account?'),
                      message: d.isActive ? (fr ? 'Les sessions web ouvertes seront fermées.' : 'They are signed out at once.') : (fr ? 'Le compte pourra se reconnecter.' : 'They will be allowed to sign in again.'),
                      confirmLabel: d.isActive ? (fr ? 'Suspendre' : 'Suspend') : (fr ? 'Réactiver' : 'Restore'),
                      danger: d.isActive,
                    );
                    if (!ok || !mounted) return;
                    await _act(
                      () => ref.read(apiClientProvider).put('/admin/learners/${d.id}/active', data: {'is_active': !d.isActive}),
                      d.isActive ? (fr ? 'Compte suspendu' : 'Account suspended') : (fr ? 'Compte réactivé' : 'Account restored'),
                    );
                  },
                ),
              ],
            ),
          ),
        ],
        PanelSection(fr ? 'Historique d’activité' : 'Activity history'),
        AdminCard(
          padding: const EdgeInsets.all(14),
          child: d.history.isEmpty
              ? Text(fr ? 'Aucun événement enregistré.' : 'No events recorded yet.', style: AppTypography.bodySmall.copyWith(color: AppColors.textMuted))
              : Column(
                  children: [
                    for (var i = 0; i < d.history.length; i++) ...[
                      if (i > 0) const Divider(height: 16, color: AppColors.borderSoft),
                      _HistoryRow(item: d.history[i]),
                    ],
                  ],
                ),
        ),
      ],
    );
  }
}

/// "Student access": a website learner made a student of the school (same
/// account, plus the student platform), or back. A student the school
/// created, or a company account, is not changed here: the card says why.
class _StudentAccessCard extends StatelessWidget {
  final LearnerDetail detail;
  final bool busy;
  final ValueChanged<bool> onSwitch;

  const _StudentAccessCard({required this.detail, required this.busy, required this.onSwitch});

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final s = detail.student!;
    final caption = AppTypography.caption.copyWith(color: AppColors.textMuted, height: 1.4);
    if (!s.ready) {
      return Text(
        fr
            ? 'La mise à jour de la base de données qui permet de faire d’un apprenant un étudiant n’a pas encore été appliquée sur ce serveur.'
            : 'The database update that lets a learner become a student has not been applied on this server yet.',
        style: caption,
      );
    }
    final String? why = s.canSwitch
        ? null
        : detail.orgId != null
            ? (fr ? 'Compte d’entreprise : son accès est géré par l’entreprise.' : 'Company account: its access is managed by the company.')
            : s.isStudent && !s.formerLearner
                ? (fr ? 'Étudiant créé par l’école : son compte se modifie depuis Utilisateurs.' : 'Student created by the school: change this account from Users.')
                : null;
    final suspended = !detail.isActive && !s.isStudent;
    final by = s.becameStudentBy;
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(fr ? 'Accès étudiant' : 'Student access', style: AppTypography.bodyMedium.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink)),
                  const SizedBox(height: 2),
                  Text(
                    fr
                        ? 'Même compte, avec en plus la plateforme étudiant : cours en groupe, réunions, devoirs.'
                        : 'Same account, plus the student platform: classes, meetings, homework.',
                    style: caption,
                  ),
                ],
              ),
            ),
            if (s.canSwitch) ...[
              const SizedBox(width: 8),
              Switch.adaptive(
                key: const Key('learner-student-switch'),
                value: s.isStudent,
                activeTrackColor: AppColors.adminAccent,
                onChanged: busy || suspended ? null : onSwitch,
              ),
            ],
          ],
        ),
        if (s.isStudent && s.formerLearner) ...[
          const SizedBox(height: 8),
          Text(
            fr
                ? 'Activé le ${AdminFmt.day(context, s.becameStudentAt)}${by.isNotEmpty ? ' par $by' : ''}'
                : 'Turned on ${AdminFmt.day(context, s.becameStudentAt)}${by.isNotEmpty ? ' by $by' : ''}',
            style: AppTypography.caption.copyWith(color: AppColors.text, fontWeight: FontWeight.w600),
          ),
        ],
        if (why != null) ...[
          const SizedBox(height: 8),
          Text(why, style: AppTypography.caption.copyWith(color: AppColors.text, fontWeight: FontWeight.w600, height: 1.4)),
        ],
        if (suspended && s.canSwitch) ...[
          const SizedBox(height: 8),
          Text(
            fr ? 'Compte suspendu : réactivez-le avant de donner l’accès étudiant.' : 'Account suspended: restore it before giving student access.',
            style: AppTypography.caption.copyWith(color: AppColors.bad, fontWeight: FontWeight.w600),
          ),
        ],
        if (!s.hasPassword && (s.canSwitch || s.isStudent)) ...[
          const SizedBox(height: 10),
          Container(
            padding: const EdgeInsets.all(12),
            decoration: BoxDecoration(
              color: AppColors.warnBg,
              borderRadius: BorderRadius.circular(10),
              border: Border.all(color: AppColors.warnBorder),
            ),
            child: Text(
              fr
                  ? 'Ce compte se connecte avec Google et n’a pas de mot de passe. Pour ouvrir la plateforme étudiant, il faudra en créer un avec « Mot de passe oublié ? » : l’e-mail envoyé l’explique.'
                  : 'This account signs in with Google and has no password. To open the student platform, a password must be created with “Forgot password?”: the email sent explains how.',
              style: AppTypography.caption.copyWith(color: const Color(0xFF78350F), height: 1.4),
            ),
          ),
        ],
      ],
    );
  }
}

class _MetaMiniBox extends StatelessWidget {
  final String label;
  final String value;
  final Color? valueColor;
  const _MetaMiniBox({required this.label, required this.value, this.valueColor});

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: AppColors.pureWhite,
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: AppColors.border),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(label, style: AppTypography.caption.copyWith(color: AppColors.textMuted, fontWeight: FontWeight.w600)),
          const SizedBox(height: 3),
          Text(value, style: AppTypography.bodyMedium.copyWith(color: valueColor ?? AppColors.ink, fontWeight: FontWeight.w700), maxLines: 1, overflow: TextOverflow.ellipsis),
        ],
      ),
    );
  }
}

class _HistoryRow extends StatelessWidget {
  final LearnerHistoryItem item;
  const _HistoryRow({required this.item});

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final reason = J.s(item.detail['reason']);
    final hasEnds = item.detail.containsKey('ends_at') && item.action == 'premium_granted';
    final endsAt = J.date(item.detail['ends_at']);
    return Row(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Container(
          margin: const EdgeInsets.only(top: 5),
          width: 8,
          height: 8,
          decoration: const BoxDecoration(color: AppColors.adminAccent, shape: BoxShape.circle),
        ),
        const SizedBox(width: 10),
        Expanded(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                item.action == 'student_access' && J.s(item.detail['value']).isNotEmpty
                    ? (J.s(item.detail['value']) == 'on'
                        ? (fr ? 'Accès étudiant donné' : 'Student access given')
                        : (fr ? 'Accès étudiant retiré' : 'Student access turned off'))
                    : OnlineFmt.actionLabel(item.action, fr),
                style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink),
              ),
              Text(
                '${AdminFmt.dateTime(context, item.createdAt)}${item.actorName.isNotEmpty ? ' · ${item.actorName}' : ''}',
                style: AppTypography.caption.copyWith(color: AppColors.textMuted),
              ),
                if (reason.isNotEmpty)
                Padding(
                  padding: const EdgeInsets.only(top: 2),
                  child: Text(reason, style: AppTypography.caption.copyWith(color: AppColors.text)),
                ),
              if (hasEnds)
                Padding(
                  padding: const EdgeInsets.only(top: 2),
                  child: Text(
                    endsAt == null ? (fr ? 'Sans date de fin' : 'No end date') : (fr ? 'Jusqu’au ${AdminFmt.day(context, endsAt)}' : 'Until ${AdminFmt.day(context, endsAt)}'),
                    style: AppTypography.caption.copyWith(color: AppColors.textSubtle),
                  ),
                ),
            ],
          ),
        ),
      ],
    );
  }
}

class _ManualExamAccessCard extends StatefulWidget {
  final LearnerDetail detail;
  final bool busy;
  final Future<void> Function(
    String? endsAtIso,
    String creditMode,
    int eeCredits,
    int eoCredits,
    String reason,
  ) onGrant;
  final Future<void> Function() onRevoke;

  const _ManualExamAccessCard({
    super.key,
    required this.detail,
    required this.busy,
    required this.onGrant,
    required this.onRevoke,
  });

  @override
  State<_ManualExamAccessCard> createState() => _ManualExamAccessCardState();
}

class _ManualExamAccessCardState extends State<_ManualExamAccessCard> {
  late DateTime? _end = _initialEnd();
  late bool _noEnd = widget.detail.hasExamAccess && widget.detail.examUntil == null;
  String _creditMode = 'add';
  late final _eeCtrl = TextEditingController(text: '15');
  late final _eoCtrl = TextEditingController(text: '15');
  final _reasonCtrl = TextEditingController();

  DateTime _initialEnd() {
    final existing = widget.detail.examUntil;
    final now = DateTime.now();
    if (existing != null && existing.isAfter(now)) return existing;
    return _addMonths(now, 1);
  }

  static DateTime _addMonths(DateTime d, int months) {
    final targetMonth = d.month + months;
    final y = d.year + ((targetMonth - 1) ~/ 12);
    final m = ((targetMonth - 1) % 12) + 1;
    final maxDay = DateTime(y, m + 1, 0).day;
    return DateTime(y, m, d.day.clamp(1, maxDay), 23, 59, 59);
  }

  @override
  void dispose() {
    _eeCtrl.dispose();
    _eoCtrl.dispose();
    _reasonCtrl.dispose();
    super.dispose();
  }

  void _pickPreset(int months) {
    setState(() {
      _noEnd = false;
      _end = _addMonths(DateTime.now(), months);
    });
  }

  Future<void> _pickDate() async {
    final now = DateTime.now();
    final minDate = DateTime(now.year, now.month, now.day).add(const Duration(days: 1));
    final initial = _end != null && !_end!.isBefore(minDate) ? _end! : minDate.add(const Duration(days: 29));
    final picked = await showDatePicker(
      context: context,
      initialDate: initial,
      firstDate: minDate,
      lastDate: DateTime(now.year + 10, now.month, now.day),
    );
    if (picked == null || !mounted) return;
    setState(() {
      _noEnd = false;
      _end = DateTime(picked.year, picked.month, picked.day, 23, 59, 59);
    });
  }

  void _switchCreditMode(String next) {
    setState(() {
      _creditMode = next;
      if (next == 'set') {
        _eeCtrl.text = '${widget.detail.aiCreditsEe ?? 0}';
        _eoCtrl.text = '${widget.detail.aiCreditsEo ?? 0}';
      } else {
        _eeCtrl.text = '15';
        _eoCtrl.text = '15';
      }
    });
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final d = widget.detail;
    final viaPremium = d.hasExamAccess && d.examTier == 'premium';
    final hasDirectExam = d.licenses.any((l) => l.active && l.tier == 'exam' && !l.viaCompany);

    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Wrap(
          spacing: 8,
          runSpacing: 6,
          crossAxisAlignment: WrapCrossAlignment.center,
          children: [
            if (viaPremium)
              FitPill(
                fr ? 'Inclus via Premium' : 'Included via Premium',
                color: AppColors.frenchGold,
                icon: Icons.workspace_premium,
                solid: true,
              )
            else if (d.hasExamAccess)
              FitPill(
                fr ? 'Portail actif' : 'Portal active',
                color: const Color(0xFF0F766E),
                icon: Icons.assignment_turned_in_outlined,
                solid: true,
              )
            else
              FitPill(fr ? 'Non activé' : 'Not enabled', color: AppColors.textMuted),
            Text(
              d.hasExamAccess
                  ? (d.examUntil != null
                      ? (fr ? 'Jusqu’au ${AdminFmt.day(context, d.examUntil)}' : 'Until ${AdminFmt.day(context, d.examUntil)}')
                      : (fr ? 'Sans date de fin' : 'No end date'))
                  : (fr ? 'Aucun accès Simulateur actif' : 'No active Exam Simulator pass'),
              style: AppTypography.caption.copyWith(color: AppColors.textMuted),
            ),
          ],
        ),
        const SizedBox(height: 8),
        Text(
          fr
              ? 'Activez le portail Simulateur d’examen et les crédits IA (EE/EO) indépendamment des cours Standard.'
              : 'Enable the Exam Simulator Portal and AI credits (EE/EO) without replacing a Standard courses plan.',
          style: AppTypography.caption.copyWith(color: AppColors.textMuted),
        ),
        const SizedBox(height: 10),
        Container(
          padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
          decoration: BoxDecoration(
            color: AppColors.surfaceSoft,
            borderRadius: BorderRadius.circular(10),
            border: Border.all(color: AppColors.border),
          ),
          child: Row(
            children: [
              Expanded(
                child: Text(
                  fr ? 'Solde IA actuel' : 'Current AI balance',
                  style: AppTypography.caption.copyWith(color: AppColors.textMuted, fontWeight: FontWeight.w600),
                ),
              ),
              FitPill('EE: ${d.aiCreditsEe ?? 0}', color: const Color(0xFF4F46E5)),
              const SizedBox(width: 6),
              FitPill('EO: ${d.aiCreditsEo ?? 0}', color: const Color(0xFF0F766E)),
            ],
          ),
        ),
        const SizedBox(height: 10),
        Wrap(
          spacing: 8,
          runSpacing: 6,
          children: [
            _presetChip(fr ? '+1 mois' : '+1 mo', () => _pickPreset(1)),
            _presetChip(fr ? '+3 mois' : '+3 mo', () => _pickPreset(3)),
            _presetChip(fr ? '+6 mois' : '+6 mo', () => _pickPreset(6)),
            _presetChip(fr ? '+1 an' : '+1 yr', () => _pickPreset(12)),
            _presetChip(fr ? 'Sans fin' : 'No end', () => setState(() => _noEnd = true), selected: _noEnd),
          ],
        ),
        const SizedBox(height: 10),
        Row(
          children: [
            Expanded(
              child: InkWell(
                onTap: widget.busy || _noEnd ? null : _pickDate,
                borderRadius: BorderRadius.circular(10),
                child: InputDecorator(
                  decoration: adminInputDecoration(fr ? 'Date de fin portail' : 'Portal end date'),
                  child: Row(
                    children: [
                      const Icon(Icons.event_outlined, size: 17, color: AppColors.textMuted),
                      const SizedBox(width: 8),
                      Expanded(
                        child: Text(
                          _noEnd ? (fr ? 'Sans fin' : 'No end date') : AdminFmt.day(context, _end),
                          style: AppTypography.bodyMedium.copyWith(color: _noEnd ? AppColors.textMuted : AppColors.ink),
                          overflow: TextOverflow.ellipsis,
                        ),
                      ),
                    ],
                  ),
                ),
              ),
            ),
            const SizedBox(width: 8),
            InkWell(
              onTap: widget.busy ? null : () => setState(() => _noEnd = !_noEnd),
              borderRadius: BorderRadius.circular(8),
              child: Padding(
                padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 6),
                child: Row(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    Checkbox(
                      value: _noEnd,
                      onChanged: widget.busy ? null : (v) => setState(() => _noEnd = v == true),
                      visualDensity: VisualDensity.compact,
                    ),
                    Text(fr ? 'Illimité' : 'No end', style: AppTypography.caption.copyWith(fontWeight: FontWeight.w600)),
                  ],
                ),
              ),
            ),
          ],
        ),
        const SizedBox(height: 10),
        SegmentedButton<String>(
          showSelectedIcon: false,
          selected: {_creditMode},
          onSelectionChanged: widget.busy ? null : (v) => _switchCreditMode(v.first),
          segments: [
            ButtonSegment(value: 'add', label: Text(fr ? 'Ajouter crédits' : 'Add credits', overflow: TextOverflow.ellipsis)),
            ButtonSegment(value: 'set', label: Text(fr ? 'Définir le solde' : 'Set balance', overflow: TextOverflow.ellipsis)),
          ],
        ),
        const SizedBox(height: 10),
        Row(
          children: [
            Expanded(
              child: AdminField(
                label: _creditMode == 'set' ? (fr ? 'Solde EE' : 'EE total') : (fr ? '+ Crédits EE' : '+EE credits'),
                controller: _eeCtrl,
                keyboardType: TextInputType.number,
              ),
            ),
            const SizedBox(width: 10),
            Expanded(
              child: AdminField(
                label: _creditMode == 'set' ? (fr ? 'Solde EO' : 'EO total') : (fr ? '+ Crédits EO' : '+EO credits'),
                controller: _eoCtrl,
                keyboardType: TextInputType.number,
              ),
            ),
          ],
        ),
        AdminField(
          label: fr ? 'Note (optionnel)' : 'Note (optional)',
          controller: _reasonCtrl,
          hint: fr ? 'ex. accès manuel Simulateur' : 'e.g. manual exam portal access',
        ),
        AdminButton(
          d.hasExamAccess
              ? (fr ? 'Mettre à jour Portail & crédits' : 'Update Exam Portal & Credits')
              : (fr ? 'Activer Portail & crédits' : 'Enable Exam Portal & Credits'),
          icon: Icons.assignment_turned_in_outlined,
          busy: widget.busy,
          onPressed: (!_noEnd && _end == null)
              ? null
              : () {
                  final ee = (int.tryParse(_eeCtrl.text.trim()) ?? 0).clamp(0, 9999);
                  final eo = (int.tryParse(_eoCtrl.text.trim()) ?? 0).clamp(0, 9999);
                  widget.onGrant(
                    _noEnd ? null : _end!.toUtc().toIso8601String(),
                    _creditMode,
                    ee,
                    eo,
                    _reasonCtrl.text.trim(),
                  );
                },
        ),
        if (hasDirectExam) ...[
          const SizedBox(height: 8),
          AdminButton(
            fr ? 'Désactiver l’accès Simulateur seul' : 'Revoke standalone Exam access',
            icon: Icons.block,
            primary: false,
            danger: true,
            busy: widget.busy,
            onPressed: widget.onRevoke,
          ),
        ],
      ],
    );
  }

  Widget _presetChip(String label, VoidCallback onTap, {bool selected = false}) => ActionChip(
        label: Text(label, style: AppTypography.caption.copyWith(fontWeight: FontWeight.w700, color: selected ? AppColors.adminAccent : AppColors.text)),
        backgroundColor: selected ? AppColors.adminAccentBg : AppColors.surfaceSoft,
        side: BorderSide(color: selected ? AppColors.adminAccent : AppColors.border),
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(18)),
        visualDensity: VisualDensity.compact,
        onPressed: widget.busy ? null : onTap,
      );
}
