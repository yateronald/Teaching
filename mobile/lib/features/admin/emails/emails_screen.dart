import 'dart:async';

import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../core/api/api_client.dart';
import '../../../core/constants/app_colors.dart';
import '../../../core/constants/app_typography.dart';
import '../../../core/localization/translations.dart';
import '../common/admin_kit.dart';
import '../marketing/marketing_widgets.dart' show MarketingBanner;
import 'email_detail_panel.dart';
import 'email_editor_panel.dart';
import 'email_model.dart';
import 'email_sender_panel.dart';
import 'email_suppressions_panel.dart';

/// Email campaigns: emails to students, exam candidates, people who asked for
/// a trial class and people who registered for an offer, written by the AI in
/// French and English, with what each one brought.
class EmailsScreen extends ConsumerStatefulWidget {
  const EmailsScreen({super.key});

  @override
  ConsumerState<EmailsScreen> createState() => _EmailsScreenState();
}

class _EmailsScreenState extends ConsumerState<EmailsScreen> {
  List<EmailCampaign> _emails = [];
  Map<String, dynamic> _summary = {};
  Map<String, dynamic> _meta = {};
  bool _loading = true;
  bool _notInstalled = false;
  String? _error;
  String _filter = 'all';
  String _query = '';
  // While an email goes out, the list follows it every few seconds (not under an open panel).
  Timer? _follow;
  bool _panelOpen = false;

  @override
  void initState() {
    super.initState();
    _load();
  }

  @override
  void dispose() {
    _follow?.cancel();
    super.dispose();
  }

  Future<void> _load() async {
    setState(() {
      _loading = _emails.isEmpty && !_notInstalled;
      _error = null;
    });
    try {
      final api = ref.read(apiClientProvider);
      final results = await Future.wait([api.get('/admin/email-campaigns'), api.get('/admin/email-campaigns/meta')]);
      if (!mounted) return;
      final data = J.map(results[0].data);
      setState(() {
        _emails = J.list(data, ['campaigns']).map(EmailCampaign.new).toList();
        _summary = J.map(data['summary']);
        _meta = J.map(results[1].data);
        _notInstalled = false;
        _loading = false;
      });
    } catch (e) {
      if (!mounted) return;
      setState(() {
        _notInstalled = emailsNotInstalled(e);
        _error = emailErrorText(context, e);
        _loading = false;
      });
    }
    _follow?.cancel();
    if (mounted && _emails.any((c) => c.status == 'sending')) {
      _follow = Timer(const Duration(seconds: 5), () {
        if (mounted && !_panelOpen) _load();
      });
    }
  }

  /// Opens a panel over the list; the list is read again when it closes.
  Future<T?> _panel<T>(double width, WidgetBuilder builder) async {
    _panelOpen = true;
    try {
      return await showAdminPanel<T>(context, tabletWidth: width, builder: builder);
    } finally {
      _panelOpen = false;
    }
  }

  /// The name of the email, or its subject in either language.
  bool _found(EmailCampaign c) {
    final q = _query.trim().toLowerCase();
    if (q.isEmpty) return true;
    return '${J.s(c.raw['name'])} ${J.s(c.words('fr')['subject'])} ${J.s(c.words('en')['subject'])}'.toLowerCase().contains(q);
  }

  bool _matches(EmailCampaign c, String f) => switch (f) {
    'draft' => c.isDraft,
    'live' => ['scheduled', 'sending', 'paused'].contains(c.status),
    'sent' => ['sent', 'cancelled'].contains(c.status),
    _ => true,
  };

  Future<void> _create() async {
    final id = await _panel<int>(680, (_) => EmailEditorPanel(meta: _meta));
    if (!mounted) return;
    await _load();
    if (id != null && id > 0 && mounted) await _open(id);
  }

  Future<void> _open(int id) async {
    final next = await _panel<int>(680, (_) => EmailDetailPanel(emailId: id, meta: _meta));
    if (!mounted) return;
    await _load();
    if (next != null && next > 0 && next != id && mounted) await _open(next);
  }

  Future<void> _sender() async {
    final saved = await _panel<bool>(560, (_) => EmailSenderPanel(meta: _meta));
    if (!mounted) return;
    if (saved == true) adminToast(context, context.isFrench ? 'Expéditeur enregistré' : 'Sender details saved');
    await _load();
  }

