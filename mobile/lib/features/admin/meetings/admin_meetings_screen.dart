import 'dart:async';

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:socket_io_client/socket_io_client.dart' as io;
import '../../../core/api/api_client.dart';
import '../../../core/constants/app_colors.dart';
import '../../../core/constants/app_typography.dart';
import '../../../core/localization/translations.dart';
import '../../teacher/meetings/screens/pre_join_screen.dart';
import '../../teacher/meetings/widgets/join_with_id_sheet.dart';
import '../../teacher/meetings/widgets/meeting_share_sheet.dart';
import '../common/admin_kit.dart';
import '../common/admin_nav.dart';
import '../common/admin_state.dart';
import '../online_courses/online_parts.dart';
import 'attendance_overview_panel.dart';
import 'meeting_create_panel.dart';
import 'meeting_people.dart';
import 'meeting_requests.dart';
import 'recordings_list.dart';

/// Admin Live Meetings screen: manage batch classes, standalone public meetings,
/// demo meetings, multi-email invitations, approval-optional entry, learners
/// and students added by name, the meetings learners ask for, the attendance
/// of the meetings that ended and their recordings.
class AdminMeetingsScreen extends ConsumerStatefulWidget {
  const AdminMeetingsScreen({super.key});

  @override
  ConsumerState<AdminMeetingsScreen> createState() => _AdminMeetingsScreenState();
}

class _AdminMeetingsScreenState extends ConsumerState<AdminMeetingsScreen> {
  List<Map<String, dynamic>> _meetings = [];
  List<Map<String, dynamic>> _batches = [];
  bool _loading = true;
  String? _error;
  String _tab = 'upcoming';
  String _kindFilter = 'all';
  DateTime _now = DateTime.now();
  Timer? _ticker;
  io.Socket? _socket;
  /// Counts the pulls to refresh, so that the recordings and the requests reload too.
  int _refreshTick = 0;
  int? _recordingCount;

  /// The filter of the Requests tab, and the number of requests in each state.
  String _requestStatus = 'todo';
  Map<String, int> _requestCounts = const {};

  @override
  void initState() {
    super.initState();
    _load();
    _initSocket();
    // The dashboard may have opened this screen for its requests.
    WidgetsBinding.instance.addPostFrameCallback((_) => _takeIntent());
    _ticker = Timer.periodic(const Duration(seconds: 20), (_) {
      if (mounted) {
        setState(() => _now = DateTime.now());
        _load(silent: true);
      }
    });
  }

