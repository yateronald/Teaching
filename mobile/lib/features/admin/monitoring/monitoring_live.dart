part of 'monitoring_screen.dart';

// ── Live ───────────────────────────────────────────────────────────────────
// Who is on the site now, and what the last half hour looked like.

const _pageNames = {
  '/': ('Accueil', 'Homepage'),
  '/fr': ('Accueil en français', 'French homepage'),
  '/learn': ('French Academy', 'French Academy'),
  '/fr/apprendre': ('Académie de français', 'Académie de français'),
};

final _examWords = RegExp(r'\b(tcf|tef|delf|dalf|nclc|[abc][12])\b', caseSensitive: false);
final _openable = RegExp(r'^/(?!/)[a-z0-9._~/-]*$', caseSensitive: false);

/// "/learn/tcf-canada-b2" → "TCF canada B2": a page as a person would name it.
String _pageName(String path, bool fr) {
  final known = _pageNames[path];
  if (known != null) return fr ? known.$1 : known.$2;
  final parts = path.split('/').where((p) => p.isNotEmpty).toList();
  if (parts.isEmpty) return fr ? 'Accueil' : 'Homepage';
  final words = parts.last.replaceAll(RegExp(r'[-_]+'), ' ').replaceAllMapped(_examWords, (m) => m[0]!.toUpperCase());
  return words.isEmpty ? path : words[0].toUpperCase() + words.substring(1);
}

/// "12 %", or "<1 %" for a share too small to round.
String _share(num count, num total, bool fr) {
  final percent = total == 0 ? 0 : count * 100 / total;
  final text = percent > 0 && percent < 1 ? '<1' : '${percent.round()}';
  return fr ? '$text %' : '$text%';
}

/// "il y a 12 s", "il y a 4 min": how long before the snapshot a page was opened.
String _ago(int seconds, bool fr) {
  if (seconds < 5) return fr ? 'à l’instant' : 'just now';
  if (seconds < 60) return fr ? 'il y a $seconds s' : '${seconds}s ago';
  return fr ? 'il y a ${seconds ~/ 60} min' : '${seconds ~/ 60} min ago';
}

Future<void> _openPage(BuildContext context, String path) async {
  final fr = context.isFrench;
  final uri = Uri.tryParse('${ApiEndpoints.siteUrl}$path');
  if (uri == null) return;
  final opened = await launchUrl(uri, mode: LaunchMode.externalApplication);
  if (!opened && context.mounted) adminToast(context, fr ? 'Impossible d’ouvrir la page.' : 'The page could not be opened.', error: true);
}

class _Live extends StatefulWidget {
  final Map<String, dynamic> d;

  /// Refreshing on its own and up to date; otherwise the figures are those of the last update.
  final bool current;
  const _Live({required this.d, required this.current});

  @override
  State<_Live> createState() => _LiveState();
}

