import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:intl/intl.dart';
import 'package:url_launcher/url_launcher.dart';
import '../../../core/api/api_client.dart';
import '../../../core/constants/app_colors.dart';
import '../../../core/constants/app_typography.dart';
import '../../../core/localization/translations.dart';
import '../common/admin_export.dart';
import '../common/admin_kit.dart';
import 'email_model.dart';

/// The answers to the email's form: search a person, change the follow-up
/// from the row, open one answer, take the whole list out as a CSV file.
class EmailAnswersSection extends ConsumerStatefulWidget {
  /// `/admin/email-campaigns/{id}`.
  final String base;
  final String emailName;
  final List<FormAnswer> answers;
  final List<Map<String, dynamic>> fields;

  /// Called after a change, so the email is read again.
  final Future<void> Function() onChanged;
  const EmailAnswersSection({super.key, required this.base, required this.emailName, required this.answers, required this.fields, required this.onChanged});

  @override
  ConsumerState<EmailAnswersSection> createState() => _EmailAnswersSectionState();
}

class _EmailAnswersSectionState extends ConsumerState<EmailAnswersSection> {
  String _query = '';
  int? _saving;
  bool _exporting = false;

  bool _found(FormAnswer a) {
    final q = _query.trim().toLowerCase();
    return q.isEmpty || '${a.name} ${a.email} ${a.phone ?? ''}'.toLowerCase().contains(q);
  }

  Future<void> _open(FormAnswer a) async {
    final changed = await showAdminPanel<bool>(
      context,
      tabletWidth: 560,
      builder: (_) => EmailAnswerPanel(base: widget.base, answer: a, fields: widget.fields),
    );
    if (changed == true && mounted) await widget.onChanged();
  }

  Future<void> _setStatus(FormAnswer a, String status) async {
    if (status == a.status) return;
    final fr = context.isFrench;
    setState(() => _saving = a.id);
    try {
      await ref.read(apiClientProvider).patch('${widget.base}/responses/${a.id}', data: {'status': status});
      if (!mounted) return;
      adminToast(context, fr ? 'Suivi enregistré' : 'Follow-up saved');
      await widget.onChanged();
    } catch (e) {
      if (mounted) adminToast(context, emailErrorText(context, e), error: true);
    } finally {
      if (mounted) setState(() => _saving = null);
    }
  }

