import 'package:fl_chart/fl_chart.dart';
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:intl/intl.dart';
import '../../../core/api/api_client.dart';
import '../../../core/constants/app_colors.dart';
import '../../../core/constants/app_typography.dart';
import '../../../core/localization/translations.dart';
import '../common/admin_kit.dart';
import 'exam_common.dart';

const _skills = [Skill.ce, Skill.co, Skill.ee, Skill.eo];

bool _isComprehension(Skill s) => s == Skill.ce || s == Skill.co;

/// CE / CO are percentages, EE / EO are out of 20.
String _score(Skill s, dynamic v) {
  if (v == null || (v is String && v.isEmpty)) return '—';
  final n = J.n(v);
  return _isComprehension(s) ? '${n.round()}%' : '${(n * 10).round() / 10}/20';
}

/// Everything on one 0–100 scale for comparing skills.
double? _pct(Skill s, dynamic v) {
  if (v == null || (v is String && v.isEmpty)) return null;
  final n = J.n(v).toDouble();
  return _isComprehension(s) ? n : n / 20 * 100;
}

Color _tone(double? pct) => pct == null ? AppColors.textSubtle : pct >= 70 ? AppColors.good : pct >= 50 ? AppColors.warn : AppColors.bad;

/// "12 min 5 s", and "1 h 5 min" from an hour up. Empty when unknown.
String _duration(dynamic seconds) {
  final s = J.i(seconds);
  if (s <= 0) return '';
  final h = s ~/ 3600, m = (s % 3600) ~/ 60, sec = s % 60;
  if (h > 0) return m > 0 ? '$h h $m min' : '$h h';
  if (m > 0) return sec > 0 ? '$m min $sec s' : '$m min';
  return '$sec s';
}

/// "12 Jan 2026 – 30 Jun 2026" of a batch, or nothing when it has no dates.
String _period(BuildContext context, Map<String, dynamic> batch) {
  final start = J.date(batch['start_date']);
  final end = J.date(batch['end_date']);
  if (start == null && end == null) return '';
  if (start == null || end == null) return AdminFmt.day(context, start ?? end);
  return '${AdminFmt.day(context, start)} – ${AdminFmt.day(context, end)}';
}

/// TCF results of every learner: by batch or one by one.
class ExamResultsScreen extends ConsumerStatefulWidget {
  final int? initialStudentId;
  const ExamResultsScreen({super.key, this.initialStudentId});

  @override
  ConsumerState<ExamResultsScreen> createState() => _ExamResultsScreenState();
}

class _ExamResultsScreenState extends ConsumerState<ExamResultsScreen> {
  String _tab = 'batches';
  List<Map<String, dynamic>>? _batches;
  List<Map<String, dynamic>>? _students;
  String? _error;
  String _query = '';

  @override
  void initState() {
    super.initState();
    _load();
    if (widget.initialStudentId != null) {
      WidgetsBinding.instance.addPostFrameCallback((_) {
        if (mounted) openLevel(context, StudentResultsScreen(studentId: widget.initialStudentId!));
      });
    }
  }

