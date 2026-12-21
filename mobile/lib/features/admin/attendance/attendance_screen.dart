import 'dart:math' as math;
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:intl/intl.dart';
import '../../../core/api/api_client.dart';
import '../../../core/constants/app_colors.dart';
import '../../../core/constants/app_typography.dart';
import '../../../core/localization/translations.dart';
import '../../teacher/batches/screens/batch_insights_screen.dart';
import '../batches/batch_utils.dart';
import '../common/admin_export.dart';
import '../common/admin_kit.dart';
import 'attendance_panels.dart';
import 'attendance_parts.dart';
import 'attendance_picker.dart';

/// Attendance of in-person classes (code check-in) and live online classes
/// (joining counts), for a chosen period: overview, trend, weekdays, the
/// batches and students to watch, and the detail of every session.
class AttendanceScreen extends ConsumerStatefulWidget {
  const AttendanceScreen({super.key});

  @override
  ConsumerState<AttendanceScreen> createState() => _AttendanceScreenState();
}

typedef _BatchRow = (Map<String, dynamic>, AttAgg, DateTime?);
typedef _TeacherRow = (Map<String, dynamic>, AttAgg, Set<String>, int);

class _AttendanceScreenState extends ConsumerState<AttendanceScreen> {
  String _period = '30d';
  DateTimeRange? _range;
  String _kind = 'all';
  int? _batch;
  int? _teacher;
  int? _student;
  String _tab = 'sessions';
  String _q = '';
  bool _rankLow = true;
  bool _rankAll = false;
  bool _riskAll = false;
  int _more = 0;
  final Map<String, String> _sort = {'sessions': 'recent', 'students': 'low', 'batches': 'low', 'teachers': 'sessions'};

  List<Map<String, dynamic>> _sessions = [];
  List<Map<String, dynamic>> _students = [];
  List<Map<String, dynamic>>? _prev;
  List<Map<String, dynamic>> _batchOpts = [];
  List<Map<String, dynamic>> _teacherOpts = [];
  List<Map<String, dynamic>> _studentOpts = [];
  bool _loading = true;
  String? _error;
  int _req = 0;

  @override
  void initState() {
    super.initState();
    _loadOptions();
    _load();
  }

  (DateTime, DateTime, DateTime, DateTime)? get _window {
    final today = DateTime.now();
    final end = DateTime(today.year, today.month, today.day);
    if (_period == 'custom' && _range != null) {
      final days = _range!.end.difference(_range!.start).inDays + 1;
      return (_range!.start, _range!.end, _range!.start.subtract(Duration(days: days)), _range!.start.subtract(const Duration(days: 1)));
    }
    const days = {'7d': 7, '30d': 30, '90d': 90};
    final n = days[_period];
    if (n == null) return null;
    final from = end.subtract(Duration(days: n - 1));
    return (from, end, from.subtract(Duration(days: n)), from.subtract(const Duration(days: 1)));
  }

  String _d(DateTime d) => DateFormat('yyyy-MM-dd').format(d);

  bool get _hasFilters => _batch != null || _teacher != null || _student != null || _kind != 'all';

  /// The three filter lists are loaded apart: one that fails leaves the others usable.
  void _loadOptions() {
    final api = ref.read(apiClientProvider);
    api.get('/batches').then((r) {
      if (mounted) setState(() => _batchOpts = J.list(r.data, ['batches']));
    }).catchError((Object _) {});
    api.get('/users', queryParameters: {'role': 'teacher'}).then((r) {
      if (mounted) setState(() => _teacherOpts = J.list(r.data, ['users']));
    }).catchError((Object _) {});
    api.get('/users', queryParameters: {'role': 'student'}).then((r) {
      if (mounted) setState(() => _studentOpts = J.list(r.data, ['users']));
    }).catchError((Object _) {});
  }

  Future<void> _load() async {
    final id = ++_req;
    setState(() {
      _loading = _sessions.isEmpty && _students.isEmpty;
      _error = null;
    });
    final base = <String, dynamic>{
      if (_batch != null) 'batch_id': _batch,
      if (_teacher != null) 'teacher_id': _teacher,
      if (_student != null) 'student_id': _student,
      if (_kind != 'all') 'kind': _kind,
    };
    final w = _window;
    final cur = {...base, if (w != null) 'date_from': _d(w.$1), if (w != null) 'date_to': _d(w.$2)};
    final prev = {...base, if (w != null) 'date_from': _d(w.$3), if (w != null) 'date_to': _d(w.$4)};
    final api = ref.read(apiClientProvider);
    try {
      final r = await Future.wait<dynamic>([
        api.get('/attendance/reports/sessions', queryParameters: cur),
        api.get('/attendance/reports/students', queryParameters: cur).then<dynamic>((v) => v).catchError((_) => null),
        if (w != null) api.get('/attendance/reports/sessions', queryParameters: prev).then<dynamic>((v) => v).catchError((_) => null),
      ]);
      if (!mounted || id != _req) return;
      setState(() {
        _sessions = J.list(r[0].data, ['sessions']);
        _students = r[1] == null ? [] : J.list(r[1].data, ['students']);
        _prev = w != null && r.length > 2 && r[2] != null ? J.list(r[2].data, ['sessions']) : null;
        _loading = false;
      });
    } catch (e) {
      if (!mounted || id != _req) return;
      setState(() {
        _error = apiErrorText(context, e);
        _loading = false;
      });
    }
  }

  void _set(VoidCallback f) {
    setState(() {
      f();
      _more = 0;
    });
    _load();
  }