  /// Every answer, one line each, as the website exports them.
  Future<void> _export() async {
    final fr = context.isFrench;
    final stamp = DateFormat('yyyy-MM-dd HH:mm');
    setState(() => _exporting = true);
    await saveAdminCsv(
      context,
      fileName: '${adminFileSlug(widget.emailName, fallback: 'email')}-answers.csv',
      rows: [
        ['Date', fr ? 'Nom' : 'Name', 'Email', fr ? 'Téléphone' : 'Phone', fr ? 'Langue' : 'Language', fr ? 'Statut' : 'Status', for (final f in widget.fields) fieldLabel(f, fr), 'Notes'],
        for (final a in widget.answers)
          [
            a.createdAt == null ? '' : stamp.format(a.createdAt!),
            a.name,
            a.email,
            a.phone ?? '',
            a.lang,
            responseStatusLabel(a.status, fr),
            for (final f in widget.fields) a.answer(J.s(f['id'])),
            a.notes,
          ],
      ],
      emptyMessage: fr ? 'Aucune réponse à exporter.' : 'There is no answer to export.',
    );
    if (mounted) setState(() => _exporting = false);
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final all = widget.answers;
    final fresh = all.where((a) => a.status == 'new').length;
    final shown = all.where(_found).toList();
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        PanelSection(
          fr
              ? 'Réponses (${all.length})${fresh > 0 ? ' · $fresh ${fresh == 1 ? 'nouvelle' : 'nouvelles'}' : ''}'
              : 'Answers (${all.length})${fresh > 0 ? ' · $fresh new' : ''}',
        ),
        if (all.isEmpty)
          AdminEmpty(
            icon: Icons.assignment_outlined,
            title: fr ? 'Pas encore de réponse' : 'No answer yet',
            message: fr
                ? 'Quand quelqu’un remplit le formulaire, ses réponses arrivent ici et vous recevez une notification.'
                : 'When someone fills the form, their answers arrive here and you get a notification.',
          )
        else ...[
          Row(
            children: [
              Expanded(
                child: AdminSearchField(
                  key: const Key('email-answers-search'),
                  hint: fr ? 'Rechercher un nom, un email, un téléphone' : 'Search a name, an email, a phone',
                  onChanged: (v) => setState(() => _query = v),
                ),
              ),
              const SizedBox(width: 4),
              IconButton(
                key: const Key('email-answers-export'),
                tooltip: fr ? 'Exporter (CSV)' : 'Export (CSV)',
                onPressed: _exporting ? null : _export,
                icon: const Icon(Icons.download_outlined, color: AppColors.adminAccent),
              ),
            ],
          ),
          const SizedBox(height: 10),
          if (shown.isEmpty)
            Padding(
              padding: const EdgeInsets.symmetric(vertical: 12),
              child: Text(
                fr ? 'Aucune réponse ne correspond à « ${_query.trim()} ».' : 'No answer matches « ${_query.trim()} ».',
                style: AppTypography.bodySmall.copyWith(color: AppColors.textMuted),
              ),
            )
          else
            for (final a in shown) _tile(fr, a),
        ],
      ],
    );
  }

  Widget _tile(bool fr, FormAnswer a) {
    final summary = widget.fields
        .where((f) => !['name', 'email', 'phone'].contains(f['type']) && a.answer(J.s(f['id'])).isNotEmpty)
        .map((f) => '${fieldLabel(f, fr)} : ${a.answer(J.s(f['id']))}')
        .join(' · ');
    return Card(
      key: Key('email-answer-${a.id}'),
      margin: const EdgeInsets.only(bottom: 8),
      elevation: 0,
      color: a.status == 'new' ? AppColors.adminAccent.withValues(alpha: 0.05) : AppColors.pureWhite,
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12), side: const BorderSide(color: AppColors.border)),
      child: InkWell(
        borderRadius: BorderRadius.circular(12),
        onTap: () => _open(a),
        child: Padding(
          padding: const EdgeInsets.fromLTRB(12, 4, 4, 12),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                children: [
                  Expanded(
                    child: Text(a.name.isEmpty ? a.email : a.name, maxLines: 1, overflow: TextOverflow.ellipsis, style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w800, color: AppColors.ink)),
                  ),
                  // The follow-up changes here, without opening the answer.
                  PopupMenuButton<String>(
                    key: Key('email-answer-row-status-${a.id}'),
                    tooltip: fr ? 'Changer le suivi' : 'Change the follow-up',
                    enabled: _saving == null,
                    initialValue: a.status,
                    onSelected: (st) => _setStatus(a, st),
                    itemBuilder: (_) => [for (final st in emailResponseStatuses) PopupMenuItem(value: st, child: Text(responseStatusLabel(st, fr)))],
                    child: ConstrainedBox(
                      constraints: const BoxConstraints(minHeight: 44),
                      child: Padding(
                        padding: const EdgeInsets.only(left: 8),
                        child: Row(
                          mainAxisSize: MainAxisSize.min,
                          children: [
                            if (_saving == a.id)
                              const SizedBox(width: 14, height: 14, child: CircularProgressIndicator(strokeWidth: 2, color: AppColors.adminAccent))
                            else
                              Pill(responseStatusLabel(a.status, fr), color: responseStatusColor(a.status)),
                            const Icon(Icons.arrow_drop_down, size: 20, color: AppColors.textMuted),
                          ],
                        ),
                      ),
                    ),
                  ),
                ],
              ),
              Padding(
                padding: const EdgeInsets.only(right: 8),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      [a.email, ?a.phone, AdminFmt.dateTime(context, a.createdAt)].join(' · '),
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                      style: AppTypography.caption.copyWith(color: AppColors.textMuted),
                    ),
                    if (summary.isNotEmpty) ...[
                      const SizedBox(height: 4),
                      Text(summary, maxLines: 2, overflow: TextOverflow.ellipsis, style: AppTypography.caption.copyWith(color: AppColors.text)),
                    ],
                  ],
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}

/// One answer to the form: every answer, the ways to reach the person, the
/// follow-up (new, contacted, done) and the team's notes. Pops true when it changed.
class EmailAnswerPanel extends ConsumerStatefulWidget {
  final String base;
  final FormAnswer answer;
  final List<Map<String, dynamic>> fields;
  const EmailAnswerPanel({super.key, required this.base, required this.answer, required this.fields});

  @override
  ConsumerState<EmailAnswerPanel> createState() => _EmailAnswerPanelState();
}

