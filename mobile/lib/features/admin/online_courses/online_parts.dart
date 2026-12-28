import 'package:flutter/material.dart';
import '../../../core/constants/app_colors.dart';
import '../../../core/constants/app_typography.dart';

/// "Label ........ value" on one line: the facts of a card.
class FactLine extends StatelessWidget {
  final String label;
  final String value;
  final Color? valueColor;
  const FactLine(this.label, this.value, {super.key, this.valueColor});

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 5),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Expanded(
            child: Text(label, style: AppTypography.bodySmall.copyWith(color: AppColors.text)),
          ),
          const SizedBox(width: 12),
          Text(
            value,
            style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700, color: valueColor ?? AppColors.ink, fontFeatures: const [FontFeature.tabularFigures()]),
          ),
        ],
      ),
    );
  }
}

/// A thin bar with its label in front and its figures behind. Several of
/// them under each other share one scale, so the lengths compare.
class MeterLine extends StatelessWidget {
  final String label;

  /// Filled part, from 0 to 1.
  final double share;
  final String figure;

  /// A second, lighter figure (a percentage).
  final String? note;
  final Color color;
  final double labelWidth;

  const MeterLine({super.key, required this.label, required this.share, required this.figure, this.note, this.color = AppColors.frenchNavy, this.labelWidth = 92});

  @override
  Widget build(BuildContext context) {
    final figures = TextStyle(fontFeatures: const [FontFeature.tabularFigures()]);
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 5),
      child: Row(
        children: [
          SizedBox(
            width: labelWidth,
            child: Text(
              label,
              maxLines: 1,
              overflow: TextOverflow.ellipsis,
              style: AppTypography.caption.copyWith(color: AppColors.text),
            ),
          ),
          Expanded(
            child: ClipRRect(
              borderRadius: BorderRadius.circular(4),
              child: LinearProgressIndicator(value: share.isNaN ? 0 : share.clamp(0, 1).toDouble(), minHeight: 8, backgroundColor: AppColors.borderSoft, valueColor: AlwaysStoppedAnimation(color)),
            ),
          ),
          const SizedBox(width: 10),
          Text(
            figure,
            style: AppTypography.caption.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink).merge(figures),
          ),
          if (note != null)
            SizedBox(
              width: 40,
              child: Text(
                note!,
                textAlign: TextAlign.right,
                style: AppTypography.caption.copyWith(color: AppColors.textMuted).merge(figures),
              ),
            ),
        ],
      ),
    );
  }
}

/// A small coloured dot and a label: the state of a setting, said in words.
class StateDot extends StatelessWidget {
  final String label;
  final Color color;
  const StateDot(this.label, {super.key, required this.color});

  @override
  Widget build(BuildContext context) {
    return Row(
      mainAxisSize: MainAxisSize.min,
      children: [
        Container(
          width: 8,
          height: 8,
          decoration: BoxDecoration(color: color, shape: BoxShape.circle),
        ),
        const SizedBox(width: 7),
        Flexible(
          child: Text(
            label,
            maxLines: 1,
            overflow: TextOverflow.ellipsis,
            style: AppTypography.caption.copyWith(fontWeight: FontWeight.w600, color: AppColors.ink),
          ),
        ),
      ],
    );
  }
}

/// A row of text tabs with a line under the one in view. Scrolls sideways
/// when the tabs are wider than the screen.
class TabStrip extends StatelessWidget {
  final List<TabStripItem> items;
  final String selected;
  final ValueChanged<String> onSelected;

  const TabStrip({super.key, required this.items, required this.selected, required this.onSelected});

  @override
  Widget build(BuildContext context) {
    return Container(
      decoration: const BoxDecoration(
        border: Border(bottom: BorderSide(color: AppColors.border)),
      ),
      child: SingleChildScrollView(
        scrollDirection: Axis.horizontal,
        child: Row(
          children: [
            for (final item in items)
              Builder(
                builder: (itemContext) => InkWell(
                  onTap: () {
                    onSelected(item.value);
                    // A tab at the edge of a phone screen slides fully into view.
                    Scrollable.ensureVisible(itemContext, duration: const Duration(milliseconds: 200), alignment: 0.5);
                  },
                  child: Container(
                    constraints: const BoxConstraints(minHeight: 44),
                    padding: const EdgeInsets.symmetric(horizontal: 12),
                    decoration: BoxDecoration(
                      border: Border(bottom: BorderSide(color: item.value == selected ? AppColors.adminAccent : Colors.transparent, width: 2)),
                    ),
                    alignment: Alignment.center,
                    child: Row(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        Text(
                          item.label,
                          style: AppTypography.bodySmall.copyWith(
                            fontWeight: item.value == selected ? FontWeight.w700 : FontWeight.w600,
                            color: item.value == selected ? AppColors.adminAccent : AppColors.textMuted,
                          ),
                        ),
                        if (item.count != null) ...[
                          const SizedBox(width: 6),
                          Text(
                            '${item.count}',
                            style: AppTypography.caption.copyWith(color: AppColors.textSubtle, fontWeight: FontWeight.w600, fontFeatures: const [FontFeature.tabularFigures()]),
                          ),
                        ],
                        if (item.note != null) ...[
                          const SizedBox(width: 6),
                          Text(item.note!, style: AppTypography.caption.copyWith(color: AppColors.textSubtle, fontWeight: FontWeight.w600)),
                        ],
                        if (item.alert > 0) ...[
                          const SizedBox(width: 6),
                          Container(
                            padding: const EdgeInsets.symmetric(horizontal: 5, vertical: 1),
                            decoration: BoxDecoration(color: AppColors.frenchRed, borderRadius: BorderRadius.circular(8)),
                            child: Text(
                              '${item.alert}',
                              style: AppTypography.caption.copyWith(color: AppColors.pureWhite, fontSize: 10.5, fontWeight: FontWeight.w700),
                            ),
                          ),
                        ],
                      ],
                    ),
                  ),
                ),
              ),
          ],
        ),
      ),
    );
  }
}

class TabStripItem {
  final String value;
  final String label;
  final int? count;

  /// A word in the place of the count ("On", "Off"), for a tab that holds a setting and not a list.
  final String? note;

  /// Something waits here: shown as a small red number.
  final int alert;
  const TabStripItem(this.value, this.label, {this.count, this.note, this.alert = 0});
}
