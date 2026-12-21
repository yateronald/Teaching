import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:intl/intl.dart';
import '../../../../core/api/api_client.dart';
import '../../../../core/constants/app_colors.dart';
import '../../../../core/constants/app_typography.dart';
import '../../../../core/localization/app_locale_notifier.dart';

/// Who came to one meeting: the people of the batch, the guests admitted by
/// the host, and the host's own times.
class MeetingAttendanceSheet extends ConsumerStatefulWidget {
  final int meetingId;
  final String meetingTitle;

  /// Saves the list as a file. When it is left out the sheet only offers to
  /// copy the summary. [rows] starts with the line of column names.
  final Future<void> Function(BuildContext context, List<List<Object?>> rows)? onExport;

  const MeetingAttendanceSheet({
    super.key,
    required this.meetingId,
    required this.meetingTitle,
    this.onExport,
  });

  @override
  ConsumerState<MeetingAttendanceSheet> createState() => _MeetingAttendanceSheetState();
}

class _MeetingAttendanceSheetState extends ConsumerState<MeetingAttendanceSheet> {
  bool _isLoading = true;
  bool _failed = false;
  bool _exporting = false;

  Map<String, dynamic>? _attendanceData;
  String _filter = 'all'; // 'all', 'present', 'absent'
  String _search = '';

  static const _green = Color(0xFF10B981);
  static const _red = Color(0xFFEF4444);
  static const _amber = Color(0xFFB45309);
  static const _violet = Color(0xFF7C3AED);

  @override
  void initState() {
    super.initState();
    _fetchAttendance();
  }

  Future<void> _fetchAttendance() async {
    setState(() {
      _isLoading = true;
      _failed = false;
    });

    try {
      final client = ref.read(apiClientProvider);
      final res = await client.get('/meetings/${widget.meetingId}/attendance');
      if (mounted) {
        setState(() {
          _attendanceData = res.data is Map ? Map<String, dynamic>.from(res.data) : null;
          _isLoading = false;
        });
      }
    } catch (e) {
      if (mounted) {
        setState(() {
          _failed = true;
          _isLoading = false;
        });
      }
    }
  }

  DateTime? _at(dynamic iso) {
    if (iso == null) return null;
    return DateTime.tryParse(iso.toString())?.toLocal();
  }

  String _formatTime(dynamic iso, {bool seconds = false}) {
    final dt = _at(iso);
    if (dt == null) return '—';
    return DateFormat(seconds ? 'HH:mm:ss' : 'HH:mm').format(dt);
  }

  int _int(dynamic v) => v is num ? v.round() : (num.tryParse('${v ?? ''}') ?? 0).round();

  String _statusOf(Map<String, dynamic> row) => (row['status'] ?? '').toString().toLowerCase();

  /// Present, late and left early all came; only "absent" did not.
  bool _came(Map<String, dynamic> row) => _statusOf(row) != 'absent';

  String _statusLabel(String status, bool isFr) {
    switch (status) {
      case 'present':
        return isFr ? 'Présent' : 'Present';
      case 'late':
        return isFr ? 'En retard' : 'Late';
      case 'left_early':
        return isFr ? 'Parti avant la fin' : 'Left early';
      case 'guest':
        return isFr ? 'Invité' : 'Guest';
      default:
        return 'Absent';
    }
  }

  Color _statusColor(String status) {
    switch (status) {
      case 'present':
      case 'guest':
        return _green;
      case 'late':
        return _amber;
      case 'left_early':
        return _violet;
      default:
        return _red;
    }
  }

  /// The batch's people, then the guests, in the shape of one list.
  List<Map<String, dynamic>> _rows() {
    final summary = (_attendanceData?['summary'] as List?)
            ?.whereType<Map>()
            .map((e) => Map<String, dynamic>.from(e))
            .toList() ??
        [];
    final guests = (_attendanceData?['guests'] as List?)
            ?.whereType<Map>()
            .map((e) => Map<String, dynamic>.from(e))
            .toList() ??
        [];
    return [
      ...summary,
      for (final g in guests)
        {
          'first_name': g['display_name'] ?? '',
          'last_name': '',
          'email': g['email'] ?? '',
          'status': 'guest',
          'first_join': g['joined_at'],
          'last_leave': g['left_at'],
          'total_duration_minutes': g['duration_minutes'],
          'session_count': 1,
        },
    ];
  }

