import 'dart:math' as math;
import 'package:fl_chart/fl_chart.dart';
import 'package:flutter/material.dart';
import 'package:intl/intl.dart';
import '../../../core/constants/app_colors.dart';
import '../../../core/constants/app_typography.dart';
import '../../../core/localization/translations.dart';
import '../common/admin_kit.dart';
import 'attendance_panels.dart';

// The pieces the attendance page is made of: the totals of a group of
// sessions, the rows of its lists and the trend chart.

/// Totals of a group of sessions.
class AttAgg {
  int sessions = 0, enrolled = 0, attended = 0, present = 0, late = 0, absent = 0;
  void add(Map<String, dynamic> s) {
    sessions++;
    enrolled += J.i(s['total_students']);
    attended += Att.attended(s);
    present += J.i(s['present_count']);
    late += J.i(s['late_count']);
    absent += J.i(s['absent_count']);
  }

  double? get rate => enrolled == 0 ? null : attended * 100 / enrolled;
}

/// One part of the breakdown: its colour, its count and its share of the seats.
class AttShare extends StatelessWidget {
  final Color color;
  final String label;
  final int count;
  final int of;
  const AttShare({super.key, required this.color, required this.label, required this.count, required this.of});

  @override
  Widget build(BuildContext context) => Padding(
        padding: const EdgeInsets.symmetric(vertical: 4),
        child: Row(
          children: [
            Container(width: 10, height: 10, decoration: BoxDecoration(color: color, borderRadius: BorderRadius.circular(3))),
            const SizedBox(width: 8),
            Expanded(child: Text(label, style: AppTypography.bodySmall.copyWith(color: AppColors.text))),
            Text(AdminFmt.number(context, count), style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w800, color: AppColors.ink)),
            SizedBox(
              width: 48,
              child: Text(
                of == 0 ? '—' : '${(count * 100 / of).round()}%',
                textAlign: TextAlign.right,
                style: AppTypography.caption.copyWith(color: AppColors.textMuted, fontWeight: FontWeight.w700),
              ),
            ),
          ],
        ),
      );
}

/// A name, a line of detail and an attendance bar.
class AttRateLine extends StatelessWidget {
  final String label;
  final String sub;
  final double? rate;
  final VoidCallback? onTap;
  final bool card;

  /// Marks a student who needs a follow-up.
  final bool highlight;
  final Widget? trailing;
  const AttRateLine({super.key, required this.label, required this.sub, required this.rate, this.onTap, this.card = false, this.highlight = false, this.trailing});

  @override
  Widget build(BuildContext context) {
    final body = Padding(
      padding: EdgeInsets.fromLTRB(card ? 12 : 0, card ? 10 : 7, card && trailing == null ? 12 : 0, card ? 10 : 7),
      child: Row(
        children: [
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  label,
                  style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700),
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                ),
                Text(
                  sub,
                  style: AppTypography.caption.copyWith(color: AppColors.textMuted),
                  maxLines: card ? 2 : 1,
                  overflow: TextOverflow.ellipsis,
                ),
                const SizedBox(height: 5),
                ClipRRect(
                  borderRadius: BorderRadius.circular(4),
                  child: LinearProgressIndicator(value: (rate ?? 0) / 100, minHeight: 5, color: Att.tone(rate), backgroundColor: AppColors.borderSoft),
                ),
              ],
            ),
          ),
          const SizedBox(width: 12),
          SizedBox(
            width: 46,
            child: Text(
              AdminFmt.percent(rate),
              textAlign: TextAlign.right,
              style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w800, color: Att.tone(rate)),
            ),
          ),
          ?trailing,
        ],
      ),
    );
    if (!card) return InkWell(onTap: onTap, child: body);
    return Padding(
      padding: const EdgeInsets.only(bottom: 8),
      child: Material(
        color: highlight ? AppColors.badBg : AppColors.pureWhite,
        borderRadius: BorderRadius.circular(12),
        child: InkWell(
          onTap: onTap,
          borderRadius: BorderRadius.circular(12),
          child: Container(
            decoration: BoxDecoration(
              borderRadius: BorderRadius.circular(12),
              border: Border.all(color: highlight ? AppColors.badBorder : AppColors.border),
            ),
            child: body,
          ),
        ),
      ),
    );
  }
}

/// One session of the list: when, which batch, who came and where it stands.
class AttSessionTile extends StatelessWidget {
  final Map<String, dynamic> s;
  final VoidCallback onTap;
  const AttSessionTile({super.key, required this.s, required this.onTap});

  static bool _flag(dynamic v) => v == true || v == 1 || v == '1';

