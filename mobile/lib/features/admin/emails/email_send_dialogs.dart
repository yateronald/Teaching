import 'package:flutter/material.dart';
import '../../../core/constants/app_colors.dart';
import '../../../core/constants/app_typography.dart';
import '../../../core/localization/translations.dart';
import '../common/admin_kit.dart';
import 'email_model.dart';

/// Asks where a test goes and which version to send. Answers what to post to
/// `/test`, or nothing when the admin gave up.
Future<Map<String, dynamic>?> askEmailTest(BuildContext context, {required EmailCampaign campaign, required String address}) => showDialog<Map<String, dynamic>>(
  context: context,
  builder: (_) => _TestDialog(address: address, bilingual: campaign.languageMode == 'both'),
);

class _TestDialog extends StatefulWidget {
  final String address;
  final bool bilingual;
  const _TestDialog({required this.address, required this.bilingual});

  @override
  State<_TestDialog> createState() => _TestDialogState();
}

class _TestDialogState extends State<_TestDialog> {
  late final _to = TextEditingController(text: widget.address);
  String _lang = 'auto';

  @override
  void dispose() {
    _to.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final note = AppTypography.caption.copyWith(color: AppColors.textMuted, height: 1.4);
    // Scrollable: on a small phone the keyboard leaves little room.
    return AlertDialog(
      scrollable: true,
      insetPadding: const EdgeInsets.symmetric(horizontal: 20, vertical: 24),
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
      title: Text(fr ? 'Envoyer un test' : 'Send a test', style: AppTypography.titleMedium.copyWith(fontWeight: FontWeight.w800)),
      content: SizedBox(
        width: 440,
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Text(
              fr
                  ? '« [TEST] » est ajouté à l’objet. Les liens ne sont pas comptés ; le formulaire s’ouvre en aperçu (rien n’est enregistré).'
                  : '« [TEST] » is added to the subject. Links are not counted; the form opens in preview (nothing is kept).',
              style: AppTypography.bodyMedium.copyWith(color: AppColors.text, height: 1.45),
            ),
            const SizedBox(height: 14),
            AdminField(key: const Key('email-test-to'), label: fr ? 'À' : 'To', controller: _to, keyboardType: TextInputType.emailAddress),
            Text(fr ? '5 adresses au plus, séparées par une virgule.' : 'Up to 5 addresses, separated by a comma.', style: note),
            const SizedBox(height: 14),
            Text('Version', style: AppTypography.caption.copyWith(color: AppColors.text, fontWeight: FontWeight.w700)),
            _Choices<String>(
              name: 'email-test-version',
              options: [
                ('auto', widget.bilingual ? (fr ? 'Bilingue (français et anglais)' : 'Bilingual (French and English)') : (fr ? 'Chaque version, l’une après l’autre' : 'Each version, one after the other')),
                ('fr', fr ? 'Français seulement' : 'French only'),
                ('en', fr ? 'Anglais seulement' : 'English only'),
              ],
              selected: _lang,
              onSelected: (v) => setState(() => _lang = v),
            ),
          ],
        ),
      ),
      actions: [
        TextButton(onPressed: () => Navigator.pop(context), child: Text(fr ? 'Annuler' : 'Cancel')),
        FilledButton(
          key: const Key('email-test-confirm'),
          // « Each version » is what the server does when no version is named.
          onPressed: () => Navigator.pop(context, <String, dynamic>{'to': _to.text.trim(), if (_lang != 'auto') 'lang': _lang}),
          style: FilledButton.styleFrom(backgroundColor: AppColors.adminAccent),
          child: Text(fr ? 'Envoyer le test' : 'Send the test'),
        ),
      ],
    );
  }
}

/// A few choices, one per row: each stays in view and easy to tap in a narrow dialog.
class _Choices<T> extends StatelessWidget {
  final String name;
  final List<(T, String)> options;
  final T selected;
  final ValueChanged<T> onSelected;
  const _Choices({required this.name, required this.options, required this.selected, required this.onSelected});

  @override
  Widget build(BuildContext context) => RadioGroup<T>(
    key: Key(name),
    groupValue: selected,
    onChanged: (v) {
      if (v != null) onSelected(v);
    },
    child: Column(
      mainAxisSize: MainAxisSize.min,
      children: [
        for (final (value, label) in options)
          RadioListTile<T>(
            key: Key('$name-$value'),
            value: value,
            dense: true,
            contentPadding: EdgeInsets.zero,
            activeColor: AppColors.adminAccent,
            title: Text(label, style: AppTypography.bodySmall.copyWith(color: AppColors.ink, fontWeight: FontWeight.w600)),
          ),
      ],
    ),
  );
}

/// What the admin decided in the send dialog: now, or at a moment to come.
class EmailSendChoice {
  final DateTime? at;
  const EmailSendChoice([this.at]);
}

/// The last look before an email goes out: how many people (and from which
/// lists), now or later, how long it takes, and what is still missing.
Future<EmailSendChoice?> askEmailSend(
  BuildContext context, {
  required Map<String, dynamic> counts,
  required int perMinute,
  required List<String> missing,
  bool later = false,
}) => showDialog<EmailSendChoice>(
  context: context,
  builder: (_) => _SendDialog(counts: counts, perMinute: perMinute, missing: missing, later: later),
);

class _SendDialog extends StatefulWidget {
  final Map<String, dynamic> counts;
  final int perMinute;
  final List<String> missing;
  final bool later;
  const _SendDialog({required this.counts, required this.perMinute, required this.missing, required this.later});

  @override
  State<_SendDialog> createState() => _SendDialogState();
}