  void _clearFilters() => _set(() {
        _batch = null;
        _teacher = null;
        _student = null;
        _kind = 'all';
      });

  Future<void> _pickRange() async {
    final now = DateTime.now();
    final r = await showDateRangePicker(context: context, firstDate: DateTime(now.year - 5), lastDate: now, initialDateRange: _range);
    if (r != null) {
      _set(() {
        _range = r;
        _period = 'custom';
      });
    }
  }

  // ── Names behind the ids of the filters ───────────────────────────────

  String _batchName(int id) {
    final o = _batchOpts.where((b) => J.i(b['id']) == id);
    if (o.isNotEmpty) return J.s(o.first['name']);
    final s = _sessions.where((s) => s['batch_id'] != null && J.i(s['batch_id']) == id);
    return s.isNotEmpty ? J.s(s.first['batch_name']) : '#$id';
  }

  String _teacherName(int id) {
    final o = _teacherOpts.where((t) => J.i(t['id']) == id);
    if (o.isNotEmpty) return J.name(o.first);
    final s = _sessions.where((s) => s['teacher_id'] != null && J.i(s['teacher_id']) == id);
    return s.isNotEmpty ? J.s(s.first['teacher_name']) : '#$id';
  }

  String _studentName(int id) {
    final o = [..._studentOpts, ..._students].where((t) => J.i(t['id']) == id);
    return o.isNotEmpty ? J.name(o.first) : '#$id';
  }

  String _periodWords(bool fr) {
    switch (_period) {
      case 'all':
        return fr ? 'depuis le début' : 'all time';
      case 'custom':
        return _range == null ? '' : '${AdminFmt.dayShort(context, _range!.start)} – ${AdminFmt.dayShort(context, _range!.end)}';
      default:
        final n = _period.replaceAll('d', '');
        return fr ? '$n derniers jours' : 'last $n days';
    }
  }

  static String _zone() {
    final off = DateTime.now().timeZoneOffset;
    final m = off.inMinutes.abs() % 60;
    return 'UTC${off.isNegative ? '−' : '+'}${off.inHours.abs()}${m == 0 ? '' : ':${m.toString().padLeft(2, '0')}'}';
  }

  // ── Panels ───────────────────────────────────────────────────────────

  Future<void> _pick(String what) async {
    final fr = context.isFrench;
    final String title, all;
    final List<PickItem> items;
    final int? selected;
    switch (what) {
      case 'batch':
        title = fr ? 'Promotion' : 'Batch';
        all = fr ? 'Toutes les promotions' : 'All batches';
        items = [for (final b in _batchOpts) PickItem(J.i(b['id']), J.s(b['name']), BatchX.teacher(b))];
        selected = _batch;
      case 'teacher':
        title = fr ? 'Professeur' : 'Teacher';
        all = fr ? 'Tous les professeurs' : 'All teachers';
        items = [for (final t in _teacherOpts) PickItem(J.i(t['id']), J.name(t), J.s(t['email']))];
        selected = _teacher;
      default:
        title = fr ? 'Étudiant' : 'Student';
        all = fr ? 'Tous les étudiants' : 'All students';
        items = [for (final t in _studentOpts) PickItem(J.i(t['id']), J.name(t), J.s(t['email']))];
        selected = _student;
    }
    final a = await showAdminPanel<PickAnswer>(
      context,
      builder: (_) => AttendancePickerPanel(title: title, allLabel: all, items: items, selected: selected),
    );
    if (a == null || !mounted) return;
    _set(() {
      if (what == 'batch') {
        _batch = a.id;
      } else if (what == 'teacher') {
        _teacher = a.id;
      } else {
        _student = a.id;
      }
    });
  }

  void _handle(AttendanceAsk? ask) {
    if (ask == null || !mounted) return;
    switch (ask.action) {
      case 'batch':
        _set(() => _batch = ask.id);
      case 'student':
        _set(() {
          _student = ask.id;
          _tab = 'sessions';
          _q = '';
        });
      case 'insights':
        _openInsights(ask.id);
    }
  }

  void _openInsights(int batchId) {
    final o = _batchOpts.where((b) => J.i(b['id']) == batchId);
    final batch = o.isNotEmpty ? o.first : <String, dynamic>{'id': batchId, 'name': _batchName(batchId)};
    Navigator.of(context).push(MaterialPageRoute(builder: (_) => BatchInsightsScreen(batch: batch)));
  }

  Future<void> _openSession(Map<String, dynamic> s) async {
    _handle(await showAdminPanel<AttendanceAsk>(context, builder: (_) => SessionRosterPanel(session: s)));
  }

  Widget _history(Map<String, dynamic> s, bool fr) {
    final w = _window;
    return StudentHistoryPanel(student: s, kind: _kind, from: w?.$1, to: w?.$2, periodLabel: _periodWords(fr));
  }

  Future<void> _openStudent(Map<String, dynamic> s) async {
    final fr = context.isFrench;
    _handle(await showAdminPanel<AttendanceAsk>(context, builder: (_) => _history(s, fr)));
  }