  @override
  void dispose() {
    _ticker?.cancel();
    try {
      _socket?.clearListeners();
      _socket?.disconnect();
      _socket?.dispose();
    } catch (_) {}
    super.dispose();
  }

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
      s.on('meeting:created', (_) { if (mounted) _load(silent: true); });
      s.on('meeting:started', (_) { if (mounted) _load(silent: true); });
      s.on('meeting:waiting', (_) { if (mounted) _load(silent: true); });
      s.on('meeting:ended', (_) { if (mounted) _load(silent: true); });
      _socket = s;
    } catch (_) {}
  }

  void _takeIntent() {
    if (!mounted || ref.read(adminIntentProvider) != AdminIntent.meetingRequests) return;
    ref.read(adminIntentProvider.notifier).state = null;
    _showRequests();
  }

  void _showRequests() {
    setState(() {
      _tab = 'requests';
      _requestStatus = 'todo';
    });
  }

  Future<void> _load({bool silent = false}) async {
    if (!silent && mounted) setState(() { _loading = _meetings.isEmpty; _error = null; });
    // The number on the Requests tab and in the menu.
    refreshMeetingRequestsBadge(ref);
    try {
      final client = ref.read(apiClientProvider);
      final res = await Future.wait([client.get('/meetings'), client.get('/batches')]);
      if (!mounted) return;
      setState(() {
        _meetings = J.list(res[0].data);
        _batches = J.list(res[1].data, ['batches']);
        _loading = false;
        _now = DateTime.now();
      });
    } catch (e) {
      if (!mounted || silent) return;
      setState(() { _error = apiErrorText(context, e); _loading = false; });
    }
  }

  Future<void> _refresh() async {
    setState(() => _refreshTick++);
    await _load();
  }

  List<Map<String, dynamic>> get _filtered {
    if (_kindFilter == 'public') {
      return _meetings.where((m) => m['is_public'] == true || (J.s(m['meeting_kind']).isNotEmpty && J.s(m['meeting_kind']) != 'class')).toList();
    }
    if (_kindFilter == 'class') {
      return _meetings.where((m) => m['is_public'] != true && (J.s(m['meeting_kind']).isEmpty || J.s(m['meeting_kind']) == 'class')).toList();
    }
    return _meetings;
  }

  /// Ended meetings, the most recent first.
  List<Map<String, dynamic>> get _past {
    final epoch = DateTime.fromMillisecondsSinceEpoch(0);
    DateTime endOf(Map<String, dynamic> m) => J.date(m['ended_at'] ?? m['scheduled_end']) ?? epoch;
    return _filtered.where((m) {
      final st = J.s(m['status']).toLowerCase();
      if (st == 'ended' || st == 'cancelled') return true;
      final end = J.date(m['ended_at'] ?? m['scheduled_end']);
      return st != 'active' && end != null && _now.isAfter(end);
    }).toList()
      ..sort((a, b) => endOf(b).compareTo(endOf(a)));
  }

  /// Meetings going on or due to have started: live first, then the rooms
  /// that are open, then those not started yet.
  List<Map<String, dynamic>> get _active {
    final pastIds = _past.map((e) => e['id']).toSet();
    int rank(Map<String, dynamic> m) => switch (J.s(m['status']).toLowerCase()) { 'active' => 0, 'waiting' => 1, _ => 2 };
    DateTime startOf(Map<String, dynamic> m) => J.date(m['started_at'] ?? m['scheduled_start']) ?? _now;
    return _filtered.where((m) {
      if (pastIds.contains(m['id'])) return false;
      final st = J.s(m['status']).toLowerCase();
      if (st == 'active' || st == 'waiting') return true;
      final start = J.date(m['started_at'] ?? m['scheduled_start']);
      return start != null && !_now.isBefore(start);
    }).toList()
      ..sort((a, b) {
        final byRank = rank(a).compareTo(rank(b));
        return byRank != 0 ? byRank : startOf(a).compareTo(startOf(b));
      });
  }

  List<Map<String, dynamic>> get _upcoming {
    final taken = {..._past.map((e) => e['id']), ..._active.map((e) => e['id'])};
    return _filtered.where((m) => !taken.contains(m['id'])).toList()
      ..sort((a, b) => (J.date(a['scheduled_start']) ?? _now).compareTo(J.date(b['scheduled_start']) ?? _now));
  }

  Future<void> _openMeeting(Map<String, dynamic> m) async {
    final st = J.s(m['status']).toLowerCase();
    if (st == 'scheduled') {
      try {
        await ref.read(apiClientProvider).post('/meetings/${m['id']}/prepare');
      } catch (_) {}
    }
    if (!mounted) return;
    await Navigator.push(context, MaterialPageRoute(builder: (_) => PreJoinScreen(meeting: m)));
    if (mounted) _load(silent: true);
  }

  void _openShare(Map<String, dynamic> m, {bool created = false}) {
    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      backgroundColor: Colors.transparent,
      builder: (_) => MeetingShareSheet(
        meeting: m,
        isCreated: created,
        manageAccess: true,
        onPasscodeChanged: (_) => _load(silent: true),
        onSettingsChanged: (_) => _load(silent: true),
      ),
    );
  }

  void _joinWithId() {
    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      backgroundColor: Colors.transparent,
      builder: (_) => const JoinWithIdSheet(),
    );
  }

  void _openAttendanceOverview() {
    showAdminPanel<void>(context, builder: (_) => AttendanceOverviewPanel(batches: _batches));
  }

  /// The learners and students added to a meeting by name.
  Future<void> _openPeople(Map<String, dynamic> m) async {
    await showAdminPanel<void>(context, builder: (_) => MeetingParticipantsPanel(meeting: m));
    if (mounted) _load(silent: true);
  }

  Future<void> _delete(Map<String, dynamic> m) async {
    final fr = context.isFrench;
    final ok = await confirmAdmin(
      context,
      title: fr ? 'Supprimer cette réunion ?' : 'Delete this meeting?',
      message: J.s(m['title']),
      confirmLabel: fr ? 'Supprimer' : 'Delete',
    );
    if (!ok) return;
    try {
      await ref.read(apiClientProvider).delete('/meetings/${m['id']}');
      await _load();
      if (mounted) adminToast(context, fr ? 'Réunion supprimée' : 'Meeting deleted');
    } catch (e) {
      if (mounted) adminToast(context, apiErrorText(context, e), error: true);
    }
  }

  Future<void> _createMeeting() async {
    final created = await showAdminPanel<Map<String, dynamic>>(
      context,
      builder: (_) => AdminCreateMeetingPanel(batches: _batches),
    );
    if (created != null && mounted) {
      await _load(silent: true);
      _openShare(created, created: true);
    }
  }

  /// The time spent in the meetings that ended.
  String _classTime(List<Map<String, dynamic>> past, bool fr) {
    var minutes = 0;
    for (final m in past) {
      final from = J.date(m['started_at']), to = J.date(m['ended_at']);
      if (from != null && to != null && to.isAfter(from)) minutes += to.difference(from).inMinutes;
    }
    final h = minutes ~/ 60, min = minutes % 60;
    if (h == 0) return '$min min';
    return fr ? '$h h ${min.toString().padLeft(2, '0')}' : '${h}h ${min.toString().padLeft(2, '0')}m';
  }

  @override
  Widget build(BuildContext context) {
    ref.listen<AdminIntent?>(adminIntentProvider, (_, next) {
      if (next == AdminIntent.meetingRequests) _takeIntent();
    });
    final fr = context.isFrench;
    final waiting = ref.watch(meetingRequestsPendingProvider);
    if (_loading) return const AdminLoading();
    if (_error != null && _meetings.isEmpty) return AdminError(message: _error!, onRetry: _load);

    final upcoming = _upcoming;
    final active = _active;
    final past = _past;
    final recordings = _tab == 'recordings';
    final requests = _tab == 'requests';
    final visible = _tab == 'active' ? active : (_tab == 'past' ? past : upcoming);
    final next = active.isNotEmpty ? active.first : (upcoming.isNotEmpty ? upcoming.first : null);

    return AdminPage(
      onRefresh: _refresh,
      toolbar: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          // The requests sit next to the upcoming meetings, so that their red
          // number shows even on a small phone.
          TabStrip(
            items: [
              TabStripItem('upcoming', fr ? 'À venir' : 'Upcoming', count: upcoming.length),
              TabStripItem('requests', fr ? 'Demandes' : 'Requests', alert: waiting),
              TabStripItem('active', fr ? 'En cours' : 'Active', count: active.length),
              TabStripItem('past', fr ? 'Terminées' : 'Past', count: past.length),
              TabStripItem('recordings', fr ? 'Enregistrements' : 'Recordings', count: _recordingCount),
            ],
            selected: _tab,
            onSelected: (v) => setState(() => _tab = v),
          ),
          if (requests) ...[
            const SizedBox(height: 10),
            AdminFilterChips<String>(
              options: [
                for (final s in MeetingRequestWords.filters)
                  FilterOption(s, MeetingRequestWords.filter(s, fr), count: _requestCounts.isEmpty ? null : _requestCounts[s]),
              ],
              selected: _requestStatus,
              onSelected: (v) => setState(() => _requestStatus = v),
            ),
          ] else if (!recordings) ...[
            const SizedBox(height: 10),
            AdminFilterChips<String>(
              options: [
                FilterOption('all', fr ? 'Toutes' : 'All'),
                FilterOption('public', fr ? 'Publiques et démos' : 'Public & demo'),
                FilterOption('class', fr ? 'Cours de groupe' : 'Batch classes'),
              ],
              selected: _kindFilter,
              onSelected: (v) => setState(() => _kindFilter = v),
            ),
          ],
        ],
      ),
      children: [
        AdminHeader(
          overline: fr ? 'Administration' : 'Admin console',
          title: fr ? 'Réunions en direct' : 'Live meetings',
          subtitle: fr
              ? 'Réunions publiques, démonstrations et cours en direct : planifiez-les, invitez, répondez aux demandes des apprenants et suivez les présences.'
              : 'Public meetings, demos and live classes: schedule them, invite people, answer the learners’ requests and follow attendance.',
          actions: [
            AdminButton(fr ? 'Nouvelle réunion' : 'New meeting', icon: Icons.video_call, onPressed: _createMeeting),
            AdminButton(fr ? 'Rejoindre avec un ID' : 'Join with ID', icon: Icons.tag, primary: false, onPressed: _joinWithId),
            AdminButton(fr ? 'Présences' : 'Attendance', icon: Icons.fact_check_outlined, primary: false, onPressed: _openAttendanceOverview),
          ],
        ),
        if (recordings)
          AdminRecordingsList(
            refreshTick: _refreshTick,
            onCount: (n) {
              if (mounted && n != _recordingCount) setState(() => _recordingCount = n);
            },
          )
        else if (requests)
          MeetingRequestsList(
            status: _requestStatus,
            refreshTick: _refreshTick,
            onCounts: (c) {
              if (mounted) setState(() => _requestCounts = c);
            },
            onScheduled: () => _load(silent: true),
          )
        else ...[
          if (waiting > 0) ...[
            AdminCard(
              title: fr ? 'Demandes de réunion' : 'Meeting requests',
              icon: Icons.event_note_outlined,
              accent: AppColors.frenchRed,
              action: AdminLink(fr ? 'Répondre' : 'Answer', onTap: _showRequests),
              padding: const EdgeInsets.fromLTRB(16, 4, 16, 14),
              child: Text(
                fr
                    ? (waiting == 1 ? '1 demande attend votre réponse.' : '$waiting demandes attendent votre réponse.')
                    : (waiting == 1 ? '1 request is waiting for your answer.' : '$waiting requests are waiting for your answer.'),
                style: AppTypography.bodySmall.copyWith(color: AppColors.text),
              ),
            ),
            const SizedBox(height: 12),
          ],
          if (next != null) ...[
            _NextMeetingCard(
              m: next,
              now: _now,
              onOpen: () => _openMeeting(next),
              onShare: () => _openShare(next),
            ),
            const SizedBox(height: 12),
          ],
          AdminGrid(
            minTileWidth: 150,
            maxColumns: 4,
            spacing: 8,
            children: [
              StatTile(
                label: fr ? 'À venir' : 'Upcoming',
                value: '${upcoming.length}',
                icon: Icons.event_outlined,
                onTap: () => setState(() => _tab = 'upcoming'),
              ),
              StatTile(
                label: fr ? 'En cours' : 'Active',
                value: '${active.length}',
                icon: Icons.sensors,
                color: AppColors.good,
                onTap: () => setState(() => _tab = 'active'),
              ),
              StatTile(
                label: fr ? 'Terminées' : 'Completed',
                value: '${past.length}',
                icon: Icons.check_circle_outline,
                color: AppColors.textMuted,
                onTap: () => setState(() => _tab = 'past'),
              ),
              StatTile(
                label: fr ? 'Temps de cours' : 'Class time',
                value: _classTime(past, fr),
                icon: Icons.schedule,
                color: AppColors.warn,
              ),
            ],
          ),
          const SizedBox(height: 14),
          if (visible.isEmpty)
            AdminCard(
              child: AdminEmpty(
                icon: Icons.videocam_outlined,
                title: _tab == 'past'
                    ? (fr ? 'Aucune réunion terminée' : 'No ended meeting')
                    : (_tab == 'active' ? (fr ? 'Aucune réunion en cours' : 'No meeting in progress') : (fr ? 'Aucune réunion à venir' : 'No upcoming meeting')),
                message: _tab == 'past'
                    ? (fr ? 'Les réunions passées s’affichent ici avec leurs présences.' : 'Past meetings show here with their attendance.')
                    : (fr ? 'Planifiez une réunion publique ou le cours d’un groupe.' : 'Schedule a public meeting or the class of a batch.'),
              ),
            )
          else
            for (final m in visible) ...[
              _MeetingTile(
                m: m,
                now: _now,
                past: _tab == 'past',
                onOpen: () => _openMeeting(m),
                onShare: () => _openShare(m),
                onAttendance: () => showMeetingAttendance(context, meetingId: J.i(m['id']), title: J.s(m['title'])),
                onDelete: () => _delete(m),
                onPeople: () => _openPeople(m),
              ),
              const SizedBox(height: 10),
            ],
        ],
      ],
    );
  }
}

