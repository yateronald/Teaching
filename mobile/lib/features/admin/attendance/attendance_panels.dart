import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:intl/intl.dart';
import '../../../core/api/api_client.dart';
import '../../../core/constants/app_colors.dart';
import '../../../core/constants/app_typography.dart';
import '../../../core/localization/translations.dart';
import '../common/admin_kit.dart';

/// Attendance rules shared with the web: present or late counts as attended,
/// 80 % is the target and under 60 % a student needs a follow-up.
class Att {
  Att._();
  static const target = 80;
  static const risk = 60;

  static int attended(Map<String, dynamic> s) => J.i(s['present_count']) + J.i(s['late_count']);
  static String kind(Map<String, dynamic> s) => J.s(s['kind']).isEmpty ? 'class' : J.s(s['kind']);

  static DateTime? start(Map<String, dynamic> s) {
    final at = J.date(s['starts_at']);
    if (at != null) return at;
    final day = J.s(s['session_date']);
    if (day.isEmpty) return null;
    final t = J.s(s['start_time']);
    return J.date(t.length >= 5 ? '${day.substring(0, 10)}T${t.substring(0, 5)}:00' : day);
  }

  static String timeText(BuildContext c, Map<String, dynamic> s) {
    final a = J.date(s['starts_at']);
    if (a != null) {
      final b = J.date(s['ends_at']);
      return '${AdminFmt.time(c, a)}${b != null ? ' – ${AdminFmt.time(c, b)}' : ''}';
    }
    String hm(dynamic t) => J.s(t).length >= 5 ? J.s(t).substring(0, 5) : J.s(t);
    return '${hm(s['start_time'])} – ${hm(s['end_time'])}';
  }

  static Color tone(num? rate) {
    if (rate == null) return AppColors.textSubtle;
    if (rate >= target) return AppColors.good;
    if (rate >= risk) return AppColors.warn;
    return AppColors.bad;
  }

  static String statusLabel(String s, bool fr) {
    switch (s) {
      case 'present':
        return fr ? 'Présent' : 'Present';
      case 'late':
        return fr ? 'En retard' : 'Late';
      case 'excused':
        return fr ? 'Excusé' : 'Excused';
      default:
        return fr ? 'Absent' : 'Absent';
    }
  }

  static Color statusColor(String s) => s == 'present' ? AppColors.good : s == 'late' ? AppColors.warn : AppColors.bad;

  static String minutesText(dynamic m, bool fr) {
    if (m == null) return '';
    final v = J.n(m);
    if (v < 1) return fr ? 'moins d’1 min' : 'under 1 min';
    if (v < 60) return '${v.round()} min';
    return '${v ~/ 60} h ${(v % 60).round().toString().padLeft(2, '0')}';
  }
}

/// What a panel asks the attendance page to do once it is closed:
/// `batch` and `student` narrow the page, `insights` opens the batch insights.
class AttendanceAsk {
  final String action;
  final int id;
  const AttendanceAsk(this.action, this.id);
}

/// Who came to one session, when they joined and for how long.
class SessionRosterPanel extends ConsumerStatefulWidget {
  final Map<String, dynamic> session;
  const SessionRosterPanel({super.key, required this.session});

  @override
  ConsumerState<SessionRosterPanel> createState() => _SessionRosterPanelState();
}

class _SessionRosterPanelState extends ConsumerState<SessionRosterPanel> {
  List<Map<String, dynamic>>? _list;
  List<Map<String, dynamic>> _guests = [];
  int _lateAfter = 10;
  String? _error;
  String _filter = 'all';

  bool get _online => Att.kind(widget.session) == 'meeting';