  /// Every student under the follow-up line, in one list.
  Future<void> _openRisk(List<Map<String, dynamic>> atRisk) async {
    final fr = context.isFrench;
    final ask = await showAdminPanel<AttendanceAsk>(
      context,
      builder: (ctx) => AdminPanel(
        title: fr ? 'Étudiants à suivre' : 'Students to follow up',
        subtitle: fr ? 'Moins de ${Att.risk}\u00A0% de présence sur au moins 3 séances' : 'Below ${Att.risk}% attendance over at least 3 sessions',
        children: [
          if (atRisk.isEmpty)
            AdminEmpty(icon: Icons.check_circle_outline, title: fr ? 'Aucun étudiant sous ${Att.risk}\u00A0%' : 'No student below ${Att.risk}%')
          else
            for (final s in atRisk)
              AttRateLine(
                label: J.name(s),
                sub: _studentSub(s, fr),
                rate: J.n(s['attendance_rate']).toDouble(),
                card: true,
                onTap: () async {
                  final a = await showAdminPanel<AttendanceAsk>(ctx, builder: (_) => _history(s, fr));
                  if (a != null && ctx.mounted) Navigator.of(ctx).pop(a);
                },
              ),
        ],
      ),
    );
    _handle(ask);
  }

  // ── Exports ──────────────────────────────────────────────────────────

  Future<void> _exportSessions() async {
    final fr = context.isFrench;
    await saveAdminCsv(
      context,
      fileName: 'attendance-sessions_${adminFileDay()}.csv',
      rows: [
        fr
            ? ['Date', 'Horaire', 'Type', 'Promotion', 'Professeur', 'Attendus', 'Présents', 'En retard', 'Absents', 'Présence %', 'Invités']
            : ['Date', 'Time', 'Type', 'Batch', 'Teacher', 'Expected', 'Present', 'Late', 'Absent', 'Attendance %', 'Guests'],
        for (final s in _sessions)
          [
            Att.start(s) == null ? '' : _d(Att.start(s)!),
            Att.timeText(context, s),
            Att.kind(s) == 'meeting' ? (fr ? 'En ligne' : 'Online') : (fr ? 'Présentiel' : 'In person'),
            J.s(s['batch_name']),
            J.s(s['teacher_name']),
            J.i(s['total_students']),
            J.i(s['present_count']),
            J.i(s['late_count']),
            J.i(s['absent_count']),
            J.n(s['attendance_percentage']).round(),
            J.i(s['guest_count']),
          ],
      ],
      emptyMessage: fr ? 'Aucune séance à exporter sur cette période.' : 'There are no sessions to export for this period.',
    );
  }

  Future<void> _exportStudents() async {
    final fr = context.isFrench;
    await saveAdminCsv(
      context,
      fileName: 'attendance-students_${adminFileDay()}.csv',
      rows: [
        fr
            ? ['Étudiant', 'E-mail', 'Promotion', 'Séances', 'Présences', 'Manquées', 'Présence %', 'Séances en ligne', 'Présences en ligne', 'Dernier cours']
            : ['Student', 'Email', 'Batch', 'Sessions', 'Attended', 'Missed', 'Attendance %', 'Online sessions', 'Online attended', 'Last class'],
        for (final s in _students)
          [
            J.name(s),
            J.s(s['email']),
            J.s(s['batch_name']),
            J.i(s['total_sessions']),
            J.i(s['present_count']),
            math.max(0, J.i(s['total_sessions']) - J.i(s['present_count'])),
            J.n(s['attendance_rate']).round(),
            J.i(s['online_sessions']),
            J.i(s['online_attended']),
            J.date(s['last_attendance_date']) == null ? '' : _d(J.date(s['last_attendance_date'])!),
          ],
      ],
      emptyMessage: fr ? 'Aucun étudiant à exporter sur cette période.' : 'There are no students to export for this period.',
    );
  }

  // ── Lines of the lists ───────────────────────────────────────────────

  static bool _isRisk(Map<String, dynamic> s) => J.i(s['total_sessions']) >= 3 && J.n(s['attendance_rate']) < Att.risk;

  String _studentSub(Map<String, dynamic> s, bool fr) {
    final total = J.i(s['total_sessions']), came = J.i(s['present_count']);
    final missed = math.max(0, total - came);
    final last = J.date(s['last_attendance_date']);
    return [
      J.s(s['batch_name']),
      '$came/$total',
      if (missed > 0) fr ? '$missed manquée${missed > 1 ? 's' : ''}' : '$missed missed',
      if (J.i(s['online_sessions']) > 0) '${J.i(s['online_attended'])}/${J.i(s['online_sessions'])} ${fr ? 'en ligne' : 'online'}',
      if (last != null) '${fr ? 'dernier cours le' : 'last class'} ${AdminFmt.dayShort(context, last)}',
    ].where((t) => t.isNotEmpty).join(' · ');
  }

  List<(String, String)> _sortOptions(bool fr) {
    switch (_tab) {
      case 'sessions':
        return [
          ('recent', fr ? 'Les plus récentes' : 'Newest first'),
          ('oldest', fr ? 'Les plus anciennes' : 'Oldest first'),
          ('low', fr ? 'Présence la plus faible' : 'Lowest attendance'),
          ('name', fr ? 'Promotion (A–Z)' : 'Batch (A–Z)'),
        ];
      case 'students':
        return [
          ('low', fr ? 'Présence la plus faible' : 'Lowest attendance'),
          ('high', fr ? 'Présence la plus forte' : 'Highest attendance'),
          ('missed', fr ? 'Le plus de séances manquées' : 'Most sessions missed'),
          ('name', fr ? 'Nom (A–Z)' : 'Name (A–Z)'),
        ];
      case 'batches':
        return [
          ('low', fr ? 'Présence la plus faible' : 'Lowest attendance'),
          ('high', fr ? 'Présence la plus forte' : 'Highest attendance'),
          ('sessions', fr ? 'Le plus de séances' : 'Most sessions'),
          ('name', fr ? 'Nom (A–Z)' : 'Name (A–Z)'),
        ];
      default:
        return [
          ('sessions', fr ? 'Le plus de séances' : 'Most sessions'),
          ('low', fr ? 'Présence la plus faible' : 'Lowest attendance'),
          ('silent', fr ? 'Le plus de séances sans présence' : 'Most sessions with no attendance'),
          ('name', fr ? 'Nom (A–Z)' : 'Name (A–Z)'),
        ];
    }
  }

