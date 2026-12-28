import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../core/api/api_client.dart';
import '../../../core/constants/app_colors.dart';
import '../../../core/constants/app_typography.dart';
import '../../../core/localization/translations.dart';
import '../common/admin_kit.dart';
import 'free_trial_panel.dart';
import 'online_courses_model.dart';

/// How the website academy works, in one place: whether the courses are free
/// or sold as plans, whether Exam Simulator passes can be bought online, and
/// the learning emails. The other settings (prices, certificates, points)
/// have their own tab: the panel leads there.
class OnlineConfigPanel extends ConsumerStatefulWidget {
  final LearnModeInfo? info;

  /// Called with the new state each time the access mode or the store changes.
  final ValueChanged<LearnModeInfo> onChanged;

  /// Opens a tab of the Online courses screen (`payments`, `certificates`, `points`).
  final ValueChanged<String> onOpenTab;

  /// Shown as the menu's "Configuration" screen and not as a side panel: no
  /// title bar and no close button, the frame of the space already names it.
  final bool asPage;

  const OnlineConfigPanel({super.key, required this.info, required this.onChanged, required this.onOpenTab, this.asPage = false});

  @override
  ConsumerState<OnlineConfigPanel> createState() => _OnlineConfigPanelState();
}

class _OnlineConfigPanelState extends ConsumerState<OnlineConfigPanel> {
  late LearnModeInfo? _info = widget.info;

  /// The setting being saved: `mode`, `store` or `emails`.
  String? _busy;

  Map<String, dynamic>? _insights;
  bool _emailsLoading = true;
  String? _emailsError;

  @override
  void initState() {
    super.initState();
    if (_info == null) _loadMode();
    _loadEmails();
  }

  Future<void> _loadMode() async {
    try {
      final res = await ref.read(apiClientProvider).get('/admin/learners/mode');
      if (!mounted) return;
      final info = LearnModeInfo.fromJson(J.map(res.data));
      setState(() => _info = info);
      widget.onChanged(info);
    } catch (_) {
      // The card says the state could not be read.
    }
  }

  Future<void> _loadEmails() async {
    setState(() {
      _emailsLoading = true;
      _emailsError = null;
    });
    try {
      final res = await ref.read(apiClientProvider).get('/admin/learn-insights', queryParameters: {'fresh': 1});
      if (!mounted) return;
      setState(() {
        _insights = J.map(res.data);
        _emailsLoading = false;
      });
    } catch (e) {
      if (!mounted) return;
      setState(() {
        _emailsError = apiErrorText(context, e);
        _emailsLoading = false;
      });
    }
  }

  Future<void> _switchMode(String next) async {
    final current = _info;
    if (current == null || current.mode == next || _busy != null) return;
    final fr = context.isFrench;
    final paid = next == 'premium';
    final ok = await confirmAdmin(
      context,
      title: paid
          ? (fr ? 'Passer aux forfaits payants ?' : 'Turn on paid plans?')
          : (fr ? 'Rendre tous les cours du site gratuits ?' : 'Make the website courses free for everyone?'),
      message: paid
          ? (fr
              ? 'Gratuit : le module 1 de chaque parcours. Standard : tous les cours et les certificats. Simulateur d’examen : l’entraînement au TCF. Premium : tout, avec des crédits IA renouvelés tous les 30 jours.'
              : 'Free: module 1 of each path. Standard: every course and the certificates. Exam Simulator: TCF practice. Premium: everything, with AI credits renewed every 30 days.')
          : (fr
              ? 'Tous les cours et les certificats du site s’ouvrent gratuitement. Le Simulateur d’examen reste réservé aux forfaits Simulateur et Premium.'
              : 'Every course and certificate of the website opens for free. The Exam Simulator still needs an Exam Simulator or Premium plan.'),
      confirmLabel: paid ? (fr ? 'Activer les forfaits' : 'Turn on paid plans') : (fr ? 'Rendre les cours gratuits' : 'Make courses free'),
      danger: false,
    );
    if (!ok || !mounted) return;
    setState(() => _busy = 'mode');
    try {
      final res = await ref.read(apiClientProvider).put('/admin/learners/mode', data: {'mode': next});
      if (!mounted) return;
      final info = LearnModeInfo.fromJson(J.map(res.data));
      setState(() => _info = info);
      widget.onChanged(info);
      adminToast(context, paid ? (fr ? 'Forfaits payants activés' : 'Paid plans are on') : (fr ? 'Les cours sont gratuits pour tous' : 'Courses are free for everyone'));
    } catch (e) {
      if (mounted) adminToast(context, apiErrorText(context, e), error: true);
    } finally {
      if (mounted) setState(() => _busy = null);
    }
  }

