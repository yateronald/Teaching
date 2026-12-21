import 'dart:async';

import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:intl/intl.dart';
import 'package:socket_io_client/socket_io_client.dart' as io;
import '../../../core/api/api_client.dart';
import '../../../core/constants/app_colors.dart';
import '../../../core/constants/app_typography.dart';
import '../../../core/localization/translations.dart';
import '../../teacher/meetings/screens/pre_join_screen.dart';
import '../../teacher/meetings/widgets/meeting_share_sheet.dart';
import '../common/admin_kit.dart';
import '../meetings/meeting_create_panel.dart';
import 'calendar_event_detail.dart';

/// Separate Admin Calendar screen for demo meetings, external/public meetings,
/// and scheduled live classes (distinct from Teacher Timetable).
class AdminCalendarScreen extends ConsumerStatefulWidget {
  const AdminCalendarScreen({super.key});

  @override
  ConsumerState<AdminCalendarScreen> createState() => _AdminCalendarScreenState();
}

class _AdminCalendarScreenState extends ConsumerState<AdminCalendarScreen> {
  DateTime _month = DateTime(DateTime.now().year, DateTime.now().month, 1);
  DateTime _selectedDay = DateTime(DateTime.now().year, DateTime.now().month, DateTime.now().day);
  String _view = 'month'; // month | agenda
  String _kind = 'all';
  String _hostRole = 'all'; // all | teacher | admin
  int? _hostId;
  List<Map<String, dynamic>> _events = [];
  List<Map<String, dynamic>> _hosts = [];
  bool _loading = true;
  String? _error;
  io.Socket? _socket;
  int _request = 0;

  @override
  void initState() {
    super.initState();
    _load();
    _initSocket();
  }

  @override
  void dispose() {
    try {
      _socket?.clearListeners();
      _socket?.disconnect();
      _socket?.dispose();
    } catch (_) {}
    super.dispose();
  }

