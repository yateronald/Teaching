import 'dart:async';
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:socket_io_client/socket_io_client.dart' as io;
import 'package:url_launcher/url_launcher.dart';
import '../../../core/api/api_client.dart';
import '../../../core/constants/app_colors.dart';
import '../../../core/constants/app_typography.dart';
import '../../../core/localization/translations.dart';
import '../../teacher/meetings/screens/pre_join_screen.dart';
import '../common/admin_export.dart';
import '../common/admin_kit.dart';
import '../common/admin_state.dart';
import 'demo_detail_panel.dart';
import 'demo_filters_panel.dart';
import 'demo_model.dart';
import 'demo_status_panel.dart';

/// Requests for a free demo from the website: the pipeline from "new" to
/// "completed", with everything the visitor answered.
class DemoRequestsScreen extends ConsumerStatefulWidget {
  const DemoRequestsScreen({super.key});

  @override
  ConsumerState<DemoRequestsScreen> createState() => _DemoRequestsScreenState();
}

class _DemoRequestsScreenState extends ConsumerState<DemoRequestsScreen> {
  static const _pageSize = 20;
  static const _exportLimit = 1000;

  List<Map<String, dynamic>> _items = [];
  Map<String, dynamic> _stats = {};
  Map<String, dynamic> _alerts = {};
  int _total = 0;
  int _page = 1;
  bool _loading = true;
  bool _loadingMore = false;
  bool _exporting = false;
  String? _error;
  String? _status;
  String? _interest;
  String _search = '';
  DemoFilters _filters = const DemoFilters();
  final _searchCtrl = TextEditingController();
  Timer? _debounce;
  Timer? _socketDebounce;
  io.Socket? _socket;
  int? _knownNew;
  int _request = 0;
  final Set<int> _busy = {};

  @override
  void initState() {
    super.initState();
    _load();
    _initSocket();
  }

  @override
  void dispose() {
    _debounce?.cancel();
    _socketDebounce?.cancel();
    _searchCtrl.dispose();
    try {
      _socket?.clearListeners();
      _socket?.disconnect();
      _socket?.dispose();
    } catch (_) {}
    super.dispose();
  }

  /// New requests are followed by the admin shell (the badge of the menu);
  /// this screen only listens for the availability a visitor sends back.
  Future<void> _initSocket() async {
    try {
      final client = ref.read(apiClientProvider);
      final uri = Uri.parse(client.dio.options.baseUrl);
      final token = await client.tokenStorage.getToken() ?? '';
      // No session, nothing to listen to.
      if (!mounted || token.isEmpty) return;
      final s = io.io(
        uri.origin,
        io.OptionBuilder()
            .setTransports(['websocket', 'polling'])
            .setAuth({'token': token})
            .enableAutoConnect()
            .enableReconnection()
            .build(),
      );
      s.on('demo:availability-submitted', (payload) {
        if (!mounted) return;
        // The server tells the role and the person: the same news can come twice.
        if (_socketDebounce?.isActive ?? false) return;
        _socketDebounce = Timer(const Duration(seconds: 2), () {});
        final name = payload is Map ? J.s(payload['fullName']) : '';
        final fr = context.isFrench;
        adminToast(
          context,
          name.isEmpty
              ? (fr ? 'Un prospect vient d’envoyer ses disponibilités.' : 'A prospect has just sent their availability.')
              : (fr ? '$name vient d’envoyer ses disponibilités.' : '$name has just sent their availability.'),
        );
        _load(silent: true);
      });
      _socket = s;
    } catch (_) {}
  }

  Map<String, dynamic> _query(int page, {int? limit}) => {
        'page': page,
        'limit': limit ?? _pageSize,
        'status': ?_status,
        'interest': ?_interest,
        if (_search.trim().isNotEmpty) 'search': _search.trim(),
        ..._filters.query,
      };

