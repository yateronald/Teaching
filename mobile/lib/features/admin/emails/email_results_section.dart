import 'dart:math' as math;

import 'package:fl_chart/fl_chart.dart';
import 'package:flutter/material.dart';
import 'package:url_launcher/url_launcher.dart';
import '../../../core/constants/app_colors.dart';
import '../../../core/constants/app_typography.dart';
import '../../../core/localization/translations.dart';
import '../common/admin_kit.dart';
import 'email_model.dart';

const _openedColor = AppColors.adminAccent;
const _clickedColor = Color(0xFF7C3AED);

/// What a sent email brought: each link (who clicked, how often, where it
/// leads), each list (share that opened and clicked) and the days after.
class EmailResultsSection extends StatelessWidget {
  final List<Map<String, dynamic>> links;
  final List<Map<String, dynamic>> bySource;
  final List<Map<String, dynamic>> days;
  const EmailResultsSection({super.key, required this.links, required this.bySource, required this.days});

  Future<void> _open(BuildContext context, String url) async {
    final uri = Uri.tryParse(url);
    if (uri == null || !await launchUrl(uri, mode: LaunchMode.externalApplication)) {
      if (context.mounted) adminToast(context, context.isFrench ? 'Impossible d’ouvrir ce lien.' : 'This link could not be opened.', error: true);
    }
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final muted = AppTypography.caption.copyWith(color: AppColors.textMuted, height: 1.35);
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        PanelSection(fr ? 'Liens' : 'Links'),
        if (links.isEmpty)
          Text(fr ? 'Aucun lien dans cet email.' : 'No link in this email.', style: muted)
        else
          for (final l in links) _link(context, l, fr),
        if (bySource.isNotEmpty) ...[
          PanelSection(fr ? 'Par liste' : 'By list'),
          for (final b in bySource) _list(b, fr),
        ],
        if (days.isNotEmpty) ...[
          PanelSection(fr ? 'Jour par jour' : 'Day by day'),
          Text(fr ? 'Personnes qui ont ouvert l’email et personnes qui ont cliqué, chaque jour.' : 'People who opened the email and people who clicked, each day.', style: muted),
          const SizedBox(height: 10),
          SizedBox(height: 170, child: _DaysChart(days: days)),
          const SizedBox(height: 8),
          Wrap(
            spacing: 16,
            runSpacing: 4,
            children: [_legend(_openedColor, fr ? 'Ont ouvert' : 'Opened'), _legend(_clickedColor, fr ? 'Ont cliqué' : 'Clicked')],
          ),
        ],
      ],
    );
  }

  Widget _legend(Color color, String label) => Row(
    mainAxisSize: MainAxisSize.min,
    children: [
      Container(width: 10, height: 10, decoration: BoxDecoration(color: color, borderRadius: BorderRadius.circular(2))),
      const SizedBox(width: 6),
      Text(label, style: AppTypography.caption.copyWith(color: AppColors.textMuted)),
    ],
  );

  /// One link: its words in the email, where it leads, who clicked.
  Widget _link(BuildContext context, Map<String, dynamic> l, bool fr) {
    final url = J.s(l['url']);
    final form = url == 'form';
    final label = J.s(l['label']).trim().isEmpty ? (fr ? 'Lien ${J.i(l['idx'])}' : 'Link ${J.i(l['idx'])}') : J.s(l['label']);
    final people = emailPeople(J.i(l['people']), fr);
    final row = Padding(
      padding: const EdgeInsets.symmetric(vertical: 8),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Icon(form ? Icons.assignment_outlined : Icons.link, size: 18, color: AppColors.textMuted),
          const SizedBox(width: 10),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(label, style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink)),
                const SizedBox(height: 2),
                Text(
                  form ? (fr ? 'Le formulaire' : 'The form') : url,
                  maxLines: 2,
                  overflow: TextOverflow.ellipsis,
                  style: AppTypography.caption.copyWith(color: form ? AppColors.textMuted : AppColors.adminAccent, height: 1.35),
                ),
                const SizedBox(height: 2),
                Text(fr ? '$people · ${J.i(l['clicks'])} clic(s)' : '$people · ${J.i(l['clicks'])} click(s)', style: AppTypography.caption.copyWith(color: AppColors.text)),
              ],
            ),
          ),
          if (!form) const Padding(padding: EdgeInsets.only(left: 8, top: 2), child: Icon(Icons.open_in_new, size: 16, color: AppColors.textSubtle)),
        ],
      ),
    );
    if (form) return row;
    return InkWell(key: Key('email-link-${J.i(l['idx'])}'), onTap: () => _open(context, url), borderRadius: BorderRadius.circular(8), child: row);
  }

  /// One list: how many received the email, the share that opened, the share that clicked.
  Widget _list(Map<String, dynamic> b, bool fr) {
    final n = J.i(b['recipients']);
    String share(dynamic v) => emailRate(n == 0 ? null : J.n(v) / n, fr: fr);
    final figure = AppTypography.caption.copyWith(color: AppColors.text, fontFeatures: const [FontFeature.tabularFigures()]);
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 8),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Icon(sourceIcon(J.s(b['source'])), size: 18, color: AppColors.textMuted),
          const SizedBox(width: 10),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(sourceLabel(J.s(b['source']), fr), style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink)),
                const SizedBox(height: 2),
                Text(fr ? (n <= 1 ? '$n l’a reçu' : '$n l’ont reçu') : '$n received it', style: AppTypography.caption.copyWith(color: AppColors.textMuted)),
              ],
            ),
          ),
          const SizedBox(width: 10),
          Column(
            crossAxisAlignment: CrossAxisAlignment.end,
            children: [
              Text(fr ? 'Ouverts : ${share(b['opened'])}' : 'Opened: ${share(b['opened'])}', style: figure),
              const SizedBox(height: 2),
              Text(fr ? 'Cliqués : ${share(b['clicked'])}' : 'Clicked: ${share(b['clicked'])}', style: figure),
            ],
          ),
        ],
      ),
    );
  }
}