/// "2 h 05" / "2h 05m", or "12 min" under an hour.
String _span(Duration d, bool fr) {
  final minutes = d.inMinutes < 1 ? 1 : d.inMinutes;
  final h = minutes ~/ 60, m = minutes % 60;
  if (h == 0) return '$m min';
  return fr ? '$h h ${m.toString().padLeft(2, '0')}' : '${h}h ${m.toString().padLeft(2, '0')}m';
}

/// Where a meeting stands: live, opening, late to start, soon, later, over.
({String label, Color color, IconData? icon}) _meetingStatus(Map<String, dynamic> m, DateTime now, bool fr, {bool past = false}) {
  final st = J.s(m['status']).toLowerCase();
  if (st == 'cancelled') return (label: fr ? 'Annulée' : 'Cancelled', color: AppColors.textMuted, icon: null);
  if (st == 'ended' || past) return (label: fr ? 'Terminée' : 'Ended', color: AppColors.textMuted, icon: null);
  if (st == 'active') return (label: fr ? 'En direct' : 'Live', color: AppColors.good, icon: Icons.sensors);
  if (st == 'waiting') return (label: fr ? 'Ouverture' : 'Opening soon', color: AppColors.warn, icon: Icons.meeting_room_outlined);
  final start = J.date(m['scheduled_start']);
  if (start != null && !now.isBefore(start)) return (label: fr ? 'Pas démarrée' : 'Not started', color: AppColors.bad, icon: null);
  if (start != null && start.difference(now) < const Duration(hours: 24)) {
    final span = _span(start.difference(now), fr);
    return (label: fr ? 'Dans $span' : 'In $span', color: AppColors.adminAccent, icon: Icons.schedule);
  }
  return (label: fr ? 'Programmée' : 'Scheduled', color: AppColors.adminAccent, icon: null);
}

