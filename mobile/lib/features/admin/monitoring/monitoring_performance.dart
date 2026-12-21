part of 'monitoring_screen.dart';

// ── Performance ────────────────────────────────────────────────────────────
// How fast the site is for real visitors, and how the platform behind it holds up.

const _vitalNamesFr = {
  'lcp': 'Affichage du plus grand élément',
  'inp': 'Réaction à une action',
  'cls': 'Stabilité de la mise en page',
  'fcp': 'Premier affichage',
  'ttfb': 'Premier octet du serveur',
  'load': 'Chargement de la page',
};

/// A measure as text: a duration, or a layout-shift score (stored ×1000).
String _vitalText(String unit, dynamic v) => v == null ? '—' : (unit == 'score' ? (J.n(v) / 1000).toStringAsFixed(3) : _ms(J.n(v)));

Color _ratingColor(String r) => r == 'good' ? AppColors.good : (r == 'fair' ? AppColors.warn : (r == 'poor' ? AppColors.bad : AppColors.textSubtle));

String _ratingName(String r, bool fr) => switch (r) {
      'good' => fr ? 'Bon' : 'Good',
      'fair' => fr ? 'À améliorer' : 'Needs work',
      'poor' => fr ? 'Mauvais' : 'Poor',
      _ => fr ? 'Sans mesure' : 'No data yet',
    };

class _Performance extends StatelessWidget {
  final Map<String, dynamic> d;
  const _Performance({required this.d});