  @override
  void initState() {
    super.initState();
    final id = J.i(widget.session['session_id']);
    final path = _online ? '/attendance/meeting-roster/$id' : '/attendance/session-details-simple/$id';
    ref.read(apiClientProvider).get(path).then((res) {
      if (!mounted) return;
      final data = J.map(res.data);
      setState(() {
        _list = J.list(res.data, ['details']);
        _guests = J.list(data['guests']);
        final late = J.i(J.map(data['meeting'])['late_after_minutes']);
        if (late > 0) _lateAfter = late;
      });
    }).catchError((Object e) {
      if (mounted) setState(() => _error = apiErrorText(context, e));
    });
  }

  static bool _absent(String status) => status != 'present' && status != 'late';

  String _guestRole(String role, bool fr) {
    switch (role) {
      case 'teacher':
        return fr ? 'Professeur' : 'Teacher';
      case 'admin':
        return fr ? 'Administrateur' : 'Admin';
      default:
        return fr ? 'Invité' : 'Guest';
    }
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final s = widget.session;
    final start = Att.start(s);
    final total = J.i(s['total_students']);
    final rate = total == 0 ? null : Att.attended(s) * 100 / total;
    final all = _list ?? const <Map<String, dynamic>>[];
    int count(String f) => all.where((x) {
          final st = J.s(x['status']);
          return f == 'absent' ? _absent(st) : st == f;
        }).length;
    final list = all.where((x) {
      final st = J.s(x['status']);
      if (_filter == 'all') return true;
      if (_filter == 'absent') return _absent(st);
      return st == _filter;
    }).toList();
    final batchId = s['batch_id'] == null ? null : J.i(s['batch_id']);
    final loaded = _list != null;

    return AdminPanel(
      title: J.s(s['batch_name']).isNotEmpty ? J.s(s['batch_name']) : J.s(s['schedule_title']),
      subtitle: [
        '${AdminFmt.weekdayDay(context, start)} · ${Att.timeText(context, s)}',
        [J.s(s['teacher_name']), if (J.s(s['schedule_title']).isNotEmpty && J.s(s['batch_name']).isNotEmpty) J.s(s['schedule_title'])].where((t) => t.isNotEmpty).join(' · '),
      ].where((t) => t.isNotEmpty).join('\n'),
      actions: batchId == null
          ? const []
          : [
              AdminButton(
                fr ? 'Cette promotion' : 'This batch only',
                icon: Icons.filter_alt_outlined,
                primary: false,
                onPressed: () => Navigator.of(context).pop(AttendanceAsk('batch', batchId)),
              ),
              AdminButton(
                fr ? 'Résultats' : 'Insights',
                icon: Icons.bar_chart,
                onPressed: () => Navigator.of(context).pop(AttendanceAsk('insights', batchId)),
              ),
            ],
      children: [
        Wrap(
          spacing: 6,
          runSpacing: 6,
          children: [
            Pill(_online ? (fr ? 'En ligne' : 'Online') : (fr ? 'Présentiel' : 'In person'), color: AppColors.adminAccent, icon: _online ? Icons.videocam_outlined : Icons.place_outlined),
            if (s['is_live'] == true) Pill(fr ? 'En direct' : 'Live now', color: AppColors.good, icon: Icons.fiber_manual_record),
            if (J.s(s['meeting_code']).isNotEmpty) Pill(J.s(s['meeting_code']), color: AppColors.textMuted),
          ],
        ),
        if (_online) ...[
          const SizedBox(height: 8),
          Text(
            fr ? 'Présent = arrivé dans les $_lateAfter premières minutes du cours.' : 'Present = joined within $_lateAfter min of the start.',
            style: AppTypography.caption.copyWith(color: AppColors.textMuted),
          ),
        ],
        const SizedBox(height: 12),
        AdminGrid(
          minTileWidth: 100,
          maxColumns: 4,
          spacing: 8,
          children: [
            _Mini(fr ? 'Présence' : 'Attendance', AdminFmt.percent(rate), Att.tone(rate)),
            _Mini(fr ? 'Présents' : 'Present', '${J.i(s['present_count'])}', AppColors.good),
            _Mini(fr ? 'Retards' : 'Late', '${J.i(s['late_count'])}', AppColors.warn),
            _Mini(fr ? 'Absents' : 'Absent', '${J.i(s['absent_count'])}', AppColors.bad),
          ],
        ),
        if (total > 0) ...[
          const SizedBox(height: 10),
          AttendanceSplitBar(present: J.i(s['present_count']), late: J.i(s['late_count']), absent: J.i(s['absent_count'])),
        ],
        PanelSection(fr ? 'Liste' : 'Roster'),
        AdminFilterChips<String>(
          options: [
            FilterOption('all', fr ? 'Tous' : 'All', count: loaded ? all.length : null),
            FilterOption('present', fr ? 'Présents' : 'Present', count: loaded ? count('present') : null),
            FilterOption('late', fr ? 'Retards' : 'Late', count: loaded ? count('late') : null),
            FilterOption('absent', fr ? 'Absents' : 'Absent', count: loaded ? count('absent') : null),
          ],
          selected: _filter,
          onSelected: (v) => setState(() => _filter = v),
        ),
        const SizedBox(height: 8),
        if (_error != null)
          Text(_error!, style: AppTypography.bodySmall.copyWith(color: AppColors.bad))
        else if (_list == null)
          const AdminLoading()
        else if (list.isEmpty)
          Padding(padding: const EdgeInsets.all(12), child: Text(fr ? 'Personne dans cette liste.' : 'Nobody in this list.', style: AppTypography.bodySmall.copyWith(color: AppColors.textMuted)))
        else
          AdminCard(
            padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 4),
            child: Column(
              children: [
                for (final x in list)
                  ListTile(
                    dense: true,
                    leading: InitialsAvatar(J.s(x['student_name']), size: 32, color: Att.statusColor(J.s(x['status']))),
                    title: Text(J.s(x['student_name']), style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700)),
                    subtitle: Text(
                      x['check_in_time'] == null
                          ? J.s(x['email'])
                          : '${_online ? (fr ? 'Arrivé à' : 'Joined') : (fr ? 'Pointé à' : 'Checked in')} ${AdminFmt.time(context, J.date(x['check_in_time']))}'
                              '${x['minutes'] != null ? ' · ${Att.minutesText(x['minutes'], fr)}' : ''}'
                              '${J.i(x['connections']) > 1 ? ' · ${J.i(x['connections'])} ${fr ? 'connexions' : 'connections'}' : ''}',
                      style: AppTypography.caption.copyWith(color: AppColors.textMuted),
                    ),
                    trailing: Pill(Att.statusLabel(J.s(x['status']), fr), color: Att.statusColor(J.s(x['status']))),
                  ),
              ],
            ),
          ),
        if (_guests.isNotEmpty) ...[
          PanelSection(
            fr ? 'Invités (${_guests.length})' : 'Guests (${_guests.length})',
            trailing: Text(fr ? 'hors taux de présence' : 'not counted in the rate', style: AppTypography.caption.copyWith(color: AppColors.textMuted)),
          ),
          AdminCard(
            padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 4),
            child: Column(
              children: [
                for (final g in _guests)
                  ListTile(
                    dense: true,
                    leading: InitialsAvatar(J.s(g['name']), size: 32),
                    title: Text(J.s(g['name']), style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700)),
                    subtitle: Text(
                      [
                        if (g['check_in_time'] != null) '${fr ? 'Arrivé à' : 'Joined'} ${AdminFmt.time(context, J.date(g['check_in_time']))}',
                        if (g['minutes'] != null) Att.minutesText(g['minutes'], fr),
                      ].join(' · '),
                      style: AppTypography.caption.copyWith(color: AppColors.textMuted),
                    ),
                    trailing: Pill(_guestRole(J.s(g['role']), fr), color: AppColors.textMuted),
                  ),
              ],
            ),
          ),
        ],
      ],
    );
  }
}