/// What the main button does for this meeting.
String _openLabel(Map<String, dynamic> m, bool fr) {
  final st = J.s(m['status']).toLowerCase();
  if (st == 'active') return fr ? 'Rejoindre' : 'Rejoin';
  if (st == 'waiting') return fr ? 'Continuer' : 'Continue';
  final isClass = m['is_public'] != true && J.i(m['batch_id']) > 0;
  return isClass ? (fr ? 'Démarrer le cours' : 'Start class') : (fr ? 'Démarrer la réunion' : 'Start meeting');
}

/// The day and the hours of a meeting: the real ones once it has ended.
String _whenLine(BuildContext context, Map<String, dynamic> m, {bool past = false}) {
  final fr = context.isFrench;
  final started = J.date(m['started_at']), ended = J.date(m['ended_at']);
  if (past && started != null && ended != null && ended.isAfter(started)) {
    return '${AdminFmt.weekdayDay(context, started)} · ${AdminFmt.time(context, started)} – ${AdminFmt.time(context, ended)} · ${_span(ended.difference(started), fr)}';
  }
  final start = J.date(m['scheduled_start']) ?? started;
  if (start == null) return '';
  final end = J.date(m['scheduled_end']);
  return '${AdminFmt.weekdayDay(context, start)} · ${AdminFmt.time(context, start)}${end != null ? ' – ${AdminFmt.time(context, end)}' : ''}';
}