  Future<void> _switchStore(bool open) async {
    final current = _info;
    if (current == null || current.examSalesEnabled == open || _busy != null) return;
    final fr = context.isFrench;
    final ok = await confirmAdmin(
      context,
      title: open
          ? (fr ? 'Ouvrir la vente en ligne du Simulateur d’examen ?' : 'Open online sales of the Exam Simulator?')
          : (fr ? 'Mettre la vente du Simulateur en pause ?' : 'Pause the Exam Simulator sales?'),
      message: open
          ? (fr
              ? 'Les pass Simulateur d’examen (1 à 12 mois) pourront être achetés sur le site, même si les cours restent gratuits.'
              : 'Exam Simulator passes (1 to 12 months) can be bought on the website, even while the courses stay free.')
          : (fr
              ? 'Les visiteurs pourront seulement demander une démo. Les abonnés actuels gardent leur accès.'
              : 'Visitors will only be able to ask for a demo. Current subscribers keep their access.'),
      confirmLabel: open ? (fr ? 'Ouvrir la vente' : 'Open sales') : (fr ? 'Mettre en pause' : 'Pause sales'),
      danger: false,
    );
    if (!ok || !mounted) return;
    setState(() => _busy = 'store');
    try {
      final res = await ref.read(apiClientProvider).put('/admin/learners/exam-sales', data: {'enabled': open});
      if (!mounted) return;
      final info = LearnModeInfo.fromJson(J.map(res.data));
      setState(() => _info = info);
      widget.onChanged(info);
      adminToast(context, open ? (fr ? 'Vente du Simulateur ouverte' : 'Exam Simulator sales are open') : (fr ? 'Vente du Simulateur en pause' : 'Exam Simulator sales are paused'));
    } catch (e) {
      if (mounted) adminToast(context, apiErrorText(context, e), error: true);
    } finally {
      if (mounted) setState(() => _busy = null);
    }
  }

  Future<void> _switchEmails(bool on) async {
    if (_busy != null || _insights == null) return;
    final fr = context.isFrench;
    final ok = await confirmAdmin(
      context,
      title: on
          ? (fr ? 'Commencer à envoyer les e-mails d’apprentissage ?' : 'Start sending learning emails?')
          : (fr ? 'Arrêter les e-mails d’apprentissage ?' : 'Stop sending learning emails?'),
      message: on
          ? (fr
              ? 'Ils partent vers les apprenants qui ne les ont pas refusés, avec un lien pour se désinscrire en un clic.'
              : 'They go to learners who did not opt out, with a one-click unsubscribe.')
          : (fr ? 'Plus aucun rappel ni bilan ne partira tant qu’ils restent coupés.' : 'No reminder or report will be sent while they are off.'),
      confirmLabel: on ? (fr ? 'Commencer' : 'Start') : (fr ? 'Arrêter' : 'Stop'),
      danger: false,
    );
    if (!ok || !mounted) return;
    setState(() => _busy = 'emails');
    try {
      final res = await ref.read(apiClientProvider).put('/admin/learn-insights/settings', data: {'reminders': on ? 'on' : 'off'});
      if (!mounted) return;
      final saved = J.s(J.map(res.data)['reminders']);
      setState(() {
        _insights = {
          ...?_insights,
          'settings': {...J.map(_insights?['settings']), 'reminders': saved},
        };
      });
      adminToast(context, saved == 'on' ? (fr ? 'E-mails d’apprentissage activés' : 'Learning emails on') : (fr ? 'E-mails d’apprentissage coupés' : 'Learning emails off'));
    } catch (e) {
      if (mounted) adminToast(context, apiErrorText(context, e), error: true);
    } finally {
      if (mounted) setState(() => _busy = null);
    }
  }