/// Present, late and absent as three parts of one bar.
class AttendanceSplitBar extends StatelessWidget {
  final int present;
  final int late;
  final int absent;
  final double height;
  const AttendanceSplitBar({super.key, required this.present, required this.late, required this.absent, this.height = 8});

  @override
  Widget build(BuildContext context) {
    final total = present + late + absent;
    if (total == 0) return Container(height: height, decoration: BoxDecoration(color: AppColors.borderSoft, borderRadius: BorderRadius.circular(height)));
    return ClipRRect(
      borderRadius: BorderRadius.circular(height),
      child: Row(
        children: [
          if (present > 0) Expanded(flex: present, child: Container(height: height, color: AppColors.good)),
          if (late > 0) Expanded(flex: late, child: Container(height: height, color: AppColors.warn)),
          if (absent > 0) Expanded(flex: absent, child: Container(height: height, color: AppColors.bad)),
        ],
      ),
    );
  }
}

/// One student's sessions over the period: how often they came, whether
/// they are missing classes right now, and every session one by one.
class StudentHistoryPanel extends ConsumerStatefulWidget {
  final Map<String, dynamic> student;
  final String kind;
  final DateTime? from;
  final DateTime? to;

  /// The period of the page, in words ("last 30 days").
  final String? periodLabel;
  const StudentHistoryPanel({super.key, required this.student, required this.kind, this.from, this.to, this.periodLabel});