  /// The addresses that never receive a campaign.
  Future<void> _suppressions() async {
    await _panel<bool>(560, (_) => const EmailSuppressionsPanel());
    if (mounted) await _load();
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    if (_loading) return const AdminLoading();
    if (_notInstalled) {
      return AdminPage(
        onRefresh: _load,
        children: [
          _header(fr),
          AdminEmpty(
            icon: Icons.build_circle_outlined,
            title: fr ? 'Les campagnes email ne sont pas encore installées' : 'Email campaigns are not installed yet',
            message: fr
                ? 'Lancez backend/database/run-email-campaigns-migration.js sur le serveur, puis revenez ici.'
                : 'Run backend/database/run-email-campaigns-migration.js on the server, then come back here.',
          ),
        ],
      );
    }
    if (_error != null && _emails.isEmpty) return AdminError(message: _error!, onRetry: _load);

    final s = _summary;
    final list = _emails.where((c) => _matches(c, _filter) && _found(c)).toList();
    int count(String f) => _emails.where((c) => _matches(c, f)).length;
    final noAddress = J.s(J.map(_meta['settings'])['postal_address']).trim().isEmpty;
    final sent30 = J.i(s['sent_30d']);
    final left30 = J.i(s['unsubscribed_30d']);
    // Above 1 % of unsubscribes, the school is writing too often or to the wrong people.
    final leaving = sent30 > 0 && left30 / sent30 > 0.01;

    return AdminPage(
      onRefresh: _load,
      toolbar: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Row(
            children: [
              Expanded(
                child: AdminSearchField(key: const Key('emails-search'), hint: fr ? 'Rechercher un email' : 'Search emails', onChanged: (v) => setState(() => _query = v)),
              ),
              const SizedBox(width: 8),
              AdminButton(fr ? 'Nouvel email' : 'New email', key: const Key('emails-new'), icon: Icons.add, onPressed: _create),
            ],
          ),
          const SizedBox(height: 10),
          AdminFilterChips<String>(
            options: [
              FilterOption('all', fr ? 'Tous' : 'All', count: _emails.length),
              FilterOption('draft', fr ? 'Brouillons' : 'Drafts', count: count('draft')),
              FilterOption('live', fr ? 'Programmés et en cours' : 'Scheduled & sending', count: count('live')),
              FilterOption('sent', fr ? 'Envoyés' : 'Sent', count: count('sent')),
            ],
            selected: _filter,
            onSelected: (v) => setState(() => _filter = v),
          ),
        ],
      ),
      children: [
        _header(fr),
        Padding(
          padding: const EdgeInsets.only(bottom: 14),
          child: Wrap(
            spacing: 8,
            runSpacing: 8,
            children: [
              AdminButton(fr ? 'Expéditeur' : 'Sender details', key: const Key('emails-sender'), icon: Icons.badge_outlined, primary: false, onPressed: _sender),
              AdminButton(
                fr ? 'Désinscrits (${J.i(_meta['suppressions'])})' : 'Unsubscribed (${J.i(_meta['suppressions'])})',
                key: const Key('emails-suppressions'),
                icon: Icons.person_off_outlined,
                primary: false,
                onPressed: _suppressions,
              ),
            ],
          ),
        ),
        if (noAddress) ...[
          MarketingBanner(
            icon: Icons.location_on_outlined,
            color: AppColors.warn,
            title: fr ? 'Ajoutez l’adresse postale de l’école' : 'Add the school’s postal address',
            text: fr
                ? 'Chaque email doit l’afficher (loi canadienne anti-pourriel). Aucun envoi tant qu’elle manque.'
                : 'Every email must show it (Canada’s anti-spam law). Emails cannot be sent until it is set.',
          ),
          Padding(
            padding: const EdgeInsets.only(bottom: 14),
            child: Align(
              alignment: Alignment.centerLeft,
              child: AdminButton(fr ? 'Ajouter l’adresse' : 'Add the address', key: const Key('emails-add-address'), icon: Icons.add_location_alt_outlined, primary: false, onPressed: _sender),
            ),
          ),
        ],
        AdminGrid(
          minTileWidth: 150,
          maxColumns: 4,
          spacing: 10,
          children: [
            StatTile(
              label: fr ? 'Envoyés · 30 jours' : 'Sent · 30 days',
              value: AdminFmt.number(context, J.i(s['sent_30d'])),
              sub: J.i(s['sending']) > 0
                  ? (fr ? '${J.i(s['sending'])} en cours d’envoi' : '${J.i(s['sending'])} sending now')
                  : J.i(s['scheduled']) > 0
                      ? (fr ? '${J.i(s['scheduled'])} ${J.i(s['scheduled']) == 1 ? 'programmé' : 'programmés'}' : '${J.i(s['scheduled'])} scheduled')
                      : (fr ? 'Rien de programmé' : 'Nothing scheduled'),
              icon: Icons.send_outlined,
            ),
            StatTile(
              label: fr ? 'Ouverts' : 'Opened',
              value: emailRate(s['open_rate_30d'], fr: fr),
              sub: fr ? 'Approximatif : certaines messageries ouvrent tout' : 'Approximate: some mail apps open every email',
              icon: Icons.drafts_outlined,
              color: AppColors.adminAccent,
            ),
            StatTile(
              label: fr ? 'Cliqués' : 'Clicked',
              value: emailRate(s['click_rate_30d'], fr: fr),
              sub: fr
                  ? '${emailPeople(J.i(s['clicked_30d']), true)} ${J.i(s['clicked_30d']) <= 1 ? 'a cliqué' : 'ont cliqué'}'
                  : '${emailPeople(J.i(s['clicked_30d']), false)} clicked',
              icon: Icons.ads_click,
              color: const Color(0xFF7C3AED),
            ),
            StatTile(
              label: fr ? 'Nouvelles réponses' : 'New answers',
              value: '${J.i(s['new_responses'])}',
              sub: fr ? 'Formulaires remplis, pas encore traités' : 'Forms answered, not followed up yet',
              icon: Icons.assignment_turned_in_outlined,
              color: J.i(s['new_responses']) > 0 ? AppColors.warn : AppColors.good,
            ),
            StatTile(
              key: const Key('emails-unsubscribed-tile'),
              label: fr ? 'Désinscrits · 30 jours' : 'Unsubscribed · 30 days',
              value: '$left30',
              sub: leaving
                  ? (fr ? 'Plus de 1 % : écrivez moins souvent, ou à des personnes mieux choisies' : 'Above 1%: send less often, or to better-chosen people')
                  : (fr
                      ? '${J.i(_meta['suppressions'])} ${J.i(_meta['suppressions']) <= 1 ? 'adresse jamais contactée' : 'adresses jamais contactées'}'
                      : '${J.i(_meta['suppressions'])} ${J.i(_meta['suppressions']) == 1 ? 'address' : 'addresses'} never emailed'),
              icon: Icons.person_off_outlined,
              color: leaving ? AppColors.warn : AppColors.textMuted,
              onTap: _suppressions,
            ),
          ],
        ),
        const SizedBox(height: 16),
        if (list.isEmpty)
          AdminEmpty(
            icon: Icons.mail_outline,
            title: _emails.isEmpty ? (fr ? 'Aucun email pour l’instant' : 'No email yet') : (fr ? 'Aucun email ne correspond' : 'No email matches'),
            message: _emails.isEmpty
                ? (fr
                      ? 'Dites à l’IA à qui il s’adresse et ce que vous voulez : elle l’écrit en français et en anglais, avec un formulaire si besoin, et propose son design.'
                      : 'Tell the AI who it is for and what you want: it writes it in French and English, with a form if needed, and proposes its design.')
                : (fr ? 'Essayez une autre recherche ou un autre filtre.' : 'Try another search or filter.'),
          )
        else
          AdminGrid(
            minTileWidth: 300,
            maxColumns: 3,
            spacing: 12,
            children: [for (final c in list) _EmailCard(email: c, onTap: () => _open(c.id))],
          ),
      ],
    );
  }

  Widget _header(bool fr) => AdminHeader(
    overline: fr ? 'Gestion' : 'Management',
    title: fr ? 'Campagnes email' : 'Email campaigns',
    subtitle: fr
        ? 'Des emails à vos élèves, candidats, demandes de cours d’essai et inscrits, écrits par l’IA en français et en anglais.'
        : 'Emails to your students, candidates, trial requests and registrations, written by the AI in French and English.',
  );
}