class _LiveState extends State<_Live> {
  static const _preview = 10;
  static const _now = AppColors.adminAccent;
  static const _earlier = Color(0xFFBFDBFE);
  bool _all = false;

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final d = widget.d;
    String n(num v) => AdminFmt.number(context, v);
    // Pages open and visible now (needs migration 044 on the server).
    final presence = d['active_visitors'] != null;
    final active = J.i(d['active_visitors']);
    final visitors = J.i(d['visitors']);
    final views = J.i(d['views']);
    final views30 = J.i(d['views_30m']);
    final anonymous = J.i(d['anonymous_views']);
    final asOf = J.date(d['as_of']) ?? DateTime.now();
    final minutes = J.list(d['minutes']);
    final activePages = J.list(d['active_pages']);
    final pages = J.list(d['pages']);
    final countries = J.list(d['countries']);
    final recent = J.list(d['recent']);
    final feed = _all ? recent : recent.take(_preview).toList();
    final perMinute = views30 / 30;

    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        // ── The numbers ──
        AdminGrid(
          minTileWidth: 150,
          maxColumns: 4,
          spacing: 10,
          children: [
            _Kpi(
              widget.current ? (fr ? 'Visiteurs en ce moment' : 'Visitors right now') : (fr ? 'Visiteurs à la dernière mise à jour' : 'Visitors at last update'),
              presence ? n(active) : '—',
              const SizedBox.shrink(),
              key: const Key('monitoring-live-now'),
              sub: presence
                  ? (fr ? 'avec une page ouverte et visible' : 'with a page open and visible')
                  : (fr ? 'Demande la migration 044 sur le serveur' : 'Needs migration 044 on the server'),
            ),
            _Kpi(
              fr ? 'Visiteurs (5 min)' : 'Visitors (5 min)',
              n(visitors),
              const SizedBox.shrink(),
              sub: anonymous > 0
                  ? (fr ? '+ ${n(anonymous)} ${anonymous == 1 ? 'page vue' : 'pages vues'} sans suivi' : '+ ${n(anonymous)} untracked page view${anonymous == 1 ? '' : 's'}')
                  : (fr ? 'ont ouvert au moins une page' : 'opened at least one page'),
            ),
            _Kpi(
              fr ? 'Pages vues (5 min)' : 'Page views (5 min)',
              n(views),
              const SizedBox.shrink(),
              sub: fr ? '${_share(views, views30, true)} des 30 dernières minutes' : '${_share(views, views30, false)} of the last 30 minutes',
            ),
            _Kpi(
              fr ? 'Pages vues (30 min)' : 'Page views (30 min)',
              n(views30),
              const SizedBox.shrink(),
              sub: fr
                  ? '${NumberFormat('0.#', 'fr_FR').format(perMinute)} par minute en moyenne'
                  : '${NumberFormat('0.#', 'en_US').format(perMinute)} per minute on average',
            ),
          ],
        ),
        const SizedBox(height: 14),

        // ── The last half hour, minute by minute ──
        AdminCard(
          title: fr ? 'Pages vues par minute' : 'Page views per minute',
          icon: Icons.bar_chart,
          child: minutes.isEmpty
              ? _Note(fr ? 'Aucune page vue dans les 30 dernières minutes.' : 'No page views in the last 30 minutes.')
              : Column(
                  crossAxisAlignment: CrossAxisAlignment.stretch,
                  children: [
                    SizedBox(height: 180, child: _minutesChart(minutes, fr)),
                    const SizedBox(height: 8),
                    Wrap(spacing: 14, runSpacing: 4, children: [
                      _Key(_now, fr ? '5 dernières minutes' : 'Last 5 minutes'),
                      _Key(_earlier, fr ? 'Avant' : 'Earlier'),
                    ]),
                  ],
                ),
        ),
        const SizedBox(height: 14),

        // ── Who has a page open now ──
        AdminCard(
          title: fr ? 'À l’écran en ce moment' : 'On screen now',
          icon: Icons.visibility_outlined,
          action: presence ? _CardNote(fr ? '${n(active)} ${active <= 1 ? 'visiteur' : 'visiteurs'}' : '${n(active)} visitor${active == 1 ? '' : 's'}') : null,
          child: !presence
              ? _Note(fr
                  ? 'Les pages ouvertes en ce moment apparaissent une fois la migration 044 lancée sur le serveur.'
                  : 'Pages open right now appear once migration 044 has run on the server.')
              : activePages.isEmpty
                  ? _Note(fr ? 'Personne n’a de page du site ouverte à l’écran en ce moment.' : 'Nobody has a page of the site open on screen right now.')
                  : Column(
                      crossAxisAlignment: CrossAxisAlignment.stretch,
                      children: [
                        for (var i = 0; i < activePages.length; i++)
                          _LiveRank(
                            rank: i + 1,
                            title: _pageName(J.s(activePages[i]['path']), fr),
                            subtitle: J.s(activePages[i]['path']),
                            count: n(J.n(activePages[i]['visitors'])),
                            note: fr ? (J.i(activePages[i]['visitors']) <= 1 ? 'visiteur' : 'visiteurs') : (J.i(activePages[i]['visitors']) == 1 ? 'visitor' : 'visitors'),
                            fraction: active == 0 ? 0 : J.n(activePages[i]['visitors']) / active,
                            onTap: _openable.hasMatch(J.s(activePages[i]['path'])) ? () => _openPage(context, J.s(activePages[i]['path'])) : null,
                          ),
                        const SizedBox(height: 6),
                        Text(
                          fr ? 'Pages ouvertes sur un écran visible, vérifiées toutes les quelques secondes.' : 'Pages open on a visible screen, checked every few seconds.',
                          style: AppTypography.caption.copyWith(color: AppColors.textSubtle),
                        ),
                      ],
                    ),
        ),
        const SizedBox(height: 14),