  static const _paint = AppColors.adminAccent;
  static const _loadColor = AppColors.warn;

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    String n(num v) => AdminFmt.number(context, v);
    final api = J.map(d['api']);
    final health = J.map(d['health']);
    final vitals = J.list(d['vitals']);
    final slowest = J.list(d['slowest']);
    final trend = J.list(d['trend']);
    final series = J.list(api['series']);
    final routes = J.list(api['routes']);
    // Hours for the last 24 hours, days otherwise (an older server does not say: the period does).
    final bucket = J.s(J.map(d['range'])['bucket']);
    final hourly = bucket.isEmpty ? (trend.length > 20 && trend.length < 30) : bucket == 'hour';
    final hasTrend = trend.any((t) => t['lcp_p75'] != null || t['load_p75'] != null);
    final errorRate = J.n(api['error_rate']);
    final healthy = errorRate < 1 && J.n(api['p95_ms']) < 1500;
    final lag = J.n(health['event_loop_lag_ms']);
    final started = J.date(health['started_at']);
    final worst = J.n(api['worst_p95_ms']);

    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        // ── Core Web Vitals ──
        AdminCard(
          title: fr ? 'Signaux web essentiels' : 'Core Web Vitals',
          icon: Icons.speed,
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              Text(
                fr ? 'Mesurés sur les appareils des visiteurs.' : 'Measured on real visitors’ devices.',
                style: AppTypography.caption.copyWith(color: AppColors.textMuted),
              ),
              const SizedBox(height: 10),
              AdminGrid(
                minTileWidth: 150,
                maxColumns: 3,
                spacing: 10,
                children: [for (final v in vitals) _VitalCard(v: v)],
              ),
            ],
          ),
        ),
        const SizedBox(height: 14),

        AdminGrid(
          minTileWidth: 320,
          maxColumns: 2,
          children: [
            // ── Trend ──
            AdminCard(
              title: fr ? 'Vitesse de chargement' : 'Loading speed over time',
              icon: Icons.show_chart,
              child: !hasTrend
                  ? _Note(fr ? 'Aucune mesure pour l’instant.' : 'No measurements yet.')
                  : Column(
                      crossAxisAlignment: CrossAxisAlignment.stretch,
                      children: [
                        SizedBox(
                          height: 190,
                          child: _TwoLines(
                            rows: trend,
                            first: 'lcp_p75',
                            second: 'load_p75',
                            firstName: fr ? 'Plus grand élément' : 'Largest paint',
                            secondName: fr ? 'Chargement' : 'Page load',
                            firstColor: _paint, secondColor: _loadColor, hourly: hourly, text: _ms, reserved: 44),
                        ),
                        const SizedBox(height: 8),
                        Wrap(spacing: 14, runSpacing: 4, children: [
                          _Key(_paint, fr ? 'Plus grand élément' : 'Largest paint'),
                          _Key(_loadColor, fr ? 'Chargement de la page' : 'Page load'),
                          Text(fr ? '75e centile' : '75th percentile', style: AppTypography.caption.copyWith(fontSize: 11, color: AppColors.textSubtle)),
                        ]),
                      ],
                    ),
            ),

            // ── Slowest pages ──
            AdminCard(
              title: fr ? 'Pages les plus lentes' : 'Slowest pages',
              icon: Icons.hourglass_bottom,
              child: slowest.isEmpty
                  ? _Note(fr ? 'Pas encore assez de mesures.' : 'Not enough measurements yet.')
                  : Column(
                      crossAxisAlignment: CrossAxisAlignment.stretch,
                      children: [
                        Text(
                          fr ? 'Affichage du plus grand élément, 75e centile.' : 'Largest paint, 75th percentile.',
                          style: AppTypography.caption.copyWith(color: AppColors.textMuted),
                        ),
                        const SizedBox(height: 4),
                        for (var i = 0; i < slowest.length; i++) ...[
                          if (i > 0) const Divider(height: 1, color: AppColors.borderSoft),
                          _MeasureRow(
                            title: J.s(slowest[i]['path']),
                            sub: fr
                                ? 'Chargement ${_ms(slowest[i]['load_p75'] as num?)} · ${n(J.n(slowest[i]['samples']))} ${J.i(slowest[i]['samples']) <= 1 ? 'page vue' : 'pages vues'}'
                                : 'Load ${_ms(slowest[i]['load_p75'] as num?)} · ${n(J.n(slowest[i]['samples']))} view${J.i(slowest[i]['samples']) == 1 ? '' : 's'}',
                            value: _ms(slowest[i]['lcp_p75'] as num?),
                          ),
                        ],
                      ],
                    ),
            ),
          ],
        ),
        const SizedBox(height: 14),

        // ── The platform itself ──
        AdminCard(
          title: fr ? 'Plateforme' : 'Platform',
          icon: Icons.dns_outlined,
          action: Pill(
            key: const Key('monitoring-platform-health'),
            healthy ? (fr ? 'En bonne santé' : 'Healthy') : (fr ? 'À surveiller' : 'Watch'),
            color: healthy ? AppColors.good : AppColors.warn,
            icon: healthy ? Icons.check_circle : Icons.warning_amber_rounded,
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              Wrap(
                spacing: 22,
                runSpacing: 10,
                children: [
                  _Fact(fr ? 'Requêtes' : 'API requests', n(J.n(api['requests']))),
                  _Fact(fr ? 'Réponse moyenne' : 'Average response', _ms(J.n(api['avg_ms']))),
                  _Fact(fr ? '5 % les plus lentes' : 'Slowest 5%', _ms(J.n(api['p95_ms']))),
                  if (worst > J.n(api['p95_ms'])) _Fact(fr ? 'Pire minute' : 'Worst minute', _ms(worst)),
                  _Fact(fr ? 'Taux d’erreur' : 'Error rate', fr ? '$errorRate %' : '$errorRate%', color: errorRate >= 1 ? AppColors.bad : null),
                  _Fact(fr ? 'Requêtes refusées' : 'Refused requests', n(J.n(api['client_errors']))),
                  _Fact(fr ? 'En ligne depuis' : 'Uptime', _uptime(J.i(health['uptime_seconds']))),
                ],
              ),
              const SizedBox(height: 8),
              Text(
                fr
                    ? '« 5 % les plus lentes » : 95 % des requêtes reçoivent leur réponse plus vite. Le taux d’erreur compte les requêtes auxquelles le serveur n’a pas su répondre.'
                    : '“Slowest 5%”: 95% of requests are answered faster than this. The error rate counts the requests the server failed to answer.',
                style: AppTypography.caption.copyWith(fontSize: 11, color: AppColors.textSubtle, height: 1.4),
              ),
              const SizedBox(height: 14),
              if (series.isEmpty)
                _Note(fr ? 'Aucun trafic enregistré pour l’instant.' : 'No API traffic recorded yet.')
              else ...[
                SizedBox(
                  height: 170,
                  child: _TwoLines(
                    rows: series,
                    first: 'requests',
                    second: 'errors',
                    firstName: fr ? 'Requêtes' : 'Requests',
                    secondName: fr ? 'Erreurs' : 'Server errors',
                    firstColor: _paint, secondColor: AppColors.bad, hourly: hourly, text: (v) => n(v.round()), reserved: 36),
                ),
                const SizedBox(height: 8),
                Wrap(spacing: 14, runSpacing: 4, children: [
                  _Key(_paint, fr ? 'Requêtes' : 'Requests'),
                  _Key(AppColors.bad, fr ? 'Erreurs du serveur' : 'Server errors'),
                ]),
              ],
              PanelSection(fr ? 'Points d’accès les plus lents' : 'Slowest endpoints'),
              if (routes.isEmpty)
                _Note(fr ? 'Rien de mesuré pour l’instant : les chiffres arrivent une minute après le trafic.' : 'Nothing measured yet: figures appear a minute after traffic.')
              else
                for (var i = 0; i < routes.length; i++) ...[
                  if (i > 0) const Divider(height: 1, color: AppColors.borderSoft),
                  _MeasureRow(
                    tag: J.s(routes[i]['method']),
                    title: J.s(routes[i]['route']),
                    sub: fr
                        ? '${n(J.n(routes[i]['hits']))} ${J.i(routes[i]['hits']) <= 1 ? 'appel' : 'appels'} · le plus lent ${_ms(J.n(routes[i]['max_ms']))}'
                        : '${n(J.n(routes[i]['hits']))} call${J.i(routes[i]['hits']) == 1 ? '' : 's'} · slowest ${_ms(J.n(routes[i]['max_ms']))}',
                    alert: J.i(routes[i]['server_errors']) <= 0
                        ? null
                        : (fr
                            ? '${n(J.n(routes[i]['server_errors']))} ${J.i(routes[i]['server_errors']) == 1 ? 'erreur' : 'erreurs'}'
                            : '${n(J.n(routes[i]['server_errors']))} error${J.i(routes[i]['server_errors']) == 1 ? '' : 's'}'),
                    value: _ms(J.n(routes[i]['p95_ms'])),
                  ),
                ],
              PanelSection(fr ? 'Serveur' : 'Server'),
              Wrap(
                spacing: 22,
                runSpacing: 10,
                children: [
                  _Fact(fr ? 'Mémoire' : 'Memory', fr ? '${J.n(health['memory_mb']).round()} Mo' : '${J.n(health['memory_mb']).round()} MB'),
                  _Fact(
                    fr ? 'Tas' : 'Heap',
                    fr ? '${J.n(health['heap_used_mb']).round()} / ${J.n(health['heap_total_mb']).round()} Mo' : '${J.n(health['heap_used_mb']).round()} / ${J.n(health['heap_total_mb']).round()} MB',
                  ),
                  // How late the server answers its own timers: above 50 ms, it is busy.
                  _Fact(fr ? 'Retard du serveur' : 'Event loop lag', '${lag % 1 == 0 ? lag.toInt() : lag} ms', color: lag > 50 ? AppColors.bad : null),
                  _Fact('Node', J.s(health['node']).isEmpty ? '—' : J.s(health['node'])),
                  _Fact(fr ? 'Démarré le' : 'Started', AdminFmt.dateTime(context, started)),
                  if (J.i(d['retention_days']) > 0) _Fact(fr ? 'Conservation' : 'Retention', fr ? '${J.i(d['retention_days'])} jours' : '${J.i(d['retention_days'])} days'),
                ],
              ),
            ],
          ),
        ),
      ],
    );
  }
}