  String _changed(DateTime? at, String by, bool fr) {
    if (at == null) return '';
    final who = by.isEmpty ? '' : (fr ? ' par $by' : ' by $by');
    return fr ? 'Modifié le ${AdminFmt.day(context, at)}$who' : 'Changed ${AdminFmt.day(context, at)}$who';
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final info = _info;
    final muted = AppTypography.caption.copyWith(color: AppColors.textMuted, height: 1.4);

    final insights = _insights;
    final emails = J.map(insights?['emails']);
    final sentKinds = J.list(emails['last7']);
    final sent = sentKinds.fold<int>(0, (a, e) => a + J.i(e['n']));
    final failed = sentKinds.fold<int>(0, (a, e) => a + J.i(e['failed']));
    final emailsOn = J.s(J.map(insights?['settings'])['reminders']) == 'on';

    final subtitle = fr ? 'Le fonctionnement de l’académie en ligne' : 'How the website academy works';
    final children = <Widget>[
        PanelSection(fr ? 'Accès et vente' : 'Access & sales'),
        Text(
          fr
              ? 'Les changements s’appliquent au site tout de suite.'
              : 'Changes apply to the website at once.',
          style: muted,
        ),
        const SizedBox(height: 10),
        AdminCard(
          padding: EdgeInsets.zero,
          child: info == null
              ? Padding(
                  padding: const EdgeInsets.all(16),
                  child: Text(fr ? 'Lecture du réglage…' : 'Reading the setting…', style: muted),
                )
              : Column(
                  crossAxisAlignment: CrossAxisAlignment.stretch,
                  children: [
                    _ChoiceRow(
                      title: fr ? 'Cours gratuits pour tous' : 'Courses free for everyone',
                      text: fr ? 'Tous les cours et les certificats sont ouverts sans payer.' : 'Every course and certificate is open without paying.',
                      selected: info.isFree,
                      busy: _busy == 'mode',
                      onTap: _busy != null ? null : () => _switchMode('free'),
                    ),
                    const Divider(height: 1, color: AppColors.borderSoft),
                    _ChoiceRow(
                      title: fr ? 'Forfaits payants' : 'Paid plans',
                      text: fr ? 'Gratuit, Standard, Simulateur d’examen et Premium.' : 'Free, Standard, Exam Simulator and Premium.',
                      selected: !info.isFree,
                      busy: _busy == 'mode',
                      onTap: _busy != null ? null : () => _switchMode('premium'),
                    ),
                    if (info.updatedAt != null)
                      Padding(
                        padding: const EdgeInsets.fromLTRB(16, 4, 16, 12),
                        child: Text(_changed(info.updatedAt, info.updatedBy, fr), style: muted),
                      ),
                  ],
                ),
        ),
        const SizedBox(height: 12),
        AdminCard(
          padding: const EdgeInsets.fromLTRB(16, 12, 10, 12),
          child: _SwitchRow(
            title: fr ? 'Vente en ligne du Simulateur d’examen' : 'Online sales of the Exam Simulator',
            text: info == null
                ? (fr ? 'Lecture du réglage…' : 'Reading the setting…')
                : [
                    info.examSalesEnabled
                        ? (fr ? 'Les pass de 1 à 12 mois s’achètent sur le site.' : 'Passes of 1 to 12 months can be bought on the website.')
                        : (fr ? 'En pause : les visiteurs peuvent seulement demander une démo.' : 'Paused: visitors can only ask for a demo.'),
                    _changed(info.examSalesUpdatedAt, info.examSalesUpdatedBy, fr),
                  ].where((x) => x.isNotEmpty).join('\n'),
            value: info?.examSalesEnabled ?? false,
            busy: _busy == 'store',
            onChanged: info == null || _busy != null ? null : _switchStore,
          ),
        ),
        PanelSection(fr ? 'E-mails d’apprentissage' : 'Learning emails'),
        AdminCard(
          padding: const EdgeInsets.fromLTRB(16, 12, 10, 14),
          child: insights == null
              ? (_emailsLoading
                  ? Padding(
                      padding: const EdgeInsets.symmetric(vertical: 6),
                      child: Text(fr ? 'Lecture du réglage…' : 'Reading the setting…', style: muted),
                    )
                  : Row(
                      children: [
                        Expanded(child: Text(_emailsError ?? '', style: muted)),
                        AdminLink(fr ? 'Réessayer' : 'Try again', onTap: _loadEmails),
                      ],
                    ))
              : Column(
                  crossAxisAlignment: CrossAxisAlignment.stretch,
                  children: [
                    _SwitchRow(
                      title: fr ? 'Envoyer les e-mails d’apprentissage' : 'Send learning emails',
                      text: fr
                          ? 'Rappels de série, e-mails de retour après une pause et bilan du lundi.'
                          : 'Streak reminders, comeback emails after a pause, and the Monday progress report.',
                      value: emailsOn,
                      busy: _busy == 'emails',
                      onChanged: _busy != null ? null : _switchEmails,
                    ),
                    const SizedBox(height: 12),
                    Padding(
                      padding: const EdgeInsets.only(right: 6),
                      child: AdminGrid(
                        minTileWidth: 130,
                        maxColumns: 4,
                        spacing: 10,
                        children: [
                          _Figure(AdminFmt.number(context, sent), fr ? 'Envoyés en 7 jours' : 'Sent in 7 days'),
                          _Figure(
                            AdminFmt.number(context, failed),
                            fr ? 'En échec en 7 jours' : 'Failed in 7 days',
                            color: failed > 0 ? AppColors.bad : null,
                          ),
                          _Figure(AdminFmt.number(context, J.i(emails['remindersOff'])), fr ? 'Ont coupé les rappels' : 'Turned reminders off'),
                          _Figure(AdminFmt.number(context, J.i(emails['weeklyOff'])), fr ? 'Ont coupé le bilan' : 'Turned the report off'),
                        ],
                      ),
                    ),
                  ],
                ),
        ),
        PanelSection(fr ? 'Autres réglages' : 'Other settings'),
        AdminCard(
          padding: EdgeInsets.zero,
          child: Column(
            children: [
              _LinkRow(
                icon: Icons.hourglass_top_outlined,
                title: fr ? 'Essai gratuit' : 'Free trial',
                text: fr ? 'Durée, parties de l’examen, e-mails avant la fin' : 'Length, exam parts, emails before the end',
                onTap: () => showAdminPanel<void>(context, builder: (_) => FreeTrialPanel(coursesFree: info?.isFree ?? false)),
              ),
              const Divider(height: 1, color: AppColors.borderSoft),
              _LinkRow(
                icon: Icons.credit_card_outlined,
                title: fr ? 'Forfaits et tarifs' : 'Plans & pricing',
                text: fr ? 'Prix, durées, crédits IA, société de paiement' : 'Prices, periods, AI credits, payment company',
                onTap: () => widget.onOpenTab('payments'),
              ),
              const Divider(height: 1, color: AppColors.borderSoft),
              _LinkRow(
                icon: Icons.verified_outlined,
                title: fr ? 'Certificats' : 'Certificates',
                text: fr ? 'Examens finaux et notes de réussite' : 'Final exams and pass marks',
                onTap: () => widget.onOpenTab('certificates'),
              ),
              const Divider(height: 1, color: AppColors.borderSoft),
              _LinkRow(
                icon: Icons.emoji_events_outlined,
                title: fr ? 'Programme de points' : 'Points program',
                text: fr ? 'Récompenses des invitations et de l’apprentissage' : 'Rewards for invitations and learning',
                onTap: () => widget.onOpenTab('points'),
              ),
            ],
          ),
        ),
    ];
    if (widget.asPage) {
      return AdminPage(
        maxWidth: 720,
        onRefresh: () async {
          await _loadMode();
          await _loadEmails();
        },
        children: [AdminHeader(title: 'Configuration', subtitle: subtitle), ...children],
      );
    }
    return AdminPanel(title: 'Configuration', subtitle: subtitle, children: children);
  }
}

