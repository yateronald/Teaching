import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../core/api/api_client.dart';
import '../../../core/constants/app_colors.dart';
import '../../../core/constants/app_typography.dart';
import '../../../core/localization/translations.dart';
import '../common/admin_kit.dart';
import '../marketing/marketing_widgets.dart' show MarketingBanner;
import 'email_model.dart';

/// The sender's details: postal address (required on every email), replies,
/// name. Pops true once saved.
class EmailSenderPanel extends ConsumerStatefulWidget {
  final Map<String, dynamic> meta;
  const EmailSenderPanel({super.key, required this.meta});

  @override
  ConsumerState<EmailSenderPanel> createState() => _EmailSenderPanelState();
}

class _EmailSenderPanelState extends ConsumerState<EmailSenderPanel> {
  late final Map<String, dynamic> _s = J.map(widget.meta['settings']);
  late final _address = TextEditingController(text: J.s(_s['postal_address']));
  late final _reply = TextEditingController(text: J.s(_s['reply_to']));
  late final _name = TextEditingController(text: J.s(_s['sender_name']));
  bool _saving = false;
  String? _error;

  @override
  void dispose() {
    _address.dispose();
    _reply.dispose();
    _name.dispose();
    super.dispose();
  }

  Future<void> _save() async {
    setState(() {
      _saving = true;
      _error = null;
    });
    try {
      await ref.read(apiClientProvider).put('/admin/email-campaigns/settings', data: {
        'postal_address': _address.text.trim(),
        'reply_to': _reply.text.trim(),
        'sender_name': _name.text.trim(),
      });
      if (mounted) Navigator.of(context).pop(true);
    } catch (e) {
      if (mounted) {
        setState(() {
          _error = emailErrorText(context, e);
          _saving = false;
        });
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final sender = J.map(widget.meta['sender']);
    return AdminPanel(
      title: fr ? 'Expéditeur' : 'Sender details',
      subtitle: '${J.s(sender['name'])} <${J.s(sender['email'])}>',
      actions: [
        AdminButton(fr ? 'Annuler' : 'Cancel', primary: false, onPressed: _saving ? null : () => Navigator.of(context).pop()),
        AdminButton(fr ? 'Enregistrer' : 'Save', key: const Key('sender-save'), icon: Icons.check, busy: _saving, onPressed: _saving ? null : _save),
      ],
      children: [
        if (_error != null) MarketingBanner(icon: Icons.error_outline, color: AppColors.bad, title: fr ? 'À corriger' : 'To fix', text: _error!),
        AdminField(label: fr ? 'Nom de l’expéditeur (facultatif)' : 'Sender name (optional)', controller: _name, hint: J.s(sender['name'])),
        AdminField(label: fr ? 'Les réponses vont à (facultatif)' : 'Replies go to (optional)', controller: _reply, keyboardType: TextInputType.emailAddress, hint: J.s(sender['email'])),
        AdminField(key: const Key('sender-address'), label: fr ? 'Adresse postale de l’école' : 'Postal address of the school', controller: _address, maxLines: 3),
        Text(
          fr
              ? 'Affichée en bas de chaque email. La loi canadienne anti-pourriel (LCAP) exige une adresse postale valide ; une case postale convient.'
              : 'Shown at the bottom of every email. Canada’s anti-spam law (CASL) requires a valid mailing address; a post office box works.',
          style: AppTypography.caption.copyWith(color: AppColors.textMuted, height: 1.4),
        ),
      ],
    );
  }
}
