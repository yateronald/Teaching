import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../core/api/api_client.dart';
import '../../../core/constants/app_colors.dart';
import '../../../core/constants/app_typography.dart';
import '../../../core/localization/translations.dart';
import '../../teacher/meetings/widgets/meeting_attendance_sheet.dart';
import '../common/admin_export.dart';
import '../common/admin_kit.dart';

/// Opens the attendance sheet of one meeting, with the CSV export.
Future<void> showMeetingAttendance(BuildContext context, {required int meetingId, required String title}) {
  return showModalBottomSheet<void>(
    context: context,
    isScrollControlled: true,
    backgroundColor: Colors.transparent,
    builder: (_) => MeetingAttendanceSheet(
      meetingId: meetingId,
      meetingTitle: title,
      onExport: (ctx, rows) => saveAdminCsv(
        ctx,
        fileName: 'attendance-${adminFileSlug(title, fallback: 'meeting')}.csv',
        rows: rows,
      ),
    ),
  );
}

/// The colour of an attendance rate: good from 70 %, to watch from 40 %.
Color attendanceRateColor(int percent) => percent >= 70 ? AppColors.good : (percent >= 40 ? AppColors.warn : AppColors.bad);

/// Attendance across the meetings that have ended: the last meetings and,
/// learner by learner, how often each one came.
class AttendanceOverviewPanel extends ConsumerStatefulWidget {
  final List<Map<String, dynamic>> batches;
  const AttendanceOverviewPanel({super.key, required this.batches});

  @override
  ConsumerState<AttendanceOverviewPanel> createState() => _AttendanceOverviewPanelState();
}

class _AttendanceOverviewPanelState extends ConsumerState<AttendanceOverviewPanel> {
  static const _pageSize = 15;

  int? _batchId;
  int _total = 0;
  List<Map<String, dynamic>> _recent = [];
  List<Map<String, dynamic>> _students = [];
  bool _loading = true;
  String? _error;
  String _query = '';
  int _shown = _pageSize;
  int _request = 0;

  @override
  void initState() {
    super.initState();
    _load();
  }

  Future<void> _load() async {
    final id = ++_request;
    setState(() {
      _loading = true;
      _error = null;
    });
    try {
      final res = await ref.read(apiClientProvider).get('/meetings/attendance-dashboard', queryParameters: {
        'batch_id': ?_batchId,
      });
      if (!mounted || id != _request) return;
      final data = J.map(res.data);
      setState(() {
        _total = J.i(data['totalMeetings']);
        _recent = J.list(data['recentMeetings']);
        _students = J.list(data['studentStats']);
        _shown = _pageSize;
        _loading = false;
      });
    } catch (e) {
      if (!mounted || id != _request) return;
      setState(() {
        _error = apiErrorText(context, e);
        _loading = false;
      });
    }
  }

  int _rate(num part, num whole) => whole > 0 ? ((part / whole) * 100).round() : 0;

  /// The average, over the last meetings, of the share present (or absent).
  int _average(String key) {
    if (_recent.isEmpty) return 0;
    var sum = 0.0;
    for (final m in _recent) {
      final total = J.n(m['total']);
      if (total > 0) sum += J.n(m[key]) / total * 100;
    }
    return (sum / _recent.length).round();
  }