  @override
  ConsumerState<StudentHistoryPanel> createState() => _StudentHistoryPanelState();
}

class _StudentHistoryPanelState extends ConsumerState<StudentHistoryPanel> {
  List<Map<String, dynamic>>? _list;
  String? _error;

  @override
  void initState() {
    super.initState();
    final f = DateFormat('yyyy-MM-dd');
    ref.read(apiClientProvider).get('/attendance/reports/student-sessions/${J.i(widget.student['id'])}', queryParameters: {
      'batch_id': J.i(widget.student['batch_id']),
      if (widget.kind != 'all') 'kind': widget.kind,
      if (widget.from != null) 'date_from': f.format(widget.from!),
      if (widget.to != null) 'date_to': f.format(widget.to!),
    }).then((res) {
      if (mounted) setState(() => _list = J.list(res.data, ['sessions']));
    }).catchError((Object e) {
      if (mounted) setState(() => _error = apiErrorText(context, e));
    });
  }

  static bool _came(Map<String, dynamic> h) => J.s(h['status']) == 'present' || J.s(h['status']) == 'late';

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final s = widget.student;
    final hist = _list;
    final present = hist?.where((h) => J.s(h['status']) == 'present').length;
    final late = hist?.where((h) => J.s(h['status']) == 'late').length;
    final absent = hist?.where((h) => !_came(h)).length;
    final double? rate = hist != null && hist.isNotEmpty
        ? (present! + late!) * 100 / hist.length
        : (J.i(s['total_sessions']) == 0 ? null : J.n(s['attendance_rate']).toDouble());
    // The list comes newest first: how many of the latest sessions were missed in a row.
    var streak = 0;
    for (final h in hist ?? const <Map<String, dynamic>>[]) {
      if (_came(h)) break;
      streak++;
    }
    final chrono = (hist ?? const <Map<String, dynamic>>[]).reversed.toList();
    final strip = chrono.length > 30 ? chrono.sublist(chrono.length - 30) : chrono;
    final batchId = s['batch_id'] == null ? null : J.i(s['batch_id']);