/// The host and the group (or the prospect of a demo) of a meeting.
String _whoLine(Map<String, dynamic> m, bool fr) {
  final host = J.name(m, first: 'teacher_first_name', last: 'teacher_last_name');
  final batch = J.s(m['batch_name']);
  final prospect = J.s(m['demo_requester_name']);
  return [
    if (host.isNotEmpty) '${fr ? 'Hôte' : 'Host'} : $host',
    if (batch.isNotEmpty) batch,
    if (prospect.isNotEmpty) '${fr ? 'Démo pour' : 'Demo for'} $prospect',
  ].join(' · ');
}

/// The meeting to look at first: the one going on, or the next one.
class _NextMeetingCard extends StatelessWidget {
  final Map<String, dynamic> m;
  final DateTime now;
  final VoidCallback onOpen;
  final VoidCallback onShare;

  const _NextMeetingCard({required this.m, required this.now, required this.onOpen, required this.onShare});

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final st = J.s(m['status']).toLowerCase();
    final status = _meetingStatus(m, now, fr);
    final start = J.date(m['scheduled_start']);
    final who = _whoLine(m, fr);
    final String heading;
    if (st == 'active') {
      heading = fr ? 'En direct maintenant' : 'Live now';
    } else if (st == 'waiting') {
      heading = fr ? 'La salle est ouverte' : 'The room is open';
    } else if (start != null && !now.isBefore(start)) {
      heading = fr ? 'Devait commencer' : 'Was due to start';
    } else {
      heading = fr ? 'Prochaine réunion' : 'Next meeting';
    }
    String? countdown;
    if (st == 'scheduled' && start != null) {
      countdown = now.isBefore(start)
          ? (fr ? 'Commence dans ${_span(start.difference(now), fr)}' : 'Starts in ${_span(start.difference(now), fr)}')
          : (fr ? 'En retard de ${_span(now.difference(start), fr)}' : '${_span(now.difference(start), fr)} late');
    }

