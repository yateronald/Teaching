import 'dart:math' as math;
import 'package:flutter/material.dart';
import '../../../../core/constants/app_colors.dart';
import '../../../../core/constants/app_typography.dart';
import '../../../../core/localization/translations.dart';
import '../../../admin/common/admin_kit.dart';
import 'batch_insights_model.dart';

// Small parts shared by the tabs of the batch insights screen.

Color insightsToneColor(InsightsTone t) {
  switch (t) {
    case InsightsTone.a:
      return AppColors.good;
    case InsightsTone.b:
      return const Color(0xFF2563EB);
    case InsightsTone.c:
      return AppColors.warn;
    case InsightsTone.f:
      return AppColors.bad;
    case InsightsTone.none:
      return AppColors.textSubtle;
  }
}

Color takeawayColor(String tone) {
  switch (tone) {
    case 'good':
      return AppColors.good;
    case 'warn':
      return AppColors.warn;
    case 'bad':
      return AppColors.bad;
    default:
      return const Color(0xFF2563EB);
  }
}

IconData takeawayIcon(String tone) {
  switch (tone) {
    case 'good':
      return Icons.trending_up;
    case 'warn':
      return Icons.warning_amber_rounded;
    case 'bad':
      return Icons.error_outline;
    default:
      return Icons.info_outline;
  }
}

/// A percentage written in the colour of its level.
class InsightsScore extends StatelessWidget {
  final double? pct;
  final int pass;
  final double size;
  const InsightsScore(this.pct, {super.key, required this.pass, this.size = 14});

  @override
  Widget build(BuildContext context) {
    return Text(
      fmtPct(pct),
      style: AppTypography.bodyMedium.copyWith(fontSize: size, fontWeight: FontWeight.w800, color: insightsToneColor(toneOf(pct, pass))),
    );
  }
}

/// A thin horizontal bar filled up to [value] (0–100), with an optional
/// mark at [marker] (0–100) and a lighter band between [bandFrom] and [bandTo].
class InsightsBar extends StatelessWidget {
  final double? value;
  final Color color;
  final double? marker;
  final Color markerColor;
  final double? bandFrom;
  final double? bandTo;
  final double height;

  const InsightsBar({
    super.key,
    this.value,
    required this.color,
    this.marker,
    this.markerColor = AppColors.ink,
    this.bandFrom,
    this.bandTo,
    this.height = 8,
  });

  @override
  Widget build(BuildContext context) {
    double part(double v) => (v.clamp(0, 100)) / 100;
    return LayoutBuilder(builder: (context, c) {
      final w = c.maxWidth;
      return SizedBox(
        height: height + 6,
        child: Stack(
          alignment: Alignment.centerLeft,
          children: [
            Container(height: height, decoration: BoxDecoration(color: AppColors.borderSoft, borderRadius: BorderRadius.circular(height))),
            if (bandFrom != null && bandTo != null)
              Positioned(
                left: w * part(bandFrom!),
                width: math.max(4, w * (part(bandTo!) - part(bandFrom!))),
                child: Container(height: height, decoration: BoxDecoration(color: color.withValues(alpha: 0.28), borderRadius: BorderRadius.circular(height))),
              ),
            if (value != null && bandFrom == null)
              Container(
                width: math.max(3, w * part(value!)),
                height: height,
                decoration: BoxDecoration(color: color, borderRadius: BorderRadius.circular(height)),
              ),
            if (value != null && bandFrom != null)
              Positioned(
                left: (w * part(value!) - (height + 2) / 2).clamp(0.0, math.max(0.0, w - height - 2)).toDouble(),
                child: Container(
                  width: height + 2,
                  height: height + 2,
                  decoration: BoxDecoration(color: color, shape: BoxShape.circle, border: Border.all(color: AppColors.pureWhite, width: 1.5)),
                ),
              ),
            if (marker != null)
              Positioned(
                left: (w * part(marker!) - 1).clamp(0.0, math.max(0.0, w - 2)).toDouble(),
                child: Container(width: 2, height: height + 6, color: markerColor),
              ),
          ],
        ),
      );
    });
  }
}

/// Submissions added up day after day, against the number expected.
class SubmissionsChart extends StatelessWidget {
  final List<TimelinePoint> points;
  final int expected;
  final Color color;
  const SubmissionsChart({super.key, required this.points, required this.expected, required this.color});

