import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../../core/api/api_client.dart';
import '../../../../core/auth/auth_notifier.dart';
import '../../../../core/constants/app_colors.dart';
import '../../../../core/constants/app_typography.dart';
import '../../../../core/localization/translations.dart';
import '../../../admin/batches/batch_utils.dart';
import '../../../admin/common/admin_export.dart';
import '../../../admin/common/admin_kit.dart';
import 'batch_insights_model.dart';
import 'batch_insights_parts.dart';
import 'batch_insights_sessions.dart';
import 'batch_insights_students.dart';

/// How a batch is doing, for its teacher and for the administrators: quiz
/// results (Performance), each student's report (Students) and the planned
/// classes (Sessions). Same figures as the website (see the model).
class BatchInsightsScreen extends ConsumerStatefulWidget {
  final Map<String, dynamic> batch;

  const BatchInsightsScreen({super.key, required this.batch});

  @override
  ConsumerState<BatchInsightsScreen> createState() => _BatchInsightsScreenState();
}

class _BatchInsightsScreenState extends ConsumerState<BatchInsightsScreen> {
  bool _loading = true;
  String? _error;
  late Map<String, dynamic> _batch = Map<String, dynamic>.from(widget.batch);
  List<Map<String, dynamic>> _quizzes = [];
  List<Map<String, dynamic>> _students = [];
  List<Map<String, dynamic>>? _sessions;
  bool _sessionsFailed = false;

  InsightsFilters _filters = const InsightsFilters();
  late InsightsView _view = InsightsView.compute(const [], const [], _filters);
  late InsightsView _whole = _view;

  String _tab = 'performance';
  String _quizSort = 'order';
  bool _showAll = false;

  dynamic get _id => widget.batch['id'];

  @override
  void initState() {
    super.initState();
    _load();
  }

  void _recompute() {
    _view = InsightsView.compute(_quizzes, _students, _filters);
    _whole = _filters.isDefault ? _view : InsightsView.compute(_quizzes, _students, const InsightsFilters());
  }

  Future<void> _load() async {
    setState(() {
      _loading = _quizzes.isEmpty && _students.isEmpty;
      _error = null;
    });
    _loadSessions();
    try {
      final res = await ref.read(apiClientProvider).get('/batches/$_id/insights');
      final data = J.map(res.data);
      if (!mounted) return;
      setState(() {
        _batch = {...widget.batch, ...J.map(data['batch'])};
        _quizzes = J.list(data['quizzes']);
        _students = J.list(data['students']);
        _recompute();
        _loading = false;
      });
    } catch (e) {
      if (!mounted) return;
      setState(() {
        _error = apiErrorText(context, e);
        _loading = false;
      });
    }
  }

  Future<void> _loadSessions() async {
    try {
      final res = await ref.read(apiClientProvider).get('/schedules/batch/$_id');
      if (!mounted) return;
      setState(() {
        _sessions = J.list(res.data, ['schedules']);
        _sessionsFailed = false;
      });
    } catch (_) {
      if (!mounted) return;
      setState(() {
        _sessions = const [];
        _sessionsFailed = true;
      });
    }
  }

  Future<void> _openFilters() async {
    final next = await showAdminPanel<InsightsFilters>(
      context,
      builder: (_) => InsightsFiltersPanel(filters: _filters, students: _students, quizzes: _quizzes),
    );
    if (next == null || !mounted) return;
    setState(() {
      _filters = next;
      _recompute();
    });
  }

  Future<void> _export() async {
    final fr = context.isFrench;
    await saveAdminCsv(
      context,
      fileName: '${adminFileSlug(J.s(_batch['name']), fallback: 'batch')}-gradebook-${adminFileDay()}.csv',
      rows: _whole.gradebookRows(fr: fr),
      quoteAll: true,
      emptyMessage: fr ? 'Aucun étudiant à exporter.' : 'There are no students to export.',
    );
  }

  void _openStudent(int id, Color accent) => showStudentReport(context, view: _whole, studentId: id, accent: accent);

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final isAdmin = ref.watch(authNotifierProvider).user?.role == 'admin';
    final accent = isAdmin ? AppColors.adminAccent : AppColors.teacherAccent;