        // ── The last 30 minutes, side by side on a tablet ──
        AdminGrid(
          minTileWidth: 320,
          maxColumns: 2,
          children: [
            AdminCard(
              title: fr ? 'Pages les plus vues' : 'Top pages',
              icon: Icons.article_outlined,
              action: _CardNote(fr ? 'sur 30 min' : 'last 30 min'),
              child: pages.isEmpty
                  ? _Note(fr ? 'Aucune page vue dans les 30 dernières minutes.' : 'No page views in the last 30 minutes.')
                  : Column(
                      children: [
                        for (var i = 0; i < pages.length; i++)
                          _LiveRank(
                            rank: i + 1,
                            title: _pageName(J.s(pages[i]['path']), fr),
                            subtitle: J.s(pages[i]['path']),
                            count: n(J.n(pages[i]['visits'])),
                            note: _share(J.n(pages[i]['visits']), views30, fr),
                            fraction: views30 == 0 ? 0 : J.n(pages[i]['visits']) / views30,
                            onTap: _openable.hasMatch(J.s(pages[i]['path'])) ? () => _openPage(context, J.s(pages[i]['path'])) : null,
                          ),
                      ],
                    ),
            ),
            AdminCard(
              title: fr ? 'Pays' : 'Countries',
              icon: Icons.public,
              action: _CardNote(fr ? 'sur 30 min' : 'last 30 min'),
              child: countries.isEmpty
                  ? _Note(fr ? 'Aucun pays à montrer pour les 30 dernières minutes.' : 'No country to show for the last 30 minutes.')
                  : Column(
                      children: [
                        for (var i = 0; i < countries.length; i++)
                          _LiveRank(
                            rank: i + 1,
                            title: '${_flag(J.s(countries[i]['country']))}  ${_country(J.s(countries[i]['country']), fr)}',
                            // Placed from the browser's time zone: the visitor's network did not say.
                            subtitle: J.i(countries[i]['estimated']) <= 0
                                ? null
                                : J.i(countries[i]['estimated']) == J.i(countries[i]['visits'])
                                    ? (fr ? 'pays estimé d’après le fuseau horaire' : 'country estimated from the time zone')
                                    : (fr ? 'dont ${n(J.n(countries[i]['estimated']))} estimées d’après le fuseau horaire' : '${n(J.n(countries[i]['estimated']))} estimated from the time zone'),
                            count: n(J.n(countries[i]['visits'])),
                            note: _share(J.n(countries[i]['visits']), views30, fr),
                            fraction: views30 == 0 ? 0 : J.n(countries[i]['visits']) / views30,
                          ),
                      ],
                    ),
            ),
          ],
        ),
        const SizedBox(height: 14),