  Future<void> _load() async {
    final api = ref.read(apiClientProvider);
    try {
      if (_tab == 'batches') {
        final r = await api.get('/tcf-results/batches');
        if (mounted) setState(() => _batches = J.list(r.data));
      } else {
        final r = await api.get('/tcf-results/students');
        if (mounted) setState(() => _students = J.list(r.data));
      }
      if (mounted) setState(() => _error = null);
    } catch (e) {
      if (mounted) setState(() => _error = apiErrorText(context, e));
    }
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final list = _tab == 'batches' ? _batches : _students;
    final q = _query.trim().toLowerCase();
    final shown = (list ?? const <Map<String, dynamic>>[]).where((x) {
      if (q.isEmpty) return true;
      final hay = _tab == 'batches'
          ? '${J.s(x['name'])} ${J.s(x['french_level'])} ${J.s(x['teacher_first_name'])} ${J.s(x['teacher_last_name'])}'
          : '${J.name(x)} ${J.s(x['email'])} ${J.list(x['batches']).map((b) => J.s(b['name'])).join(' ')}';
      return hay.toLowerCase().contains(q);
    }).toList();
    return ExamScaffold(
      title: fr ? 'Résultats des étudiants' : 'Student results',
      subtitle: fr ? 'CE et CO en %, EE et EO sur 20' : 'CE and CO in %, EE and EO out of 20',
      skill: Skill.other,
      body: ExamBody(
        loading: list == null && _error == null,
        error: list == null ? _error : null,
        onRefresh: _load,
        empty: list != null && list.isEmpty,
        emptyState: AdminEmpty(icon: _tab == 'batches' ? Icons.groups_outlined : Icons.person_outline, title: _tab == 'batches' ? (fr ? 'Aucune promotion' : 'No batches yet') : (fr ? 'Aucun étudiant' : 'No students yet')),
        toolbar: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
          SegmentedButton<String>(
            segments: [
              ButtonSegment(value: 'batches', icon: const Icon(Icons.groups_outlined, size: 18), label: Text(fr ? 'Promotions' : 'Batches')),
              ButtonSegment(value: 'students', icon: const Icon(Icons.person_outline, size: 18), label: Text(fr ? 'Étudiants' : 'Students')),
            ],
            selected: {_tab},
            showSelectedIcon: false,
            onSelectionChanged: (v) {
              setState(() => _tab = v.first);
              if ((_tab == 'batches' ? _batches : _students) == null) _load();
            },
          ),
          const SizedBox(height: 8),
          AdminSearchField(
            hint: _tab == 'batches' ? (fr ? 'Promotion, niveau ou professeur' : 'Batch, level or teacher') : (fr ? 'Nom, e-mail ou promotion' : 'Name, email or batch'),
            onChanged: (v) => setState(() => _query = v),
          ),
        ]),
        children: [
          if (shown.isEmpty)
            AdminCard(child: AdminEmpty(icon: Icons.search_off, title: fr ? 'Aucun résultat' : 'No results'))
          else
            TreeGrid(children: [
              for (final x in shown)
                _tab == 'batches'
                    ? TreeCard(
                        leading: Pill(J.s(x['french_level']).isEmpty ? '—' : J.s(x['french_level']), color: Pill.levelColor(J.s(x['french_level']))),
                        title: J.s(x['name']),
                        subtitle: [
                          fr ? '${J.i(x['student_count'])} étudiant(s)' : '${J.i(x['student_count'])} student(s)',
                          if (J.s(x['teacher_first_name']).isNotEmpty) '${J.s(x['teacher_first_name'])} ${J.s(x['teacher_last_name'])}'.trim(),
                          if (_period(context, x).isNotEmpty) _period(context, x),
                        ].join(' · '),
                        onTap: () => openLevel(context, BatchResultsScreen(batchId: J.i(x['id']))),
                      )
                    : TreeCard(
                        leading: InitialsAvatar(J.name(x)),
                        title: J.name(x),
                        subtitle: [
                          J.s(x['email']),
                          if (J.s(x['role']) == 'candidate') (fr ? 'candidat' : 'candidate'),
                          ...J.list(x['batches']).map((b) => J.s(b['name'])),
                        ].where((s) => s.isNotEmpty).join(' · '),
                        onTap: () => openLevel(
                          context,
                          StudentResultsScreen(
                            studentId: J.i(x['id']),
                            batchNames: [for (final b in J.list(x['batches'])) if (J.s(b['name']).isNotEmpty) J.s(b['name'])],
                          ),
                        ),
                      ),
            ]),
        ],
      ),
    );
  }
}

class BatchResultsScreen extends ConsumerStatefulWidget {
  final int batchId;
  const BatchResultsScreen({super.key, required this.batchId});

  @override
  ConsumerState<BatchResultsScreen> createState() => _BatchResultsScreenState();
}

class _BatchResultsScreenState extends ConsumerState<BatchResultsScreen> {
  Map<String, dynamic>? _d;
  String? _error;

  /// 'name', a skill ('ce', 'co', 'ee', 'eo') or 'idle' (least active first).
  String _sort = 'name';

  @override
  void initState() {
    super.initState();
    _load();
  }

  Future<void> _load() async {
    try {
      final r = await ref.read(apiClientProvider).get('/tcf-results/batch/${widget.batchId}');
      if (mounted) {
        setState(() {
          _d = J.map(r.data);
          _error = null;
        });
      }
    } catch (e) {
      if (mounted) setState(() => _error = apiErrorText(context, e));
    }
  }

  static int _attempts(Map<String, dynamic> st) => _skills.fold<int>(0, (n, s) => n + J.i(J.map(st[s.name])['attemptsCount']));

  /// The most recent attempt of a student, whatever the skill.
  static DateTime? _lastActivity(Map<String, dynamic> st) {
    DateTime? last;
    for (final s in _skills) {
      final d = J.date(J.map(st[s.name])['latestAttempt']);
      if (d != null && (last == null || d.isAfter(last))) last = d;
    }
    return last;
  }

