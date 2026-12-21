import 'dart:async';

import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:url_launcher/url_launcher.dart';
import '../../../core/api/api_client.dart';
import '../../../core/auth/auth_notifier.dart';
import '../../../core/constants/app_colors.dart';
import '../../../core/constants/app_typography.dart';
import '../../../core/localization/translations.dart';
import '../common/admin_kit.dart';
import '../marketing/marketing_widgets.dart' show MarketingBanner;
import 'email_answers_section.dart';
import 'email_design_section.dart' show EmailSketch;
import 'email_editor_panel.dart';
import 'email_model.dart';
import 'email_recipients_section.dart';
import 'email_results_section.dart';
import 'email_send_dialogs.dart';
import 'email_sender_panel.dart';

/// One email: where it stands, test it, send it now or later, follow it as it
/// goes, the answers to its form, and what it brought. Pops the id of a copy
/// to open next, 0 once deleted, or nothing.
class EmailDetailPanel extends ConsumerStatefulWidget {
  final int emailId;
  final Map<String, dynamic> meta;
  const EmailDetailPanel({super.key, required this.emailId, required this.meta});

  @override
  ConsumerState<EmailDetailPanel> createState() => _EmailDetailPanelState();
}

class _EmailDetailPanelState extends ConsumerState<EmailDetailPanel> {
  EmailCampaign? _c;
  List<Map<String, dynamic>> _links = [];
  List<Map<String, dynamic>> _bySource = [];
  List<Map<String, dynamic>> _days = [];
  List<FormAnswer> _answers = [];
  List<Map<String, dynamic>> _fields = [];
  // The school's settings as last read: the sender details can change from here.
  late Map<String, dynamic> _meta = widget.meta;
  // Goes up each time the figures are read: the recipients list follows.
  int _reads = 0;
  bool _loading = true;
  bool _busy = false;
  String? _error;
  Timer? _poll;

  String get _base => '/admin/email-campaigns/${widget.emailId}';
  Map<String, dynamic> get _pace => J.map(_meta['pace']);
  String get _postalAddress => J.s(J.map(_meta['settings'])['postal_address']);

  @override
  void initState() {
    super.initState();
    _load();
  }

  @override
  void dispose() {
    _poll?.cancel();
    super.dispose();
  }

  Future<void> _load() async {
    try {
      final api = ref.read(apiClientProvider);
      final res = await api.get(_base);
      final data = J.map(res.data);
      final c = EmailCampaign(J.map(data['campaign']));
      List<FormAnswer> answers = [];
      List<Map<String, dynamic>> fields = c.formFields;
      if (c.usesForm || c.stat('responses') > 0) {
        final r = await api.get('$_base/responses');
        answers = J.list(r.data, ['responses']).map(FormAnswer.new).toList();
        final f = J.list(r.data, ['fields']);
        if (f.isNotEmpty) fields = f.map(formFieldCopy).toList();
      }
      if (!mounted) return;
      setState(() {
        _c = c;
        _links = J.list(data, ['links']);
        _bySource = J.list(data, ['by_source']);
        _days = J.list(data, ['days']);
        _reads++;
        _answers = answers;
        _fields = fields;
        _loading = false;
        _error = null;
      });
      // While it goes out, the figures follow every few seconds.
      _poll?.cancel();
      if (c.status == 'sending') _poll = Timer(const Duration(seconds: 4), _load);
    } catch (e) {
      if (!mounted) return;
      setState(() {
        _error = emailErrorText(context, e);
        _loading = false;
      });
    }
  }

