import 'package:flutter/material.dart';
import '../../../core/constants/app_colors.dart';
import '../../../core/constants/app_typography.dart';
import '../../../core/localization/translations.dart';
import '../common/admin_kit.dart';
import 'demo_model.dart';

/// The finer filters of the demo requests: the visitor's level, their
/// country and the days the request was received.
class DemoFilters {
  final String? level;
  final String country;
  final DateTime? from;
  final DateTime? to;

  const DemoFilters({this.level, this.country = '', this.from, this.to});

  /// How many of the filters are set.
  int get count => (level != null ? 1 : 0) + (country.trim().isNotEmpty ? 1 : 0) + (from != null && to != null ? 1 : 0);

  bool get isEmpty => count == 0;

  static String _day(DateTime d) =>
      '${d.year.toString().padLeft(4, '0')}-${d.month.toString().padLeft(2, '0')}-${d.day.toString().padLeft(2, '0')}';

  /// What the list request sends for these filters.
  Map<String, dynamic> get query => {
        'level': ?level,
        if (country.trim().isNotEmpty) 'country': country.trim(),
        if (from != null && to != null) ...{'start_date': _day(from!), 'end_date': _day(to!)},
      };

  /// "B1 · Canada · 1 Dec – 20 Dec".
  String summary(BuildContext context) => [
        ?level,
        if (country.trim().isNotEmpty) country.trim(),
        if (from != null && to != null) '${AdminFmt.dayShort(context, from)} – ${AdminFmt.dayShort(context, to)}',
      ].join(' · ');
}

/// Opens the filters; gives back the chosen ones, or null when closed.
Future<DemoFilters?> showDemoFiltersPanel(BuildContext context, DemoFilters current) =>
    showAdminPanel<DemoFilters>(context, builder: (_) => _DemoFiltersPanel(current: current));

class _DemoFiltersPanel extends StatefulWidget {
  final DemoFilters current;
  const _DemoFiltersPanel({required this.current});

  @override
  State<_DemoFiltersPanel> createState() => _DemoFiltersPanelState();
}

class _DemoFiltersPanelState extends State<_DemoFiltersPanel> {
  late String? _level = widget.current.level;
  late final _country = TextEditingController(text: widget.current.country);
  late DateTime? _from = widget.current.from;
  late DateTime? _to = widget.current.to;

  @override
  void dispose() {
    _country.dispose();
    super.dispose();
  }

  Future<void> _pickDates() async {
    final now = DateTime.now();
    final picked = await showDateRangePicker(
      context: context,
      firstDate: DateTime(now.year - 5),
      lastDate: DateTime(now.year, now.month, now.day),
      initialDateRange: _from != null && _to != null ? DateTimeRange(start: _from!, end: _to!) : null,
    );
    if (picked == null || !mounted) return;
    setState(() {
      _from = picked.start;
      _to = picked.end;
    });
  }

  void _quick(int days) {
    final now = DateTime.now();
    final today = DateTime(now.year, now.month, now.day);
    setState(() {
      _to = today;
      _from = today.subtract(Duration(days: days - 1));
    });
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final hasDates = _from != null && _to != null;
    return AdminPanel(
      title: fr ? 'Filtrer les demandes' : 'Filter the requests',
      actions: [
        AdminButton(
          fr ? 'Tout effacer' : 'Clear all',
          primary: false,
          onPressed: () => Navigator.of(context).pop(const DemoFilters()),
        ),
        AdminButton(
          fr ? 'Appliquer' : 'Apply',
          icon: Icons.check,
          onPressed: () => Navigator.of(context).pop(DemoFilters(level: _level, country: _country.text.trim(), from: _from, to: _to)),
        ),
      ],
      children: [
        const SizedBox(height: 8),
        AdminSelect<String?>(
          label: fr ? 'Niveau actuel' : 'Current level',
          value: _level,
          options: [
            FilterOption<String?>(null, fr ? 'Tous les niveaux' : 'Any level'),
            for (final l in Demo.levels) FilterOption<String?>(l, l),
          ],
          onChanged: (v) => setState(() => _level = v),
        ),
        AdminField(
          label: fr ? 'Pays' : 'Country',
          hint: fr ? 'Canada, Inde…' : 'Canada, India…',
          controller: _country,
        ),
        PanelSection(fr ? 'Date de réception' : 'Received'),
        Material(
          color: AppColors.pureWhite,
          borderRadius: BorderRadius.circular(10),
          child: InkWell(
            borderRadius: BorderRadius.circular(10),
            onTap: _pickDates,
            child: Container(
              constraints: const BoxConstraints(minHeight: 48),
              padding: const EdgeInsets.only(left: 12, right: 4),
              decoration: BoxDecoration(
                borderRadius: BorderRadius.circular(10),
                border: Border.all(color: AppColors.border),
              ),
              child: Row(
                children: [
                  const Icon(Icons.date_range_outlined, size: 18, color: AppColors.adminAccent),
                  const SizedBox(width: 10),
                  Expanded(
                    child: Text(
                      hasDates
                          ? '${AdminFmt.day(context, _from)} – ${AdminFmt.day(context, _to)}'
                          : (fr ? 'Toutes les dates' : 'Any date'),
                      style: AppTypography.bodyMedium.copyWith(color: hasDates ? AppColors.ink : AppColors.textMuted, fontWeight: FontWeight.w600),
                    ),
                  ),
                  if (hasDates)
                    IconButton(
                      icon: const Icon(Icons.close, size: 18, color: AppColors.textMuted),
                      tooltip: fr ? 'Retirer les dates' : 'Remove the dates',
                      onPressed: () => setState(() {
                        _from = null;
                        _to = null;
                      }),
                    ),
                ],
              ),
            ),
          ),
        ),
        const SizedBox(height: 10),
        Wrap(
          spacing: 8,
          runSpacing: 8,
          children: [
            AdminButton(fr ? '7 derniers jours' : 'Last 7 days', primary: false, onPressed: () => _quick(7)),
            AdminButton(fr ? '30 derniers jours' : 'Last 30 days', primary: false, onPressed: () => _quick(30)),
          ],
        ),
      ],
    );
  }
}