  Future<void> _load({bool silent = false}) async {
    final id = ++_request;
    if (!silent) {
      setState(() {
        _loading = _items.isEmpty && _stats.isEmpty;
        _error = null;
      });
    }
    _loadAlerts();
    try {
      // A quiet refresh keeps every page already on screen.
      final shown = silent && _page > 1 ? _page * _pageSize : null;
      final res = await ref.read(apiClientProvider).get('/demo-requests', queryParameters: _query(1, limit: shown));
      final data = J.map(res.data);
      if (!mounted || id != _request) return;
      final stats = J.map(data['statistics']);
      _knownNew = J.i(stats['new_requests']);
      ref.read(newDemoRequestsProvider.notifier).state = _knownNew!;
      setState(() {
        _items = J.list(data['data']);
        _stats = stats;
        _total = J.i(J.map(data['pagination'])['total']);
        if (shown == null) _page = 1;
        _loading = false;
        _error = null;
      });
    } catch (e) {
      if (!mounted || id != _request || silent) return;
      setState(() {
        _error = apiErrorText(context, e);
        _loading = false;
      });
    }
  }

  Future<void> _loadAlerts() async {
    try {
      final res = await ref.read(apiClientProvider).get('/demo-requests/alerts');
      if (mounted) setState(() => _alerts = J.map(res.data));
    } catch (_) {}
  }

  Future<void> _more() async {
    setState(() => _loadingMore = true);
    try {
      final res = await ref.read(apiClientProvider).get('/demo-requests', queryParameters: _query(_page + 1));
      if (!mounted) return;
      setState(() {
        _items = [..._items, ...J.list(J.map(res.data)['data'])];
        _page++;
      });
    } catch (e) {
      if (mounted) adminToast(context, apiErrorText(context, e), error: true);
    } finally {
      if (mounted) setState(() => _loadingMore = false);
    }
  }

  void _onSearch(String v) {
    _search = v;
    _debounce?.cancel();
    _debounce = Timer(const Duration(milliseconds: 350), _load);
  }

  void _setStatusFilter(String? status) {
    setState(() => _status = status);
    _load();
  }

  /// Shows the new requests only, whatever was filtered before.
  void _showWaiting() {
    _debounce?.cancel();
    _searchCtrl.clear();
    setState(() {
      _status = 'new';
      _interest = null;
      _search = '';
      _filters = const DemoFilters();
    });
    _load();
  }

  Future<void> _openFilters() async {
    final picked = await showDemoFiltersPanel(context, _filters);
    if (picked == null || !mounted) return;
    setState(() => _filters = picked);
    _load();
  }

  Future<void> _open(Map<String, dynamic> d) async {
    await showAdminPanel(context, builder: (_) => DemoDetailPanel(request: d, onChanged: () => _load(silent: true)));
  }

  Future<void> _export() async {
    if (_exporting) return;
    final fr = context.isFrench;
    setState(() => _exporting = true);
    try {
      final res = await ref.read(apiClientProvider).get('/demo-requests', queryParameters: _query(1, limit: _exportLimit));
      final rows = J.list(J.map(res.data)['data']);
      if (!mounted) return;
      await saveAdminCsv(
        context,
        fileName: 'demo-requests-${adminFileDay()}.csv',
        rows: Demo.csvRows(rows, fr),
        emptyMessage: fr ? 'Aucune demande à exporter avec ces filtres.' : 'No request to export with these filters.',
      );
    } catch (e) {
      if (mounted) adminToast(context, apiErrorText(context, e), error: true);
    } finally {
      if (mounted) setState(() => _exporting = false);
    }
  }

  // ── Actions on one request, straight from its card ──

  Future<void> _changeStatus(Map<String, dynamic> d, String status, {String? notes}) async {
    final fr = context.isFrench;
    final id = J.i(d['id']);
    if (_busy.contains(id)) return;
    final same = status == J.s(d['status']);
    setState(() => _busy.add(id));
    try {
      await ref.read(apiClientProvider).patch('/demo-requests/$id/status', data: {'status': status, 'notes': ?notes});
      if (!mounted) return;
      adminToast(
        context,
        same ? (fr ? 'Note enregistrée' : 'Note saved') : (fr ? '${J.s(d['full_name'])} : ${Demo.statusLabel(status, fr).toLowerCase()}' : '${J.s(d['full_name'])}: ${Demo.statusLabel(status, fr).toLowerCase()}'),
      );
      await _load(silent: true);
    } catch (e) {
      if (mounted) adminToast(context, apiErrorText(context, e), error: true);
    } finally {
      if (mounted) setState(() => _busy.remove(id));
    }
  }