/// One of the web vitals: its value, how it is judged, and how the page views split.
class _VitalCard extends StatelessWidget {
  final Map<String, dynamic> v;
  const _VitalCard({required this.v});

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final rating = J.s(v['rating']);
    final color = _ratingColor(rating);
    final unit = J.s(v['unit']);
    final samples = J.i(v['samples']);
    final good = J.i(v['good_count']), fair = J.i(v['fair_count']), poor = J.i(v['poor_count']);
    final french = _vitalNamesFr[J.s(v['key'])];
    final name = fr && french != null ? french : (J.s(v['label']).isEmpty ? J.s(v['key']).toUpperCase() : J.s(v['label']));
    return Container(
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(color: AppColors.pureWhite, borderRadius: BorderRadius.circular(12), border: Border.all(color: color.withValues(alpha: 0.35))),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(name, maxLines: 2, overflow: TextOverflow.ellipsis, style: AppTypography.caption.copyWith(color: AppColors.textMuted, fontWeight: FontWeight.w700)),
          const SizedBox(height: 4),
          FittedBox(
            fit: BoxFit.scaleDown,
            alignment: Alignment.centerLeft,
            child: Text(samples > 0 ? _vitalText(unit, v['p75']) : '—', style: AppTypography.titleLarge.copyWith(fontWeight: FontWeight.w800, color: color)),
          ),
          const SizedBox(height: 4),
          Pill(_ratingName(rating, fr), color: color),
          const SizedBox(height: 6),
          Text(
            samples > 0
                ? (fr
                    ? '75e centile · ${AdminFmt.number(context, samples)} ${samples == 1 ? 'page vue' : 'pages vues'}'
                    : '75th percentile · ${AdminFmt.number(context, samples)} page view${samples == 1 ? '' : 's'}')
                : (fr ? 'en attente des premières mesures' : 'waiting for the first measurements'),
            style: AppTypography.caption.copyWith(fontSize: 11, color: AppColors.textMuted),
          ),
          const SizedBox(height: 6),
          ClipRRect(
            borderRadius: BorderRadius.circular(3),
            child: SizedBox(
              height: 6,
              child: Row(children: [
                if (good > 0) Expanded(flex: good, child: Container(color: AppColors.good)),
                if (fair > 0) Expanded(flex: fair, child: Container(color: AppColors.warn)),
                if (poor > 0) Expanded(flex: poor, child: Container(color: AppColors.bad)),
                if (good + fair + poor == 0) Expanded(child: Container(color: AppColors.borderSoft)),
              ]),
            ),
          ),
          const SizedBox(height: 6),
          Text(
            fr
                ? 'Bon sous ${_vitalText(unit, v['good'])} · mauvais au-delà de ${_vitalText(unit, v['poor'])}'
                : 'Good under ${_vitalText(unit, v['good'])} · poor over ${_vitalText(unit, v['poor'])}',
            style: AppTypography.caption.copyWith(fontSize: 10.5, color: AppColors.textSubtle),
          ),
        ],
      ),
    );
  }
}