    return AdminCard(
      title: heading,
      icon: st == 'active' ? Icons.sensors : Icons.event_available_outlined,
      accent: st == 'active' ? AppColors.good : AppColors.adminAccent,
      action: Pill(status.label, color: status.color, icon: status.icon),
      padding: const EdgeInsets.fromLTRB(16, 10, 16, 14),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            J.s(m['title']),
            maxLines: 2,
            overflow: TextOverflow.ellipsis,
            style: AppTypography.titleMedium.copyWith(fontWeight: FontWeight.w800, color: AppColors.ink),
          ),
          const SizedBox(height: 4),
          Text(_whenLine(context, m), style: AppTypography.bodySmall.copyWith(color: AppColors.text)),
          if (who.isNotEmpty) ...[
            const SizedBox(height: 2),
            Text(who, maxLines: 2, overflow: TextOverflow.ellipsis, style: AppTypography.caption.copyWith(color: AppColors.textMuted)),
          ],
          if (countdown != null) ...[
            const SizedBox(height: 6),
            Text(
              countdown,
              style: AppTypography.caption.copyWith(color: now.isBefore(start!) ? AppColors.adminAccent : AppColors.bad, fontWeight: FontWeight.w700),
            ),
          ],
          const SizedBox(height: 12),
          Row(
            children: [
              Expanded(child: AdminButton(_openLabel(m, fr), icon: Icons.videocam, onPressed: onOpen)),
              const SizedBox(width: 8),
              AdminButton(fr ? 'Inviter' : 'Invite', icon: Icons.link, primary: false, onPressed: onShare),
            ],
          ),
        ],
      ),
    );
  }
}