  /// A meeting created, started or ended anywhere shows here at once.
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
      for (final event in const ['meeting:created', 'meeting:started', 'meeting:waiting', 'meeting:ended']) {
        s.on(event, (_) {
          if (mounted) _load(silent: true);
        });
      }
      _socket = s;
    } catch (_) {}
  }

  Future<void> _load({bool silent = false}) async {
    final id = ++_request;
    if (!silent) {
      setState(() {
        _loading = _events.isEmpty && _hosts.isEmpty;
        _error = null;
      });
    }
    try {
      final from = DateTime(_month.year, _month.month - 1, 20).toUtc().toIso8601String();
      final to = DateTime(_month.year, _month.month + 1, 10).toUtc().toIso8601String();
      final res = await ref.read(apiClientProvider).get('/meetings/admin-calendar', queryParameters: {
        'from': from,
        'to': to,
        if (_kind != 'all') 'kind': _kind,
        if (_hostId != null)
          'host_id': _hostId
        else if (_hostRole != 'all')
          'host_role': _hostRole,
      });
      if (!mounted || id != _request) return;
      final fetchedHosts = J.list(res.data, ['hosts']);
      setState(() {
        _events = J.list(res.data, ['events']);
        if (fetchedHosts.isNotEmpty) _hosts = fetchedHosts;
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

  List<Map<String, dynamic>> get _teachers => _hosts.where((h) => J.s(h['role']) == 'teacher').toList();
  List<Map<String, dynamic>> get _admins => _hosts.where((h) => J.s(h['role']) == 'admin').toList();
  bool get _hasActiveFilter => _kind != 'all' || _hostRole != 'all' || _hostId != null;

  Map<String, dynamic>? get _selectedHost {
    if (_hostId == null) return null;
    for (final h in _hosts) {
      if (J.i(h['id']) == _hostId) return h;
    }
    return null;
  }

  String _hostLabel(Map<String, dynamic> h) {
    final full = J.name(h);
    return full.isNotEmpty ? full : J.s(h['email']);
  }

  void _setHostRole(String nextRole) {
    int? nextId = _hostId;
    if (nextId != null && nextRole != 'all') {
      final cur = _selectedHost;
      if (cur == null || J.s(cur['role']) != nextRole) {
        nextId = null;
      }
    }
    setState(() {
      _hostRole = nextRole;
      _hostId = nextId;
    });
    _load();
  }

  void _resetFilters() {
    setState(() {
      _kind = 'all';
      _hostRole = 'all';
      _hostId = null;
    });
    _load();
  }

  Future<void> _pickHost(bool fr) async {
    final candidates = _hostRole == 'teacher'
        ? _teachers
        : _hostRole == 'admin'
            ? _admins
            : _hosts;
    final picked = await showModalBottomSheet<int?>(
      context: context,
      isScrollControlled: true,
      backgroundColor: AppColors.pureWhite,
      shape: const RoundedRectangleBorder(borderRadius: BorderRadius.vertical(top: Radius.circular(18))),
      builder: (ctx) => _HostPickerSheet(
        hosts: candidates,
        selectedId: _hostId,
        roleScope: _hostRole,
        fr: fr,
      ),
    );
    // -1 sentinel means explicit "All" reset; null means dismissed without choosing.
    if (picked == null || !mounted) return;
    setState(() => _hostId = picked < 0 ? null : picked);
    _load();
  }

  static DateTime? _startOf(Map<String, dynamic> ev) => J.date(ev['scheduled_start'] ?? ev['started_at']);

  Map<String, List<Map<String, dynamic>>> get _byDay {
    final map = <String, List<Map<String, dynamic>>>{};
    for (final ev in _events) {
      final dt = _startOf(ev);
      if (dt == null) continue;
      final key = '${dt.year}-${dt.month}-${dt.day}';
      map.putIfAbsent(key, () => []).add(ev);
    }
    for (final list in map.values) {
      list.sort((a, b) => _startOf(a)!.compareTo(_startOf(b)!));
    }
    return map;
  }

  /// The events of the month on screen, in time order.
  List<Map<String, dynamic>> get _monthEvents => _events.where((ev) {
        final dt = _startOf(ev);
        return dt != null && dt.year == _month.year && dt.month == _month.month;
      }).toList()
        ..sort((a, b) => _startOf(a)!.compareTo(_startOf(b)!));

  void _shiftMonth(int by) {
    setState(() => _month = DateTime(_month.year, _month.month + by, 1));
    _load();
  }

  void _today() {
    final now = DateTime.now();
    final sameMonth = _month.year == now.year && _month.month == now.month;
    setState(() {
      _selectedDay = DateTime(now.year, now.month, now.day);
      _month = DateTime(now.year, now.month, 1);
    });
    if (!sameMonth) _load();
  }

  Future<void> _schedule() async {
    final fr = context.isFrench;
    final created = await showAdminPanel<Map<String, dynamic>>(
      context,
      builder: (_) => AdminCreateMeetingPanel(
        hosts: _hosts.isEmpty ? null : _hosts,
        initialDay: _selectedDay,
        initialHostId: _hostId,
      ),
    );
    if (created == null || !mounted) return;
    adminToast(context, fr ? 'Réunion planifiée' : 'Meeting scheduled');
    final start = J.date(created['scheduled_start']);
    if (start != null) {
      setState(() {
        _selectedDay = DateTime(start.year, start.month, start.day);
        _month = DateTime(start.year, start.month, 1);
      });
    }
    await _load(silent: true);
    if (!mounted) return;
    final id = J.i(created['id']);
    _openEvent(_events.firstWhere((e) => J.i(e['id']) == id, orElse: () => created));
  }

  void _share(Map<String, dynamic> ev) {
    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      backgroundColor: Colors.transparent,
      builder: (_) => MeetingShareSheet(
        meeting: ev,
        manageAccess: true,
        onPasscodeChanged: (_) => _load(silent: true),
        onSettingsChanged: (_) => _load(silent: true),
      ),
    );
  }

  Future<void> _openEvent(Map<String, dynamic> ev) async {
    await showAdminPanel<void>(
      context,
      builder: (panelContext) => CalendarEventDetail(
        event: ev,
        onFilterHost: J.i(ev['teacher_id']) > 0 && _hostId != J.i(ev['teacher_id'])
            ? () {
                final role = J.s(ev['teacher_role']);
                Navigator.of(panelContext).pop();
                setState(() {
                  _hostRole = (role == 'admin' || role == 'teacher') ? role : 'all';
                  _hostId = J.i(ev['teacher_id']);
                });
                _load();
              }
            : null,
        onShare: () {
          Navigator.of(panelContext).pop();
          _share(ev);
        },
        onJoin: () async {
          if (J.s(ev['status']) == 'scheduled') {
            try {
              await ref.read(apiClientProvider).post('/meetings/${ev['id']}/prepare');
            } catch (_) {}
          }
          if (!mounted || !panelContext.mounted) return;
          Navigator.of(panelContext).pop();
          await Navigator.push(context, MaterialPageRoute(builder: (_) => PreJoinScreen(meeting: ev)));
          if (mounted) _load(silent: true);
        },
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    if (_loading) return const AdminLoading();
    if (_error != null && _events.isEmpty) return AdminError(message: _error!, onRetry: _load);

    final byDay = _byDay;
    final dayKey = '${_selectedDay.year}-${_selectedDay.month}-${_selectedDay.day}';
    final dayEvents = byDay[dayKey] ?? [];
    final monthEvents = _monthEvents;
    final selectedHost = _selectedHost;
    final now = DateTime.now();
    final locale = fr ? 'fr_FR' : 'en_US';

    final hostPickerLabel = selectedHost != null
        ? '${_hostLabel(selectedHost)} (${J.s(selectedHost['role']) == 'admin' ? 'Admin' : (fr ? 'Prof' : 'Teacher')})'
        : _hostRole == 'teacher'
            ? (fr ? 'Tous les professeurs (en choisir un)' : 'All teachers (pick a teacher)')
            : _hostRole == 'admin'
                ? (fr ? 'Tous les admins (en choisir un)' : 'All admins (pick an admin)')
                : (fr ? 'Filtrer par professeur ou admin' : 'Filter by teacher or admin');

    final headerSubtitle = selectedHost != null
        ? (fr ? 'Calendrier de ${_hostLabel(selectedHost)}.' : 'Calendar of ${_hostLabel(selectedHost)}.')
        : _hostRole == 'teacher'
            ? (fr ? 'Les réunions de tous les professeurs.' : 'The meetings of all teachers.')
            : _hostRole == 'admin'
                ? (fr ? 'Les réunions de tous les admins.' : 'The meetings of all admins.')
                : (fr ? 'Démos, réunions publiques et cours planifiés.' : 'Demos, public meetings and scheduled classes.');

    return AdminPage(
      onRefresh: _load,
      toolbar: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          AdminFilterChips<String>(
            options: [
              FilterOption('all', fr ? 'Tout' : 'All'),
              FilterOption('demo', fr ? 'Démos' : 'Demos'),
              FilterOption('admin', fr ? 'Publiques' : 'Public'),
              FilterOption('class', fr ? 'Cours' : 'Classes'),
            ],
            selected: _kind,
            onSelected: (v) {
              setState(() => _kind = v);
              _load();
            },
          ),
          const SizedBox(height: 6),
          AdminFilterChips<String>(
            key: const Key('calendar-host-role'),
            options: [
              FilterOption('all', fr ? 'Tous les hôtes' : 'All hosts'),
              FilterOption('teacher', fr ? 'Professeurs' : 'Teachers', count: _teachers.length),
              FilterOption('admin', 'Admins', count: _admins.length),
            ],
            selected: _hostRole,
            onSelected: _setHostRole,
          ),
          const SizedBox(height: 8),
          Row(
            children: [
              Expanded(
                child: InkWell(
                  key: const Key('calendar-host-picker'),
                  onTap: _hosts.isEmpty ? null : () => _pickHost(fr),
                  borderRadius: BorderRadius.circular(10),
                  child: Container(
                    constraints: const BoxConstraints(minHeight: 44),
                    padding: const EdgeInsets.symmetric(horizontal: 12),
                    decoration: BoxDecoration(
                      color: selectedHost != null ? AppColors.adminAccentBg : AppColors.pureWhite,
                      borderRadius: BorderRadius.circular(10),
                      border: Border.all(color: selectedHost != null ? AppColors.adminAccent : AppColors.border),
                    ),
                    child: Row(
                      children: [
                        Icon(
                          Icons.person_search_outlined,
                          size: 17,
                          color: selectedHost != null ? AppColors.adminAccent : AppColors.textMuted,
                        ),
                        const SizedBox(width: 8),
                        Expanded(
                          child: Text(
                            hostPickerLabel,
                            maxLines: 1,
                            overflow: TextOverflow.ellipsis,
                            style: AppTypography.caption.copyWith(
                              fontWeight: selectedHost != null ? FontWeight.w700 : FontWeight.w500,
                              color: selectedHost != null ? AppColors.adminAccent : AppColors.ink,
                            ),
                          ),
                        ),
                        const Icon(Icons.keyboard_arrow_down, size: 18, color: AppColors.textMuted),
                      ],
                    ),
                  ),
                ),
              ),
              if (_hasActiveFilter) ...[
                const SizedBox(width: 6),
                IconButton(
                  key: const Key('calendar-reset-filters'),
                  tooltip: fr ? 'Réinitialiser les filtres' : 'Reset filters',
                  icon: const Icon(Icons.filter_alt_off_outlined, size: 19, color: AppColors.adminAccent),
                  onPressed: _resetFilters,
                ),
              ],
            ],
          ),
        ],
      ),
      children: [
        AdminHeader(
          overline: fr ? 'Planification' : 'Scheduling',
          title: fr ? 'Calendrier Admin' : 'Admin calendar',
          subtitle: headerSubtitle,
          actions: [
            AdminButton(fr ? 'Planifier une réunion' : 'Schedule a meeting', icon: Icons.add, onPressed: _schedule),
          ],
        ),
        Row(
          children: [
            Expanded(
              child: AdminFilterChips<String>(
                options: [
                  FilterOption('month', fr ? 'Mois' : 'Month'),
                  FilterOption('agenda', 'Agenda', count: monthEvents.length),
                ],
                selected: _view,
                onSelected: (v) => setState(() => _view = v),
              ),
            ),
            const SizedBox(width: 8),
            AdminButton(fr ? 'Aujourd’hui' : 'Today', icon: Icons.today_outlined, primary: false, onPressed: _today),
          ],
        ),
        const SizedBox(height: 10),
        AdminCard(
          padding: EdgeInsets.fromLTRB(8, 4, 8, _view == 'month' ? 12 : 4),
          child: Column(
            children: [
              Row(
                children: [
                  IconButton(
                    icon: const Icon(Icons.chevron_left),
                    tooltip: fr ? 'Mois précédent' : 'Previous month',
                    onPressed: () => _shiftMonth(-1),
                  ),
                  Expanded(
                    child: Text(
                      DateFormat('MMMM yyyy', locale).format(_month),
                      textAlign: TextAlign.center,
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                      style: AppTypography.titleMedium.copyWith(fontWeight: FontWeight.w700),
                    ),
                  ),
                  IconButton(
                    icon: const Icon(Icons.chevron_right),
                    tooltip: fr ? 'Mois suivant' : 'Next month',
                    onPressed: () => _shiftMonth(1),
                  ),
                ],
              ),
              if (_view == 'month') ...[
                const SizedBox(height: 6),
                _monthGrid(context, byDay, now),
              ],
            ],
          ),
        ),
        const SizedBox(height: 12),
        if (_view == 'month') ...[
          Text(
            '${AdminFmt.weekdayDay(context, _selectedDay)}${dayEvents.isEmpty ? '' : ' · ${dayEvents.length}'}',
            style: AppTypography.titleSmall.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink),
          ),
          const SizedBox(height: 8),
          if (dayEvents.isEmpty)
            AdminCard(
              child: AdminEmpty(
                icon: Icons.event_note_outlined,
                title: fr ? 'Aucune réunion ce jour-là' : 'No meetings on this day',
                message: _hasActiveFilter
                    ? (fr ? 'Aucune réunion ne correspond aux filtres choisis.' : 'No meeting matches the chosen filters.')
                    : (fr ? 'Choisissez un autre jour, ou planifiez une réunion.' : 'Pick another day, or schedule a meeting.'),
              ),
            )
          else
            // A day holds few meetings: one block, so the day shows whole.
            Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                for (final ev in dayEvents) ...[
                  _EventCard(ev: ev, onTap: () => _openEvent(ev)),
                  const SizedBox(height: 8),
                ],
              ],
            ),
        ] else if (monthEvents.isEmpty)
          AdminCard(
            child: AdminEmpty(
              icon: Icons.event_note_outlined,
              title: fr ? 'Aucune réunion ce mois-ci' : 'No meetings this month',
              message: _hasActiveFilter
                  ? (fr ? 'Aucune réunion ne correspond aux filtres choisis.' : 'No meeting matches the chosen filters.')
                  : (fr ? 'Changez de mois, ou planifiez une réunion.' : 'Change the month, or schedule a meeting.'),
            ),
          )
        else
          ..._agenda(context, monthEvents, now),
      ],
    );
  }

  Widget _monthGrid(BuildContext context, Map<String, List<Map<String, dynamic>>> byDay, DateTime now) {
    final fr = context.isFrench;
    final firstWeekday = _month.weekday; // 1 = Mon
    final daysInMonth = DateTime(_month.year, _month.month + 1, 0).day;
    final cells = <DateTime?>[
      ...List.filled(firstWeekday - 1, null),
      for (var d = 1; d <= daysInMonth; d++) DateTime(_month.year, _month.month, d),
    ];
    final initials = fr ? const ['L', 'M', 'M', 'J', 'V', 'S', 'D'] : const ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
    return Column(
      children: [
        Row(
          children: [
            for (final i in initials)
              Expanded(
                child: Text(
                  i,
                  textAlign: TextAlign.center,
                  style: AppTypography.caption.copyWith(color: AppColors.textSubtle, fontWeight: FontWeight.w700, fontSize: 11),
                ),
              ),
          ],
        ),
        const SizedBox(height: 4),
        GridView.builder(
          shrinkWrap: true,
          padding: EdgeInsets.zero,
          physics: const NeverScrollableScrollPhysics(),
          // Square days: the month stays short enough for the day's meetings to show under it.
          gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(crossAxisCount: 7, mainAxisSpacing: 4, crossAxisSpacing: 4),
          itemCount: cells.length,
          itemBuilder: (_, i) {
            final d = cells[i];
            if (d == null) return const SizedBox.shrink();
            final evs = byDay['${d.year}-${d.month}-${d.day}'] ?? [];
            final selected = d.year == _selectedDay.year && d.month == _selectedDay.month && d.day == _selectedDay.day;
            final today = d.year == now.year && d.month == now.month && d.day == now.day;
            return InkWell(
              borderRadius: BorderRadius.circular(10),
              onTap: () => setState(() => _selectedDay = d),
              child: Container(
                decoration: BoxDecoration(
                  color: selected ? AppColors.adminAccent : (evs.isNotEmpty ? AppColors.surfaceSoft : Colors.transparent),
                  borderRadius: BorderRadius.circular(10),
                  border: today && !selected ? Border.all(color: AppColors.adminAccent, width: 1.4) : null,
                ),
                child: Column(
                  mainAxisAlignment: MainAxisAlignment.center,
                  children: [
                    Text(
                      '${d.day}',
                      style: AppTypography.caption.copyWith(
                        fontWeight: FontWeight.w700,
                        color: selected ? AppColors.pureWhite : (today ? AppColors.adminAccent : AppColors.ink),
                      ),
                    ),
                    SizedBox(
                      height: 8,
                      child: evs.isEmpty
                          ? null
                          : Row(
                              mainAxisSize: MainAxisSize.min,
                              children: [
                                for (final ev in evs.take(3))
                                  Container(
                                    margin: const EdgeInsets.only(top: 2, left: 1, right: 1),
                                    width: 5,
                                    height: 5,
                                    decoration: BoxDecoration(
                                      shape: BoxShape.circle,
                                      color: selected ? AppColors.pureWhite : calendarEventKind(ev, fr).color,
                                    ),
                                  ),
                              ],
                            ),
                    ),
                  ],
                ),
              ),
            );
          },
        ),
      ],
    );
  }

  /// The month as a list: one heading a day, then its meetings.
  List<Widget> _agenda(BuildContext context, List<Map<String, dynamic>> events, DateTime now) {
    final fr = context.isFrench;
    final out = <Widget>[];
    DateTime? current;
    for (final ev in events) {
      final at = _startOf(ev)!;
      final day = DateTime(at.year, at.month, at.day);
      if (current == null || day != current) {
        current = day;
        final today = day.year == now.year && day.month == now.month && day.day == now.day;
        out.add(Padding(
          padding: EdgeInsets.only(top: out.isEmpty ? 0 : 10, bottom: 8),
          child: Text(
            '${AdminFmt.weekdayDay(context, day)}${today ? (fr ? ' · aujourd’hui' : ' · today') : ''}',
            style: AppTypography.titleSmall.copyWith(fontWeight: FontWeight.w700, color: today ? AppColors.adminAccent : AppColors.ink),
          ),
        ));
      }
      out
        ..add(_EventCard(ev: ev, onTap: () => _openEvent(ev)))
        ..add(const SizedBox(height: 8));
    }
    return out;
  }
}