class _SendDialogState extends State<_SendDialog> {
  late bool _later = widget.later;
  late DateTime _at = _tomorrowMorning();

  static DateTime _tomorrowMorning() {
    final t = DateTime.now().add(const Duration(days: 1));
    return DateTime(t.year, t.month, t.day, 9);
  }

  Future<void> _pick() async {
    final now = DateTime.now();
    final today = DateTime(now.year, now.month, now.day);
    final day = await showDatePicker(
      context: context,
      initialDate: _at.isBefore(today) ? today : _at,
      firstDate: today,
      lastDate: today.add(const Duration(days: 90)),
    );
    if (day == null || !mounted) return;
    final time = await showTimePicker(context: context, initialTime: TimeOfDay.fromDateTime(_at));
    if (time == null || !mounted) return;
    setState(() => _at = DateTime(day.year, day.month, day.day, time.hour, time.minute));
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final total = J.i(widget.counts['total']);
    final bySource = J.map(widget.counts['by_source']);
    final suppressed = J.i(widget.counts['suppressed']);
    final lists = [
      for (final k in ['student', 'candidate', 'registration', 'demo'])
        if (J.i(bySource[k]) > 0) '${sourceLabel(k, fr)}${fr ? ' : ' : ': '}${J.i(bySource[k])}',
    ];
    final perMinute = widget.perMinute < 1 ? 1 : widget.perMinute;
    final minutes = total <= perMinute ? 1 : (total / perMinute).ceil();
    final past = _later && !_at.isAfter(DateTime.now());
    final ready = widget.missing.isEmpty && !past;
    final note = AppTypography.caption.copyWith(color: AppColors.textMuted, height: 1.4);
    final alert = AppTypography.caption.copyWith(color: AppColors.bad, height: 1.4, fontWeight: FontWeight.w600);

    return AlertDialog(
      scrollable: true,
      insetPadding: const EdgeInsets.symmetric(horizontal: 20, vertical: 24),
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
      title: Text(
        _later
            ? (fr ? 'Programmer pour ${emailPeople(total, fr)} ?' : 'Schedule for ${emailPeople(total, fr)}?')
            : (fr ? 'Envoyer à ${emailPeople(total, fr)} ?' : 'Send to ${emailPeople(total, fr)}?'),
        style: AppTypography.titleMedium.copyWith(fontWeight: FontWeight.w800),
      ),
      content: SizedBox(
        width: 440,
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            if (lists.isNotEmpty) Text(lists.join(' · '), style: AppTypography.bodySmall.copyWith(color: AppColors.text, height: 1.45)),
            if (suppressed > 0) ...[
              const SizedBox(height: 4),
              Text(
                fr
                    ? (suppressed == 1 ? '1 adresse désinscrite a été écartée.' : '$suppressed adresses désinscrites ont été écartées.')
                    : (suppressed == 1 ? '1 unsubscribed address left out.' : '$suppressed unsubscribed addresses left out.'),
                style: note,
              ),
            ],
            const SizedBox(height: 8),
            _Choices<bool>(
              name: 'email-send-when',
              options: [(false, fr ? 'Envoyer maintenant' : 'Send now'), (true, fr ? 'Programmer l’envoi' : 'Schedule it for later')],
              selected: _later,
              onSelected: (v) => setState(() => _later = v),
            ),
            if (_later) ...[
              const SizedBox(height: 8),
              InkWell(
                key: const Key('email-send-at'),
                onTap: _pick,
                borderRadius: BorderRadius.circular(10),
                child: InputDecorator(
                  decoration: adminInputDecoration(
                    fr ? 'Envoyer le (votre fuseau horaire)' : 'Send on (your time zone)',
                    suffix: const Icon(Icons.event_outlined, size: 20, color: AppColors.textMuted),
                  ),
                  child: Text(AdminFmt.dateTime(context, _at), style: AppTypography.bodyMedium),
                ),
              ),
              const SizedBox(height: 6),
              if (past)
                Text(fr ? 'Ce moment est déjà passé : choisissez-en un autre.' : 'That moment has passed: choose another one.', style: alert)
              else
                Text(
                  fr
                      ? 'Du mardi au jeudi, vers 9–10 h ou 18–20 h : c’est souvent là que ces emails sont le plus lus.'
                      : 'Tuesday to Thursday, around 9–10 am or 6–8 pm, is usually when such emails are read most.',
                  style: note,
                ),
            ],
            if (total > 0) ...[
              const SizedBox(height: 12),
              Text(
                fr
                    ? 'Environ $perMinute emails par minute : environ $minutes min pour tout le monde. Vous pouvez mettre en pause à tout moment.'
                    : 'About $perMinute emails a minute: about $minutes min for everyone. You can pause at any time.',
                style: note,
              ),
            ],
            if (widget.missing.isNotEmpty) ...[
              const SizedBox(height: 12),
              Text(fr ? 'Avant l’envoi, ajoutez ${widget.missing.join(', ')}.' : 'Before sending, add ${widget.missing.join(', ')}.', style: alert),
            ],
          ],
        ),
      ),
      actions: [
        TextButton(onPressed: () => Navigator.pop(context), child: Text(fr ? 'Annuler' : 'Cancel')),
        FilledButton(
          key: const Key('email-send-confirm'),
          onPressed: ready ? () => Navigator.pop(context, EmailSendChoice(_later ? _at : null)) : null,
          style: FilledButton.styleFrom(backgroundColor: AppColors.adminAccent),
          child: Text(_later ? (fr ? 'Programmer' : 'Schedule') : (fr ? 'Envoyer' : 'Send')),
        ),
      ],
    );
  }
}