class _MeetingTile extends StatelessWidget {
  final Map<String, dynamic> m;
  final DateTime now;
  final bool past;
  final VoidCallback onOpen;
  final VoidCallback onShare;
  final VoidCallback onAttendance;
  final VoidCallback onDelete;
  final VoidCallback onPeople;

  const _MeetingTile({
    required this.m,
    required this.now,
    required this.past,
    required this.onOpen,
    required this.onShare,
    required this.onAttendance,
    required this.onDelete,
    required this.onPeople,
  });

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final st = J.s(m['status']).toLowerCase();
    final over = past || st == 'ended' || st == 'cancelled';
    final live = st == 'active' || st == 'waiting';
    final isPublic = m['is_public'] == true;
    final reqApproval = m['require_approval'] != false;
    final kind = J.s(m['meeting_kind']);
    final code = J.s(m['code']).isNotEmpty ? J.s(m['code']) : J.s(m['room_name']);
    final invitees = m['invitees'] is List ? (m['invitees'] as List).length : 0;
    final people = J.i(m['participant_count']);
    final status = _meetingStatus(m, now, fr, past: past);
    final when = _whenLine(context, m, past: over);
    final who = _whoLine(m, fr);
    final description = J.s(m['description']).trim();
    // Learners and students added by name: meetings without a batch only.
    final named = J.list(m['participants']);
    final canName = J.i(m['batch_id']) == 0 && kind != 'demo' && (named.isNotEmpty || !over);