  @override
  Widget build(BuildContext context) {
    final labels = <DateTime>[
      points.first.day,
      if (points.length > 2) points[points.length ~/ 2].day,
      if (points.length > 1) points.last.day,
    ];
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        SizedBox(
          height: 150,
          child: CustomPaint(painter: _TimelinePainter(points, expected, color), size: Size.infinite),
        ),
        const SizedBox(height: 6),
        Row(
          mainAxisAlignment: labels.length == 1 ? MainAxisAlignment.end : MainAxisAlignment.spaceBetween,
          children: [
            for (final d in labels) Text(AdminFmt.dayShort(context, d), style: AppTypography.caption.copyWith(color: AppColors.textMuted, fontSize: 11)),
          ],
        ),
      ],
    );
  }
}

class _TimelinePainter extends CustomPainter {
  final List<TimelinePoint> points;
  final int expected;
  final Color color;
  _TimelinePainter(this.points, this.expected, this.color);

  @override
  void paint(Canvas canvas, Size size) {
    final w = size.width, h = size.height;
    final top = math.max(math.max(expected, points.isEmpty ? 0 : points.last.cum), 1).toDouble();
    double y(num v) => h - (v / top) * (h - 8);

    final line = Path()..moveTo(0, h);
    for (var i = 0; i < points.length; i++) {
      line.lineTo((i + 1) / points.length * w, y(points[i].cum));
    }
    final area = Path.from(line)
      ..lineTo(w, h)
      ..lineTo(0, h)
      ..close();
    canvas.drawPath(area, Paint()..color = color.withValues(alpha: 0.10));
    canvas.drawPath(
      line,
      Paint()
        ..color = color
        ..style = PaintingStyle.stroke
        ..strokeWidth = 2.2
        ..strokeJoin = StrokeJoin.round,
    );
    canvas.drawLine(Offset(0, h), Offset(w, h), Paint()..color = AppColors.border);

    if (expected > 0) {
      final goal = Paint()
        ..color = AppColors.textSubtle
        ..strokeWidth = 1.2;
      final gy = y(expected);
      for (var x = 0.0; x < w; x += 9) {
        canvas.drawLine(Offset(x, gy), Offset(math.min(x + 5, w), gy), goal);
      }
    }
  }

  @override
  bool shouldRepaint(covariant _TimelinePainter old) => old.points != points || old.expected != expected || old.color != color;
}

/// Students down, quizzes across: every result at a glance. The names stay
/// in place while the quizzes scroll sideways.
class GradebookGrid extends StatelessWidget {
  final InsightsView view;
  final ValueChanged<int>? onStudent;
  const GradebookGrid({super.key, required this.view, this.onStudent});

  static const _rowH = 46.0;
  static const _nameW = 128.0;
  static const _cellW = 48.0;
  static const _avgW = 62.0;

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final pass = view.pass;
    final students = [...view.studentStats]..sort((a, b) => (b.avg ?? -1).compareTo(a.avg ?? -1));
    final head = AppTypography.caption.copyWith(fontWeight: FontWeight.w800, color: AppColors.textMuted, fontSize: 11);