  int _compare(Map<String, dynamic> a, Map<String, dynamic> b) {
    final byName = J.name(a).toLowerCase().compareTo(J.name(b).toLowerCase());
    if (_sort == 'name') return byName;
    if (_sort == 'idle') {
      final la = _lastActivity(a), lb = _lastActivity(b);
      if (la == null || lb == null) return la == lb ? byName : (la == null ? -1 : 1);
      final c = la.compareTo(lb);
      return c != 0 ? c : byName;
    }
    final skill = _skills.firstWhere((s) => s.name == _sort, orElse: () => Skill.ce);
    final pa = _pct(skill, J.map(a[skill.name])['avgScore']) ?? -1;
    final pb = _pct(skill, J.map(b[skill.name])['avgScore']) ?? -1;
    final c = pb.compareTo(pa);
    return c != 0 ? c : byName;
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final d = _d;
    final batch = J.map(d?['batch']);
    final analytics = J.map(d?['analytics']);
    final students = J.list(d?['students'])..sort(_compare);
    final active = students.where((st) => _attempts(st) > 0).length;
    final idle = students.length - active;
    final teacher = J.name(batch, first: 'teacher_first_name', last: 'teacher_last_name');
    final period = _period(context, batch);
    return ExamScaffold(
      title: d == null ? (fr ? 'Promotion' : 'Batch') : J.s(batch['name']),
      subtitle: d == null ? null : '${J.s(batch['french_level'])} · ${students.length} ${fr ? 'étudiant(s)' : 'student(s)'}',
      skill: Skill.other,
      body: ExamBody(
        loading: d == null && _error == null,
        error: d == null ? _error : null,
        onRefresh: _load,
        empty: false,
        emptyState: const SizedBox.shrink(),
        children: [
          if (period.isNotEmpty || teacher.isNotEmpty)
            Padding(
              padding: const EdgeInsets.only(bottom: 12),
              child: Wrap(spacing: 16, runSpacing: 6, children: [
                if (period.isNotEmpty) _Fact(Icons.event_outlined, period),
                if (teacher.isNotEmpty) _Fact(Icons.co_present_outlined, fr ? 'Professeur : $teacher' : 'Teacher: $teacher'),
              ]),
            ),
          AdminGrid(minTileWidth: 150, maxColumns: 4, spacing: 10, children: [
            for (final s in _skills)
              StatTile(
                label: s.label(fr),
                value: J.i(J.map(analytics[s.name])['totalAttempts']) == 0 ? '—' : _score(s, J.map(analytics[s.name])['avgScore']),
                sub: fr ? '${J.i(J.map(analytics[s.name])['totalAttempts'])} tentative(s)' : '${J.i(J.map(analytics[s.name])['totalAttempts'])} attempt(s)',
                icon: s.icon,
                color: s.color,
              ),
          ]),
          if (students.isNotEmpty) ...[
            const SizedBox(height: 10),
            AdminCard(
              title: fr ? 'Participation' : 'Participation',
              icon: Icons.how_to_reg_outlined,
              accent: idle == 0 ? AppColors.good : AppColors.warn,
              child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
                Text(
                  fr
                      ? '$active étudiant${active > 1 ? 's' : ''} sur ${students.length} ${active > 1 ? 'ont' : 'a'} fait au moins une simulation'
                      : '$active of ${students.length} student${students.length == 1 ? '' : 's'} ${active == 1 ? 'has' : 'have'} taken at least one simulation',
                  style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink),
                ),
                const SizedBox(height: 8),
                ClipRRect(
                  borderRadius: BorderRadius.circular(4),
                  child: LinearProgressIndicator(
                    value: active / students.length,
                    minHeight: 6,
                    color: idle == 0 ? AppColors.good : AppColors.adminAccent,
                    backgroundColor: AppColors.borderSoft,
                  ),
                ),
                const SizedBox(height: 8),
                Text(
                  idle == 0
                      ? (fr ? 'Tout le monde s’est entraîné.' : 'Everyone has practised.')
                      : fr
                          ? (idle > 1 ? '$idle étudiants n’ont encore essayé aucune simulation.' : '1 étudiant n’a encore essayé aucune simulation.')
                          : (idle > 1 ? '$idle students haven’t tried any simulation.' : '1 student hasn’t tried any simulation.'),
                  style: AppTypography.caption.copyWith(color: idle == 0 ? AppColors.good : AppColors.warn, fontWeight: FontWeight.w600),
                ),
                if (idle > 0)
                  Align(
                    alignment: Alignment.centerLeft,
                    child: AdminLink(fr ? 'Voir les moins actifs' : 'See the least active', onTap: () => setState(() => _sort = 'idle')),
                  ),
              ]),
            ),
          ],
          const SizedBox(height: 14),
          AdminCard(
            title: fr ? 'Niveaux CECRL atteints' : 'CEFR levels reached',
            icon: Icons.stacked_bar_chart,
            child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
              for (final s in _skills) _LevelsRow(skill: s, stats: J.map(analytics[s.name])),
              const SizedBox(height: 6),
              Wrap(spacing: 12, runSpacing: 4, children: [
                for (final l in cefrLevels)
                  Row(mainAxisSize: MainAxisSize.min, children: [
                    Container(width: 9, height: 9, decoration: BoxDecoration(color: Pill.levelColor(l), borderRadius: BorderRadius.circular(2))),
                    const SizedBox(width: 4),
                    Text(l, style: AppTypography.caption.copyWith(color: AppColors.textMuted, fontWeight: FontWeight.w700, fontSize: 11)),
                  ]),
              ]),
              const SizedBox(height: 8),
              Text(
                fr ? 'En EO, le niveau est estimé à partir de la note sur 20.' : 'EO levels are estimated from the score out of 20.',
                style: AppTypography.caption.copyWith(color: AppColors.textMuted),
              ),
            ]),
          ),
          const SizedBox(height: 14),
          Row(children: [
            Text(fr ? 'Trier par' : 'Sort by', style: AppTypography.caption.copyWith(color: AppColors.textMuted)),
            const SizedBox(width: 8),
            Expanded(
              child: AdminFilterChips<String>(
                options: [
                  FilterOption('name', fr ? 'Nom' : 'Name'),
                  for (final s in _skills) FilterOption(s.name, s.code),
                  FilterOption('idle', fr ? 'Moins actifs' : 'Least active'),
                ],
                selected: _sort,
                onSelected: (v) => setState(() => _sort = v),
              ),
            ),
          ]),
          const SizedBox(height: 10),
          if (students.isEmpty)
            AdminCard(child: AdminEmpty(icon: Icons.person_off_outlined, title: fr ? 'Aucun étudiant dans cette promotion' : 'No students in this batch'))
          else
            AdminCard(
              padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 4),
              child: Column(children: [
                for (final (i, st) in students.indexed) ...[
                  if (i > 0) const Divider(height: 1, color: AppColors.borderSoft),
                  InkWell(
                    onTap: () => openLevel(
                      context,
                      StudentResultsScreen(studentId: J.i(st['id']), batchNames: [if (J.s(batch['name']).isNotEmpty) J.s(batch['name'])]),
                    ),
                    child: Padding(
                      padding: const EdgeInsets.symmetric(vertical: 10),
                      child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
                        Row(children: [
                          InitialsAvatar(J.name(st), size: 32),
                          const SizedBox(width: 10),
                          Expanded(
                            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                              Text(J.name(st), style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700), maxLines: 1, overflow: TextOverflow.ellipsis),
                              () {
                                final last = _lastActivity(st);
                                return Text(
                                  last == null
                                      ? (fr ? 'Aucune simulation pour l’instant' : 'No simulation yet')
                                      : (fr ? 'Dernière activité : ${AdminFmt.day(context, last)}' : 'Last activity: ${AdminFmt.day(context, last)}'),
                                  style: AppTypography.caption.copyWith(color: last == null ? AppColors.warn : AppColors.textMuted, fontSize: 11.5),
                                  maxLines: 1,
                                  overflow: TextOverflow.ellipsis,
                                );
                              }(),
                            ]),
                          ),
                          const Icon(Icons.chevron_right, color: AppColors.textSubtle),
                        ]),
                        const SizedBox(height: 8),
                        Row(children: [
                          for (final s in _skills)
                            Expanded(
                              child: _ScoreChip(skill: s, stats: J.map(st[s.name])),
                            ),
                        ]),
                      ]),
                    ),
                  ),
                ],
              ]),
            ),
          if (students.isNotEmpty)
            Padding(
              padding: const EdgeInsets.only(top: 8),
              child: Text(
                fr ? 'Pour chaque épreuve : la moyenne, le meilleur score et le nombre de tentatives.' : 'For each skill: the average, the best score and the number of attempts.',
                style: AppTypography.caption.copyWith(color: AppColors.textMuted),
              ),
            ),
        ],
      ),
    );
  }
}