  static double _sessionRate(Map<String, dynamic> s) {
    if (s['is_live'] == true || J.i(s['total_students']) == 0) return 101;
    return Att.attended(s) * 100 / J.i(s['total_students']);
  }

  static int _text(String a, String b) => a.toLowerCase().compareTo(b.toLowerCase());

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    if (_loading) return const AdminLoading();
    if (_error != null && _sessions.isEmpty) return AdminError(message: _error!, onRetry: _load);

    final settled = _sessions.where((s) => s['is_live'] != true).toList();
    final liveNow = _sessions.length - settled.length;
    final total = AttAgg();
    for (final s in settled) {
      total.add(s);
    }
    AttAgg? prevTotal;
    if (_prev != null) {
      prevTotal = AttAgg();
      for (final s in _prev!.where((s) => s['is_live'] != true)) {
        prevTotal.add(s);
      }
    }
    final delta = total.rate != null && prevTotal?.rate != null ? (total.rate! - prevTotal!.rate!).round() : null;
    final silent = settled.where((s) => J.i(s['total_students']) > 0 && Att.attended(s) == 0).length;
    final online = settled.where((s) => Att.kind(s) == 'meeting').length;

    // Per weekday, per batch, per teacher.
    final weekdays = {for (final d in BatchX.week) d: AttAgg()};
    final batches = <String, _BatchRow>{};
    final teachers = <String, _TeacherRow>{};
    for (final s in settled) {
      final start = Att.start(s);
      if (start != null) weekdays[start.weekday % 7]!.add(s);
      final bk = s['batch_id'] != null ? 'id${s['batch_id']}' : 'n${s['batch_name']}';
      final b = batches[bk] ?? (s, AttAgg(), start);
      b.$2.add(s);
      batches[bk] = (b.$1, b.$2, start != null && (b.$3 == null || start.isAfter(b.$3!)) ? start : b.$3);
      final tk = s['teacher_id'] != null ? 'id${s['teacher_id']}' : 'n${s['teacher_name']}';
      final t = teachers[tk] ?? (s, AttAgg(), <String>{}, 0);
      t.$2.add(s);
      t.$3.add(J.s(s['batch_name']));
      teachers[tk] = (t.$1, t.$2, t.$3, t.$4 + (J.i(s['total_students']) > 0 && Att.attended(s) == 0 ? 1 : 0));
    }
    final enrolledPerBatch = <int, int>{};
    for (final st in _students) {
      enrolledPerBatch[J.i(st['batch_id'])] = (enrolledPerBatch[J.i(st['batch_id'])] ?? 0) + 1;
    }
    final ranked = batches.values.where((b) => b.$2.rate != null).toList()..sort((a, b) => _rankLow ? a.$2.rate!.compareTo(b.$2.rate!) : b.$2.rate!.compareTo(a.$2.rate!));
    final atRisk = _students.where(_isRisk).toList()..sort((a, b) => J.n(a['attendance_rate']).compareTo(J.n(b['attendance_rate'])));
    final studentCount = {for (final s in _students) J.i(s['id'])}.length;
    final wd = weekdays.entries.where((e) => e.value.sessions >= 2 && e.value.rate != null).toList();
    final best = wd.isEmpty ? null : wd.reduce((a, b) => a.value.rate! >= b.value.rate! ? a : b);
    final worst = wd.length < 2 ? null : wd.reduce((a, b) => a.value.rate! <= b.value.rate! ? a : b);

    final q = _q.trim().toLowerCase();
    final w = _window;
    final caption = AppTypography.caption.copyWith(color: AppColors.textMuted);