/// A table line made for a phone: a name, what there is to know under it, and the figure it is ranked by.
class _MeasureRow extends StatelessWidget {
  final String? tag;
  final String title;
  final String sub;
  final String? alert;
  final String value;
  const _MeasureRow({this.tag, required this.title, required this.sub, this.alert, required this.value});

  @override
  Widget build(BuildContext context) => Padding(
        padding: const EdgeInsets.symmetric(vertical: 9),
        child: Row(
          children: [
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    children: [
                      if (tag != null && tag!.isNotEmpty) ...[Pill(tag!, color: AppColors.textMuted), const SizedBox(width: 6)],
                      Expanded(
                        child: Text(title, maxLines: 1, overflow: TextOverflow.ellipsis, style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink)),
                      ),
                    ],
                  ),
                  const SizedBox(height: 2),
                  Text.rich(
                    TextSpan(
                      text: sub,
                      children: [
                        if (alert != null) TextSpan(text: ' · $alert', style: const TextStyle(color: AppColors.bad, fontWeight: FontWeight.w700)),
                      ],
                    ),
                    maxLines: 2,
                    overflow: TextOverflow.ellipsis,
                    style: AppTypography.caption.copyWith(fontSize: 11.5, color: AppColors.textMuted),
                  ),
                ],
              ),
            ),
            const SizedBox(width: 12),
            Text(value, style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w800, color: AppColors.ink)),
          ],
        ),
      );
}