/// An icon and a short fact (dates, teacher) under a screen's title.
class _Fact extends StatelessWidget {
  final IconData icon;
  final String text;
  const _Fact(this.icon, this.text);

  @override
  Widget build(BuildContext context) => Row(mainAxisSize: MainAxisSize.min, children: [
        Icon(icon, size: 15, color: AppColors.textMuted),
        const SizedBox(width: 6),
        Flexible(child: Text(text, style: AppTypography.caption.copyWith(color: AppColors.text, fontWeight: FontWeight.w600))),
      ]);
}

/// The levels reached in one skill: a stacked bar and the same in figures.
class _LevelsRow extends StatelessWidget {
  final Skill skill;
  final Map<String, dynamic> stats;
  const _LevelsRow({required this.skill, required this.stats});

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final raw = J.map(stats['levelDistribution']);
    final dist = <String, num>{for (final l in cefrLevels) if (J.n(raw[l]) > 0) l: J.n(raw[l])};
    final total = J.i(stats['totalAttempts']);
    return Padding(
      padding: const EdgeInsets.only(bottom: 12),
      child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
        Row(children: [
          Text(skill.code, style: AppTypography.caption.copyWith(fontWeight: FontWeight.w800, color: skill.color, fontSize: 12.5)),
          const SizedBox(width: 8),
          Expanded(child: Text(skill.label(fr), style: AppTypography.caption.copyWith(color: AppColors.textMuted), maxLines: 1, overflow: TextOverflow.ellipsis)),
          Text(
            fr ? '$total tentative${total > 1 ? 's' : ''}' : '$total attempt${total == 1 ? '' : 's'}',
            style: AppTypography.caption.copyWith(color: AppColors.textMuted, fontWeight: FontWeight.w600),
          ),
        ]),
        const SizedBox(height: 5),
        CefrBar(dist, height: 10),
        if (dist.isNotEmpty) ...[
          const SizedBox(height: 4),
          Text(
            [for (final e in dist.entries) '${e.key} : ${e.value.round()}'].join('  ·  '),
            style: AppTypography.caption.copyWith(color: AppColors.text, fontSize: 11.5, fontFeatures: const [FontFeature.tabularFigures()]),
          ),
        ],
      ]),
    );
  }
}