    return AdminCard(
      padding: const EdgeInsets.all(14),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Expanded(
                child: Text(
                  J.s(m['title']),
                  maxLines: 2,
                  overflow: TextOverflow.ellipsis,
                  style: AppTypography.bodyLarge.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink),
                ),
              ),
              const SizedBox(width: 8),
              Pill(status.label, color: status.color, icon: status.icon),
            ],
          ),
          const SizedBox(height: 8),
          Wrap(
            spacing: 6,
            runSpacing: 6,
            children: [
              if (kind == 'demo') Pill(fr ? 'Démo' : 'Demo', color: const Color(0xFF7C3AED)),
              if (isPublic && kind != 'demo') Pill(fr ? 'Publique' : 'Public', color: AppColors.good, icon: Icons.public),
              if (!isPublic && kind != 'demo') Pill(fr ? 'Cours' : 'Class', color: AppColors.adminAccent, icon: Icons.groups_outlined),
              if (isPublic && !over)
                Pill(
                  reqApproval ? (fr ? 'Admission par l’hôte' : 'Host approval') : (fr ? 'Entrée directe' : 'Direct entry'),
                  color: reqApproval ? AppColors.warn : const Color(0xFF0284C7),
                ),
              if (invitees > 0) Pill(fr ? '$invitees invité${invitees > 1 ? 's' : ''}' : '$invitees invited', color: AppColors.adminAccent, icon: Icons.mail_outline),
              if (people > 0)
                Pill(
                  live ? (fr ? '$people dans la salle' : '$people in the room') : (fr ? '$people participant${people > 1 ? 's' : ''}' : '$people participant${people > 1 ? 's' : ''}'),
                  color: live ? AppColors.good : AppColors.textMuted,
                  icon: Icons.person_outline,
                ),
              if (m['is_locked'] == true && !over) Pill(fr ? 'Verrouillée' : 'Locked', color: AppColors.textMuted, icon: Icons.lock_outline),
            ],
          ),
          if (when.isNotEmpty) ...[
            const SizedBox(height: 8),
            Text(when, style: AppTypography.caption.copyWith(color: AppColors.text, fontWeight: FontWeight.w600)),
          ],
          if (who.isNotEmpty) ...[
            const SizedBox(height: 2),
            Text(who, maxLines: 2, overflow: TextOverflow.ellipsis, style: AppTypography.caption.copyWith(color: AppColors.textMuted)),
          ],
          if (canName)
            InkWell(
              key: ValueKey('meeting-people-${J.i(m['id'])}'),
              onTap: onPeople,
              borderRadius: BorderRadius.circular(6),
              child: ConstrainedBox(
                constraints: const BoxConstraints(minHeight: 40),
                child: Row(
                  children: [
                    const Icon(Icons.group_outlined, size: 16, color: AppColors.adminAccent),
                    const SizedBox(width: 6),
                    Flexible(
                      child: Text(
                        named.isEmpty
                            ? (fr ? 'Ajouter des apprenants ou des étudiants' : 'Add learners or students')
                            : (fr ? 'Avec ${MeetingPeople.names(named)}' : 'With ${MeetingPeople.names(named)}'),
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: AppTypography.caption.copyWith(color: AppColors.adminAccent, fontWeight: FontWeight.w700),
                      ),
                    ),
                    const Icon(Icons.chevron_right, size: 16, color: AppColors.adminAccent),
                  ],
                ),
              ),
            ),
          if (description.isNotEmpty) ...[
            const SizedBox(height: 6),
            Text(
              description,
              maxLines: 2,
              overflow: TextOverflow.ellipsis,
              style: AppTypography.caption.copyWith(color: AppColors.textMuted, height: 1.35),
            ),
          ],
          if (code.isNotEmpty)
            InkWell(
              borderRadius: BorderRadius.circular(6),
              onTap: () {
                Clipboard.setData(ClipboardData(text: code));
                adminToast(context, fr ? 'ID de réunion copié' : 'Meeting ID copied');
              },
              child: ConstrainedBox(
                constraints: const BoxConstraints(minHeight: 44),
                child: Row(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    Text('ID : $code', style: AppTypography.caption.copyWith(fontFamily: 'monospace', color: AppColors.adminAccent, fontWeight: FontWeight.w700)),
                    const SizedBox(width: 6),
                    const Icon(Icons.copy, size: 14, color: AppColors.adminAccent),
                  ],
                ),
              ),
            )
          else
            const SizedBox(height: 12),
          Row(
            children: [
              if (!over) ...[
                Expanded(child: AdminButton(_openLabel(m, fr), icon: Icons.videocam, onPressed: onOpen)),
                const SizedBox(width: 8),
                IconButton(icon: const Icon(Icons.link), tooltip: fr ? 'Inviter et partager' : 'Invite and share', onPressed: onShare),
                IconButton(icon: const Icon(Icons.fact_check_outlined), tooltip: fr ? 'Présences' : 'Attendance', onPressed: onAttendance),
              ] else
                Expanded(
                  child: Align(
                    alignment: Alignment.centerLeft,
                    child: AdminButton(fr ? 'Présences' : 'Attendance', icon: Icons.fact_check_outlined, primary: false, onPressed: onAttendance),
                  ),
                ),
              // A meeting that really took place keeps its record; one that
              // never started can still be removed.
              if (st != 'ended') IconButton(icon: const Icon(Icons.delete_outline, color: AppColors.bad), tooltip: fr ? 'Supprimer' : 'Delete', onPressed: onDelete),
            ],
          ),
        ],
      ),
    );
  }
}