/// One of two choices that exclude each other.
class _ChoiceRow extends StatelessWidget {
  final String title;
  final String text;
  final bool selected;
  final bool busy;
  final VoidCallback? onTap;

  const _ChoiceRow({required this.title, required this.text, required this.selected, required this.busy, required this.onTap});

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: selected ? null : onTap,
      child: Padding(
        padding: const EdgeInsets.fromLTRB(14, 12, 16, 12),
        child: Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Padding(
              padding: const EdgeInsets.only(top: 1),
              child: busy && !selected
                  ? const SizedBox(
                      width: 20,
                      height: 20,
                      child: Padding(
                        padding: EdgeInsets.all(2),
                        child: CircularProgressIndicator(strokeWidth: 2, color: AppColors.adminAccent),
                      ),
                    )
                  : Icon(
                      selected ? Icons.radio_button_checked : Icons.radio_button_unchecked,
                      size: 20,
                      color: selected ? AppColors.adminAccent : AppColors.textSubtle,
                    ),
            ),
            const SizedBox(width: 12),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(title, style: AppTypography.bodyMedium.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink)),
                  const SizedBox(height: 2),
                  Text(text, style: AppTypography.caption.copyWith(color: AppColors.textMuted, height: 1.4)),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}

/// A setting that is on or off.
class _SwitchRow extends StatelessWidget {
  final String title;
  final String text;
  final bool value;
  final bool busy;
  final ValueChanged<bool>? onChanged;