    return Scaffold(
      backgroundColor: AppColors.frenchPaper,
      appBar: AppBar(
        title: Text(
          fr ? 'Résultats de la promotion' : 'Batch insights',
          style: AppTypography.titleMedium.copyWith(color: AppColors.ink, fontWeight: FontWeight.w700),
        ),
        backgroundColor: AppColors.pureWhite,
        elevation: 0.5,
        leading: IconButton(
          icon: const Icon(Icons.arrow_back, color: AppColors.frenchNavy),
          tooltip: fr ? 'Retour' : 'Back',
          onPressed: () => Navigator.pop(context),
        ),
        actions: [
          IconButton(
            icon: const Icon(Icons.download_outlined, color: AppColors.frenchNavy),
            tooltip: fr ? 'Exporter le carnet de notes (CSV)' : 'Export the gradebook (CSV)',
            onPressed: _loading || _error != null || _quizzes.isEmpty ? null : _export,
          ),
          IconButton(
            icon: const Icon(Icons.refresh, color: AppColors.frenchNavy),
            tooltip: fr ? 'Actualiser' : 'Refresh',
            onPressed: _load,
          ),
        ],
      ),
      body: _loading
          ? const AdminLoading()
          : _error != null
              ? AdminError(message: _error!, onRetry: _load)
              : AdminPage(
                  onRefresh: _load,
                  children: [
                    _header(fr, accent),
                    const SizedBox(height: 12),
                    AdminFilterChips<String>(
                      options: [
                        FilterOption('performance', fr ? 'Résultats' : 'Performance'),
                        FilterOption('students', fr ? 'Étudiants' : 'Students', count: _students.length),
                        FilterOption('sessions', fr ? 'Séances' : 'Sessions', count: _sessions?.length),
                      ],
                      selected: _tab,
                      onSelected: (v) => setState(() => _tab = v),
                    ),
                    const SizedBox(height: 14),
                    if (_tab == 'performance') ..._performance(fr, accent),
                    if (_tab == 'students') InsightsStudentsTab(view: _whole, accent: accent),
                    if (_tab == 'sessions')
                      InsightsSessionsTab(
                        sessions: _sessions,
                        failed: _sessionsFailed,
                        accent: accent,
                        onRetry: () {
                          setState(() => _sessions = null);
                          _loadSessions();
                        },
                      ),
                  ],
                ),
    );
  }

  // ── The batch ────────────────────────────────────────────────────────

  Widget _header(bool fr, Color accent) {
    final b = _batch;
    final level = J.s(b['french_level']);
    final status = BatchX.status(b);
    final progress = BatchX.progress(b);
    final teacher = BatchX.teacher(b);
    final students = _students.length, quizzes = _quizzes.length;
    final statusText = status == 'running'
        ? (fr ? '${(progress * 100).round()}\u00A0% du parcours' : '${(progress * 100).round()}% through')
        : status == 'upcoming'
            ? (fr ? 'Commence le ${AdminFmt.dayShort(context, J.date(b['start_date']))}' : 'Starts ${AdminFmt.dayShort(context, J.date(b['start_date']))}')
            : (fr ? 'Terminée' : 'Finished');
    final meta = AppTypography.caption.copyWith(color: AppColors.textMuted);
    return AdminCard(
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              if (level.isNotEmpty) ...[Pill.level(level), const SizedBox(width: 8)],
              Expanded(
                child: Text(
                  level.isEmpty ? '' : BatchX.levelHint(level.toUpperCase(), fr),
                  style: meta.copyWith(fontWeight: FontWeight.w700),
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                ),
              ),
              Pill(BatchX.statusLabel(status, fr), color: BatchX.statusColor(status)),
            ],
          ),
          const SizedBox(height: 8),
          Text(J.s(b['name']), style: AppTypography.titleLarge.copyWith(fontWeight: FontWeight.w800, color: AppColors.ink)),
          const SizedBox(height: 6),
          Wrap(
            spacing: 14,
            runSpacing: 4,
            children: [
              if (teacher.isNotEmpty) _meta(Icons.co_present_outlined, teacher, meta),
              if (J.date(b['start_date']) != null)
                _meta(Icons.date_range_outlined, '${AdminFmt.day(context, J.date(b['start_date']))} – ${AdminFmt.day(context, J.date(b['end_date']))}', meta),
              _meta(
                Icons.groups_outlined,
                fr
                    ? '$students étudiant${students > 1 ? 's' : ''} · $quizzes quiz'
                    : '$students ${students == 1 ? 'student' : 'students'} · $quizzes ${quizzes == 1 ? 'quiz' : 'quizzes'}',
                meta,
              ),
            ],
          ),
          const SizedBox(height: 10),
          Row(
            children: [
              if (status != 'upcoming') ...[
                Expanded(child: InsightsBar(value: progress * 100, color: BatchX.statusColor(status), height: 6)),
                const SizedBox(width: 10),
              ],
              Text(statusText, style: meta.copyWith(fontWeight: FontWeight.w700)),
            ],
          ),
        ],
      ),
    );
  }

  Widget _meta(IconData icon, String text, TextStyle style) => Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Icon(icon, size: 14, color: AppColors.textSubtle),
          const SizedBox(width: 5),
          Flexible(child: Text(text, style: style, maxLines: 1, overflow: TextOverflow.ellipsis)),
        ],
      );

  // ── Performance ──────────────────────────────────────────────────────

  List<Widget> _performance(bool fr, Color accent) {
    final view = _view;
    final pass = view.pass;
    final active = _filters.activeCount;

    final filterBar = Row(
      children: [
        AdminButton(
          active == 0 ? (fr ? 'Filtres' : 'Filters') : (fr ? 'Filtres ($active)' : 'Filters ($active)'),
          icon: Icons.tune,
          primary: false,
          onPressed: _openFilters,
        ),
        const SizedBox(width: 10),
        Expanded(
          child: Text(
            fr ? 'Seuil de réussite $pass\u00A0%' : 'Pass mark $pass%',
            style: AppTypography.caption.copyWith(color: AppColors.textMuted, fontWeight: FontWeight.w600),
            maxLines: 1,
            overflow: TextOverflow.ellipsis,
          ),
        ),
        if (!_filters.isDefault)
          TextButton(
            onPressed: () => setState(() {
              _filters = const InsightsFilters();
              _recompute();
            }),
            child: Text(fr ? 'Réinitialiser' : 'Reset'),
          ),
      ],
    );

    if (_quizzes.isEmpty) {
      return [
        AdminCard(
          child: AdminEmpty(
            icon: Icons.insights_outlined,
            title: fr ? 'Pas encore de résultats' : 'No insights available',
            message: fr ? 'Cette promotion n’a pas encore de quiz.' : 'This batch has no quiz data yet.',
          ),
        ),
      ];
    }

    final quizzes = [...view.quizStats];
    if (_quizSort == 'score') quizzes.sort((a, b) => (a.avg ?? 999).compareTo(b.avg ?? 999));
    if (_quizSort == 'completion') quizzes.sort((a, b) => a.completion.compareTo(b.completion));
    final board = _showAll ? view.ranked : view.ranked.take(8).toList();
    final maxBand = view.bandCounts.fold<int>(1, (m, c) => c > m ? c : m);
    const bandColors = [AppColors.good, Color(0xFF2563EB), AppColors.warn, Color(0xFFEA580C), AppColors.bad];

    return [
      filterBar,
      const SizedBox(height: 12),
      AdminGrid(
        minTileWidth: 150,
        maxColumns: 4,
        spacing: 10,
        children: [
          StatTile(
            label: fr ? 'Moyenne de la classe' : 'Class average',
            value: fmtPct(view.avg),
            sub: view.avg == null ? null : (fr ? 'Note ${gradeFromPercent(view.avg!)}' : 'Grade ${gradeFromPercent(view.avg!)}'),
            icon: Icons.school_outlined,
            color: accent,
          ),
          StatTile(
            label: fr ? 'Quiz rendus' : 'Completion',
            value: fmtPct(view.completion),
            sub: fr ? '${view.submitted} rendus sur ${view.expected}' : '${view.submitted} of ${view.expected} submissions',
            icon: Icons.task_alt,
            color: const Color(0xFF0891B2),
          ),
          StatTile(
            label: fr ? 'Taux de réussite' : 'Pass rate',
            value: fmtPct(view.passRate),
            sub: fr ? '${view.passedCount} sur ${view.scoredCount} à $pass\u00A0% ou plus' : '${view.passedCount} of ${view.scoredCount} at $pass% or more',
            icon: Icons.verified_outlined,
            color: AppColors.good,
          ),
          StatTile(
            label: fr ? 'À accompagner' : 'Need support',
            value: '${view.atRisk.length}',
            sub: fr ? 'Sous $pass\u00A0% ou en retard' : 'Below $pass% or behind',
            icon: Icons.support_outlined,
            color: view.atRisk.isEmpty ? AppColors.textMuted : AppColors.bad,
          ),
        ],
      ),
      const SizedBox(height: 14),

      // What stands out
      AdminCard(
        title: fr ? 'À retenir' : 'Key takeaways',
        icon: Icons.lightbulb_outline,
        accent: accent,
        child: view.takeaways.isEmpty
            ? Text(fr ? 'Rien à signaler pour le moment.' : 'Nothing to report for now.', style: AppTypography.bodySmall.copyWith(color: AppColors.textMuted))
            : Column(
                children: [
                  for (var i = 0; i < view.takeaways.length; i++) ...[
                    if (i > 0) const SizedBox(height: 12),
                    Row(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Icon(takeawayIcon(view.takeaways[i].tone), size: 18, color: takeawayColor(view.takeaways[i].tone)),
                        const SizedBox(width: 10),
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(view.takeaways[i].title(fr), style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w800, color: AppColors.ink)),
                              const SizedBox(height: 2),
                              Text(view.takeaways[i].text(fr), style: AppTypography.caption.copyWith(color: AppColors.textMuted, height: 1.4)),
                            ],
                          ),
                        ),
                      ],
                    ),
                  ],
                ],
              ),
      ),
      const SizedBox(height: 14),

      // Grades
      AdminCard(
        title: fr ? 'Répartition des notes' : 'Grade distribution',
        icon: Icons.bar_chart,
        accent: accent,
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            for (var i = 0; i < kGradeBands.length; i++)
              Padding(
                padding: const EdgeInsets.symmetric(vertical: 5),
                child: Row(
                  children: [
                    SizedBox(width: 18, child: Text(kGradeBands[i].label, style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w800, color: bandColors[i]))),
                    SizedBox(width: 56, child: Text(kGradeBands[i].range, style: AppTypography.caption.copyWith(color: AppColors.textMuted, fontSize: 11))),
                    Expanded(child: InsightsBar(value: view.bandCounts[i] / maxBand * 100, color: bandColors[i])),
                    SizedBox(
                      width: 34,
                      child: Text('${view.bandCounts[i]}', textAlign: TextAlign.right, style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w800, color: AppColors.ink)),
                    ),
                  ],
                ),
              ),
            const SizedBox(height: 6),
            Text(
              view.scoredCount == 0
                  ? (fr ? 'Aucun quiz noté pour le moment.' : 'No scored quiz yet.')
                  : (fr
                      ? '${view.passedCount} résultat${view.passedCount > 1 ? 's' : ''} sur ${view.scoredCount} à $pass\u00A0% ou plus.'
                      : '${view.passedCount} of ${view.scoredCount} results at $pass% or more.'),
              style: AppTypography.caption.copyWith(color: AppColors.textMuted),
            ),
          ],
        ),
      ),
      const SizedBox(height: 14),

      // Quiz by quiz
      AdminCard(
        title: fr ? 'Résultats par quiz' : 'Quiz performance',
        icon: Icons.fact_check_outlined,
        accent: accent,
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            AdminFilterChips<String>(
              options: [
                FilterOption('order', fr ? 'Dans l’ordre' : 'In order'),
                FilterOption('score', fr ? 'Moyenne la plus basse' : 'Lowest score'),
                FilterOption('completion', fr ? 'Les moins rendus' : 'Lowest completion'),
              ],
              selected: _quizSort,
              onSelected: (v) => setState(() => _quizSort = v),
            ),
            const SizedBox(height: 6),
            for (var i = 0; i < quizzes.length; i++) ...[
              if (i > 0) const Divider(height: 1, color: AppColors.borderSoft),
              _quizRow(quizzes[i], pass, fr, accent),
            ],
            const SizedBox(height: 8),
            Text(
              fr
                  ? 'Bande claire = de la note la plus basse à la plus haute · point = moyenne · trait = seuil de réussite ($pass\u00A0%).'
                  : 'Light band = lowest to highest score · dot = average · line = pass mark ($pass%).',
              style: AppTypography.caption.copyWith(color: AppColors.textMuted, fontSize: 11, height: 1.4),
            ),
          ],
        ),
      ),
      const SizedBox(height: 14),

      // Submissions over time
      AdminCard(
        title: fr ? 'Rendus au fil du temps' : 'Submissions over time',
        icon: Icons.show_chart,
        accent: accent,
        child: view.timeline.isEmpty
            ? Text(fr ? 'Aucun rendu dans cette vue.' : 'No submissions in this view.', style: AppTypography.bodySmall.copyWith(color: AppColors.textMuted))
            : Column(
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  Text.rich(
                    TextSpan(children: [
                      TextSpan(text: '${view.submitted} ', style: AppTypography.titleMedium.copyWith(fontWeight: FontWeight.w800, color: AppColors.ink)),
                      TextSpan(
                        text: fr ? 'sur ${view.expected} attendus · pointillés = tout le monde a rendu' : 'of ${view.expected} expected · dashed line = everyone done',
                        style: AppTypography.caption.copyWith(color: AppColors.textMuted),
                      ),
                    ]),
                  ),
                  const SizedBox(height: 10),
                  SubmissionsChart(points: view.timeline, expected: view.expected, color: accent),
                ],
              ),
      ),
      const SizedBox(height: 14),

      // Leaderboard
      AdminCard(
        title: fr ? 'Classement' : 'Leaderboard',
        icon: Icons.emoji_events_outlined,
        accent: accent,
        action: view.ranked.length > 8
            ? AdminLink(
                _showAll ? (fr ? 'Les 8 premiers' : 'Show top 8') : (fr ? 'Voir les ${view.ranked.length}' : 'Show all ${view.ranked.length}'),
                onTap: () => setState(() => _showAll = !_showAll),
              )
            : null,
        padding: const EdgeInsets.symmetric(vertical: 4),
        child: board.isEmpty
            ? Padding(
                padding: const EdgeInsets.all(16),
                child: Text(fr ? 'Aucun étudiant noté pour le moment.' : 'No graded students yet.', style: AppTypography.bodySmall.copyWith(color: AppColors.textMuted)),
              )
            : Column(
                children: [
                  for (var i = 0; i < board.length; i++) ...[
                    if (i > 0) const Divider(height: 1, color: AppColors.borderSoft),
                    InsightsStudentRow(student: board[i], pass: pass, showRank: true, onTap: () => _openStudent(board[i].id, accent)),
                  ],
                ],
              ),
      ),
      const SizedBox(height: 14),

      // Gradebook
      AdminCard(
        title: fr ? 'Carnet de notes' : 'Gradebook',
        icon: Icons.grid_on_outlined,
        accent: accent,
        child: view.studentStats.isEmpty
            ? Text(fr ? 'Aucun étudiant dans cette vue.' : 'No students in this view.', style: AppTypography.bodySmall.copyWith(color: AppColors.textMuted))
            : GradebookGrid(view: view, onStudent: (id) => _openStudent(id, accent)),
      ),
    ];
  }

  Widget _quizRow(QuizStat q, int pass, bool fr, Color accent) {
    final tone = insightsToneColor(toneOf(q.avg, pass));
    final label = AppTypography.caption.copyWith(color: AppColors.textMuted, fontSize: 11.5);
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 10),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text('#${q.order}', style: AppTypography.caption.copyWith(fontWeight: FontWeight.w800, color: AppColors.textMuted)),
              const SizedBox(width: 8),
              Expanded(child: Text(q.title, style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink))),
              const SizedBox(width: 8),
              Pill(
                q.passRate == null ? '—' : (fr ? '${q.passRate!.round()}\u00A0% de réussite' : '${q.passRate!.round()}% passed'),
                color: q.passRate == null ? AppColors.textMuted : (q.passRate! >= 70 ? AppColors.good : q.passRate! >= 50 ? AppColors.warn : AppColors.bad),
              ),
            ],
          ),
          const SizedBox(height: 8),
          Row(
            children: [
              SizedBox(width: 104, child: Text(fr ? 'Rendus ${q.submitted}/${q.expected}' : 'Done ${q.submitted}/${q.expected}', style: label)),
              Expanded(child: InsightsBar(value: q.completion, color: q.completion < 50 ? AppColors.bad : accent, height: 6)),
            ],
          ),
          const SizedBox(height: 4),
          Row(
            children: [
              SizedBox(
                width: 104,
                child: Text.rich(
                  TextSpan(children: [
                    TextSpan(text: fr ? 'Moyenne ' : 'Average ', style: label),
                    TextSpan(text: fmtPct(q.avg), style: label.copyWith(fontWeight: FontWeight.w800, color: tone)),
                  ]),
                ),
              ),
              Expanded(
                child: InsightsBar(
                  value: q.avg,
                  color: tone,
                  bandFrom: q.min ?? q.avg,
                  bandTo: q.max ?? q.avg,
                  marker: pass.toDouble(),
                  markerColor: AppColors.textSubtle,
                  height: 6,
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }
}