    Widget legend(Color color, String label) => Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            Container(width: 10, height: 10, decoration: BoxDecoration(color: color, borderRadius: BorderRadius.circular(3))),
            const SizedBox(width: 5),
            Text(label, style: AppTypography.caption.copyWith(color: AppColors.textMuted, fontSize: 11)),
          ],
        );

    Widget cell(StudentStat s, QuizStat q) {
      final c = view.cell(s.id, q.quizId);
      final tone = c == null ? InsightsTone.none : toneOf(c.pct, pass);
      final color = insightsToneColor(tone);
      final text = c == null ? '–' : (c.pct == null ? '✓' : '${c.pct!.round()}');
      return SizedBox(
        width: _cellW,
        height: _rowH,
        child: Center(
          child: Container(
            width: _cellW - 8,
            height: _rowH - 16,
            alignment: Alignment.center,
            decoration: BoxDecoration(
              color: c == null ? AppColors.surfaceSoft : color.withValues(alpha: 0.12),
              borderRadius: BorderRadius.circular(6),
            ),
            child: Text(text, style: AppTypography.caption.copyWith(fontWeight: FontWeight.w800, color: c == null ? AppColors.textSubtle : color)),
          ),
        ),
      );
    }

    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Wrap(
          spacing: 12,
          runSpacing: 6,
          children: [
            legend(insightsToneColor(InsightsTone.a), '85+'),
            legend(insightsToneColor(InsightsTone.b), '70–84'),
            legend(insightsToneColor(InsightsTone.c), '$pass–69'),
            legend(insightsToneColor(InsightsTone.f), '<$pass'),
            legend(AppColors.border, fr ? 'Non rendu' : 'Missing'),
          ],
        ),
        const SizedBox(height: 10),
        Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            SizedBox(
              width: _nameW,
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  SizedBox(height: _rowH, child: Align(alignment: Alignment.centerLeft, child: Text(fr ? 'Étudiant' : 'Student', style: head))),
                  for (final s in students)
                    InkWell(
                      onTap: onStudent == null ? null : () => onStudent!(s.id),
                      child: Container(
                        height: _rowH,
                        alignment: Alignment.centerLeft,
                        decoration: const BoxDecoration(border: Border(top: BorderSide(color: AppColors.borderSoft))),
                        child: Text(
                          s.name,
                          maxLines: 2,
                          overflow: TextOverflow.ellipsis,
                          style: AppTypography.caption.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink, height: 1.2),
                        ),
                      ),
                    ),
                ],
              ),
            ),
            Expanded(
              child: SingleChildScrollView(
                scrollDirection: Axis.horizontal,
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Row(
                      children: [
                        for (final q in view.quizStats)
                          Tooltip(
                            message: q.title,
                            child: InkWell(
                              onTap: () => adminToast(context, '#${q.order} · ${q.title}'),
                              child: SizedBox(width: _cellW, height: _rowH, child: Center(child: Text('#${q.order}', style: head))),
                            ),
                          ),
                        SizedBox(width: _avgW, height: _rowH, child: Center(child: Text(fr ? 'Moyenne' : 'Average', style: head))),
                      ],
                    ),
                    for (final s in students)
                      Container(
                        decoration: const BoxDecoration(border: Border(top: BorderSide(color: AppColors.borderSoft))),
                        child: Row(
                          children: [
                            for (final q in view.quizStats) cell(s, q),
                            SizedBox(width: _avgW, height: _rowH, child: Center(child: InsightsScore(s.avg, pass: pass, size: 13))),
                          ],
                        ),
                      ),
                  ],
                ),
              ),
            ),
          ],
        ),
      ],
    );
  }
}

/// The filters of the Performance tab: students, quizzes, dates of
/// submission and the pass mark. Answers the new filters, or nothing.
class InsightsFiltersPanel extends StatefulWidget {
  final InsightsFilters filters;
  final List<Map<String, dynamic>> students;
  final List<Map<String, dynamic>> quizzes;
  const InsightsFiltersPanel({super.key, required this.filters, required this.students, required this.quizzes});

  @override
  State<InsightsFiltersPanel> createState() => _InsightsFiltersPanelState();
}

class _InsightsFiltersPanelState extends State<InsightsFiltersPanel> {
  late final Set<int> _students = {...widget.filters.studentIds};
  late final Set<int> _quizzes = {...widget.filters.quizIds};
  late DateTime? _from = widget.filters.from;
  late DateTime? _to = widget.filters.to;
  late int _pass = widget.filters.passMark;
  String _q = '';

  Future<void> _pickRange() async {
    final now = DateTime.now();
    final r = await showDateRangePicker(
      context: context,
      firstDate: DateTime(now.year - 5),
      lastDate: DateTime(now.year + 1),
      initialDateRange: _from != null && _to != null ? DateTimeRange(start: _from!, end: _to!) : null,
    );
    if (r != null && mounted) {
      setState(() {
        _from = r.start;
        _to = r.end;
      });
    }
  }

  void _reset() => setState(() {
        _students.clear();
        _quizzes.clear();
        _from = null;
        _to = null;
        _pass = kInsightsPassMark;
      });