  /// Where the session stands, as on the website.
  (String, Color) _status(bool fr) {
    final online = Att.kind(s) == 'meeting';
    if (s['is_live'] == true) return (fr ? 'En direct' : 'Live now', AppColors.good);
    if (J.i(s['total_students']) > 0 && Att.attended(s) == 0) {
      return (online ? (fr ? 'Personne n’a rejoint' : 'No one joined') : (fr ? 'Aucun pointage' : 'No check-ins'), AppColors.bad);
    }
    if (_flag(s['session_started'])) return (fr ? 'A eu lieu' : 'Held', AppColors.good);
    if (_flag(s['code_generated'])) return (fr ? 'Code généré' : 'Code issued', AppColors.adminAccent);
    return (fr ? 'Non commencée' : 'Not started', AppColors.textMuted);
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final start = Att.start(s);
    final live = s['is_live'] == true;
    final total = J.i(s['total_students']);
    final rate = total == 0 ? null : Att.attended(s) * 100 / total;
    final guests = J.i(s['guest_count']);
    final status = _status(fr);
    final muted = AppTypography.caption.copyWith(color: AppColors.textMuted);
    return Padding(
      padding: const EdgeInsets.only(bottom: 8),
      child: Material(
        color: AppColors.pureWhite,
        borderRadius: BorderRadius.circular(12),
        child: InkWell(
          onTap: onTap,
          borderRadius: BorderRadius.circular(12),
          child: Container(
            padding: const EdgeInsets.all(12),
            decoration: BoxDecoration(
              borderRadius: BorderRadius.circular(12),
              border: Border.all(color: live ? AppColors.goodBorder : AppColors.border),
            ),
            child: Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                SizedBox(
                  width: 62,
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(AdminFmt.dayShort(context, start), style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w800)),
                      Text(Att.timeText(context, s), style: muted.copyWith(fontSize: 10.5), maxLines: 2),
                    ],
                  ),
                ),
                const SizedBox(width: 8),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Row(
                        children: [
                          Icon(Att.kind(s) == 'meeting' ? Icons.videocam_outlined : Icons.place_outlined, size: 14, color: AppColors.textSubtle),
                          const SizedBox(width: 4),
                          Expanded(
                            child: Text(
                              J.s(s['batch_name']),
                              style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700),
                              maxLines: 1,
                              overflow: TextOverflow.ellipsis,
                            ),
                          ),
                        ],
                      ),
                      Text(J.s(s['teacher_name']), style: muted, maxLines: 1, overflow: TextOverflow.ellipsis),
                      const SizedBox(height: 4),
                      Wrap(
                        spacing: 10,
                        runSpacing: 2,
                        crossAxisAlignment: WrapCrossAlignment.center,
                        children: [
                          _Count(Icons.check_circle_outline, J.i(s['present_count']), AppColors.good),
                          _Count(Icons.schedule, J.i(s['late_count']), AppColors.warn),
                          if (!live) _Count(Icons.cancel_outlined, J.i(s['absent_count']), AppColors.bad),
                          Text(
                            '${live ? (fr ? 'déjà là, ' : 'joined so far, ') : ''}${fr ? 'sur' : 'of'} $total'
                            '${guests > 0 ? ' · +$guests ${fr ? 'invité${guests > 1 ? 's' : ''}' : 'guest${guests == 1 ? '' : 's'}'}' : ''}',
                            style: muted.copyWith(fontSize: 11),
                          ),
                        ],
                      ),
                      const SizedBox(height: 6),
                      Pill(status.$1, color: status.$2, icon: live ? Icons.fiber_manual_record : null),
                    ],
                  ),
                ),
                const SizedBox(width: 8),
                Text(
                  live ? '—' : AdminFmt.percent(rate),
                  style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w800, color: live ? AppColors.textSubtle : Att.tone(rate)),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}

class _Count extends StatelessWidget {
  final IconData icon;
  final int n;
  final Color color;
  const _Count(this.icon, this.n, this.color);

  @override
  Widget build(BuildContext context) => Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Icon(icon, size: 14, color: n == 0 ? AppColors.textSubtle : color),
          const SizedBox(width: 3),
          Text(
            '$n',
            style: AppTypography.caption.copyWith(fontWeight: FontWeight.w700, color: n == 0 ? AppColors.textSubtle : AppColors.ink),
          ),
        ],
      );
}

/// Attendance rate over the period, by day, week or month depending on its
/// length, with the number of sessions held in each step underneath.
class AttTrend extends StatelessWidget {
  final List<Map<String, dynamic>> sessions;
  final (DateTime, DateTime, DateTime, DateTime)? window;
  const AttTrend({super.key, required this.sessions, required this.window});

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final dates = sessions.map(Att.start).whereType<DateTime>().toList()..sort();
    if (dates.isEmpty) return const SizedBox.shrink();
    final first = window?.$1 ?? DateTime(dates.first.year, dates.first.month, dates.first.day);
    final last = window?.$2 ?? DateTime(dates.last.year, dates.last.month, dates.last.day);
    final span = last.difference(first).inDays;
    final unit = span > 200
        ? 'month'
        : span > 31
            ? 'week'
            : 'day';
    DateTime bucket(DateTime d) {
      final day = DateTime(d.year, d.month, d.day);
      if (unit == 'month') return DateTime(d.year, d.month);
      if (unit == 'week') return day.subtract(Duration(days: (day.weekday + 6) % 7));
      return day;
    }