/// One skill of one student in the batch list: average, best, attempts.
class _ScoreChip extends StatelessWidget {
  final Skill skill;
  final Map<String, dynamic> stats;
  const _ScoreChip({required this.skill, required this.stats});

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final n = J.i(stats['attemptsCount']);
    final pct = n == 0 ? null : _pct(skill, stats['avgScore']);
    final best = n == 0 || stats['bestScore'] == null ? null : _score(skill, stats['bestScore']);
    return Container(
      margin: const EdgeInsets.only(right: 6),
      padding: const EdgeInsets.symmetric(vertical: 6, horizontal: 4),
      decoration: BoxDecoration(color: _tone(pct).withValues(alpha: 0.08), borderRadius: BorderRadius.circular(8)),
      child: Column(children: [
        Text('${skill.code} ×$n', style: AppTypography.caption.copyWith(fontSize: 10, fontWeight: FontWeight.w800, color: skill.color)),
        FittedBox(child: Text(n == 0 ? '—' : _score(skill, stats['avgScore']), style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w800, color: _tone(pct)))),
        FittedBox(
          fit: BoxFit.scaleDown,
          child: Text(best == null ? ' ' : (fr ? 'max $best' : 'best $best'), style: AppTypography.caption.copyWith(fontSize: 10, color: AppColors.textMuted)),
        ),
      ]),
    );
  }
}

class StudentResultsScreen extends ConsumerStatefulWidget {
  final int studentId;

  /// The student's batches, when the screen that opens this one knows them.
  final List<String> batchNames;
  const StudentResultsScreen({super.key, required this.studentId, this.batchNames = const []});

  @override
  ConsumerState<StudentResultsScreen> createState() => _StudentResultsScreenState();
}

class _StudentResultsScreenState extends ConsumerState<StudentResultsScreen> {
  Map<String, dynamic>? _d;
  String? _error;
  Skill _tab = Skill.ce;
  final Set<Skill> _hidden = {};

  @override
  void initState() {
    super.initState();
    _load();
  }

  Future<void> _load() async {
    try {
      final r = await ref.read(apiClientProvider).get('/tcf-results/student/${widget.studentId}');
      if (!mounted) return;
      final d = J.map(r.data);
      setState(() {
        _d = d;
        _error = null;
        _tab = _skills.firstWhere((s) => J.list(d[s.name]).isNotEmpty, orElse: () => Skill.ce);
      });
    } catch (e) {
      if (mounted) setState(() => _error = apiErrorText(context, e));
    }
  }

  static String _dateKey(Skill s) => s == Skill.ee ? 'submitted_at' : 'completed_at';
  static String _valueKey(Skill s) => switch (s) { Skill.ee => 'average_score', Skill.eo => 'overall_score', _ => 'score_percentage' };

  /// Who the student is: an exam candidate, and the batches when known.
  Widget? _identity(BuildContext context, Map<String, dynamic> student) {
    final fr = context.isFrench;
    final candidate = J.s(student['role']) == 'candidate';
    final fromServer = [for (final b in J.list(student['batches'])) if (J.s(b['name']).isNotEmpty) J.s(b['name'])];
    final batches = fromServer.isNotEmpty ? fromServer : widget.batchNames;
    if (!candidate && batches.isEmpty) return null;
    return Padding(
      padding: const EdgeInsets.only(bottom: 12),
      child: Wrap(spacing: 6, runSpacing: 6, children: [
        if (candidate) Pill(fr ? 'Candidat à l’examen' : 'Exam candidate', color: const Color(0xFF7C3AED), icon: Icons.workspace_premium_outlined),
        for (final b in batches) Pill(b, color: AppColors.textMuted, icon: Icons.groups_outlined),
      ]),
    );
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final d = _d;
    final student = J.map(d?['student']);
    final identity = d == null ? null : _identity(context, student);
    return ExamScaffold(
      title: d == null ? (fr ? 'Étudiant' : 'Student') : J.name(student),
      subtitle: d == null ? null : J.s(student['email']),
      skill: Skill.other,
      body: ExamBody(
        loading: d == null && _error == null,
        error: d == null ? _error : null,
        onRefresh: _load,
        empty: d != null && _skills.every((s) => J.list(d[s.name]).isEmpty),
        emptyState: Column(children: [
          ?identity,
          AdminEmpty(icon: Icons.assignment_outlined, title: fr ? 'Aucun examen passé' : 'No exam taken yet'),
        ]),
        children: d == null ? const [] : [?identity, ..._content(context, d)],
      ),
    );
  }