  String _nameOf(Map<String, dynamic> s) {
    final fn = '${s['first_name'] ?? ''} ${s['last_name'] ?? ''}'.trim();
    if (fn.isNotEmpty) return fn;
    final email = (s['email'] ?? '').toString();
    return email.isNotEmpty ? email : 'Participant';
  }

  void _copySummary(List<Map<String, dynamic>> rows, int present, int total, int rate, bool isFr) {
    final buffer = StringBuffer();
    buffer.writeln('${isFr ? "Présences" : "Attendance"}: ${widget.meetingTitle}');
    buffer.writeln('${isFr ? "Présents" : "Present"}: $present / $total ($rate%)\n');
    for (final s in rows) {
      buffer.writeln('- ${_nameOf(s)} : ${_statusLabel(_statusOf(s), isFr)} (${_int(s['total_duration_minutes'])} min)');
    }
    Clipboard.setData(ClipboardData(text: buffer.toString()));
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: Text(isFr ? 'Récapitulatif copié' : 'Summary copied'),
        backgroundColor: AppColors.frenchNavy,
      ),
    );
  }

  Future<void> _export(List<Map<String, dynamic>> rows, bool isFr) async {
    final export = widget.onExport;
    if (export == null || _exporting) return;
    setState(() => _exporting = true);
    try {
      await export(context, [
        isFr
            ? ['Nom', 'E-mail', 'Statut', 'Arrivée', 'Départ', 'Durée (min)', 'Connexions']
            : ['Name', 'Email', 'Status', 'First join', 'Last leave', 'Duration (min)', 'Sessions'],
        for (final s in rows)
          [
            _nameOf(s),
            (s['email'] ?? '').toString(),
            _statusLabel(_statusOf(s), isFr),
            _formatTime(s['first_join'], seconds: true),
            _formatTime(s['last_leave'], seconds: true),
            _int(s['total_duration_minutes']),
            _int(s['session_count']),
          ],
      ]);
    } finally {
      if (mounted) setState(() => _exporting = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    final isFr = ref.watch(appLocaleProvider).languageCode == 'fr';
    final rows = _rows();

    final stats = _attendanceData?['stats'] as Map?;
    final int total = stats?['total'] != null ? _int(stats!['total']) : rows.length;
    final int present = stats?['present'] != null ? _int(stats!['present']) : rows.where(_came).length;
    final int absent = stats?['absent'] != null ? _int(stats!['absent']) : rows.where((s) => !_came(s)).length;
    final int rate = total > 0 ? ((present / total) * 100).round() : 0;
    final int meetingMinutes = _int(stats?['meetingDuration']);
    final teacher = _attendanceData?['teacher'] is Map ? Map<String, dynamic>.from(_attendanceData!['teacher'] as Map) : null;

    // Filter students
    final filtered = rows.where((s) {
      if (_filter == 'present' && !_came(s)) return false;
      if (_filter == 'absent' && _came(s)) return false;

      if (_search.isNotEmpty) {
        final name = '${s['first_name'] ?? ''} ${s['last_name'] ?? ''} ${s['email'] ?? ''}'.toLowerCase();
        if (!name.contains(_search.toLowerCase())) return false;
      }
      return true;
    }).toList();

    return Container(
      height: MediaQuery.of(context).size.height * 0.85,
      padding: const EdgeInsets.only(top: 16),
      decoration: const BoxDecoration(
        color: AppColors.frenchPaper,
        borderRadius: BorderRadius.vertical(top: Radius.circular(20)),
      ),
      child: Column(
        children: [
          // Drag Handle
          Center(
            child: Container(
              width: 44,
              height: 4,
              decoration: BoxDecoration(
                color: AppColors.border,
                borderRadius: BorderRadius.circular(2),
              ),
            ),
          ),
          const SizedBox(height: 12),

          // Header
          Padding(
            padding: const EdgeInsets.only(left: 20, right: 8),
            child: Row(
              children: [
                Container(
                  padding: const EdgeInsets.all(8),
                  decoration: BoxDecoration(
                    color: AppColors.teacherAccentSoft,
                    borderRadius: BorderRadius.circular(8),
                  ),
                  child: const Icon(Icons.fact_check_outlined, size: 20, color: AppColors.teacherAccent),
                ),
                const SizedBox(width: 10),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        isFr ? 'Feuille de présence' : 'Attendance sheet',
                        style: AppTypography.titleMedium.copyWith(
                          fontWeight: FontWeight.w700,
                          color: AppColors.frenchNavy,
                        ),
                      ),
                      Text(
                        meetingMinutes > 0 ? '${widget.meetingTitle} · $meetingMinutes min' : widget.meetingTitle,
                        style: AppTypography.caption.copyWith(color: AppColors.textMuted),
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                      ),
                    ],
                  ),
                ),
                if (widget.onExport != null)
                  IconButton(
                    icon: _exporting
                        ? const SizedBox(width: 18, height: 18, child: CircularProgressIndicator(strokeWidth: 2, color: AppColors.textMuted))
                        : const Icon(Icons.download_outlined, size: 22, color: AppColors.textMuted),
                    tooltip: isFr ? 'Exporter en CSV' : 'Export CSV',
                    onPressed: rows.isEmpty || _exporting ? null : () => _export(rows, isFr),
                  ),
                IconButton(
                  icon: const Icon(Icons.copy, size: 20, color: AppColors.textMuted),
                  tooltip: isFr ? 'Copier le récapitulatif' : 'Copy summary',
                  onPressed: rows.isEmpty ? null : () => _copySummary(rows, present, total, rate, isFr),
                ),
                IconButton(
                  icon: const Icon(Icons.close, color: AppColors.textMuted),
                  tooltip: MaterialLocalizations.of(context).closeButtonTooltip,
                  onPressed: () => Navigator.pop(context),
                ),
              ],
            ),
          ),
          const Divider(height: 1, color: AppColors.borderSoft),

          if (_isLoading)
            const Expanded(
              child: Center(
                child: CircularProgressIndicator(color: AppColors.frenchNavy),
              ),
            )
          else if (_failed)
            Expanded(
              child: Center(
                child: Padding(
                  padding: const EdgeInsets.all(24),
                  child: Column(
                    mainAxisAlignment: MainAxisAlignment.center,
                    children: [
                      const Icon(Icons.error_outline, size: 48, color: AppColors.bad),
                      const SizedBox(height: 12),
                      Text(
                        isFr ? 'Les présences de cette réunion n’ont pas pu être chargées.' : 'The attendance of this meeting could not be loaded.',
                        style: AppTypography.bodyMedium.copyWith(color: AppColors.bad),
                        textAlign: TextAlign.center,
                      ),
                      const SizedBox(height: 16),
                      ElevatedButton(
                        onPressed: _fetchAttendance,
                        child: Text(isFr ? 'Réessayer' : 'Retry'),
                      ),
                    ],
                  ),
                ),
              ),
            )
          else ...[
            // KPI Stats row
            Padding(
              padding: const EdgeInsets.fromLTRB(16, 16, 16, 12),
              child: Row(
                children: [
                  Expanded(
                    child: _buildMetricTile(
                      label: isFr ? 'Attendus' : 'Expected',
                      value: '$total',
                      color: AppColors.frenchNavy,
                    ),
                  ),
                  const SizedBox(width: 8),
                  Expanded(
                    child: _buildMetricTile(
                      label: isFr ? 'Présents' : 'Present',
                      value: '$present',
                      color: _green,
                    ),
                  ),
                  const SizedBox(width: 8),
                  Expanded(
                    child: _buildMetricTile(
                      label: isFr ? 'Absents' : 'Absent',
                      value: '$absent',
                      color: _red,
                    ),
                  ),
                  const SizedBox(width: 8),
                  Expanded(
                    child: _buildMetricTile(
                      label: isFr ? 'Présence' : 'Rate',
                      value: '$rate%',
                      color: rate >= 75 ? _green : const Color(0xFFF59E0B),
                    ),
                  ),
                ],
              ),
            ),

            // The host's own times
            if (teacher != null)
              Padding(
                padding: const EdgeInsets.fromLTRB(16, 0, 16, 12),
                child: Container(
                  width: double.infinity,
                  padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
                  decoration: BoxDecoration(
                    color: AppColors.pureWhite,
                    borderRadius: BorderRadius.circular(10),
                    border: Border.all(color: AppColors.border),
                  ),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        '${isFr ? 'Hôte' : 'Host'} · ${(teacher['name'] ?? '').toString().trim()}',
                        style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink),
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                      ),
                      const SizedBox(height: 2),
                      Text(
                        isFr
                            ? 'Arrivée ${_formatTime(teacher['first_join'])} · Départ ${_formatTime(teacher['last_leave'])} · ${_int(teacher['duration'])} min'
                            : 'Joined ${_formatTime(teacher['first_join'])} · Left ${_formatTime(teacher['last_leave'])} · ${_int(teacher['duration'])} min',
                        style: AppTypography.caption.copyWith(color: AppColors.textMuted),
                      ),
                    ],
                  ),
                ),
              ),

            // Search
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 16),
              child: Container(
                height: 44,
                decoration: BoxDecoration(
                  color: AppColors.pureWhite,
                  borderRadius: BorderRadius.circular(8),
                  border: Border.all(color: AppColors.border),
                ),
                padding: const EdgeInsets.symmetric(horizontal: 10),
                child: Row(
                  children: [
                    const Icon(Icons.search, size: 18, color: AppColors.textMuted),
                    const SizedBox(width: 8),
                    Expanded(
                      child: TextField(
                        decoration: InputDecoration(
                          hintText: isFr ? 'Rechercher un participant' : 'Search a participant',
                          hintStyle: AppTypography.caption.copyWith(color: AppColors.textMuted),
                          border: InputBorder.none,
                          isDense: true,
                        ),
                        style: AppTypography.bodySmall,
                        onChanged: (val) => setState(() => _search = val),
                      ),
                    ),
                  ],
                ),
              ),
            ),
            const SizedBox(height: 8),

            // Filter chips, on their own line so they fit a narrow phone
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 16),
              child: Row(
                children: [
                  _filterButton('all', isFr ? 'Tous' : 'All'),
                  const SizedBox(width: 6),
                  _filterButton('present', isFr ? 'Présents' : 'Present'),
                  const SizedBox(width: 6),
                  _filterButton('absent', isFr ? 'Absents' : 'Absent'),
                ],
              ),
            ),
            const SizedBox(height: 10),

            // Students List
            Expanded(
              child: filtered.isEmpty
                  ? Center(
                      child: Text(
                        isFr ? 'Aucun participant à afficher' : 'Nobody to show',
                        style: AppTypography.caption.copyWith(color: AppColors.textMuted),
                      ),
                    )
                  : ListView.separated(
                      padding: const EdgeInsets.fromLTRB(16, 4, 16, 16),
                      itemCount: filtered.length,
                      separatorBuilder: (_, index) => const SizedBox(height: 8),
                      itemBuilder: (context, idx) {
                        final s = filtered[idx];
                        final name = _nameOf(s);
                        final status = _statusOf(s);
                        final came = _came(s);
                        final tone = _statusColor(status);
                        final dur = _int(s['total_duration_minutes']);
                        final sessions = s['session_count'] == null ? 1 : _int(s['session_count']);
                        final email = (s['email'] ?? '').toString();

                        return Container(
                          padding: const EdgeInsets.all(12),
                          decoration: BoxDecoration(
                            color: AppColors.pureWhite,
                            borderRadius: BorderRadius.circular(10),
                            border: Border.all(color: AppColors.border),
                          ),
                          child: Row(
                            children: [
                              CircleAvatar(
                                radius: 18,
                                backgroundColor: tone.withValues(alpha: 0.15),
                                child: Text(
                                  name.substring(0, 1).toUpperCase(),
                                  style: AppTypography.caption.copyWith(
                                    fontWeight: FontWeight.w700,
                                    color: tone,
                                  ),
                                ),
                              ),
                              const SizedBox(width: 12),
                              Expanded(
                                child: Column(
                                  crossAxisAlignment: CrossAxisAlignment.start,
                                  children: [
                                    Text(
                                      name,
                                      maxLines: 1,
                                      overflow: TextOverflow.ellipsis,
                                      style: AppTypography.bodySmall.copyWith(
                                        fontWeight: FontWeight.w700,
                                        color: AppColors.ink,
                                      ),
                                    ),
                                    if (email.isNotEmpty)
                                      Text(
                                        email,
                                        maxLines: 1,
                                        overflow: TextOverflow.ellipsis,
                                        style: AppTypography.caption.copyWith(color: AppColors.textMuted, fontSize: 11),
                                      ),
                                    if (came) ...[
                                      const SizedBox(height: 2),
                                      Text(
                                        '${_formatTime(s['first_join'])} – ${_formatTime(s['last_leave'])} · $dur min'
                                        '${sessions > 1 ? (isFr ? ' · $sessions connexions' : ' · $sessions sessions') : ''}',
                                        style: AppTypography.caption.copyWith(color: AppColors.textMuted, fontSize: 11),
                                      ),
                                    ],
                                  ],
                                ),
                              ),
                              const SizedBox(width: 8),
                              Container(
                                padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
                                decoration: BoxDecoration(
                                  color: tone.withValues(alpha: 0.12),
                                  borderRadius: BorderRadius.circular(6),
                                ),
                                child: Text(
                                  _statusLabel(status, isFr),
                                  style: AppTypography.caption.copyWith(
                                    fontWeight: FontWeight.w700,
                                    color: tone,
                                    fontSize: 11,
                                  ),
                                ),
                              ),
                            ],
                          ),
                        );
                      },
                    ),
            ),
          ],
        ],
      ),
    );
  }

  Widget _buildMetricTile({required String label, required String value, required Color color}) {
    return Container(
      padding: const EdgeInsets.symmetric(vertical: 10, horizontal: 8),
      decoration: BoxDecoration(
        color: AppColors.pureWhite,
        borderRadius: BorderRadius.circular(10),
        border: Border.all(color: AppColors.border),
      ),
      child: Column(
        children: [
          Text(
            value,
            style: AppTypography.titleMedium.copyWith(fontWeight: FontWeight.w800, color: color),
          ),
          const SizedBox(height: 2),
          Text(
            label,
            style: AppTypography.caption.copyWith(color: AppColors.textMuted, fontSize: 10),
            maxLines: 1,
            overflow: TextOverflow.ellipsis,
          ),
        ],
      ),
    );
  }

  Widget _filterButton(String key, String label) {
    final isSel = _filter == key;
    return Material(
      color: isSel ? AppColors.frenchNavy : AppColors.pureWhite,
      borderRadius: BorderRadius.circular(8),
      child: InkWell(
        borderRadius: BorderRadius.circular(8),
        onTap: () => setState(() => _filter = key),
        child: Container(
          constraints: const BoxConstraints(minHeight: 44),
          alignment: Alignment.center,
          padding: const EdgeInsets.symmetric(horizontal: 14),
          decoration: BoxDecoration(
            borderRadius: BorderRadius.circular(8),
            border: Border.all(color: isSel ? AppColors.frenchNavy : AppColors.border),
          ),
          child: Text(
            label,
            style: AppTypography.caption.copyWith(
              fontWeight: FontWeight.w700,
              fontSize: 12,
              color: isSel ? AppColors.pureWhite : AppColors.textMuted,
            ),
          ),
        ),
      ),
    );
  }
}