  String _hours(num minutes) {
    final h = minutes ~/ 60;
    final m = (minutes % 60).round();
    return h > 0 ? '$h h ${m.toString().padLeft(2, '0')}' : '$m min';
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final q = _query.trim().toLowerCase();
    final students = q.isEmpty
        ? _students
        : _students.where((s) => '${J.name(s)} ${J.s(s['email'])}'.toLowerCase().contains(q)).toList();
    final visible = students.take(_shown).toList();

    return AdminPanel(
      title: fr ? 'Présences' : 'Attendance',
      subtitle: fr ? 'Les réunions terminées et l’assiduité de chaque apprenant.' : 'Ended meetings and how often each learner came.',
      children: [
        const SizedBox(height: 8),
        if (widget.batches.isNotEmpty)
          AdminSelect<int?>(
            label: fr ? 'Groupe' : 'Batch',
            value: _batchId,
            options: [
              FilterOption<int?>(null, fr ? 'Tous les groupes' : 'All batches'),
              for (final b in widget.batches) FilterOption<int?>(J.i(b['id']), J.s(b['name'])),
            ],
            onChanged: (v) {
              setState(() => _batchId = v);
              _load();
            },
          ),
        if (_loading)
          const AdminLoading()
        else if (_error != null)
          AdminError(message: _error!, onRetry: _load)
        else ...[
          AdminGrid(
            minTileWidth: 150,
            maxColumns: 3,
            spacing: 8,
            children: [
              StatTile(
                label: fr ? 'Réunions terminées' : 'Ended meetings',
                value: '$_total',
                icon: Icons.videocam_outlined,
              ),
              StatTile(
                label: fr ? 'Présence moyenne' : 'Average present',
                value: '${_average('present')}%',
                sub: fr ? 'Sur les ${_recent.length} dernières' : 'Over the last ${_recent.length}',
                icon: Icons.check_circle_outline,
                color: AppColors.good,
              ),
              StatTile(
                label: fr ? 'Absence moyenne' : 'Average absent',
                value: '${_average('absent')}%',
                sub: fr ? 'Sur les ${_recent.length} dernières' : 'Over the last ${_recent.length}',
                icon: Icons.highlight_off,
                color: AppColors.bad,
              ),
            ],
          ),
          PanelSection(fr ? 'Dernières réunions' : 'Recent meetings'),
          if (_recent.isEmpty)
            AdminCard(
              child: AdminEmpty(
                icon: Icons.event_busy_outlined,
                title: fr ? 'Aucune réunion terminée' : 'No ended meeting yet',
                message: fr ? 'Les présences apparaissent ici une fois la réunion terminée.' : 'Attendance shows here once a meeting has ended.',
              ),
            )
          else
            for (final m in _recent) ...[
              _meetingRow(context, m),
              const SizedBox(height: 8),
            ],
          if (_students.isNotEmpty) ...[
            PanelSection('${fr ? 'Apprenants' : 'Learners'} (${_students.length})'),
            AdminSearchField(
              hint: fr ? 'Rechercher un apprenant' : 'Search a learner',
              onChanged: (v) => setState(() {
                _query = v;
                _shown = _pageSize;
              }),
            ),
            const SizedBox(height: 10),
            if (students.isEmpty)
              Padding(
                padding: const EdgeInsets.symmetric(vertical: 12),
                child: Text(
                  fr ? 'Aucun apprenant ne correspond.' : 'No learner matches.',
                  style: AppTypography.bodySmall.copyWith(color: AppColors.textMuted),
                ),
              )
            else
              AdminCard(
                padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 4),
                child: Column(
                  children: [
                    for (var i = 0; i < visible.length; i++) ...[
                      if (i > 0) const Divider(height: 1, color: AppColors.borderSoft),
                      _studentRow(context, visible[i]),
                    ],
                  ],
                ),
              ),
            if (students.length > visible.length) ...[
              const SizedBox(height: 10),
              Center(
                child: AdminButton(
                  fr ? 'Afficher la suite (${students.length - visible.length})' : 'Show more (${students.length - visible.length})',
                  primary: false,
                  onPressed: () => setState(() => _shown += _pageSize),
                ),
              ),
            ],
          ],
        ],
      ],
    );
  }

  Widget _meetingRow(BuildContext context, Map<String, dynamic> m) {
    final fr = context.isFrench;
    final present = J.i(m['present']), absent = J.i(m['absent']), total = J.i(m['total']);
    final rate = _rate(present, total);
    final started = J.date(m['started_at']);
    final batch = J.s(m['batch_name']);
    return Material(
      color: AppColors.pureWhite,
      borderRadius: BorderRadius.circular(12),
      child: InkWell(
        borderRadius: BorderRadius.circular(12),
        onTap: () => showMeetingAttendance(context, meetingId: J.i(m['id']), title: J.s(m['title'])),
        child: Container(
          padding: const EdgeInsets.fromLTRB(14, 12, 10, 12),
          decoration: BoxDecoration(
            borderRadius: BorderRadius.circular(12),
            border: Border.all(color: AppColors.border),
          ),
          child: Row(
            children: [
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      J.s(m['title']),
                      maxLines: 2,
                      overflow: TextOverflow.ellipsis,
                      style: AppTypography.bodyMedium.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink),
                    ),
                    const SizedBox(height: 2),
                    Text(
                      [if (started != null) AdminFmt.dateTime(context, started), if (batch.isNotEmpty) batch].join(' · '),
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                      style: AppTypography.caption.copyWith(color: AppColors.textMuted),
                    ),
                    const SizedBox(height: 8),
                    _rateBar(rate, total > 0),
                    const SizedBox(height: 6),
                    Text(
                      total == 0
                          ? (fr ? 'Personne n’était attendu' : 'Nobody was expected')
                          : (fr ? '$present présent(s) · $absent absent(s) · $rate %' : '$present present · $absent absent · $rate%'),
                      style: AppTypography.caption.copyWith(color: AppColors.text, fontWeight: FontWeight.w600),
                    ),
                  ],
                ),
              ),
              const SizedBox(width: 6),
              const Icon(Icons.chevron_right, color: AppColors.textMuted),
            ],
          ),
        ),
      ),
    );
  }

  Widget _studentRow(BuildContext context, Map<String, dynamic> s) {
    final fr = context.isFrench;
    final present = J.i(s['present_count']), absent = J.i(s['absent_count']), total = J.i(s['total_meetings']);
    final rate = _rate(present, total);
    final name = J.name(s);
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 10),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Expanded(
                child: Text(
                  name.isEmpty ? J.s(s['email']) : name,
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink),
                ),
              ),
              const SizedBox(width: 8),
              Text(
                total > 0 ? '$rate%' : '—',
                style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w800, color: total > 0 ? attendanceRateColor(rate) : AppColors.textMuted),
              ),
            ],
          ),
          if (name.isNotEmpty && J.s(s['email']).isNotEmpty)
            Text(
              J.s(s['email']),
              maxLines: 1,
              overflow: TextOverflow.ellipsis,
              style: AppTypography.caption.copyWith(color: AppColors.textMuted, fontSize: 11.5),
            ),
          const SizedBox(height: 6),
          _rateBar(rate, total > 0),
          const SizedBox(height: 5),
          Text(
            fr
                ? '$present présence(s) · $absent absence(s) sur $total · ${_hours(J.n(s['total_minutes']))} en classe'
                : '$present present · $absent absent out of $total · ${_hours(J.n(s['total_minutes']))} in class',
            style: AppTypography.caption.copyWith(color: AppColors.textMuted),
          ),
        ],
      ),
    );
  }

  Widget _rateBar(int rate, bool known) => ClipRRect(
        borderRadius: BorderRadius.circular(4),
        child: LinearProgressIndicator(
          value: known ? rate / 100 : 0,
          minHeight: 6,
          backgroundColor: AppColors.borderSoft,
          color: attendanceRateColor(rate),
        ),
      );
}