  Future<void> _run(Future<void> Function() action, {String? done}) async {
    setState(() => _busy = true);
    try {
      await action();
      if (!mounted) return;
      if (done != null) adminToast(context, done);
      await _load();
    } catch (e) {
      if (mounted) adminToast(context, emailErrorText(context, e), error: true);
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  Future<void> _post(String path, String done, [Map<String, dynamic>? body]) =>
      _run(() => ref.read(apiClientProvider).post('$_base/$path', data: body), done: done);

  Future<void> _edit() async {
    final saved = await showAdminPanel<int>(context, tabletWidth: 680, builder: (_) => EmailEditorPanel(campaign: _c, meta: _meta));
    if (saved != null && mounted) await _load();
  }

  /// The sender details (the postal address every email must carry), then the settings are read again.
  Future<void> _sender() async {
    final fr = context.isFrench;
    final saved = await showAdminPanel<bool>(context, tabletWidth: 560, builder: (_) => EmailSenderPanel(meta: _meta));
    if (saved != true || !mounted) return;
    adminToast(context, fr ? 'Expéditeur enregistré' : 'Sender details saved');
    try {
      final res = await ref.read(apiClientProvider).get('/admin/email-campaigns/meta');
      final meta = J.map(res.data);
      if (mounted && meta.isNotEmpty) setState(() => _meta = meta);
    } catch (e) {
      if (mounted) adminToast(context, emailErrorText(context, e), error: true);
    }
  }

  Future<void> _test() async {
    final fr = context.isFrench;
    final body = await askEmailTest(context, campaign: _c!, address: ref.read(authNotifierProvider).user?.email ?? '');
    if (body == null || !mounted) return;
    if (J.s(body['to']).isEmpty) {
      adminToast(context, fr ? 'Indiquez l’adresse où envoyer le test.' : 'Give the address the test goes to.', error: true);
      return;
    }
    setState(() => _busy = true);
    try {
      final res = await ref.read(apiClientProvider).post('$_base/test', data: body);
      if (!mounted) return;
      final n = J.list(res.data, ['sent']).length;
      adminToast(
        context,
        fr
            ? '${n <= 1 ? 'Test envoyé' : '$n tests envoyés'} : regardez la boîte de réception (et les indésirables)'
            : '${n <= 1 ? 'Test sent' : '$n tests sent'}: check the inbox (and the spam folder)',
      );
    } catch (e) {
      if (mounted) adminToast(context, emailErrorText(context, e), error: true);
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  /// Counts the people first, then asks: now or later, and shows what is missing.
  Future<void> _send({bool later = false}) async {
    final fr = context.isFrench;
    final c = _c!;
    Map<String, dynamic> counts;
    setState(() => _busy = true);
    try {
      final res = await ref.read(apiClientProvider).post('/admin/email-campaigns/audience', data: {'audience': c.audience, 'excluded': c.excluded});
      counts = J.map(J.map(res.data)['counts']);
    } catch (e) {
      if (mounted) adminToast(context, emailErrorText(context, e), error: true);
      return;
    } finally {
      if (mounted) setState(() => _busy = false);
    }
    if (!mounted) return;
    final choice = await askEmailSend(
      context,
      counts: counts,
      perMinute: J.i(_pace['per_minute']),
      missing: emailMissing(c.raw, fr, postalAddress: _postalAddress, recipients: J.i(counts['total'])),
      later: later,
    );
    if (choice == null || !mounted) return;
    final at = choice.at;
    await _post(
      'send',
      at == null
          ? (fr ? 'Envoi en cours : il part dans les prochaines minutes' : 'Sending: it goes out in the next minutes')
          : (fr ? 'Programmé pour le ${AdminFmt.dateTime(context, at)}' : 'Scheduled for ${AdminFmt.dateTime(context, at)}'),
      at == null ? <String, dynamic>{} : {'scheduled_at': at.toUtc().toIso8601String()},
    );
  }

  /// Sends again to those the email did not reach, and says how many.
  Future<void> _retry() async {
    final fr = context.isFrench;
    setState(() => _busy = true);
    try {
      final res = await ref.read(apiClientProvider).post('$_base/retry');
      if (!mounted) return;
      final n = J.i(J.map(res.data)['retried']);
      adminToast(context, fr ? (n <= 1 ? '$n envoi relancé' : '$n envois relancés') : '$n sent again');
      await _load();
    } catch (e) {
      if (mounted) adminToast(context, emailErrorText(context, e), error: true);
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  Future<void> _cancel() async {
    final fr = context.isFrench;
    final ok = await confirmAdmin(
      context,
      title: fr ? 'Annuler cet email ?' : 'Cancel this email?',
      message: fr
          ? 'Les personnes qui ne l’ont pas encore reçu ne le recevront pas. Dupliquez-le pour l’envoyer de nouveau.'
          : 'People who have not received it yet will not receive it. Duplicate it to send it again.',
      confirmLabel: fr ? 'Annuler l’email' : 'Cancel the email',
    );
    if (ok && mounted) await _post('cancel', fr ? 'Email annulé' : 'Email cancelled');
  }

  Future<void> _duplicate() async {
    final fr = context.isFrench;
    setState(() => _busy = true);
    try {
      final res = await ref.read(apiClientProvider).post('$_base/duplicate');
      if (!mounted) return;
      adminToast(context, fr ? 'Copie créée en brouillon' : 'Copy created as a draft');
      Navigator.of(context).pop(J.i(J.map(J.map(res.data)['campaign'])['id']));
    } catch (e) {
      if (mounted) {
        adminToast(context, emailErrorText(context, e), error: true);
        setState(() => _busy = false);
      }
    }
  }

  /// A draft, or a cancelled email nobody received, can be deleted for good.
  Future<void> _delete() async {
    final fr = context.isFrench;
    final c = _c!;
    final ok = await confirmAdmin(
      context,
      title: fr ? 'Supprimer « ${c.name} » ?' : 'Delete « ${c.name} »?',
      message: c.isDraft
          ? (fr ? 'Le brouillon est supprimé définitivement.' : 'The draft is deleted for good.')
          : (fr ? 'Cet email annulé, que personne n’a reçu, est supprimé définitivement.' : 'This cancelled email, which nobody received, is deleted for good.'),
      confirmLabel: fr ? 'Supprimer' : 'Delete',
    );
    if (!ok || !mounted) return;
    try {
      await ref.read(apiClientProvider).delete(_base);
      if (!mounted) return;
      adminToast(context, fr ? 'Email supprimé' : 'Email deleted');
      Navigator.of(context).pop(0);
    } catch (e) {
      if (mounted) adminToast(context, emailErrorText(context, e), error: true);
    }
  }

  Future<void> _openPreview(String lang) async {
    final fr = context.isFrench;
    try {
      final res = await ref.read(apiClientProvider).post('$_base/preview-link', data: {'lang': lang});
      final uri = Uri.tryParse(J.s(J.map(res.data)['url']));
      if (uri != null && !await launchUrl(uri, mode: LaunchMode.inAppBrowserView) && mounted) {
        adminToast(context, fr ? 'Impossible d’ouvrir l’aperçu.' : 'The preview could not be opened.', error: true);
      }
    } catch (e) {
      if (mounted) adminToast(context, emailErrorText(context, e), error: true);
    }
  }

  /// « See the email »: straight to its only version, or a choice between the
  /// French and the English one when each person gets their own language.
  Widget _previewButton(EmailCampaign c, bool fr) {
    const key = Key('email-open-preview');
    final label = fr ? 'Voir l’email' : 'See the email';
    if (c.languageMode != 'auto') {
      return AdminButton(label, key: key, icon: Icons.visibility_outlined, primary: false, onPressed: _busy ? null : () => _openPreview(c.languageMode));
    }
    return MenuAnchor(
      menuChildren: [
        for (final l in c.defaultLang == 'en' ? ['en', 'fr'] : ['fr', 'en'])
          MenuItemButton(
            key: Key('email-open-preview-$l'),
            onPressed: () => _openPreview(l),
            child: Text(l == 'fr' ? (fr ? 'Version française' : 'French version') : (fr ? 'Version anglaise' : 'English version')),
          ),
      ],
      builder: (_, menu, _) => AdminButton(label, key: key, icon: Icons.visibility_outlined, primary: false, onPressed: _busy ? null : () => menu.isOpen ? menu.close() : menu.open()),
    );
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final c = _c;
    if (c == null) {
      return AdminPanel(
        title: fr ? 'Email' : 'Email',
        children: [if (_loading) const AdminLoading() else AdminError(message: _error ?? '', onRetry: _load)],
      );
    }
    VoidCallback? idle(VoidCallback a) => _busy ? null : a;
    final s = c.stats;
    final perMinute = J.i(_pace['per_minute']);
    final queued = c.stat('queued');
    final missing = c.isDraft ? emailMissing(c.raw, fr, postalAddress: _postalAddress) : <String>[];
    final buttons = c.buttons;
    final failed = c.stat('failed');
    final bounced = c.stat('bounced');
    final skipped = c.stat('skipped');
    // Above 1 % of unsubscribes, the school is writing too often or to the wrong people.
    final leaving = J.n(s['unsubscribe_rate']) > 0.01;
    final deletable = c.isDraft || (c.status == 'cancelled' && c.stat('sent') == 0);

    return AdminPanel(
      title: c.name,
      subtitle: c.subject(fr),
      leading: SizedBox(width: 44, child: EmailSketch(design: c.design)),
      children: [
        Wrap(
          spacing: 8,
          runSpacing: 6,
          crossAxisAlignment: WrapCrossAlignment.center,
          children: [
            Pill(emailStatusLabel(c.status, fr), color: emailStatusColor(c.status), icon: Icons.circle),
            for (final k in ['primary', 'secondary'])
              if (J.map(buttons[k])['action'] != 'none') Pill(actionLabel(J.s(J.map(buttons[k])['action']), fr), color: AppColors.textMuted, icon: actionIcon(J.s(J.map(buttons[k])['action']))),
            if (_busy) const SizedBox(width: 16, height: 16, child: CircularProgressIndicator(strokeWidth: 2, color: AppColors.adminAccent)),
          ],
        ),
        const SizedBox(height: 10),
        if (missing.isNotEmpty)
          MarketingBanner(
            icon: Icons.checklist,
            color: AppColors.warn,
            title: fr ? 'Avant l’envoi' : 'Before sending',
            text: fr ? 'Ajoutez ${missing.join(', ')}.' : 'Add ${missing.join(', ')}.',
          ),
        // The postal address is not in the email itself: the shortcut leads to where it is typed.
        if (c.isDraft && _postalAddress.trim().isEmpty)
          Padding(
            padding: const EdgeInsets.only(bottom: 12),
            child: Align(
              alignment: Alignment.centerLeft,
              child: AdminButton(fr ? 'Ajouter l’adresse postale' : 'Add the postal address', key: const Key('email-sender-details'), icon: Icons.home_work_outlined, primary: false, onPressed: idle(_sender)),
            ),
          ),
        if (c.status == 'scheduled')
          MarketingBanner(
            icon: Icons.schedule,
            color: AppColors.adminAccent,
            title: fr ? 'Programmé' : 'Scheduled',
            text: fr
                ? 'Il partira seul le ${AdminFmt.dateTime(context, c.scheduledAt)} vers ${emailPeople(c.stat('recipients'), fr)}.'
                : 'It goes out by itself on ${AdminFmt.dateTime(context, c.scheduledAt)} to ${emailPeople(c.stat('recipients'), fr)}.',
          ),
        if (c.status == 'paused')
          MarketingBanner(
            icon: Icons.pause_circle_outline,
            color: AppColors.warn,
            title: fr ? 'En pause' : 'Paused',
            text: fr
                ? (queued <= 1 ? '$queued personne ne l’a pas encore reçu.' : '$queued personnes ne l’ont pas encore reçu.')
                : (queued == 1 ? '1 person has not received it yet.' : '$queued people have not received it yet.'),
          ),
        if (c.note == 'daily_limit')
          MarketingBanner(
            icon: Icons.hourglass_bottom,
            color: AppColors.adminAccent,
            title: fr ? 'Quota du jour atteint' : 'Daily allowance reached',
            text: fr ? 'La suite part demain, toute seule.' : 'The rest goes out tomorrow, by itself.',
          ),
        Wrap(
          spacing: 8,
          runSpacing: 8,
          children: [
            if (c.isDraft) ...[
              AdminButton(fr ? 'Modifier' : 'Edit', key: const Key('email-edit'), icon: Icons.edit_outlined, primary: false, onPressed: idle(_edit)),
              AdminButton(fr ? 'Envoyer un test' : 'Send a test', key: const Key('email-test'), icon: Icons.science_outlined, primary: false, onPressed: idle(_test)),
              AdminButton(fr ? 'Envoyer' : 'Send', key: const Key('email-send'), icon: Icons.send, onPressed: missing.isEmpty ? idle(() => _send()) : null),
              AdminButton(fr ? 'Programmer' : 'Schedule', key: const Key('email-schedule'), icon: Icons.schedule, primary: false, onPressed: missing.isEmpty ? idle(() => _send(later: true)) : null),
            ],
            if (c.status == 'scheduled')
              AdminButton(fr ? 'Repasser en brouillon' : 'Back to draft', icon: Icons.edit_note, primary: false, onPressed: idle(() => _post('unschedule', fr ? 'Revenu en brouillon : il ne partira pas' : 'Back to draft: it will not go out'))),
            if (c.status == 'sending')
              AdminButton(fr ? 'Pause' : 'Pause', key: const Key('email-pause'), icon: Icons.pause_circle_outline, primary: false, onPressed: idle(() => _post('pause', fr ? 'En pause' : 'Paused'))),
            if (c.status == 'paused')
              AdminButton(fr ? 'Reprendre' : 'Resume', key: const Key('email-resume'), icon: Icons.play_circle_outline, onPressed: idle(() => _post('resume', fr ? 'Envoi repris' : 'Sending again'))),
            if (['sending', 'paused', 'scheduled'].contains(c.status))
              AdminButton(fr ? 'Annuler l’envoi' : 'Cancel', icon: Icons.stop_circle_outlined, primary: false, danger: true, onPressed: idle(_cancel)),
            if (failed > 0 && ['sending', 'paused', 'sent'].contains(c.status))
              AdminButton(fr ? 'Renvoyer les échecs ($failed)' : 'Retry failed ($failed)', key: const Key('email-retry'), icon: Icons.replay, primary: false, onPressed: idle(_retry)),
            AdminButton(fr ? 'Dupliquer' : 'Duplicate', icon: Icons.copy_all_outlined, primary: false, onPressed: idle(_duplicate)),
            _previewButton(c, fr),
            if (deletable) AdminButton(fr ? 'Supprimer' : 'Delete', key: const Key('email-delete'), icon: Icons.delete_outline, primary: false, danger: true, onPressed: idle(_delete)),
          ],
        ),
        if (c.status == 'sending' || c.status == 'paused') ...[
          const SizedBox(height: 14),
          Text(
            fr
                ? '${c.stat('recipients') - queued} sur ${c.stat('recipients')} envoyés · environ $perMinute par minute'
                : '${c.stat('recipients') - queued} of ${c.stat('recipients')} sent · about $perMinute a minute',
            style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700),
          ),
          const SizedBox(height: 6),
          ClipRRect(
            borderRadius: BorderRadius.circular(6),
            child: LinearProgressIndicator(
              key: const Key('email-progress'),
              value: c.progress,
              minHeight: 8,
              backgroundColor: AppColors.border,
              valueColor: AlwaysStoppedAnimation(c.status == 'paused' ? AppColors.warn : AppColors.adminAccent),
            ),
          ),
        ],
        if (!c.isDraft) ...[
          const SizedBox(height: 14),
          AdminGrid(
            minTileWidth: 140,
            maxColumns: 4,
            spacing: 10,
            children: [
              StatTile(
                label: fr ? 'Envoyés' : 'Sent',
                value: '${c.stat('sent')} / ${c.stat('recipients')}',
                sub: [
                  failed + bounced > 0 ? (fr ? '$failed échec(s) · $bounced rejeté(s)' : '$failed failed · $bounced bounced') : (fr ? 'Aucun échec' : 'No failure'),
                  if (skipped > 0) fr ? '$skipped non envoyé(s)' : '$skipped not sent',
                ].join(' · '),
                icon: Icons.send_outlined,
                color: failed + bounced > 0 ? AppColors.warn : AppColors.good,
              ),
              StatTile(
                label: fr ? 'Ouverts' : 'Opened',
                value: emailRate(s['open_rate'], fr: fr),
                sub: '${emailPeople(c.stat('opened'), fr)} · ${fr ? 'approximatif' : 'approximate'}',
                icon: Icons.drafts_outlined,
                color: AppColors.adminAccent,
              ),
              StatTile(label: fr ? 'Cliqués' : 'Clicked', value: emailRate(s['click_rate'], fr: fr), sub: emailPeople(c.stat('clicked'), fr), icon: Icons.ads_click, color: const Color(0xFF7C3AED)),
              if (c.usesForm)
                StatTile(
                  label: fr ? 'Réponses' : 'Answers',
                  value: '${c.stat('responses')}',
                  sub: fr ? '${emailRate(s['response_rate'], fr: fr)} des destinataires' : '${emailRate(s['response_rate'])} of recipients',
                  icon: Icons.assignment_turned_in_outlined,
                  color: AppColors.good,
                ),
              StatTile(
                label: fr ? 'Désinscrits' : 'Unsubscribed',
                value: '${c.stat('unsubscribed')}',
                sub: leaving
                    ? (fr ? '${emailRate(s['unsubscribe_rate'], fr: fr)} · plus de 1 %, c’est beaucoup' : '${emailRate(s['unsubscribe_rate'])} · above 1% is a lot')
                    : emailRate(s['unsubscribe_rate'], fr: fr),
                icon: Icons.person_off_outlined,
                color: leaving ? AppColors.warn : AppColors.textMuted,
              ),
            ],
          ),
        ],

        // The answers to the form.
        if (c.usesForm || _answers.isNotEmpty) EmailAnswersSection(base: _base, emailName: c.name, answers: _answers, fields: _fields, onChanged: _load),

        if (!c.isDraft) ...[
          EmailResultsSection(links: _links, bySource: _bySource, days: _days),
          EmailRecipientsSection(base: _base, refresh: _reads),
        ],
      ],
    );
  }
}