  Widget _check(String label, bool on, ValueChanged<bool> onChanged) => InkWell(
        onTap: () => onChanged(!on),
        child: ConstrainedBox(
          constraints: const BoxConstraints(minHeight: 46),
          child: Row(
            children: [
              Checkbox(value: on, onChanged: (v) => onChanged(v == true), activeColor: AppColors.adminAccent),
              Expanded(child: Text(label, style: AppTypography.bodySmall.copyWith(color: AppColors.ink, fontWeight: on ? FontWeight.w700 : FontWeight.w500))),
            ],
          ),
        ),
      );

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final q = _q.trim().toLowerCase();
    final students = [
      for (final s in widget.students)
        if (q.isEmpty || '${InsightsView.studentName(s)} ${s['email'] ?? ''}'.toLowerCase().contains(q)) s,
    ];
    return AdminPanel(
      title: fr ? 'Filtres' : 'Filters',
      subtitle: fr ? 'Tous les chiffres de l’onglet se recalculent.' : 'Every figure of the tab is worked out again.',
      actions: [
        AdminButton(fr ? 'Réinitialiser' : 'Reset', primary: false, onPressed: _reset),
        AdminButton(
          fr ? 'Appliquer' : 'Apply',
          onPressed: () => Navigator.of(context).pop(InsightsFilters(studentIds: _students, quizIds: _quizzes, from: _from, to: _to, passMark: _pass)),
        ),
      ],
      children: [
        const SizedBox(height: 8),
        AdminSelect<int>(
          label: fr ? 'Seuil de réussite' : 'Pass mark',
          value: _pass,
          options: [for (final p in kInsightsPassOptions) FilterOption(p, '$p%')],
          onChanged: (v) => setState(() => _pass = v ?? kInsightsPassMark),
        ),
        PanelSection(fr ? 'Quiz rendus entre' : 'Submitted between'),
        Row(
          children: [
            Expanded(
              child: AdminButton(
                _from == null || _to == null ? (fr ? 'Toutes les dates' : 'Any date') : '${AdminFmt.day(context, _from)} → ${AdminFmt.day(context, _to)}',
                icon: Icons.date_range_outlined,
                primary: false,
                onPressed: _pickRange,
              ),
            ),
            if (_from != null)
              IconButton(
                tooltip: fr ? 'Effacer les dates' : 'Clear the dates',
                icon: const Icon(Icons.close),
                onPressed: () => setState(() {
                  _from = null;
                  _to = null;
                }),
              ),
          ],
        ),
        PanelSection(
          fr ? 'Quiz' : 'Quizzes',
          trailing: Text(
            _quizzes.isEmpty ? (fr ? 'Tous' : 'All') : '${_quizzes.length}',
            style: AppTypography.caption.copyWith(color: AppColors.textMuted, fontWeight: FontWeight.w700),
          ),
        ),
        if (widget.quizzes.isEmpty)
          Text(fr ? 'Aucun quiz pour cette promotion.' : 'No quiz for this batch.', style: AppTypography.bodySmall.copyWith(color: AppColors.textMuted))
        else
          for (var i = 0; i < widget.quizzes.length; i++)
            _check(
              '#${i + 1} ${widget.quizzes[i]['quiz_title'] ?? ''}',
              _quizzes.contains(J.i(widget.quizzes[i]['quiz_id'])),
              (on) => setState(() => on ? _quizzes.add(J.i(widget.quizzes[i]['quiz_id'])) : _quizzes.remove(J.i(widget.quizzes[i]['quiz_id']))),
            ),
        PanelSection(
          fr ? 'Étudiants' : 'Students',
          trailing: Text(
            _students.isEmpty ? (fr ? 'Tous' : 'All') : '${_students.length}',
            style: AppTypography.caption.copyWith(color: AppColors.textMuted, fontWeight: FontWeight.w700),
          ),
        ),
        if (widget.students.length > 8) ...[
          AdminSearchField(hint: fr ? 'Rechercher un étudiant' : 'Search a student', onChanged: (v) => setState(() => _q = v)),
          const SizedBox(height: 6),
        ],
        for (final s in students)
          _check(
            InsightsView.studentName(s),
            _students.contains(J.i(s['id'])),
            (on) => setState(() => on ? _students.add(J.i(s['id'])) : _students.remove(J.i(s['id']))),
          ),
      ],
    );
  }
}
