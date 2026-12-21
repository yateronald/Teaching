import 'package:flutter/material.dart';
import '../../../core/constants/app_colors.dart';
import '../../../core/constants/app_typography.dart';
import '../../../core/localization/translations.dart';
import '../common/admin_kit.dart';
import 'demo_model.dart';

/// A status and the note kept with the request.
typedef DemoStatusChange = ({String status, String notes});

/// Lets the administrator move a request to another status and keep a note
/// about it. Gives back the choice, or null when closed.
Future<DemoStatusChange?> showDemoStatusPanel(BuildContext context, Map<String, dynamic> request) =>
    showAdminPanel<DemoStatusChange>(context, builder: (_) => _DemoStatusPanel(request: request));

class _DemoStatusPanel extends StatefulWidget {
  final Map<String, dynamic> request;
  const _DemoStatusPanel({required this.request});

  @override
  State<_DemoStatusPanel> createState() => _DemoStatusPanelState();
}

class _DemoStatusPanelState extends State<_DemoStatusPanel> {
  late String _status = J.s(widget.request['status']);
  late final _notes = TextEditingController(text: J.s(widget.request['notes']));

  @override
  void dispose() {
    _notes.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final current = J.s(widget.request['status']);
    // Moving to "scheduled" needs a date: the caller opens the scheduling form.
    final needsDate = _status == 'demo_scheduled' && current != 'demo_scheduled';
    return AdminPanel(
      title: fr ? 'Statut et note' : 'Status and note',
      subtitle: J.s(widget.request['full_name']),
      actions: [
        AdminButton(fr ? 'Annuler' : 'Cancel', primary: false, onPressed: () => Navigator.of(context).pop()),
        AdminButton(
          needsDate ? (fr ? 'Choisir la date' : 'Choose the date') : (fr ? 'Enregistrer' : 'Save'),
          icon: needsDate ? Icons.event : Icons.check,
          onPressed: () => Navigator.of(context).pop((status: _status, notes: _notes.text.trim())),
        ),
      ],
      children: [
        const SizedBox(height: 8),
        AdminSelect<String>(
          label: fr ? 'Statut' : 'Status',
          value: _status,
          options: [for (final s in Demo.statuses) FilterOption<String>(s, Demo.statusLabel(s, fr))],
          onChanged: (v) => setState(() => _status = v ?? _status),
        ),
        AdminField(
          label: fr ? 'Note interne' : 'Internal note',
          hint: fr ? 'Ce qui a été dit, la suite prévue…' : 'What was said, what comes next…',
          controller: _notes,
          maxLines: 5,
        ),
        Text(
          needsDate
              ? (fr ? 'La date et l’hôte de la démo se choisissent à l’étape suivante.' : 'The date and the host of the demo are chosen in the next step.')
              : (fr ? 'La note reste interne : le visiteur ne la voit pas.' : 'The note stays internal: the visitor never sees it.'),
          style: AppTypography.caption.copyWith(color: AppColors.textMuted),
        ),
      ],
    );
  }
}