  List<Widget> _content(BuildContext context, Map<String, dynamic> d) {
    final fr = context.isFrench;
    final points = <Skill, List<FlSpot>>{};
    final times = <double>[];
    for (final s in _skills) {
      for (final a in J.list(d[s.name])) {
        final t = J.date(a[_dateKey(s)]);
        final p = _pct(s, a[_valueKey(s)]);
        if (t == null || p == null) continue;
        times.add(t.millisecondsSinceEpoch.toDouble());
        (points[s] ??= []).add(FlSpot(t.millisecondsSinceEpoch.toDouble(), p.clamp(0, 100)));
      }
    }
    for (final l in points.values) {
      l.sort((a, b) => a.x.compareTo(b.x));
    }
    final attempts = J.list(d[_tab.name]);
    final lang = fr ? 'fr_FR' : 'en_US';
    return [
      AdminGrid(minTileWidth: 150, maxColumns: 4, spacing: 10, children: [
        for (final s in _skills)
          _SkillTile(
            skill: s,
            attempts: J.list(d[s.name]),
            dateKey: _dateKey(s),
            valueKey: _valueKey(s),
            selected: _tab == s,
            onTap: J.list(d[s.name]).isEmpty ? null : () => setState(() => _tab = s),
          ),
      ]),
      if (times.isNotEmpty) ...[
        const SizedBox(height: 14),
        AdminCard(
          title: fr ? 'Progression (en %)' : 'Progress (as %)',
          icon: Icons.show_chart,
          child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
            Wrap(spacing: 6, children: [
              for (final s in _skills)
                if (points[s] != null)
                  FilterChip(
                    label: Text('${s.code} · ${points[s]!.length}'),
                    selected: !_hidden.contains(s),
                    selectedColor: s.color.withValues(alpha: 0.15),
                    checkmarkColor: s.color,
                    onSelected: (on) => setState(() => on ? _hidden.remove(s) : _hidden.add(s)),
                  ),
            ]),
            const SizedBox(height: 10),
            SizedBox(
              height: 200,
              child: LineChart(LineChartData(
                minY: 0,
                maxY: 100,
                // A single attempt sits in the middle of a two-day window.
                minX: times.reduce((a, b) => a < b ? a : b) - (times.toSet().length == 1 ? 86400000 : 0),
                maxX: times.reduce((a, b) => a > b ? a : b) + (times.toSet().length == 1 ? 86400000 : 0),
                borderData: FlBorderData(show: false),
                gridData: FlGridData(
                  drawVerticalLine: false,
                  horizontalInterval: 10,
                  checkToShowHorizontalLine: (v) => v == 0 || v == 50 || v == 70 || v == 100,
                  getDrawingHorizontalLine: (v) => FlLine(color: v == 50 || v == 70 ? AppColors.warn.withValues(alpha: 0.4) : AppColors.borderSoft, dashArray: v == 50 || v == 70 ? [4, 4] : null, strokeWidth: 1),
                ),
                titlesData: FlTitlesData(
                  topTitles: const AxisTitles(sideTitles: SideTitles(showTitles: false)),
                  rightTitles: const AxisTitles(sideTitles: SideTitles(showTitles: false)),
                  leftTitles: AxisTitles(sideTitles: SideTitles(showTitles: true, reservedSize: 30, interval: 50, getTitlesWidget: (v, _) => Text('${v.round()}', style: AppTypography.caption.copyWith(fontSize: 10, color: AppColors.textSubtle)))),
                  bottomTitles: AxisTitles(
                    sideTitles: SideTitles(
                      showTitles: true,
                      reservedSize: 22,
                      interval: ((times.reduce((a, b) => a > b ? a : b) - times.reduce((a, b) => a < b ? a : b)) / 2).clamp(86400000, double.infinity),
                      getTitlesWidget: (v, meta) => v == meta.min || v == meta.max || (v - (meta.min + meta.max) / 2).abs() < 1
                          ? Text(DateFormat('d MMM', lang).format(DateTime.fromMillisecondsSinceEpoch(v.round())), style: AppTypography.caption.copyWith(fontSize: 10, color: AppColors.textSubtle))
                          : const SizedBox.shrink(),
                    ),
                  ),
                ),
                lineBarsData: [
                  for (final s in _skills)
                    if (points[s] != null && !_hidden.contains(s))
                      LineChartBarData(spots: points[s]!, color: s.color, barWidth: 2.5, dotData: const FlDotData(show: true)),
                ],
              )),
            ),
            if (times.length == 1)
              Padding(
                padding: const EdgeInsets.only(top: 8),
                child: Text(
                  fr ? 'Une seule tentative pour l’instant : la courbe se dessinera avec les suivantes.' : 'Only one attempt so far: the curve will appear with the next ones.',
                  style: AppTypography.caption.copyWith(color: AppColors.textMuted),
                ),
              ),
          ]),
        ),
      ],
      const SizedBox(height: 14),
      AdminFilterChips<Skill>(
        options: [for (final s in _skills) FilterOption(s, s.code, count: J.list(d[s.name]).length)],
        selected: _tab,
        onSelected: (v) => setState(() => _tab = v),
      ),
      const SizedBox(height: 10),
      if (attempts.isEmpty)
        AdminCard(child: AdminEmpty(icon: Icons.hourglass_empty, title: fr ? 'Aucune tentative en ${_tab.code}' : 'No ${_tab.code} attempt yet'))
      else
        AdminCard(
          padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 4),
          child: Column(children: [
            for (final (i, a) in attempts.indexed) ...[
              if (i > 0) const Divider(height: 1, color: AppColors.borderSoft),
              _AttemptRow(skill: _tab, a: a),
            ],
          ]),
        ),
    ];
  }
}

