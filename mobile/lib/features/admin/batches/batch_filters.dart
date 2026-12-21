import 'package:flutter/material.dart';
import '../../../core/constants/app_colors.dart';
import '../../../core/constants/app_typography.dart';
import '../../../core/localization/translations.dart';
import '../common/admin_kit.dart';

/// One choice of a [MultiPickPanel].
class MultiPickItem<T> {
  final T value;
  final String label;
  final String sub;
  const MultiPickItem(this.value, this.label, [this.sub = '']);
}

/// Chooses several values of a filter (levels, teachers). Pops the chosen
/// set; an empty set means "no filter".
class MultiPickPanel<T> extends StatefulWidget {
  final String title;
  final List<MultiPickItem<T>> items;
  final Set<T> selected;
  const MultiPickPanel({super.key, required this.title, required this.items, required this.selected});

  @override
  State<MultiPickPanel<T>> createState() => _MultiPickPanelState<T>();
}

class _MultiPickPanelState<T> extends State<MultiPickPanel<T>> {
  late final Set<T> _picked = {...widget.selected};
  String _q = '';

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final q = _q.trim().toLowerCase();
    final list = q.isEmpty ? widget.items : widget.items.where((i) => '${i.label} ${i.sub}'.toLowerCase().contains(q)).toList();
    return AdminPanel(
      title: widget.title,
      subtitle: _picked.isEmpty ? (fr ? 'Aucun filtre' : 'No filter') : (fr ? '${_picked.length} choisi${_picked.length > 1 ? 's' : ''}' : '${_picked.length} chosen'),
      actions: [
        AdminButton(fr ? 'Tout effacer' : 'Clear', primary: false, onPressed: _picked.isEmpty ? null : () => setState(_picked.clear)),
        AdminButton(fr ? 'Appliquer' : 'Apply', icon: Icons.check, onPressed: () => Navigator.of(context).pop(_picked)),
      ],
      children: [
        if (widget.items.length > 8) ...[
          AdminSearchField(hint: fr ? 'Rechercher' : 'Search', onChanged: (v) => setState(() => _q = v)),
          const SizedBox(height: 10),
        ],
        if (list.isEmpty)
          Padding(
            padding: const EdgeInsets.all(16),
            child: Text(fr ? 'Aucun résultat pour cette recherche.' : 'Nothing matches this search.', style: AppTypography.bodySmall.copyWith(color: AppColors.textMuted)),
          )
        else
          AdminCard(
            padding: const EdgeInsets.symmetric(vertical: 4),
            child: Column(
              children: [
                for (final i in list)
                  CheckboxListTile(
                    value: _picked.contains(i.value),
                    onChanged: (v) => setState(() => v == true ? _picked.add(i.value) : _picked.remove(i.value)),
                    activeColor: AppColors.adminAccent,
                    controlAffinity: ListTileControlAffinity.trailing,
                    contentPadding: const EdgeInsets.symmetric(horizontal: 14),
                    title: Text(i.label, style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink)),
                    subtitle: i.sub.isEmpty ? null : Text(i.sub, maxLines: 1, overflow: TextOverflow.ellipsis, style: AppTypography.caption.copyWith(color: AppColors.textMuted)),
                  ),
              ],
            ),
          ),
      ],
    );
  }
}