/// One meeting of a day: its hours, its host, what it is and where it stands.
class _EventCard extends StatelessWidget {
  final Map<String, dynamic> ev;
  final VoidCallback onTap;
  const _EventCard({required this.ev, required this.onTap});

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final kind = calendarEventKind(ev, fr);
    final status = calendarEventStatus(ev, fr);
    final st = J.s(ev['status']).toLowerCase();
    final host = J.name(ev, first: 'teacher_first_name', last: 'teacher_last_name');
    final role = J.s(ev['teacher_role']);
    final prospect = J.s(ev['demo_full_name']);
    final batch = J.s(ev['batch_name']);
    return Material(
      color: AppColors.pureWhite,
      borderRadius: BorderRadius.circular(12),
      child: InkWell(
        onTap: onTap,
        borderRadius: BorderRadius.circular(12),
        child: Container(
          constraints: const BoxConstraints(minHeight: 64),
          padding: const EdgeInsets.fromLTRB(12, 12, 8, 12),
          decoration: BoxDecoration(
            borderRadius: BorderRadius.circular(12),
            border: Border.all(color: AppColors.border),
          ),
          child: Row(
            children: [
              Container(width: 4, height: 48, decoration: BoxDecoration(color: kind.color, borderRadius: BorderRadius.circular(4))),
              const SizedBox(width: 12),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      J.s(ev['title']),
                      maxLines: 2,
                      overflow: TextOverflow.ellipsis,
                      style: AppTypography.bodyMedium.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink),
                    ),
                    const SizedBox(height: 2),
                    Text(
                      [
                        calendarEventHours(context, ev),
                        if (host.isNotEmpty) host,
                        if (prospect.isNotEmpty) prospect else if (batch.isNotEmpty) batch,
                      ].where((s) => s.isNotEmpty).join(' · '),
                      maxLines: 2,
                      overflow: TextOverflow.ellipsis,
                      style: AppTypography.caption.copyWith(color: AppColors.textMuted),
                    ),
                    const SizedBox(height: 6),
                    Wrap(
                      spacing: 6,
                      runSpacing: 4,
                      children: [
                        Pill(kind.label, color: kind.color, icon: kind.icon),
                        if (st != 'scheduled') Pill(status.label, color: status.color, icon: status.icon),
                        if (role.isNotEmpty)
                          Pill(
                            role == 'admin' ? 'Admin' : (fr ? 'Prof' : 'Teacher'),
                            color: role == 'admin' ? AppColors.adminAccent : const Color(0xFF0284C7),
                          ),
                      ],
                    ),
                  ],
                ),
              ),
              const Icon(Icons.chevron_right, color: AppColors.textMuted),
            ],
          ),
        ),
      ),
    );
  }
}