/// Two lines over the period. A moment without a measure is skipped (the
/// line goes on to the next one), never drawn as a fall to zero.
class _TwoLines extends StatelessWidget {
  final List<Map<String, dynamic>> rows;
  final String first;
  final String second;
  final String firstName;
  final String secondName;
  final Color firstColor;
  final Color secondColor;
  final bool hourly;
  final String Function(num) text;
  final double reserved;
  const _TwoLines({
    required this.rows,
    required this.first,
    required this.second,
    required this.firstName,
    required this.secondName,
    required this.firstColor,
    required this.secondColor,
    required this.hourly,
    required this.text,
    required this.reserved,
  });

  LineChartBarData _line(String key, Color color, double width) {
    final spots = [
      for (var i = 0; i < rows.length; i++)
        if (rows[i][key] != null) FlSpot(i.toDouble(), J.n(rows[i][key]).toDouble()),
    ];
    return LineChartBarData(
      spots: spots,
      isCurved: true,
      preventCurveOverShooting: true,
      color: color,
      barWidth: width,
      // One or two measures alone would draw no line: they show as points.
      dotData: FlDotData(show: spots.length < 3),
    );
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final label = AppTypography.caption.copyWith(fontSize: 9.5, color: AppColors.textSubtle);
    return Padding(
      padding: const EdgeInsets.only(right: 14),
      child: LineChart(
        LineChartData(
          minX: 0,
          maxX: math.max(1, rows.length - 1).toDouble(),
          minY: 0,
          gridData: FlGridData(show: true, drawVerticalLine: false, getDrawingHorizontalLine: (_) => const FlLine(color: AppColors.borderSoft, strokeWidth: 1)),
          borderData: FlBorderData(show: false),
          titlesData: FlTitlesData(
            topTitles: const AxisTitles(sideTitles: SideTitles(showTitles: false)),
            rightTitles: const AxisTitles(sideTitles: SideTitles(showTitles: false)),
            leftTitles: AxisTitles(
              sideTitles: SideTitles(showTitles: true, reservedSize: reserved, getTitlesWidget: (v, _) => Text(text(v), style: label)),
            ),
            bottomTitles: AxisTitles(
              sideTitles: SideTitles(
                showTitles: true,
                reservedSize: 20,
                interval: math.max(1, (rows.length / 5).ceilToDouble()),
                getTitlesWidget: (v, _) {
                  final i = v.round();
                  if (i < 0 || i >= rows.length || v != i.toDouble()) return const SizedBox.shrink();
                  final at = J.date(rows[i]['at']);
                  return Text(at == null ? '' : DateFormat(hourly ? 'HH:mm' : 'd MMM', fr ? 'fr_FR' : 'en_US').format(at), style: label);
                },
              ),
            ),
          ),
          lineTouchData: LineTouchData(
            touchTooltipData: LineTouchTooltipData(
              getTooltipColor: (_) => AppColors.ink,
              getTooltipItems: (spots) => [
                for (final s in spots)
                  LineTooltipItem(
                    '${s.barIndex == 0 ? firstName : secondName} : ${text(s.y)}',
                    AppTypography.caption.copyWith(color: AppColors.pureWhite, fontWeight: FontWeight.w700),
                  ),
              ],
            ),
          ),
          lineBarsData: [_line(first, firstColor, 2.5), _line(second, secondColor, 2)],
        ),
      ),
    );
  }
}