  Future<void> _launch(Uri uri) async {
    var opened = false;
    try {
      opened = await launchUrl(uri, mode: LaunchMode.externalApplication);
    } catch (_) {}
    if (!opened && mounted) {
      adminToast(context, context.isFrench ? 'Ce lien n’a pas pu être ouvert.' : 'This link could not be opened.', error: true);
    }
  }

  Future<void> _openRoom(Map<String, dynamic> d) async {
    final m = Map<String, dynamic>.from(J.map(d['linked_meeting']));
    if (J.s(m['status']) == 'scheduled') {
      try {
        await ref.read(apiClientProvider).post('/meetings/${m['id']}/prepare');
      } catch (_) {}
    }
    if (!mounted) return;
    await Navigator.push(context, MaterialPageRoute(builder: (_) => PreJoinScreen(meeting: m)));
    if (mounted) _load(silent: true);
  }

  Future<void> _schedule(Map<String, dynamic> d) async {
    if (await showDemoScheduleForm(context, d) && mounted) _load(silent: true);
  }

  Future<void> _askAvailability(Map<String, dynamic> d) async {
    if (await showDemoAvailabilityForm(context, d) && mounted) _load(silent: true);
  }

  Future<void> _statusAndNote(Map<String, dynamic> d) async {
    final picked = await showDemoStatusPanel(context, d);
    if (picked == null || !mounted) return;
    final current = J.s(d['status']);
    if (picked.status == 'demo_scheduled' && current != 'demo_scheduled') {
      // Save the note first, then choose the date and the host.
      if (picked.notes != J.s(d['notes'])) await _changeStatus(d, current, notes: picked.notes);
      if (mounted) await _schedule(d);
      return;
    }
    if (picked.status == current && picked.notes == J.s(d['notes'])) return;
    await _changeStatus(d, picked.status, notes: picked.notes);
  }

  Future<void> _delete(Map<String, dynamic> d) async {
    final fr = context.isFrench;
    final ok = await confirmAdmin(
      context,
      title: fr ? 'Supprimer cette demande ?' : 'Delete this request?',
      message: fr
          ? 'La demande de ${J.s(d['full_name'])} sera supprimée définitivement.'
          : "${J.s(d['full_name'])}'s request will be permanently removed.",
      confirmLabel: fr ? 'Supprimer' : 'Delete',
    );
    if (!ok || !mounted) return;
    try {
      await ref.read(apiClientProvider).delete('/demo-requests/${J.i(d['id'])}');
      if (!mounted) return;
      adminToast(context, fr ? 'Demande supprimée' : 'Request deleted');
      await _load(silent: true);
    } catch (e) {
      if (mounted) adminToast(context, apiErrorText(context, e), error: true);
    }
  }

  void _step(Map<String, dynamic> d, String step) {
    switch (step) {
      case 'schedule':
        _schedule(d);
      case 'ask':
        _askAvailability(d);
      case 'complete':
        _changeStatus(d, 'completed');
      case 'room':
        _openRoom(d);
      case 'link':
        final uri = Uri.tryParse(J.s(d['meeting_link']));
        if (uri != null) _launch(uri);
    }
  }