    return AdminPage(
      onRefresh: _load,
      toolbar: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          SingleChildScrollView(
            scrollDirection: Axis.horizontal,
            child: Row(
              children: [
                for (final p in const ['7d', '30d', '90d', 'all'])
                  Padding(
                    padding: const EdgeInsets.only(right: 6),
                    child: ChoiceChip(
                      label: Text(p == 'all' ? (fr ? 'Tout' : 'All time') : (fr ? '${p.replaceAll('d', '')} jours' : '${p.replaceAll('d', '')} days')),
                      selected: _period == p,
                      showCheckmark: false,
                      selectedColor: AppColors.adminAccent,
                      labelStyle: AppTypography.caption.copyWith(fontWeight: FontWeight.w700, color: _period == p ? AppColors.pureWhite : AppColors.text),
                      onSelected: (_) => _set(() {
                        _period = p;
                        _range = null;
                      }),
                    ),
                  ),
                ActionChip(
                  avatar: const Icon(Icons.date_range, size: 16),
                  label: Text(_period == 'custom' && _range != null ? '${AdminFmt.dayShort(context, _range!.start)} – ${AdminFmt.dayShort(context, _range!.end)}' : (fr ? 'Période' : 'Custom')),
                  onPressed: _pickRange,
                  backgroundColor: _period == 'custom' ? AppColors.adminAccentBg : AppColors.pureWhite,
                ),
              ],
            ),
          ),
          const SizedBox(height: 6),
          AdminFilterChips<String>(
            options: [FilterOption('all', fr ? 'Toutes les séances' : 'All sessions'), FilterOption('class', fr ? 'Présentiel' : 'In person'), FilterOption('meeting', fr ? 'En ligne' : 'Online')],
            selected: _kind,
            onSelected: (v) => _set(() => _kind = v),
          ),
          const SizedBox(height: 6),
          SingleChildScrollView(
            scrollDirection: Axis.horizontal,
            child: Row(
              children: [
                PickChip(
                  icon: Icons.groups_outlined,
                  label: _batch == null ? (fr ? 'Promotion' : 'Batch') : _batchName(_batch!),
                  active: _batch != null,
                  onTap: () => _pick('batch'),
                ),
                const SizedBox(width: 6),
                PickChip(
                  icon: Icons.co_present_outlined,
                  label: _teacher == null ? (fr ? 'Professeur' : 'Teacher') : _teacherName(_teacher!),
                  active: _teacher != null,
                  onTap: () => _pick('teacher'),
                ),
                const SizedBox(width: 6),
                PickChip(
                  icon: Icons.person_outline,
                  label: _student == null ? (fr ? 'Étudiant' : 'Student') : _studentName(_student!),
                  active: _student != null,
                  onTap: () => _pick('student'),
                ),
                if (_hasFilters) ...[
                  const SizedBox(width: 4),
                  TextButton(onPressed: _clearFilters, child: Text(fr ? 'Tout effacer' : 'Clear all')),
                ],
              ],
            ),
          ),
        ],
      ),
      children: [
        Row(
          children: [
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    w == null ? (fr ? 'Toutes les séances enregistrées' : 'All recorded sessions') : '${AdminFmt.day(context, w.$1)} – ${AdminFmt.day(context, w.$2)}',
                    style: caption.copyWith(fontWeight: FontWeight.w700, color: AppColors.text),
                  ),
                  Text(fr ? 'Horaires dans le fuseau de cet appareil (${_zone()})' : 'Times in this device’s time zone (${_zone()})', style: caption.copyWith(fontSize: 11)),
                ],
              ),
            ),
            PopupMenuButton<String>(
              tooltip: fr ? 'Exporter' : 'Export',
              icon: const Icon(Icons.download_outlined, color: AppColors.adminAccent),
              onSelected: (v) => v == 'sessions' ? _exportSessions() : _exportStudents(),
              itemBuilder: (_) => [
                PopupMenuItem(value: 'sessions', child: Text(fr ? 'Séances (CSV)' : 'Sessions (CSV)')),
                PopupMenuItem(value: 'students', child: Text(fr ? 'Étudiants (CSV)' : 'Students (CSV)')),
              ],
            ),
          ],
        ),
        const SizedBox(height: 8),
        AdminGrid(
          minTileWidth: 160,
          maxColumns: 4,
          spacing: 10,
          children: [
            StatTile(
              label: fr ? 'Taux de présence' : 'Attendance rate',
              value: AdminFmt.percent(total.rate),
              sub: delta == null ? (fr ? 'Objectif ${Att.target} %' : 'Target ${Att.target}%') : '${delta >= 0 ? '▲' : '▼'} ${delta.abs()} pts ${fr ? 'vs période précédente' : 'vs previous period'}',
              icon: Icons.fact_check_outlined,
              color: Att.tone(total.rate),
            ),
            StatTile(
              label: fr ? 'Séances' : 'Sessions',
              value: '${settled.length}',
              sub: fr ? '$online en ligne${liveNow > 0 ? ' · $liveNow en direct' : ''}' : '$online online${liveNow > 0 ? ' · $liveNow live now' : ''}',
              icon: Icons.event_note_outlined,
              color: const Color(0xFF4F46E5),
            ),
            StatTile(
              label: fr ? 'Présences' : 'Check-ins',
              value: AdminFmt.number(context, total.attended),
              sub: fr ? '${total.present} à l’heure · ${total.late} en retard' : '${total.present} on time · ${total.late} late',
              icon: Icons.how_to_reg_outlined,
              color: AppColors.good,
            ),
            StatTile(
              label: fr ? 'Étudiants à suivre' : 'Students at risk',
              value: '${atRisk.length}',
              sub: fr ? 'sous ${Att.risk} % · sur $studentCount étudiant${studentCount > 1 ? 's' : ''}' : 'below ${Att.risk}% · of $studentCount student${studentCount == 1 ? '' : 's'}',
              icon: Icons.priority_high,
              color: atRisk.isEmpty ? AppColors.textMuted : AppColors.bad,
              onTap: () => _openRisk(atRisk),
            ),
          ],
        ),
        const SizedBox(height: 14),
        if (_sessions.isEmpty)
          AdminCard(
            child: Column(
              children: [
                AdminEmpty(
                  icon: Icons.event_busy_outlined,
                  title: fr ? 'Aucune séance sur cette période' : 'No sessions in this period',
                  message: _hasFilters
                      ? (fr ? 'Aucune séance ne correspond à ces filtres.' : 'No session matches these filters.')
                      : (fr ? 'Essayez une période plus longue.' : 'Try a longer period.'),
                ),
                Wrap(
                  spacing: 10,
                  runSpacing: 8,
                  alignment: WrapAlignment.center,
                  children: [
                    if (_period != 'all')
                      AdminButton(
                        fr ? 'Voir toute la période' : 'Show all time',
                        primary: false,
                        onPressed: () => _set(() {
                          _period = 'all';
                          _range = null;
                        }),
                      ),
                    if (_hasFilters) AdminButton(fr ? 'Effacer les filtres' : 'Clear filters', primary: false, onPressed: _clearFilters),
                  ],
                ),
              ],
            ),
          )
        else ...[
          if (settled.isNotEmpty) ...[
            AdminGrid(
              minTileWidth: 340,
              maxColumns: 2,
              children: [
                AdminCard(
                  title: fr ? 'Évolution' : 'Trend',
                  icon: Icons.show_chart,
                  child: AttTrend(sessions: settled, window: w),
                ),
                AdminCard(
                  title: fr ? 'Répartition' : 'Breakdown',
                  icon: Icons.donut_small_outlined,
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.stretch,
                    children: [
                      AttendanceSplitBar(present: total.present, late: total.late, absent: total.absent, height: 10),
                      const SizedBox(height: 10),
                      AttShare(color: AppColors.good, label: fr ? 'Présents' : 'Present', count: total.present, of: total.enrolled),
                      AttShare(color: AppColors.warn, label: fr ? 'En retard' : 'Late', count: total.late, of: total.enrolled),
                      AttShare(color: AppColors.bad, label: fr ? 'Absents' : 'Absent', count: total.absent, of: total.enrolled),
                      const SizedBox(height: 6),
                      Text(
                        fr
                            ? 'Sur ${AdminFmt.number(context, total.enrolled)} places attendues dans les séances terminées.${silent > 0 ? ' $silent séance${silent > 1 ? 's' : ''} sans aucune présence.' : ''}'
                            : 'Out of ${AdminFmt.number(context, total.enrolled)} expected seats in finished sessions.${silent > 0 ? ' $silent session${silent > 1 ? 's' : ''} with no attendance at all.' : ''}',
                        style: caption.copyWith(height: 1.4),
                      ),
                    ],
                  ),
                ),
                AdminCard(
                  title: fr ? 'Par jour de la semaine' : 'By weekday',
                  icon: Icons.calendar_view_week,
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.stretch,
                    children: [
                      SizedBox(
                        height: 120,
                        child: Row(
                          crossAxisAlignment: CrossAxisAlignment.end,
                          children: [
                            for (final d in BatchX.week)
                              Expanded(
                                child: Padding(
                                  padding: const EdgeInsets.symmetric(horizontal: 4),
                                  child: Column(
                                    mainAxisAlignment: MainAxisAlignment.end,
                                    children: [
                                      Text(AdminFmt.percent(weekdays[d]!.rate), style: AppTypography.caption.copyWith(fontSize: 10, fontWeight: FontWeight.w700)),
                                      const SizedBox(height: 4),
                                      Container(
                                        height: 80 * ((weekdays[d]!.rate ?? 0) / 100),
                                        decoration: BoxDecoration(color: Att.tone(weekdays[d]!.rate).withValues(alpha: 0.8), borderRadius: BorderRadius.circular(4)),
                                      ),
                                      const SizedBox(height: 4),
                                      Text(BatchX.dayShort(d, fr), style: AppTypography.caption.copyWith(fontSize: 10.5, color: AppColors.textMuted)),
                                    ],
                                  ),
                                ),
                              ),
                          ],
                        ),
                      ),
                      if (best != null) ...[
                        const SizedBox(height: 10),
                        Text(
                          fr
                              ? 'Meilleur jour : ${BatchX.dayLong(best.key, true)} (${AdminFmt.percent(best.value.rate)})${worst != null && worst.key != best.key ? ' · plus faible : ${BatchX.dayLong(worst.key, true)} (${AdminFmt.percent(worst.value.rate)})' : ''}'
                              : 'Best day: ${BatchX.dayLong(best.key, false)} (${AdminFmt.percent(best.value.rate)})${worst != null && worst.key != best.key ? ' · lowest: ${BatchX.dayLong(worst.key, false)} (${AdminFmt.percent(worst.value.rate)})' : ''}',
                          style: caption,
                        ),
                      ],
                    ],
                  ),
                ),
                AdminCard(
                  title: fr ? 'Promotions' : 'Batches',
                  icon: Icons.leaderboard_outlined,
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      // Under the title rather than beside it: a phone card
                      // is too narrow for both.
                      SegmentedButton<bool>(
                        segments: [
                          ButtonSegment(value: true, label: Text(fr ? 'Plus faibles' : 'Lowest')),
                          ButtonSegment(value: false, label: Text(fr ? 'Meilleures' : 'Highest')),
                        ],
                        selected: {_rankLow},
                        showSelectedIcon: false,
                        style: const ButtonStyle(visualDensity: VisualDensity.compact),
                        onSelectionChanged: (v) => setState(() => _rankLow = v.first),
                      ),
                      const SizedBox(height: 8),
                      for (final b in _rankAll ? ranked : ranked.take(7))
                        AttRateLine(
                          label: J.s(b.$1['batch_name']),
                          sub: J.s(b.$1['teacher_name']),
                          rate: b.$2.rate,
                          onTap: b.$1['batch_id'] == null ? null : () => _set(() => _batch = J.i(b.$1['batch_id'])),
                        ),
                      if (ranked.length > 7)
                        AdminLink(
                          _rankAll ? (fr ? 'Réduire la liste' : 'Show fewer') : (fr ? 'Voir les ${ranked.length}' : 'See all ${ranked.length}'),
                          onTap: () => setState(() => _rankAll = !_rankAll),
                        ),
                    ],
                  ),
                ),
                AdminCard(
                  title: fr ? 'Étudiants à suivre' : 'Students to follow up',
                  icon: Icons.priority_high,
                  accent: AppColors.bad,
                  action: atRisk.isEmpty ? null : Pill('${atRisk.length}', color: AppColors.bad, solid: true),
                  child: atRisk.isEmpty
                      ? AdminEmpty(
                          icon: Icons.check_circle_outline,
                          title: fr ? 'Aucun étudiant sous ${Att.risk} %' : 'No student below ${Att.risk}%',
                          message: fr ? 'Parmi ceux qui ont eu au moins 3 séances.' : 'Among students with at least 3 sessions.',
                        )
                      : Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            for (final s in _riskAll ? atRisk : atRisk.take(6))
                              AttRateLine(
                                label: J.name(s),
                                sub: '${J.s(s['batch_name'])} · ${J.i(s['present_count'])}/${J.i(s['total_sessions'])}',
                                rate: J.n(s['attendance_rate']).toDouble(),
                                onTap: () => _openStudent(s),
                              ),
                            if (atRisk.length > 6)
                              AdminLink(
                                _riskAll ? (fr ? 'Réduire la liste' : 'Show fewer') : (fr ? 'Voir les ${atRisk.length}' : 'See all ${atRisk.length}'),
                                onTap: () => setState(() => _riskAll = !_riskAll),
                              ),
                          ],
                        ),
                ),
              ],
            ),
            const SizedBox(height: 16),
          ],
          SegmentedButton<String>(
            segments: [
              ButtonSegment(value: 'sessions', label: Text(fr ? 'Séances' : 'Sessions')),
              ButtonSegment(value: 'students', label: Text(fr ? 'Étudiants' : 'Students')),
              ButtonSegment(value: 'batches', label: Text(fr ? 'Promos' : 'Batches')),
              ButtonSegment(value: 'teachers', label: Text(fr ? 'Profs' : 'Teachers')),
            ],
            selected: {_tab},
            showSelectedIcon: false,
            onSelectionChanged: (v) => setState(() {
              _tab = v.first;
              _q = '';
              _more = 0;
            }),
          ),
          const SizedBox(height: 10),
          Row(
            children: [
              Expanded(
                child: AdminSearchField(
                  key: ValueKey(_tab),
                  hint: fr ? 'Rechercher' : 'Search',
                  onChanged: (v) => setState(() {
                    _q = v;
                    _more = 0;
                  }),
                ),
              ),
              PopupMenuButton<String>(
                tooltip: fr ? 'Trier' : 'Sort',
                icon: const Icon(Icons.sort, color: AppColors.textMuted),
                onSelected: (v) => setState(() {
                  _sort[_tab] = v;
                  _more = 0;
                }),
                itemBuilder: (_) => [
                  for (final o in _sortOptions(fr))
                    PopupMenuItem(
                      value: o.$1,
                      child: Row(
                        children: [
                          Expanded(child: Text(o.$2)),
                          if (_sort[_tab] == o.$1) const Icon(Icons.check, size: 18, color: AppColors.adminAccent),
                        ],
                      ),
                    ),
                ],
              ),
            ],
          ),
          const SizedBox(height: 10),
          ..._rows(fr, q, batches.values.toList(), teachers.values.toList(), enrolledPerBatch),
        ],
      ],
    );
  }

  /// The list under the tabs, filtered, sorted and cut to what is shown.
  List<Widget> _rows(bool fr, String q, List<_BatchRow> batches, List<_TeacherRow> teachers, Map<int, int> enrolledPerBatch) {
    final sort = _sort[_tab];
    final shown = _tab == 'students' ? 80 * (_more + 1) : 60 * (_more + 1);
    if (_tab == 'sessions') {
      final list = _sessions.where((s) => q.isEmpty || '${J.s(s['batch_name'])} ${J.s(s['teacher_name'])} ${J.s(s['schedule_title'])}'.toLowerCase().contains(q)).toList();
      final none = DateTime(0);
      switch (sort) {
        case 'oldest':
          list.sort((a, b) => (Att.start(a) ?? none).compareTo(Att.start(b) ?? none));
        case 'low':
          list.sort((a, b) => _sessionRate(a).compareTo(_sessionRate(b)));
        case 'name':
          list.sort((a, b) => _text(J.s(a['batch_name']), J.s(b['batch_name'])));
        default:
          list.sort((a, b) => (Att.start(b) ?? none).compareTo(Att.start(a) ?? none));
      }
      return _cut(fr, [for (final s in list.take(shown)) AttSessionTile(s: s, onTap: () => _openSession(s))], list.length);
    }
    if (_tab == 'students') {
      final list = _students.where((s) => q.isEmpty || '${J.name(s)} ${J.s(s['email'])} ${J.s(s['batch_name'])}'.toLowerCase().contains(q)).toList();
      double rate(Map<String, dynamic> s, double none) => J.i(s['total_sessions']) == 0 ? none : J.n(s['attendance_rate']).toDouble();
      int missed(Map<String, dynamic> s) => J.i(s['total_sessions']) - J.i(s['present_count']);
      switch (sort) {
        case 'high':
          list.sort((a, b) => rate(b, -1).compareTo(rate(a, -1)));
        case 'missed':
          list.sort((a, b) => missed(b).compareTo(missed(a)));
        case 'name':
          list.sort((a, b) => _text(J.name(a), J.name(b)));
        default:
          list.sort((a, b) => rate(a, 101).compareTo(rate(b, 101)));
      }
      return _cut(fr, [
        for (final s in list.take(shown))
          AttRateLine(
            label: J.name(s),
            sub: _studentSub(s, fr),
            rate: J.i(s['total_sessions']) == 0 ? null : J.n(s['attendance_rate']).toDouble(),
            card: true,
            highlight: _isRisk(s),
            onTap: () => _openStudent(s),
          ),
      ], list.length);
    }
    if (_tab == 'batches') {
      final list = batches.where((b) => q.isEmpty || '${J.s(b.$1['batch_name'])} ${J.s(b.$1['teacher_name'])}'.toLowerCase().contains(q)).toList();
      switch (sort) {
        case 'high':
          list.sort((a, b) => (b.$2.rate ?? -1).compareTo(a.$2.rate ?? -1));
        case 'sessions':
          list.sort((a, b) => b.$2.sessions.compareTo(a.$2.sessions));
        case 'name':
          list.sort((a, b) => _text(J.s(a.$1['batch_name']), J.s(b.$1['batch_name'])));
        default:
          list.sort((a, b) => (a.$2.rate ?? 101).compareTo(b.$2.rate ?? 101));
      }
      return _cut(fr, [
        for (final b in list.take(shown))
          AttRateLine(
            label: J.s(b.$1['batch_name']),
            sub: [
              J.s(b.$1['teacher_name']),
              if (b.$1['batch_id'] != null && (enrolledPerBatch[J.i(b.$1['batch_id'])] ?? 0) > 0)
                fr ? '${enrolledPerBatch[J.i(b.$1['batch_id'])]} étudiants' : '${enrolledPerBatch[J.i(b.$1['batch_id'])]} students',
              fr ? '${b.$2.sessions} séance${b.$2.sessions > 1 ? 's' : ''}' : '${b.$2.sessions} session${b.$2.sessions == 1 ? '' : 's'}',
              fr ? '${b.$2.absent} absence${b.$2.absent > 1 ? 's' : ''}' : '${b.$2.absent} absence${b.$2.absent == 1 ? '' : 's'}',
              if (b.$3 != null) '${fr ? 'dernière séance le' : 'last session'} ${AdminFmt.dayShort(context, b.$3)}',
            ].where((t) => t.isNotEmpty).join(' · '),
            rate: b.$2.rate,
            card: true,
            onTap: b.$1['batch_id'] == null ? null : () => _set(() => _batch = J.i(b.$1['batch_id'])),
            trailing: b.$1['batch_id'] == null
                ? null
                : IconButton(
                    tooltip: fr ? 'Résultats de la promotion' : 'Batch insights',
                    icon: const Icon(Icons.bar_chart, color: AppColors.adminAccent),
                    onPressed: () => _openInsights(J.i(b.$1['batch_id'])),
                  ),
          ),
      ], list.length);
    }
    final list = teachers.where((t) => q.isEmpty || J.s(t.$1['teacher_name']).toLowerCase().contains(q)).toList();
    switch (sort) {
      case 'low':
        list.sort((a, b) => (a.$2.rate ?? 101).compareTo(b.$2.rate ?? 101));
      case 'silent':
        list.sort((a, b) => b.$4.compareTo(a.$4));
      case 'name':
        list.sort((a, b) => _text(J.s(a.$1['teacher_name']), J.s(b.$1['teacher_name'])));
      default:
        list.sort((a, b) => b.$2.sessions.compareTo(a.$2.sessions));
    }
    return _cut(fr, [
      for (final t in list.take(shown))
        AttRateLine(
          label: J.s(t.$1['teacher_name']),
          sub: fr
              ? '${t.$3.length} promotion${t.$3.length > 1 ? 's' : ''} · ${t.$2.sessions} séance${t.$2.sessions > 1 ? 's' : ''}${t.$4 > 0 ? ' · ${t.$4} sans aucune présence' : ''}'
              : '${t.$3.length} batch${t.$3.length == 1 ? '' : 'es'} · ${t.$2.sessions} session${t.$2.sessions == 1 ? '' : 's'} held${t.$4 > 0 ? ' · ${t.$4} with no attendance' : ''}',
          rate: t.$2.rate,
          card: true,
          onTap: t.$1['teacher_id'] == null ? null : () => _set(() => _teacher = J.i(t.$1['teacher_id'])),
        ),
    ], list.length);
  }

  List<Widget> _cut(bool fr, List<Widget> shown, int total) {
    if (total == 0) {
      return [
        AdminCard(
          child: AdminEmpty(
            icon: Icons.search_off,
            title: fr ? 'Rien à afficher' : 'Nothing to show',
            message: _q.trim().isEmpty ? null : (fr ? 'Aucun résultat pour cette recherche.' : 'Nothing matches this search.'),
          ),
        ),
      ];
    }
    return [
      ...shown,
      if (total > shown.length) ...[
        const SizedBox(height: 4),
        Center(
          child: AdminButton(
            fr ? 'Afficher la suite (${total - shown.length})' : 'Show more (${total - shown.length})',
            primary: false,
            onPressed: () => setState(() => _more++),
          ),
        ),
        const SizedBox(height: 4),
        Center(
          child: Text(fr ? '${shown.length} sur $total' : '${shown.length} of $total', style: AppTypography.caption.copyWith(color: AppColors.textMuted)),
        ),
      ],
    ];
  }
}