class _EmailCard extends StatelessWidget {
  final EmailCampaign email;
  final VoidCallback onTap;
  const _EmailCard({required this.email, required this.onTap});

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final c = email;
    final when = c.status == 'scheduled'
        ? (fr ? 'Le ${AdminFmt.dateTime(context, c.scheduledAt)}' : 'On ${AdminFmt.dateTime(context, c.scheduledAt)}')
        : c.startedAt != null
        ? AdminFmt.dateTime(context, c.finishedAt ?? c.startedAt)
        : (fr ? 'Modifié ${AdminFmt.relative(context, c.updatedAt)}' : 'Edited ${AdminFmt.relative(context, c.updatedAt)}');
    return AdminCard(
      padding: EdgeInsets.zero,
      child: InkWell(
        onTap: onTap,
        borderRadius: BorderRadius.circular(14),
        child: Padding(
          padding: const EdgeInsets.all(14),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                children: [
                  const Icon(Icons.mail_outline, size: 20, color: AppColors.adminAccent),
                  const SizedBox(width: 8),
                  Expanded(
                    child: Text(c.name, maxLines: 1, overflow: TextOverflow.ellipsis, style: AppTypography.bodyMedium.copyWith(fontWeight: FontWeight.w800, color: AppColors.ink)),
                  ),
                  Pill(emailStatusLabel(c.status, fr), color: emailStatusColor(c.status)),
                ],
              ),
              const SizedBox(height: 4),
              Text(c.subject(fr), maxLines: 1, overflow: TextOverflow.ellipsis, style: AppTypography.caption.copyWith(color: AppColors.textMuted)),
              const SizedBox(height: 10),
              if (c.status == 'sending') ...[
                ClipRRect(borderRadius: BorderRadius.circular(4), child: LinearProgressIndicator(value: c.progress, minHeight: 6)),
                const SizedBox(height: 8),
              ],
              Wrap(
                spacing: 14,
                runSpacing: 4,
                children: [
                  _fact(Icons.schedule, when),
                  for (final k in ['primary', 'secondary'])
                    if (J.map(c.buttons[k])['action'] != 'none') _fact(actionIcon(J.s(J.map(c.buttons[k])['action'])), actionLabel(J.s(J.map(c.buttons[k])['action']), fr)),
                  if (c.isDraft && c.stat('recipients') > 0) _fact(Icons.people_outline, '${c.stat('recipients')}'),
                ],
              ),
              if (!c.isDraft) ...[
                const SizedBox(height: 10),
                const Divider(height: 1, color: AppColors.borderSoft),
                const SizedBox(height: 10),
                Row(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Expanded(
                      child: _figure(
                        fr ? 'Destinataires' : 'Recipients',
                        c.stat('recipients') > 0 ? '${c.stat('recipients')}' : '—',
                        c.status == 'sending'
                            ? (fr ? '${(c.progress * 100).round()} % envoyés' : '${(c.progress * 100).round()}% sent')
                            : c.stat('failed') > 0
                                ? (fr ? '${c.stat('failed')} ${c.stat('failed') == 1 ? 'échec' : 'échecs'}' : '${c.stat('failed')} failed')
                                : c.stat('recipients') > 0
                                    ? (fr ? '${c.stat('sent')} remis' : '${c.stat('sent')} delivered')
                                    : (fr ? 'pas encore envoyé' : 'not sent yet'),
                        warn: c.status != 'sending' && c.stat('failed') > 0,
                      ),
                    ),
                    Expanded(child: _figure(fr ? 'Ouverts' : 'Opened', emailRate(c.stats['open_rate'], fr: fr), emailPeople(c.stat('opened'), fr))),
                    Expanded(
                      child: _figure(
                        fr ? 'Clics' : 'Clicked',
                        emailRate(c.stats['click_rate'], fr: fr),
                        c.stat('responses') > 0
                            ? (fr ? '${c.stat('responses')} ${c.stat('responses') == 1 ? 'réponse' : 'réponses'}' : '${c.stat('responses')} answer(s)')
                            : emailPeople(c.stat('clicked'), fr),
                      ),
                    ),
                  ],
                ),
              ],
            ],
          ),
        ),
      ),
    );
  }

  /// One figure of a sent email: what it counts, the number, and a word under it.
  Widget _figure(String label, String value, String sub, {bool warn = false}) => Column(
    crossAxisAlignment: CrossAxisAlignment.start,
    children: [
      Text(label, maxLines: 1, overflow: TextOverflow.ellipsis, style: AppTypography.caption.copyWith(fontSize: 11, color: AppColors.textMuted)),
      Text(value, style: AppTypography.bodyMedium.copyWith(fontWeight: FontWeight.w800, color: AppColors.ink)),
      Text(sub, maxLines: 2, overflow: TextOverflow.ellipsis, style: AppTypography.caption.copyWith(fontSize: 11, color: warn ? AppColors.bad : AppColors.textMuted)),
    ],
  );

  Widget _fact(IconData icon, String text) => Row(
    mainAxisSize: MainAxisSize.min,
    children: [
      Icon(icon, size: 14, color: AppColors.textMuted),
      const SizedBox(width: 4),
      Flexible(child: Text(text, maxLines: 1, overflow: TextOverflow.ellipsis, style: AppTypography.caption.copyWith(color: AppColors.textMuted))),
    ],
  );
}