  void _menu(Map<String, dynamic> d, String action) {
    switch (action) {
      case 'open':
        _open(d);
      case 'ask':
        _askAvailability(d);
      case 'email':
        _launch(Uri(scheme: 'mailto', path: J.s(d['email'])));
      case 'contacted':
        _changeStatus(d, 'contacted');
      case 'schedule':
        _schedule(d);
      case 'status':
        _statusAndNote(d);
      case 'delete':
        _delete(d);
    }
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    // The shell hears about new requests (socket and timer) and keeps the
    // menu badge: when its number moves, the list follows.
    ref.listen<int>(newDemoRequestsProvider, (previous, next) {
      if (next != _knownNew) {
        _knownNew = next;
        _load(silent: true);
      }
    });

    if (_loading) return const AdminLoading();
    if (_error != null && _items.isEmpty && _stats.isEmpty) return AdminError(message: _error!, onRetry: _load);

    final pipeline = [
      FilterOption<String?>(null, fr ? 'Toutes' : 'All', count: J.i(_stats['total'])),
      for (final s in Demo.statuses) FilterOption<String?>(s, Demo.statusLabel(s, fr), count: J.i(_stats[Demo.statKey[s]])),
    ];
    final interests = [
      FilterOption<String?>(null, fr ? 'Tous les besoins' : 'Any need'),
      FilterOption<String?>('classes', Demo.interestLabel('classes', fr)),
      FilterOption<String?>('exam', Demo.interestLabel('exam', fr)),
    ];
    final waiting = J.i(_alerts['waiting']);
    final total = J.i(_stats['total']);

    return AdminPage(
      onRefresh: _load,
      toolbar: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Row(
            children: [
              Expanded(child: AdminSearchField(hint: fr ? 'Nom ou e-mail' : 'Name or email', controller: _searchCtrl, onChanged: _onSearch)),
              const SizedBox(width: 8),
              AdminButton(
                _filters.isEmpty ? (fr ? 'Filtres' : 'Filters') : (fr ? 'Filtres (${_filters.count})' : 'Filters (${_filters.count})'),
                icon: Icons.tune,
                primary: false,
                onPressed: _openFilters,
              ),
            ],
          ),
          const SizedBox(height: 10),
          AdminFilterChips<String?>(options: pipeline, selected: _status, onSelected: _setStatusFilter),
          const SizedBox(height: 6),
          AdminFilterChips<String?>(
            options: interests,
            selected: _interest,
            onSelected: (v) {
              setState(() => _interest = v);
              _load();
            },
          ),
        ],
      ),
      children: [
        if (waiting > 0 && _status != 'new') ...[
          _WaitingBanner(alerts: _alerts, onShow: _showWaiting),
          const SizedBox(height: 12),
        ],
        AdminGrid(
          minTileWidth: 150,
          maxColumns: 4,
          spacing: 10,
          children: [
            StatTile(
              label: fr ? 'Nouvelles' : 'New',
              value: '${J.i(_stats['new_requests'])}',
              sub: fr ? 'À contacter' : 'To contact',
              icon: Icons.fiber_new_outlined,
              color: AppColors.warn,
              onTap: () => _setStatusFilter('new'),
            ),
            StatTile(
              label: fr ? 'Cette semaine' : 'This week',
              value: '${J.i(_stats['this_week'])}',
              sub: fr ? '${J.i(_stats['this_month'])} sur 30 jours' : '${J.i(_stats['this_month'])} in 30 days',
              icon: Icons.date_range_outlined,
            ),
            StatTile(
              label: fr ? 'Démos planifiées' : 'Demos scheduled',
              value: '${J.i(_stats['demo_scheduled'])}',
              icon: Icons.event_available_outlined,
              color: const Color(0xFF7C3AED),
              onTap: () => _setStatusFilter('demo_scheduled'),
            ),
            StatTile(
              label: fr ? 'Démos abouties' : 'Completion rate',
              value: total == 0 ? '-' : '${(J.i(_stats['completed']) * 100 / total).round()}%',
              sub: fr ? '${J.i(_stats['completed'])} démos faites' : '${J.i(_stats['completed'])} demos held',
              icon: Icons.trending_up,
              color: AppColors.good,
              onTap: () => showAdminPanel<void>(context, builder: (_) => _PipelinePanel(stats: _stats)),
            ),
          ],
        ),
        const SizedBox(height: 8),
        Row(
          children: [
            Expanded(
              child: Text(
                fr ? '$_total demande${_total == 1 ? '' : 's'}' : '$_total request${_total == 1 ? '' : 's'}',
                style: AppTypography.caption.copyWith(color: AppColors.textMuted, fontWeight: FontWeight.w600),
              ),
            ),
            TextButton.icon(
              onPressed: _exporting || _total == 0 ? null : _export,
              style: TextButton.styleFrom(
                foregroundColor: AppColors.adminAccent,
                minimumSize: const Size(0, 44),
                textStyle: AppTypography.caption.copyWith(fontWeight: FontWeight.w700, fontSize: 12.5),
              ),
              icon: _exporting
                  ? const SizedBox(width: 14, height: 14, child: CircularProgressIndicator(strokeWidth: 2, color: AppColors.adminAccent))
                  : const Icon(Icons.download_outlined, size: 16),
              label: Text(fr ? 'Exporter en CSV' : 'Export CSV'),
            ),
          ],
        ),
        if (!_filters.isEmpty)
          Padding(
            padding: const EdgeInsets.only(bottom: 4),
            child: Row(
              children: [
                const Icon(Icons.tune, size: 14, color: AppColors.textMuted),
                const SizedBox(width: 6),
                Expanded(
                  child: Text(
                    _filters.summary(context),
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    style: AppTypography.caption.copyWith(color: AppColors.text, fontWeight: FontWeight.w600),
                  ),
                ),
                TextButton(
                  onPressed: () {
                    setState(() => _filters = const DemoFilters());
                    _load();
                  },
                  style: TextButton.styleFrom(
                    foregroundColor: AppColors.adminAccent,
                    minimumSize: const Size(0, 44),
                    textStyle: AppTypography.caption.copyWith(fontWeight: FontWeight.w700, fontSize: 12.5),
                  ),
                  child: Text(fr ? 'Retirer les filtres' : 'Clear filters'),
                ),
              ],
            ),
          ),
        const SizedBox(height: 4),
        if (_items.isEmpty)
          AdminCard(
            child: AdminEmpty(
              icon: Icons.support_agent_outlined,
              title: fr ? 'Aucune demande' : 'No demo requests',
              message: _status != null || _interest != null || _search.trim().isNotEmpty || !_filters.isEmpty
                  ? (fr ? 'Aucune demande ne correspond à ces filtres.' : 'No request matches these filters.')
                  : (fr ? 'Les demandes du site apparaîtront ici.' : 'Requests from the website appear here.'),
            ),
          )
        else
          AdminGrid(
            minTileWidth: 340,
            maxColumns: 2,
            spacing: 10,
            children: [
              for (final d in _items)
                _DemoCard(
                  d: d,
                  busy: _busy.contains(J.i(d['id'])),
                  onTap: () => _open(d),
                  onStep: (step) => _step(d, step),
                  onMenu: (action) => _menu(d, action),
                ),
            ],
          ),
        if (_items.length < _total)
          Padding(
            padding: const EdgeInsets.only(top: 14),
            child: Center(
              child: AdminButton(fr ? 'Afficher plus' : 'Show more', primary: false, busy: _loadingMore, onPressed: _more),
            ),
          ),
      ],
    );
  }
}