class _EmailAnswerPanelState extends ConsumerState<EmailAnswerPanel> {
  late String _status = widget.answer.status;
  late final _notes = TextEditingController(text: widget.answer.notes);
  bool _changed = false;
  bool _saving = false;

  FormAnswer get _a => widget.answer;

  @override
  void dispose() {
    _notes.dispose();
    super.dispose();
  }

  Future<void> _patch(Map<String, dynamic> body, String done) async {
    setState(() => _saving = true);
    try {
      await ref.read(apiClientProvider).patch('${widget.base}/responses/${_a.id}', data: body);
      _changed = true;
      if (mounted) adminToast(context, done);
    } catch (e) {
      if (mounted) adminToast(context, emailErrorText(context, e), error: true);
    } finally {
      if (mounted) setState(() => _saving = false);
    }
  }

  Future<void> _open(Uri uri) async {
    if (!await launchUrl(uri, mode: LaunchMode.externalApplication) && mounted) {
      adminToast(context, context.isFrench ? 'Impossible d’ouvrir.' : 'This could not be opened.', error: true);
    }
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final phone = _a.phone;
    final digits = phone?.replaceAll(RegExp(r'[^\d]'), '') ?? '';
    return PopScope(
      canPop: false,
      onPopInvokedWithResult: (didPop, _) {
        if (!didPop) Navigator.of(context).pop(_changed);
      },
      child: AdminPanel(
        title: _a.name.isEmpty ? _a.email : _a.name,
        subtitle: '${AdminFmt.dateTime(context, _a.createdAt)} · ${_a.lang.toUpperCase()}${_a.source == null ? '' : ' · ${sourceLabel(_a.source!, fr)}'}',
        actions: [AdminButton(fr ? 'Terminé' : 'Done', key: const Key('email-answer-done'), onPressed: () => Navigator.of(context).pop(_changed))],
        children: [
          Wrap(
            spacing: 8,
            runSpacing: 8,
            children: [
              AdminButton('Email', icon: Icons.mail_outline, primary: false, onPressed: () => _open(Uri(scheme: 'mailto', path: _a.email))),
              if (phone != null) AdminButton(fr ? 'Appeler' : 'Call', icon: Icons.call_outlined, primary: false, onPressed: () => _open(Uri(scheme: 'tel', path: phone))),
              if (digits.length >= 6) AdminButton('WhatsApp', icon: Icons.forum_outlined, primary: false, onPressed: () => _open(Uri.parse('https://wa.me/$digits'))),
            ],
          ),
          PanelSection(fr ? 'Ses réponses' : 'Their answers'),
          InfoRow(icon: Icons.alternate_email, label: 'Email', value: _a.email),
          if (phone != null) InfoRow(icon: Icons.phone_outlined, label: fr ? 'Téléphone' : 'Phone', value: phone),
          for (final f in widget.fields.where((f) => !['name', 'email', 'phone'].contains(f['type'])))
            InfoRow(icon: Icons.chat_bubble_outline, label: fieldLabel(f, fr), value: _a.answer(J.s(f['id'])).isEmpty ? '—' : _a.answer(J.s(f['id']))),
          PanelSection(fr ? 'Suivi' : 'Follow-up'),
          Wrap(
            spacing: 6,
            runSpacing: 6,
            children: [
              for (final st in emailResponseStatuses)
                ChoiceChip(
                  key: Key('email-answer-status-$st'),
                  label: Text(responseStatusLabel(st, fr)),
                  selected: _status == st,
                  onSelected: _saving
                      ? null
                      : (_) {
                          setState(() => _status = st);
                          _patch({'status': st}, fr ? 'Suivi enregistré' : 'Follow-up saved');
                        },
                ),
            ],
          ),
          const SizedBox(height: 12),
          AdminField(key: const Key('email-answer-notes'), label: fr ? 'Notes (visibles par l’équipe seulement)' : 'Notes (only the team sees them)', controller: _notes, maxLines: 4),
          Align(
            alignment: Alignment.centerLeft,
            child: AdminButton(
              fr ? 'Enregistrer les notes' : 'Save the notes',
              key: const Key('email-answer-save-notes'),
              icon: Icons.check,
              primary: false,
              busy: _saving,
              onPressed: _saving ? null : () => _patch({'notes': _notes.text.trim()}, fr ? 'Notes enregistrées' : 'Notes saved'),
            ),
          ),
        ],
      ),
    );
  }
}