/// One skill of a student: the best score, the level of the latest attempt,
/// how the latest attempt moved against the one before, and the figures.
class _SkillTile extends StatelessWidget {
  final Skill skill;

  /// Newest first, as the server sends them.
  final List<Map<String, dynamic>> attempts;
  final String dateKey;
  final String valueKey;
  final bool selected;
  final VoidCallback? onTap;
  const _SkillTile({required this.skill, required this.attempts, required this.dateKey, required this.valueKey, required this.selected, this.onTap});

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final scored = [for (final a in attempts) if (a[valueKey] != null && J.s(a[valueKey]).isNotEmpty) a];
    final values = [for (final a in scored) J.n(a[valueKey])];
    final best = values.isEmpty ? null : values.reduce((a, b) => a > b ? a : b);
    final avg = values.isEmpty ? null : values.reduce((a, b) => a + b) / values.length;
    final latest = attempts.isEmpty ? null : attempts.first;
    final level = latest == null ? '' : switch (skill) { Skill.ee => J.s(latest['overall_level']), Skill.eo => '', _ => J.s(latest['cefr_level']) };
    final last = latest == null ? null : J.date(latest[dateKey]);

    // The latest attempt against the one before it.
    num? move;
    if (values.length >= 2) {
      final diff = values[0] - values[1];
      if (diff.abs() >= (_isComprehension(skill) ? 1 : 0.1)) move = _isComprehension(skill) ? diff.round() : (diff * 10).round() / 10;
    }
    final moveColor = move == null ? AppColors.textMuted : (move > 0 ? AppColors.good : AppColors.bad);
    final moveText = move == null ? '' : '${move > 0 ? '+' : '−'}${move.abs()} ${move.abs() > 1 ? 'pts' : 'pt'}';

    final n = attempts.length;
    final String sub;
    if (n == 0) {
      sub = fr ? 'Aucune tentative' : 'No attempt yet';
    } else if (n == 1) {
      sub = fr ? '1 tentative, le ${AdminFmt.dayShort(context, last)}' : '1 attempt, ${AdminFmt.dayShort(context, last)}';
    } else {
      sub = fr
          ? 'Meilleur score sur $n tentatives · moyenne ${_score(skill, avg)} · dernière le ${AdminFmt.dayShort(context, last)}'
          : 'Best of $n · average ${_score(skill, avg)} · last ${AdminFmt.dayShort(context, last)}';
    }