/// New requests nobody has answered yet, with the way to see only those.
class _WaitingBanner extends StatelessWidget {
  final Map<String, dynamic> alerts;
  final VoidCallback onShow;
  const _WaitingBanner({required this.alerts, required this.onShow});

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final waiting = J.i(alerts['waiting']);
    final today = J.i(alerts['today']);
    final latest = alerts['latest'] is Map ? J.map(alerts['latest']) : const <String, dynamic>{};
    final name = J.s(latest['full_name']);
    final country = J.s(latest['country']);
    final at = J.date(latest['created_at']);
    final latestLine = name.isEmpty
        ? ''
        : '${fr ? 'Dernière' : 'Latest'} : $name${country.isNotEmpty ? ' ($country)' : ''}${at != null ? ' · ${AdminFmt.relative(context, at)}' : ''}';
    return Container(
      padding: const EdgeInsets.fromLTRB(14, 12, 12, 12),
      decoration: BoxDecoration(
        color: AppColors.warnBg,
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: AppColors.warnBorder),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              const Padding(
                padding: EdgeInsets.only(top: 1),
                child: Icon(Icons.notifications_active_outlined, size: 18, color: AppColors.warn),
              ),
              const SizedBox(width: 10),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      waiting == 1
                          ? (fr ? '1 nouvelle demande attend une réponse' : '1 new request is waiting for a reply')
                          : (fr ? '$waiting nouvelles demandes attendent une réponse' : '$waiting new requests are waiting for a reply'),
                      style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink),
                    ),
                    if (latestLine.isNotEmpty || today > 0) ...[
                      const SizedBox(height: 2),
                      Text(
                        [
                          if (latestLine.isNotEmpty) latestLine,
                          if (today > 0) (fr ? '$today reçue${today > 1 ? 's' : ''} aujourd’hui' : '$today received today'),
                        ].join(' · '),
                        style: AppTypography.caption.copyWith(color: AppColors.text, height: 1.35),
                      ),
                    ],
                  ],
                ),
              ),
            ],
          ),
          const SizedBox(height: 8),
          AdminButton(fr ? 'Les afficher' : 'Show them', icon: Icons.filter_list, primary: false, onPressed: onShow),
        ],
      ),
    );
  }
}