/// Two bars a day: people who opened, people who clicked.
class _DaysChart extends StatelessWidget {
  final List<Map<String, dynamic>> days;
  const _DaysChart({required this.days});

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final peak = days.map((d) => math.max(J.n(d['opened']), J.n(d['clicked']))).fold<num>(4, math.max).toDouble();
    final step = math.max(1, (peak / 4).ceil()).toDouble();
    // A label on a few days only, so they never run into each other.
    final every = math.max(1, (days.length / 5).ceil());
    final width = days.length > 30 ? 2.0 : (days.length > 14 ? 4.0 : 7.0);
    final small = AppTypography.caption.copyWith(fontSize: 9.5, color: AppColors.textSubtle);
    return Padding(
      padding: const EdgeInsets.only(right: 6),
      child: BarChart(
        BarChartData(
          minY: 0,
          maxY: peak,
          alignment: days.length < 6 ? BarChartAlignment.spaceEvenly : BarChartAlignment.spaceBetween,
          gridData: FlGridData(show: true, drawVerticalLine: false, horizontalInterval: step, getDrawingHorizontalLine: (_) => const FlLine(color: AppColors.borderSoft, strokeWidth: 1)),
          borderData: FlBorderData(show: false),
          titlesData: FlTitlesData(
            topTitles: const AxisTitles(sideTitles: SideTitles(showTitles: false)),
            rightTitles: const AxisTitles(sideTitles: SideTitles(showTitles: false)),
            leftTitles: AxisTitles(
              sideTitles: SideTitles(showTitles: true, reservedSize: 28, interval: step, getTitlesWidget: (v, _) => Text('${v.round()}', style: small)),
            ),
            bottomTitles: AxisTitles(
              sideTitles: SideTitles(
                showTitles: true,
                reservedSize: 20,
                getTitlesWidget: (v, _) {
                  final i = v.round();
                  if (i < 0 || i >= days.length || i % every != 0) return const SizedBox.shrink();
                  return Padding(padding: const EdgeInsets.only(top: 4), child: Text(AdminFmt.dayShort(context, J.date(days[i]['day'])), style: small));
                },
              ),
            ),
          ),
          barTouchData: BarTouchData(
            touchTooltipData: BarTouchTooltipData(
              getTooltipItem: (group, _, _, _) {
                final d = days[group.x];
                final opened = J.i(d['opened']);
                final clicked = J.i(d['clicked']);
                return BarTooltipItem(
                  '${AdminFmt.dayShort(context, J.date(d['day']))}\n${fr ? '$opened ont ouvert · $clicked ont cliqué' : '$opened opened · $clicked clicked'}',
                  AppTypography.caption.copyWith(color: AppColors.pureWhite, fontWeight: FontWeight.w700),
                );
              },
            ),
          ),
          barGroups: [
            for (var i = 0; i < days.length; i++)
              BarChartGroupData(
                x: i,
                barsSpace: 1,
                barRods: [
                  BarChartRodData(toY: J.n(days[i]['opened']).toDouble(), width: width, color: _openedColor, borderRadius: const BorderRadius.vertical(top: Radius.circular(2))),
                  BarChartRodData(toY: J.n(days[i]['clicked']).toDouble(), width: width, color: _clickedColor, borderRadius: const BorderRadius.vertical(top: Radius.circular(2))),
                ],
              ),
          ],
        ),
      ),
    );
  }
}