    return Semantics(
      button: onTap != null,
      selected: selected,
      child: Material(
        color: AppColors.pureWhite,
        borderRadius: BorderRadius.circular(12),
        child: InkWell(
          onTap: onTap,
          borderRadius: BorderRadius.circular(12),
          child: Container(
            padding: const EdgeInsets.fromLTRB(14, 12, 12, 12),
            decoration: BoxDecoration(
              borderRadius: BorderRadius.circular(12),
              border: Border.all(color: selected && n > 0 ? skill.color : AppColors.border, width: selected && n > 0 ? 1.4 : 1),
            ),
            child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Expanded(
                  child: Text(
                    skill.label(fr),
                    style: AppTypography.caption.copyWith(color: AppColors.textMuted, fontWeight: FontWeight.w600, height: 1.25),
                    maxLines: 2,
                    overflow: TextOverflow.ellipsis,
                  ),
                ),
                const SizedBox(width: 6),
                Icon(skill.icon, size: 18, color: skill.color),
              ]),
              const SizedBox(height: 8),
              Row(children: [
                Flexible(
                  child: FittedBox(
                    fit: BoxFit.scaleDown,
                    alignment: Alignment.centerLeft,
                    child: Text(
                      best == null ? '—' : _score(skill, best),
                      style: AppTypography.headlineMedium.copyWith(color: AppColors.ink, fontWeight: FontWeight.w800, height: 1.1, fontFeatures: const [FontFeature.tabularFigures()]),
                    ),
                  ),
                ),
                if (level.isNotEmpty) ...[const SizedBox(width: 8), Pill.level(level)],
              ]),
              if (move != null) ...[
                const SizedBox(height: 4),
                Row(children: [
                  Icon(move > 0 ? Icons.arrow_upward : Icons.arrow_downward, size: 13, color: moveColor),
                  const SizedBox(width: 3),
                  Flexible(
                    child: Text(
                      fr ? '$moveText à la dernière tentative' : '$moveText on the last attempt',
                      style: AppTypography.caption.copyWith(color: moveColor, fontWeight: FontWeight.w700, fontSize: 11.5, height: 1.25),
                    ),
                  ),
                ]),
              ],
              const SizedBox(height: 4),
              Text(sub, style: AppTypography.caption.copyWith(color: AppColors.textMuted, height: 1.3), maxLines: 4, overflow: TextOverflow.ellipsis),
            ]),
          ),
        ),
      ),
    );
  }
}

class _AttemptRow extends StatelessWidget {
  final Skill skill;
  final Map<String, dynamic> a;
  const _AttemptRow({required this.skill, required this.a});

  /// "T1 12/20 (B1)": a task's score, with its level when the server has one.
  String _task(int n, String scoreKey, [String? levelKey]) {
    final level = levelKey == null ? '' : J.s(a[levelKey]);
    return 'T$n ${_score(skill, a[scoreKey])}${level.isEmpty ? '' : ' ($level)'}';
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final session = J.s(a['month_name']).isEmpty ? '' : '${J.s(a['month_name'])}${J.i(a['year']) > 0 ? ' ${J.i(a['year'])}' : ''}';
    final (title, at, value, seconds, detail) = switch (skill) {
      Skill.ee => (
          J.s(a['combinaison_name']).isEmpty ? 'Combinaison' : J.s(a['combinaison_name']),
          J.date(a['submitted_at']),
          a['average_score'],
          a['time_used_seconds'],
          [for (var n = 1; n <= 3; n++) _task(n, 'task${n}_score', 'task${n}_level')].join(' · '),
        ),
      Skill.eo => (
          J.s(a['partie_name']).isEmpty ? (fr ? 'Entraînement libre' : 'Free practice') : J.s(a['partie_name']),
          J.date(a['completed_at']),
          a['overall_score'],
          a['duration_seconds'],
          [for (var n = 1; n <= 3; n++) _task(n, 'tache${n}_score')].join(' · '),
        ),
      _ => (
          J.s(a['series_name']),
          J.date(a['completed_at']),
          a['score_percentage'],
          a['time_spent_seconds'],
          fr
              ? '${J.i(a['correct_count'])}/${J.i(a['total_questions'])} bonnes · ${J.n(a['earned_points'])}/${J.n(a['total_points'])} pts'
              : '${J.i(a['correct_count'])}/${J.i(a['total_questions'])} correct · ${J.n(a['earned_points'])}/${J.n(a['total_points'])} pts',
        ),
    };
    final level = J.s(a['cefr_level']).isNotEmpty ? J.s(a['cefr_level']) : J.s(a['overall_level']);
    final time = _duration(seconds);
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 10),
      child: Row(children: [
        Expanded(
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Text(
              !_isComprehension(skill) && session.isNotEmpty ? '$title · $session' : title,
              style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700),
              maxLines: 2,
              overflow: TextOverflow.ellipsis,
            ),
            Text(
              [AdminFmt.dateTime(context, at), if (time.isNotEmpty) (fr ? 'durée $time' : 'took $time')].join(' · '),
              style: AppTypography.caption.copyWith(color: AppColors.textMuted),
            ),
            Text(detail, style: AppTypography.caption.copyWith(color: AppColors.text, fontSize: 11.5)),
          ]),
        ),
        const SizedBox(width: 8),
        Column(crossAxisAlignment: CrossAxisAlignment.end, children: [
          Text(_score(skill, value), style: AppTypography.titleSmall.copyWith(fontWeight: FontWeight.w800, color: _tone(_pct(skill, value)))),
          if (level.isNotEmpty) Pill(level, color: Pill.levelColor(level)),
        ]),
      ]),
    );
  }
}
