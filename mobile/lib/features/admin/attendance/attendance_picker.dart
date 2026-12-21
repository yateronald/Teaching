import 'package:flutter/material.dart';
import '../../../core/constants/app_colors.dart';
import '../../../core/constants/app_typography.dart';
import '../../../core/localization/translations.dart';
import '../common/admin_kit.dart';

/// One line of a picker: what is chosen, its name and a line of detail.
class PickItem {
  final int id;
  final String label;
  final String sub;
  const PickItem(this.id, this.label, [this.sub = '']);
}

/// What the picker answers: [id] is null for "all of them".
class PickAnswer {
  final int? id;
  final String label;
  const PickAnswer(this.id, this.label);
}

/// A filter chip of the attendance page that opens a searchable list
/// (a batch, a teacher or a student) instead of a long menu.
class PickChip extends StatelessWidget {
  final IconData icon;
  final String label;
  final bool active;
  final VoidCallback onTap;
  const PickChip({super.key, required this.icon, required this.label, required this.active, required this.onTap});

  @override
  Widget build(BuildContext context) {
    final ink = active ? AppColors.adminAccent : AppColors.text;
    return Material(
      color: active ? AppColors.adminAccentBg : AppColors.pureWhite,
      borderRadius: BorderRadius.circular(8),
      child: InkWell(
        onTap: onTap,
        borderRadius: BorderRadius.circular(8),
        child: Container(
          constraints: const BoxConstraints(minHeight: 44),
          padding: const EdgeInsets.symmetric(horizontal: 10),
          decoration: BoxDecoration(
            borderRadius: BorderRadius.circular(8),
            border: Border.all(color: active ? AppColors.adminAccent : AppColors.border),
          ),
          child: Row(
            mainAxisSize: MainAxisSize.min,
            children: [
              Icon(icon, size: 16, color: ink),
              const SizedBox(width: 6),
              ConstrainedBox(
                constraints: const BoxConstraints(maxWidth: 130),
                child: Text(label, maxLines: 1, overflow: TextOverflow.ellipsis, style: AppTypography.caption.copyWith(fontWeight: FontWeight.w700, color: ink)),
              ),
              const SizedBox(width: 2),
              Icon(Icons.arrow_drop_down, size: 18, color: ink),
            ],
          ),
        ),
      ),
    );
  }
}

/// The searchable list behind a [PickChip]. Pops a [PickAnswer].
class AttendancePickerPanel extends StatefulWidget {
  final String title;
  final String allLabel;
  final List<PickItem> items;
  final int? selected;
  const AttendancePickerPanel({super.key, required this.title, required this.allLabel, required this.items, this.selected});

  @override
  State<AttendancePickerPanel> createState() => _AttendancePickerPanelState();
}

class _AttendancePickerPanelState extends State<AttendancePickerPanel> {
  String _q = '';

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final q = _q.trim().toLowerCase();
    final list = q.isEmpty ? widget.items : widget.items.where((i) => '${i.label} ${i.sub}'.toLowerCase().contains(q)).toList();
    final shown = list.take(200).toList();

    Widget row({required String label, String sub = '', required bool selected, required VoidCallback onTap}) => InkWell(
          onTap: onTap,
          child: ConstrainedBox(
            constraints: const BoxConstraints(minHeight: 48),
            child: Padding(
              padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
              child: Row(
                children: [
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        Text(
                          label,
                          maxLines: 1,
                          overflow: TextOverflow.ellipsis,
                          style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700, color: selected ? AppColors.adminAccent : AppColors.ink),
                        ),
                        if (sub.isNotEmpty) Text(sub, maxLines: 1, overflow: TextOverflow.ellipsis, style: AppTypography.caption.copyWith(color: AppColors.textMuted)),
                      ],
                    ),
                  ),
                  if (selected) const Icon(Icons.check, size: 18, color: AppColors.adminAccent),
                ],
              ),
            ),
          ),
        );

    return AdminPanel(
      title: widget.title,
      children: [
        if (widget.items.length > 6) ...[
          AdminSearchField(hint: fr ? 'Rechercher' : 'Search', onChanged: (v) => setState(() => _q = v)),
          const SizedBox(height: 10),
        ],
        AdminCard(
          padding: const EdgeInsets.symmetric(vertical: 4),
          child: Column(
            children: [
              if (q.isEmpty) ...[
                row(
                  label: widget.allLabel,
                  selected: widget.selected == null,
                  onTap: () => Navigator.of(context).pop(PickAnswer(null, widget.allLabel)),
                ),
                if (shown.isNotEmpty) const Divider(height: 1, color: AppColors.borderSoft),
              ],
              for (var i = 0; i < shown.length; i++) ...[
                if (i > 0) const Divider(height: 1, color: AppColors.borderSoft),
                row(
                  label: shown[i].label,
                  sub: shown[i].sub,
                  selected: shown[i].id == widget.selected,
                  onTap: () => Navigator.of(context).pop(PickAnswer(shown[i].id, shown[i].label)),
                ),
              ],
              if (shown.isEmpty && q.isNotEmpty)
                Padding(
                  padding: const EdgeInsets.all(16),
                  child: Text(fr ? 'Aucun résultat pour cette recherche.' : 'Nothing matches this search.', style: AppTypography.bodySmall.copyWith(color: AppColors.textMuted)),
                ),
            ],
          ),
        ),
        if (list.length > shown.length) ...[
          const SizedBox(height: 8),
          Text(
            fr ? '${shown.length} affichés sur ${list.length} : précisez la recherche pour voir les autres.' : 'Showing ${shown.length} of ${list.length}: search to narrow the list.',
            style: AppTypography.caption.copyWith(color: AppColors.textMuted),
          ),
        ],
      ],
    );
  }
}