/// Where the requests stand, stage by stage, and what they ask for.
class _PipelinePanel extends StatelessWidget {
  final Map<String, dynamic> stats;
  const _PipelinePanel({required this.stats});

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final total = J.i(stats['total']);
    int pct(int v) => total == 0 ? 0 : (v * 100 / total).round();
    final completed = J.i(stats['completed']);
    final exam = J.i(stats['exam_requests']), classes = J.i(stats['class_requests']);
    final examNew = J.i(stats['exam_new']);
    final availability = J.i(stats['availability_received']);
    return AdminPanel(
      title: fr ? 'Parcours des demandes' : 'Request pipeline',
      subtitle: fr ? '$total demande${total == 1 ? '' : 's'} reçue${total == 1 ? '' : 's'} au total' : '$total request${total == 1 ? '' : 's'} received in all',
      children: [
        const SizedBox(height: 8),
        AdminCard(
          padding: const EdgeInsets.fromLTRB(16, 8, 16, 8),
          child: Column(
            children: [
              for (final s in Demo.statuses) _stage(context, Demo.statusLabel(s, fr), J.i(stats[Demo.statKey[s]]), pct(J.i(stats[Demo.statKey[s]])), Demo.statusColor(s)),
            ],
          ),
        ),
        PanelSection(fr ? 'En bref' : 'In short'),
        InfoRow(
          icon: Icons.date_range_outlined,
          label: fr ? 'Reçues sur les 30 derniers jours' : 'Received in the last 30 days',
          value: '${J.i(stats['this_month'])}',
        ),
        InfoRow(
          icon: Icons.trending_up,
          label: fr ? 'Ont abouti à une démo faite' : 'Reached a completed demo',
          value: total == 0 ? '-' : '${pct(completed)} % ($completed)',
        ),
        InfoRow(
          icon: Icons.event_available_outlined,
          label: fr ? 'Disponibilités reçues' : 'Availability received',
          value: '$availability',
        ),
        InfoRow(
          icon: Icons.school_outlined,
          label: fr ? 'Pour des cours en direct' : 'For live classes',
          value: '$classes',
        ),
        InfoRow(
          icon: Icons.emoji_events_outlined,
          label: fr ? 'Pour la préparation d’examen seule' : 'For exam practice only',
          value: examNew > 0 ? (fr ? '$exam, dont $examNew nouvelle${examNew > 1 ? 's' : ''}' : '$exam, $examNew of them new') : '$exam',
        ),
      ],
    );
  }

  Widget _stage(BuildContext context, String label, int count, int percent, Color color) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 8),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Expanded(child: Text(label, style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink))),
              Text('$count · $percent %', style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700, color: AppColors.text)),
            ],
          ),
          const SizedBox(height: 6),
          ClipRRect(
            borderRadius: BorderRadius.circular(4),
            child: LinearProgressIndicator(value: percent / 100, minHeight: 6, backgroundColor: AppColors.borderSoft, color: color),
          ),
        ],
      ),
    );
  }
}