    final aggs = <DateTime, AttAgg>{};
    for (var cur = bucket(first); !cur.isAfter(last) && aggs.length < 200;) {
      aggs[cur] = AttAgg();
      cur = unit == 'month' ? DateTime(cur.year, cur.month + 1) : cur.add(Duration(days: unit == 'week' ? 7 : 1));
    }
    for (final s in sessions) {
      final d = Att.start(s);
      if (d == null) continue;
      (aggs[bucket(d)] ??= AttAgg()).add(s);
    }
    final keys = aggs.keys.toList()..sort();
    final spots = <FlSpot>[
      for (var i = 0; i < keys.length; i++)
        if (aggs[keys[i]]!.rate != null) FlSpot(i.toDouble(), aggs[keys[i]]!.rate!),
    ];
    final most = keys.fold<int>(0, (m, k) => math.max(m, aggs[k]!.sessions));
    final fmt = DateFormat(unit == 'month' ? 'MMM' : 'd MMM', fr ? 'fr_FR' : 'en_US');
    final chart = SizedBox(
      height: 170,
      child: spots.isEmpty
          ? Center(child: Text('—', style: AppTypography.bodySmall))
          : LineChart(
              LineChartData(
                // Half a step on each side, so every point stands above its bar below.
                minX: -0.5,
                maxX: keys.length - 0.5,
                minY: 0,
                maxY: 100,
                gridData: FlGridData(show: true, drawVerticalLine: false, horizontalInterval: 25, getDrawingHorizontalLine: (_) => const FlLine(color: AppColors.borderSoft, strokeWidth: 1)),
                borderData: FlBorderData(show: false),
                extraLinesData: ExtraLinesData(
                  horizontalLines: [
                    HorizontalLine(y: Att.target.toDouble(), color: AppColors.good.withValues(alpha: 0.5), dashArray: [4, 4], strokeWidth: 1),
                  ],
                ),
                titlesData: FlTitlesData(
                  topTitles: const AxisTitles(sideTitles: SideTitles(showTitles: false)),
                  rightTitles: const AxisTitles(sideTitles: SideTitles(showTitles: false)),
                  leftTitles: AxisTitles(
                    sideTitles: SideTitles(
                      showTitles: true,
                      reservedSize: 34,
                      interval: 25,
                      getTitlesWidget: (v, _) => Text('${v.round()}%', style: AppTypography.caption.copyWith(fontSize: 9.5, color: AppColors.textSubtle)),
                    ),
                  ),
                  bottomTitles: AxisTitles(
                    sideTitles: SideTitles(
                      showTitles: true,
                      reservedSize: 20,
                      interval: math.max(1, (keys.length / 5).ceilToDouble()),
                      getTitlesWidget: (v, _) {
                        final i = v.round();
                        if ((v - i).abs() > 0.01 || i < 0 || i >= keys.length) return const SizedBox.shrink();
                        return Text(fmt.format(keys[i]), style: AppTypography.caption.copyWith(fontSize: 9.5, color: AppColors.textSubtle));
                      },
                    ),
                  ),
                ),
                lineBarsData: [
                  LineChartBarData(
                    spots: spots,
                    isCurved: true,
                    preventCurveOverShooting: true,
                    color: AppColors.adminAccent,
                    barWidth: 2.5,
                    dotData: FlDotData(show: spots.length < 20),
                    belowBarData: BarAreaData(show: true, color: AppColors.adminAccent.withValues(alpha: 0.08)),
                  ),
                ],
              ),
            ),
    );
    if (most == 0) return chart;
    final per = unit == 'month' ? (fr ? 'mois' : 'month') : (unit == 'week' ? (fr ? 'semaine' : 'week') : (fr ? 'jour' : 'day'));
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        chart,
        const SizedBox(height: 6),
        // Sessions held in each step, on the same horizontal scale as the line.
        Padding(
          padding: const EdgeInsets.only(left: 34),
          child: SizedBox(
            height: 24,
            child: Row(
              crossAxisAlignment: CrossAxisAlignment.end,
              children: [
                for (final k in keys)
                  Expanded(
                    child: Container(
                      margin: EdgeInsets.symmetric(horizontal: keys.length > 45 ? 0.5 : 2),
                      height: aggs[k]!.sessions == 0 ? 1 : math.max(3, 24 * aggs[k]!.sessions / most),
                      decoration: BoxDecoration(
                        color: aggs[k]!.sessions == 0 ? AppColors.borderSoft : AppColors.adminAccent.withValues(alpha: 0.35),
                        borderRadius: BorderRadius.circular(2),
                      ),
                    ),
                  ),
              ],
            ),
          ),
        ),
        const SizedBox(height: 6),
        Text(
          fr ? 'Courbe : taux de présence · barres : séances par $per (jusqu’à $most)' : 'Line: attendance rate · bars: sessions per $per (up to $most)',
          style: AppTypography.caption.copyWith(color: AppColors.textMuted, fontSize: 11),
        ),
      ],
    );
  }
}