    return AdminPanel(
      title: J.name(s),
      subtitle: '${J.s(s['email'])}\n${[J.s(s['batch_name']), if (widget.periodLabel != null) widget.periodLabel!].where((t) => t.isNotEmpty).join(' · ')}',
      leading: InitialsAvatar(J.name(s), size: 44),
      actions: [
        AdminButton(
          fr ? 'Cet étudiant' : 'This student only',
          icon: Icons.filter_alt_outlined,
          primary: false,
          onPressed: () => Navigator.of(context).pop(AttendanceAsk('student', J.i(s['id']))),
        ),
        if (batchId != null)
          AdminButton(
            fr ? 'Résultats' : 'Insights',
            icon: Icons.bar_chart,
            onPressed: () => Navigator.of(context).pop(AttendanceAsk('insights', batchId)),
          ),
      ],
      children: [
        AdminGrid(
          minTileWidth: 72,
          maxColumns: 4,
          spacing: 8,
          children: [
            _Mini(fr ? 'Présence' : 'Attendance', AdminFmt.percent(rate), Att.tone(rate)),
            _Mini(fr ? 'Présent' : 'Present', present == null ? '–' : '$present', AppColors.good),
            _Mini(fr ? 'En retard' : 'Late', late == null ? '–' : '$late', AppColors.warn),
            _Mini(fr ? 'Absent' : 'Absent', absent == null ? '–' : '$absent', AppColors.bad),
          ],
        ),
        if (streak >= 2) ...[
          const SizedBox(height: 10),
          _Notice(
            color: AppColors.warn,
            background: AppColors.warnBg,
            border: AppColors.warnBorder,
            title: fr ? 'A manqué les $streak dernières séances.' : 'Missed the last $streak sessions.',
            text: fr ? 'Un contact avec l’étudiant est conseillé.' : 'Consider reaching out.',
          ),
        ] else if (rate != null && rate < Att.risk) ...[
          const SizedBox(height: 10),
          _Notice(
            color: AppColors.bad,
            background: AppColors.badBg,
            border: AppColors.badBorder,
            title: fr ? 'Sous ${Att.risk}\u00A0% de présence.' : 'Below ${Att.risk}% attendance.',
            text: fr ? 'Un contact avec l’étudiant ou son professeur est conseillé.' : 'Consider reaching out to the student or their teacher.',
          ),
        ],
        if (strip.isNotEmpty) ...[
          PanelSection(fr ? 'Les ${strip.length} dernières séances' : 'Last ${strip.length} sessions'),
          Wrap(
            spacing: 3,
            runSpacing: 3,
            children: [
              for (final h in strip)
                Tooltip(
                  message: '${AdminFmt.dayShort(context, J.date(h['starts_at']))} · ${Att.statusLabel(_came(h) ? J.s(h['status']) : 'absent', fr)}',
                  child: Container(
                    width: 9,
                    height: 22,
                    decoration: BoxDecoration(color: Att.statusColor(J.s(h['status'])), borderRadius: BorderRadius.circular(2)),
                  ),
                ),
            ],
          ),
          const SizedBox(height: 8),
          Wrap(
            spacing: 12,
            runSpacing: 4,
            crossAxisAlignment: WrapCrossAlignment.center,
            children: [
              _Legend(AppColors.good, fr ? 'Présent' : 'Present'),
              _Legend(AppColors.warn, fr ? 'En retard' : 'Late'),
              _Legend(AppColors.bad, fr ? 'Absent' : 'Absent'),
              Text(fr ? 'de la plus ancienne à la plus récente' : 'oldest → newest', style: AppTypography.caption.copyWith(color: AppColors.textSubtle, fontSize: 11)),
            ],
          ),
        ],
        PanelSection(fr ? 'Historique' : 'History'),
        if (_error != null)
          Text(_error!, style: AppTypography.bodySmall.copyWith(color: AppColors.bad))
        else if (hist == null)
          const AdminLoading()
        else if (hist.isEmpty)
          Text(fr ? 'Aucune séance sur cette période.' : 'No sessions in this period.', style: AppTypography.bodySmall.copyWith(color: AppColors.textMuted))
        else
          AdminCard(
            padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 2),
            child: Column(
              children: [
                for (var i = 0; i < hist.length; i++) ...[
                  if (i > 0) const Divider(height: 1, color: AppColors.borderSoft),
                  _historyRow(hist[i], fr),
                ],
              ],
            ),
          ),
      ],
    );
  }

  Widget _historyRow(Map<String, dynamic> h, bool fr) {
    final start = J.date(h['starts_at']);
    final online = Att.kind(h) == 'meeting';
    final checkIn = J.date(h['check_in_time']);
    final minutes = h['minutes'] == null || J.n(h['minutes']) == 0 ? null : Att.minutesText(h['minutes'], fr);
    final detail = [
      Att.timeText(context, h),
      if (checkIn != null) '${online ? (fr ? 'arrivé à' : 'joined at') : (fr ? 'pointé à' : 'in at')} ${AdminFmt.time(context, checkIn)}',
      ?minutes,
    ].join(' · ');
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 9),
      child: Row(
        children: [
          Icon(online ? Icons.videocam_outlined : Icons.place_outlined, size: 18, color: AppColors.textSubtle),
          const SizedBox(width: 10),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  start == null ? '—' : '${AdminFmt.weekdayDay(context, start)} ${start.year}',
                  style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink),
                ),
                Text(detail, style: AppTypography.caption.copyWith(color: AppColors.textMuted)),
                Text(
                  [online ? (fr ? 'En ligne' : 'Online') : (fr ? 'Présentiel' : 'In person'), J.s(h['teacher_name'])].where((t) => t.isNotEmpty).join(' · '),
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: AppTypography.caption.copyWith(color: AppColors.textSubtle, fontSize: 11),
                ),
              ],
            ),
          ),
          const SizedBox(width: 8),
          Pill(Att.statusLabel(J.s(h['status']), fr), color: Att.statusColor(J.s(h['status']))),
        ],
      ),
    );
  }
}