class _DemoCard extends StatelessWidget {
  final Map<String, dynamic> d;
  final bool busy;
  final VoidCallback onTap;
  final ValueChanged<String> onStep;
  final ValueChanged<String> onMenu;

  const _DemoCard({required this.d, required this.busy, required this.onTap, required this.onStep, required this.onMenu});

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final status = J.s(d['status']);
    final name = J.s(d['full_name']);
    final teacher = J.name(d, first: 'teacher_first_name', last: 'teacher_last_name');
    final scheduled = J.date(d['demo_scheduled_at']);
    final created = J.date(d['created_at']);
    final levelFrom = J.s(d['current_level']), levelTo = J.s(d['interested_level']);
    final level = levelFrom.isNotEmpty && levelTo.isNotEmpty && levelFrom != levelTo
        ? '$levelFrom → $levelTo'
        : (levelFrom.isNotEmpty ? levelFrom : levelTo);
    final meta = [
      if (J.s(d['country']).isNotEmpty) J.s(d['country']),
      if (level.isNotEmpty) level,
      if (Demo.interestLabel(J.s(d['interest']), fr).isNotEmpty) Demo.interestLabel(J.s(d['interest']), fr),
    ].join(' · ');
    final phone = J.s(d['phone']);
    final late = Demo.isLate(d);
    final closed = status == 'completed' || status == 'cancelled';
    final step = Demo.nextStep(d);
    final hasAvailability = d['latest_availability'] is Map && J.s(J.map(d['latest_availability'])['status']).isNotEmpty;

    // Where the request stands in time: waiting, contacted, demo day.
    final IconData whenIcon;
    final String whenText;
    var whenColor = AppColors.textMuted;
    if (scheduled != null && (status == 'demo_scheduled' || status == 'completed')) {
      whenIcon = Icons.event;
      whenText =
          '${Demo.passed(d) ? (fr ? 'Démo faite' : 'Held') : (fr ? 'Démo' : 'Demo')} ${AdminFmt.weekdayDay(context, scheduled)} · ${AdminFmt.time(context, scheduled)}${teacher.isNotEmpty ? ' · $teacher' : ''}';
    } else if (status == 'new' && created != null) {
      whenIcon = late ? Icons.warning_amber_rounded : Icons.schedule;
      final span = Demo.span(DateTime.now().difference(created), fr);
      whenText = fr ? 'En attente depuis $span' : 'Waiting for $span';
      if (late) whenColor = AppColors.bad;
    } else if (status == 'contacted') {
      whenIcon = Icons.phone_in_talk_outlined;
      final at = J.date(d['contacted_at'] ?? d['updated_at']);
      whenText = at == null ? (fr ? 'Contactée' : 'Contacted') : '${fr ? 'Contactée' : 'Contacted'} ${AdminFmt.relative(context, at)}';
    } else {
      whenIcon = Icons.schedule;
      whenText = '${fr ? 'Reçue' : 'Received'} ${AdminFmt.relative(context, created)}';
    }