        // ── Page by page ──
        AdminCard(
          title: fr ? 'Dernières pages vues' : 'Latest page views',
          icon: Icons.history,
          action: _CardNote(fr ? 'sur 30 min' : 'last 30 min'),
          child: recent.isEmpty
              ? _Note(fr ? 'Aucune page vue dans les 30 dernières minutes.' : 'No page views in the last 30 minutes.')
              : Column(
                  crossAxisAlignment: CrossAxisAlignment.stretch,
                  children: [
                    for (var i = 0; i < feed.length; i++) ...[
                      if (i > 0) const Divider(height: 1, color: AppColors.borderSoft),
                      _hit(feed[i], asOf, fr),
                    ],
                    if (recent.length > _preview)
                      Align(
                        alignment: Alignment.centerLeft,
                        child: TextButton(
                          key: const Key('monitoring-live-more'),
                          style: TextButton.styleFrom(minimumSize: const Size(0, 44), foregroundColor: AppColors.adminAccent),
                          onPressed: () => setState(() => _all = !_all),
                          child: Text(_all ? (fr ? 'En afficher moins' : 'Show fewer') : (fr ? 'Afficher les ${recent.length}' : 'Show all ${recent.length}')),
                        ),
                      ),
                  ],
                ),
        ),
      ],
    );
  }

  /// One bar a minute; the last five (the « 5 min » figures) are darker.
  Widget _minutesChart(List<Map<String, dynamic>> minutes, bool fr) {
    final peak = minutes.map((m) => J.n(m['visits'])).fold<num>(4, math.max).toDouble();
    final step = math.max(1, (peak / 4).ceil()).toDouble();
    final clock = DateFormat('HH:mm');
    return Padding(
      padding: const EdgeInsets.only(right: 6),
      child: BarChart(
        BarChartData(
          minY: 0,
          maxY: peak,
          gridData: FlGridData(show: true, drawVerticalLine: false, horizontalInterval: step, getDrawingHorizontalLine: (_) => const FlLine(color: AppColors.borderSoft, strokeWidth: 1)),
          borderData: FlBorderData(show: false),
          titlesData: FlTitlesData(
            topTitles: const AxisTitles(sideTitles: SideTitles(showTitles: false)),
            rightTitles: const AxisTitles(sideTitles: SideTitles(showTitles: false)),
            leftTitles: AxisTitles(
              sideTitles: SideTitles(
                showTitles: true,
                reservedSize: 28,
                interval: step,
                getTitlesWidget: (v, _) => Text('${v.round()}', style: AppTypography.caption.copyWith(fontSize: 9.5, color: AppColors.textSubtle)),
              ),
            ),
            bottomTitles: AxisTitles(
              sideTitles: SideTitles(
                showTitles: true,
                reservedSize: 20,
                getTitlesWidget: (v, _) {
                  final i = v.round();
                  if (i < 0 || i >= minutes.length || i % 6 != 0) return const SizedBox.shrink();
                  final at = J.date(minutes[i]['at']);
                  return Padding(
                    padding: const EdgeInsets.only(top: 4),
                    child: Text(at == null ? '' : clock.format(at), style: AppTypography.caption.copyWith(fontSize: 9.5, color: AppColors.textSubtle)),
                  );
                },
              ),
            ),
          ),
          barTouchData: BarTouchData(
            touchTooltipData: BarTouchTooltipData(
              getTooltipItem: (group, _, rod, _) {
                final at = J.date(minutes[group.x]['at']);
                final span = at == null ? '' : '${clock.format(at)} – ${clock.format(at.add(const Duration(minutes: 1)))}\n';
                final count = rod.toY.round();
                return BarTooltipItem(
                  '$span$count ${fr ? (count <= 1 ? 'page vue' : 'pages vues') : (count == 1 ? 'page view' : 'page views')}',
                  AppTypography.caption.copyWith(color: AppColors.pureWhite, fontWeight: FontWeight.w700),
                );
              },
            ),
          ),
          barGroups: [
            for (var i = 0; i < minutes.length; i++)
              BarChartGroupData(
                x: i,
                barRods: [
                  BarChartRodData(
                    toY: J.n(minutes[i]['visits']).toDouble(),
                    width: 6,
                    color: i >= minutes.length - 5 ? _now : _earlier,
                    borderRadius: const BorderRadius.vertical(top: Radius.circular(2)),
                  ),
                ],
              ),
          ],
        ),
      ),
    );
  }

  /// One page view: the page, where from, on what, how they came, when.
  Widget _hit(Map<String, dynamic> r, DateTime asOf, bool fr) {
    final path = J.s(r['path']);
    final at = J.date(r['viewed_at']);
    final seconds = r['seconds_ago'] != null ? J.i(r['seconds_ago']) : (at == null ? 0 : math.max(0, asOf.difference(at).inSeconds));
    final code = J.s(r['country']);
    final device = J.s(r['device']);
    final browser = J.s(r['browser']);
    final host = J.s(r['referrer_host']);
    final place = '${_flag(code)} ${_country(code, fr)}${r['country_from'] == 'timezone' ? (fr ? ' (estimé)' : ' (estimated)') : ''}';
    // On what, with what, and how they came: « phone · Chrome · Search · google.com ».
    final how = [if (device.isNotEmpty) _deviceName(device, fr).toLowerCase(), browser, _channelName(J.s(r['channel']), fr), host].where((s) => s.isNotEmpty).join(' · ');
    final open = _openable.hasMatch(path);
    return InkWell(
      onTap: open ? () => _openPage(context, path) : null,
      child: Padding(
        padding: const EdgeInsets.symmetric(vertical: 9),
        child: Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(_pageName(path, fr), maxLines: 1, overflow: TextOverflow.ellipsis, style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink)),
                  Text(path, maxLines: 1, overflow: TextOverflow.ellipsis, style: AppTypography.caption.copyWith(fontSize: 11, color: AppColors.textSubtle)),
                  const SizedBox(height: 3),
                  Text(place, maxLines: 1, overflow: TextOverflow.ellipsis, style: AppTypography.caption.copyWith(color: AppColors.text)),
                  Text(how, maxLines: 1, overflow: TextOverflow.ellipsis, style: AppTypography.caption.copyWith(color: AppColors.textMuted)),
                ],
              ),
            ),
            const SizedBox(width: 10),
            Column(
              crossAxisAlignment: CrossAxisAlignment.end,
              children: [
                Text(_ago(seconds, fr), style: AppTypography.caption.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink)),
                if (at != null) Text(DateFormat('HH:mm:ss').format(at), style: AppTypography.caption.copyWith(fontSize: 11, color: AppColors.textSubtle)),
              ],
            ),
          ],
        ),
      ),
    );
  }
}