class _HostPickerSheet extends StatefulWidget {
  final List<Map<String, dynamic>> hosts;
  final int? selectedId;
  final String roleScope;
  final bool fr;

  const _HostPickerSheet({
    required this.hosts,
    required this.selectedId,
    required this.roleScope,
    required this.fr,
  });

  @override
  State<_HostPickerSheet> createState() => _HostPickerSheetState();
}

class _HostPickerSheetState extends State<_HostPickerSheet> {
  String _query = '';

  @override
  Widget build(BuildContext context) {
    final q = _query.trim().toLowerCase();
    final filtered = widget.hosts.where((h) {
      if (q.isEmpty) return true;
      final name = J.name(h).toLowerCase();
      final email = J.s(h['email']).toLowerCase();
      return name.contains(q) || email.contains(q);
    }).toList();

    final allLabel = widget.roleScope == 'teacher'
        ? (widget.fr ? 'Tous les professeurs' : 'All teachers')
        : widget.roleScope == 'admin'
            ? (widget.fr ? 'Tous les admins' : 'All admins')
            : (widget.fr ? 'Tous les professeurs et admins' : 'All teachers & admins');

    return SafeArea(
      child: Padding(
        padding: EdgeInsets.fromLTRB(16, 14, 16, MediaQuery.viewInsetsOf(context).bottom + 14),
        child: ConstrainedBox(
          constraints: BoxConstraints(maxHeight: MediaQuery.sizeOf(context).height * 0.7),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              Text(
                widget.fr ? 'Choisir un professeur ou un admin' : 'Filter by teacher or admin',
                style: AppTypography.titleSmall.copyWith(fontWeight: FontWeight.w800),
              ),
              const SizedBox(height: 10),
              TextField(
                onChanged: (v) => setState(() => _query = v),
                decoration: adminInputDecoration(widget.fr ? 'Rechercher par nom ou e-mail' : 'Search by name or email').copyWith(
                  prefixIcon: const Icon(Icons.search, size: 18),
                ),
              ),
              const SizedBox(height: 8),
              Flexible(
                child: ListView(
                  shrinkWrap: true,
                  children: [
                    ListTile(
                      dense: true,
                      leading: const Icon(Icons.groups_outlined, size: 20),
                      title: Text(allLabel, style: AppTypography.bodyMedium.copyWith(fontWeight: FontWeight.w700)),
                      trailing: widget.selectedId == null ? const Icon(Icons.check, color: AppColors.adminAccent) : null,
                      onTap: () => Navigator.of(context).pop(-1),
                    ),
                    const Divider(height: 1),
                    for (final h in filtered)
                      ListTile(
                        dense: true,
                        leading: CircleAvatar(
                          radius: 15,
                          backgroundColor: J.s(h['role']) == 'admin' ? AppColors.adminAccentBg : const Color(0xFFE0F2FE),
                          child: Text(
                            (J.name(h).isNotEmpty ? J.name(h)[0] : '?').toUpperCase(),
                            style: TextStyle(
                              fontSize: 12,
                              fontWeight: FontWeight.w800,
                              color: J.s(h['role']) == 'admin' ? AppColors.adminAccent : const Color(0xFF0369A1),
                            ),
                          ),
                        ),
                        title: Row(
                          children: [
                            Expanded(
                              child: Text(
                                J.name(h).isNotEmpty ? J.name(h) : J.s(h['email']),
                                maxLines: 1,
                                overflow: TextOverflow.ellipsis,
                                style: AppTypography.bodyMedium.copyWith(fontWeight: FontWeight.w600),
                              ),
                            ),
                            const SizedBox(width: 6),
                            Pill(
                              J.s(h['role']) == 'admin' ? 'Admin' : (widget.fr ? 'Prof' : 'Teacher'),
                              color: J.s(h['role']) == 'admin' ? AppColors.adminAccent : const Color(0xFF0284C7),
                            ),
                          ],
                        ),
                        subtitle: J.s(h['email']).isNotEmpty ? Text(J.s(h['email']), style: AppTypography.caption) : null,
                        trailing: widget.selectedId == J.i(h['id']) ? const Icon(Icons.check, color: AppColors.adminAccent) : null,
                        onTap: () => Navigator.of(context).pop(J.i(h['id'])),
                      ),
                  ],
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