  const _SwitchRow({required this.title, required this.text, required this.value, required this.busy, required this.onChanged});

  @override
  Widget build(BuildContext context) {
    return Row(
      children: [
        Expanded(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(title, style: AppTypography.bodyMedium.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink)),
              const SizedBox(height: 2),
              Text(text, style: AppTypography.caption.copyWith(color: AppColors.textMuted, height: 1.4)),
            ],
          ),
        ),
        const SizedBox(width: 10),
        if (busy)
          const Padding(
            padding: EdgeInsets.symmetric(horizontal: 18),
            child: SizedBox(width: 20, height: 20, child: CircularProgressIndicator(strokeWidth: 2, color: AppColors.adminAccent)),
          )
        else
          Switch.adaptive(value: value, onChanged: onChanged, activeTrackColor: AppColors.adminAccent),
      ],
    );
  }
}

/// A figure over its label.
class _Figure extends StatelessWidget {
  final String value;
  final String label;
  final Color? color;
  const _Figure(this.value, this.label, {this.color});

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          value,
          style: AppTypography.titleMedium.copyWith(
            fontWeight: FontWeight.w800,
            color: color ?? AppColors.ink,
            fontFeatures: const [FontFeature.tabularFigures()],
          ),
        ),
        Text(label, style: AppTypography.caption.copyWith(color: AppColors.textMuted)),
      ],
    );
  }
}

/// A line that leads to another place of the screen.
class _LinkRow extends StatelessWidget {
  final IconData icon;
  final String title;
  final String text;
  final VoidCallback onTap;

  const _LinkRow({required this.icon, required this.title, required this.text, required this.onTap});

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: onTap,
      child: Padding(
        padding: const EdgeInsets.fromLTRB(16, 12, 12, 12),
        child: Row(
          children: [
            Icon(icon, size: 20, color: AppColors.textMuted),
            const SizedBox(width: 12),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(title, style: AppTypography.bodyMedium.copyWith(fontWeight: FontWeight.w600, color: AppColors.ink)),
                  Text(text, style: AppTypography.caption.copyWith(color: AppColors.textMuted)),
                ],
              ),
            ),
            const Icon(Icons.chevron_right, size: 20, color: AppColors.textSubtle),
          ],
        ),
      ),
    );
  }
}