/// One ranked line: its place, a name, a meter of its share, and the count.
class _LiveRank extends StatelessWidget {
  final int rank;
  final String title;
  final String? subtitle;
  final String count;
  final String note;
  final num fraction;
  final VoidCallback? onTap;
  const _LiveRank({required this.rank, required this.title, this.subtitle, required this.count, required this.note, required this.fraction, this.onTap});

  @override
  Widget build(BuildContext context) => InkWell(
        onTap: onTap,
        child: Padding(
          padding: const EdgeInsets.symmetric(vertical: 7),
          child: Row(
            children: [
              SizedBox(
                width: 22,
                child: Text('$rank', style: AppTypography.caption.copyWith(fontWeight: FontWeight.w800, color: AppColors.textSubtle)),
              ),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(title, maxLines: 1, overflow: TextOverflow.ellipsis, style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink)),
                    if (subtitle != null)
                      Text(subtitle!, maxLines: 1, overflow: TextOverflow.ellipsis, style: AppTypography.caption.copyWith(fontSize: 11, color: AppColors.textSubtle)),
                    const SizedBox(height: 4),
                    ClipRRect(
                      borderRadius: BorderRadius.circular(4),
                      child: LinearProgressIndicator(
                        value: fraction.clamp(0, 1).toDouble(),
                        minHeight: 4,
                        color: AppColors.adminAccent,
                        backgroundColor: AppColors.borderSoft,
                      ),
                    ),
                  ],
                ),
              ),
              const SizedBox(width: 12),
              Column(
                crossAxisAlignment: CrossAxisAlignment.end,
                children: [
                  Text(count, style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w800, color: AppColors.ink)),
                  Text(note, style: AppTypography.caption.copyWith(fontSize: 11, color: AppColors.textMuted)),
                ],
              ),
            ],
          ),
        ),
      );
}

/// A short note at the right of a card's title. On a narrow phone it is drawn
/// smaller instead of pushing the title out.
class _CardNote extends StatelessWidget {
  final String text;
  const _CardNote(this.text);

  @override
  Widget build(BuildContext context) => ConstrainedBox(
    constraints: const BoxConstraints(maxWidth: 130),
    child: FittedBox(
      fit: BoxFit.scaleDown,
      alignment: Alignment.centerRight,
      child: Text(text, style: AppTypography.caption.copyWith(color: AppColors.textMuted)),
    ),
  );
}