    return Material(
      color: AppColors.pureWhite,
      borderRadius: BorderRadius.circular(14),
      child: InkWell(
        onTap: onTap,
        borderRadius: BorderRadius.circular(14),
        child: Container(
          padding: const EdgeInsets.fromLTRB(14, 14, 8, 10),
          decoration: BoxDecoration(
            borderRadius: BorderRadius.circular(14),
            border: Border.all(color: late ? AppColors.badBorder : (status == 'new' ? AppColors.warnBorder : AppColors.border)),
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Padding(
                padding: const EdgeInsets.only(right: 6),
                child: Row(
                  children: [
                    InitialsAvatar(name, size: 38),
                    const SizedBox(width: 10),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(name, style: AppTypography.bodyMedium.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink), maxLines: 1, overflow: TextOverflow.ellipsis),
                          Text(J.s(d['email']), style: AppTypography.caption.copyWith(color: AppColors.textMuted), maxLines: 1, overflow: TextOverflow.ellipsis),
                        ],
                      ),
                    ),
                    const SizedBox(width: 8),
                    Pill(Demo.statusLabel(status, fr), color: Demo.statusColor(status), icon: Demo.statusIcon(status)),
                  ],
                ),
              ),
              if (meta.isNotEmpty) ...[
                const SizedBox(height: 10),
                Text(meta, style: AppTypography.caption.copyWith(color: AppColors.text, fontWeight: FontWeight.w600)),
              ],
              if (phone.isNotEmpty) ...[
                const SizedBox(height: 4),
                Row(
                  children: [
                    const Icon(Icons.phone_outlined, size: 13, color: AppColors.textSubtle),
                    const SizedBox(width: 6),
                    Expanded(
                      child: Text(phone, maxLines: 1, overflow: TextOverflow.ellipsis, style: AppTypography.caption.copyWith(color: AppColors.textMuted)),
                    ),
                  ],
                ),
              ],
              if (hasAvailability && status != 'demo_scheduled' && !closed) ...[
                const SizedBox(height: 8),
                Builder(builder: (context) {
                  final avStatus = J.s(J.map(d['latest_availability'])['status']);
                  return Pill(
                    Demo.availabilityLabel(avStatus, fr),
                    color: Demo.availabilityColor(avStatus),
                    icon: avStatus == 'submitted' ? Icons.event_available : Icons.schedule_send_outlined,
                  );
                }),
              ],
              const SizedBox(height: 8),
              Row(
                children: [
                  Icon(whenIcon, size: 14, color: whenColor == AppColors.textMuted ? AppColors.textSubtle : whenColor),
                  const SizedBox(width: 6),
                  Expanded(
                    child: Text(
                      whenText,
                      style: AppTypography.caption.copyWith(color: whenColor, fontWeight: late ? FontWeight.w700 : FontWeight.w500),
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 6),
              Row(
                children: [
                  if (step != null)
                    Expanded(
                      child: Align(
                        alignment: Alignment.centerLeft,
                        child: AdminButton(
                          Demo.nextStepLabel(step, fr),
                          icon: Demo.nextStepIcon(step),
                          busy: busy,
                          onPressed: () => onStep(step),
                        ),
                      ),
                    )
                  else
                    const Spacer(),
                  PopupMenuButton<String>(
                    tooltip: fr ? 'Autres actions' : 'More actions',
                    icon: const Icon(Icons.more_vert, color: AppColors.textMuted),
                    onSelected: onMenu,
                    itemBuilder: (_) => [
                      PopupMenuItem(value: 'open', child: Text(fr ? 'Ouvrir la fiche' : 'Open details')),
                      PopupMenuItem(
                        value: 'ask',
                        enabled: !closed,
                        child: Text(hasAvailability ? (fr ? 'Redemander ses disponibilités' : 'Resend the availability request') : (fr ? 'Demander ses disponibilités' : 'Ask for availability')),
                      ),
                      PopupMenuItem(value: 'email', enabled: J.s(d['email']).isNotEmpty, child: Text(fr ? 'Écrire un e-mail' : 'Send an email')),
                      if (status == 'new') PopupMenuItem(value: 'contacted', child: Text(fr ? 'Marquer comme contactée' : 'Mark contacted')),
                      PopupMenuItem(
                        value: 'schedule',
                        enabled: !closed,
                        child: Text(scheduled != null ? (fr ? 'Replanifier la démo' : 'Reschedule demo') : (fr ? 'Planifier la démo' : 'Schedule demo')),
                      ),
                      PopupMenuItem(value: 'status', child: Text(fr ? 'Statut et note' : 'Change status & notes')),
                      const PopupMenuDivider(),
                      PopupMenuItem(
                        value: 'delete',
                        child: Text(fr ? 'Supprimer' : 'Delete', style: const TextStyle(color: AppColors.bad)),
                      ),
                    ],
                  ),
                ],
              ),
            ],
          ),
        ),
      ),
    );
  }
}