class _Notice extends StatelessWidget {
  final Color color;
  final Color background;
  final Color border;
  final String title;
  final String text;
  const _Notice({required this.color, required this.background, required this.border, required this.title, required this.text});

  @override
  Widget build(BuildContext context) => Container(
        padding: const EdgeInsets.all(12),
        decoration: BoxDecoration(color: background, borderRadius: BorderRadius.circular(10), border: Border.all(color: border)),
        child: Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Icon(Icons.warning_amber_rounded, size: 18, color: color),
            const SizedBox(width: 9),
            Expanded(
              child: Text.rich(
                TextSpan(children: [
                  TextSpan(text: '$title ', style: const TextStyle(fontWeight: FontWeight.w800)),
                  TextSpan(text: text),
                ]),
                style: AppTypography.bodySmall.copyWith(color: AppColors.ink, height: 1.4),
              ),
            ),
          ],
        ),
      );
}

class _Legend extends StatelessWidget {
  final Color color;
  final String label;
  const _Legend(this.color, this.label);

  @override
  Widget build(BuildContext context) => Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Container(width: 9, height: 9, decoration: BoxDecoration(color: color, borderRadius: BorderRadius.circular(2))),
          const SizedBox(width: 5),
          Text(label, style: AppTypography.caption.copyWith(color: AppColors.textMuted, fontSize: 11)),
        ],
      );
}

class _Mini extends StatelessWidget {
  final String label;
  final String value;
  final Color color;
  const _Mini(this.label, this.value, this.color);

  @override
  Widget build(BuildContext context) => Container(
        padding: const EdgeInsets.all(10),
        decoration: BoxDecoration(color: AppColors.pureWhite, borderRadius: BorderRadius.circular(10), border: Border.all(color: AppColors.border)),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(label, maxLines: 1, overflow: TextOverflow.ellipsis, style: AppTypography.caption.copyWith(color: AppColors.textMuted, fontSize: 11)),
            const SizedBox(height: 2),
            FittedBox(
              fit: BoxFit.scaleDown,
              alignment: Alignment.centerLeft,
              child: Text(value, style: AppTypography.titleMedium.copyWith(fontWeight: FontWeight.w800, color: color)),
            ),
          ],
        ),
      );
}
