// Batch insights: one calculation shared by the Performance and Students
// tabs and by the gradebook export. Same rules as the website
// (frontend/src/components/Insights/insightsModel.ts and utils/grading.ts),
// so a batch shows the same figures on the phone and on the web.

/// The mark from which a quiz counts as passed, unless the viewer picks another.
const int kInsightsPassMark = 50;
const List<int> kInsightsPassOptions = [40, 50, 60, 70, 75, 80];

/// Letter for a percentage (one scale for the whole platform).
String gradeFromPercent(double p) {
  if (p >= 95) return 'A+';
  if (p >= 90) return 'A';
  if (p >= 85) return 'A-';
  if (p >= 80) return 'B+';
  if (p >= 75) return 'B';
  if (p >= 70) return 'B-';
  if (p >= 65) return 'C+';
  if (p >= 60) return 'C';
  if (p >= 55) return 'D+';
  if (p >= 50) return 'D';
  return 'F';
}

/// Letter bands, highest first. [min] is inclusive.
class GradeBand {
  final String label;
  final String range;
  final int min;
  const GradeBand(this.label, this.range, this.min);
}

const List<GradeBand> kGradeBands = [
  GradeBand('A', '85–100', 85),
  GradeBand('B', '70–84', 70),
  GradeBand('C', '60–69', 60),
  GradeBand('D', '50–59', 50),
  GradeBand('F', '0–49', 0),
];

GradeBand bandFor(double p) => kGradeBands.firstWhere((b) => p >= b.min, orElse: () => kGradeBands.last);

/// How a percentage reads against the pass mark.
enum InsightsTone { a, b, c, f, none }

InsightsTone toneOf(double? p, int pass) {
  if (p == null) return InsightsTone.none;
  if (p >= 85) return InsightsTone.a;
  if (p >= 70) return InsightsTone.b;
  if (p >= pass) return InsightsTone.c;
  return InsightsTone.f;
}

String fmtPct(double? v) => v == null || !v.isFinite ? '—' : '${v.round()}%';

String fmtPoints(double? v) {
  if (v == null || !v.isFinite) return '—';
  if (v == v.roundToDouble()) return '${v.round()}';
  return v.toStringAsFixed(2).replaceFirst(RegExp(r'\.?0+$'), '');
}

double? _num(dynamic v) {
  if (v == null) return null;
  if (v is num) return v.isNaN ? null : v.toDouble();
  final text = '$v'.trim();
  if (text.isEmpty) return null;
  final n = double.tryParse(text);
  return n == null || n.isNaN ? null : n;
}

int _int(dynamic v) => (_num(v) ?? 0).round();

DateTime? _date(dynamic v) {
  if (v == null) return null;
  final text = '$v';
  if (text.isEmpty) return null;
  return DateTime.tryParse(text.contains('T') || text.length <= 10 ? text : text.replaceFirst(' ', 'T'))?.toLocal();
}

String _dayKey(DateTime d) => '${d.year.toString().padLeft(4, '0')}-${d.month.toString().padLeft(2, '0')}-${d.day.toString().padLeft(2, '0')}';

/// What the viewer narrowed the page to.
class InsightsFilters {
  final Set<int> studentIds;
  final Set<int> quizIds;
  final DateTime? from;
  final DateTime? to;
  final int passMark;

  const InsightsFilters({
    this.studentIds = const {},
    this.quizIds = const {},
    this.from,
    this.to,
    this.passMark = kInsightsPassMark,
  });

  bool get isDefault => studentIds.isEmpty && quizIds.isEmpty && from == null && to == null && passMark == kInsightsPassMark;

  /// How many of the four filters are in use.
  int get activeCount =>
      (studentIds.isEmpty ? 0 : 1) + (quizIds.isEmpty ? 0 : 1) + (from == null ? 0 : 1) + (passMark == kInsightsPassMark ? 0 : 1);

  InsightsFilters withPassMark(int mark) =>
      InsightsFilters(studentIds: studentIds, quizIds: quizIds, from: from, to: to, passMark: mark);
}

/// One submitted quiz of one student.
class InsightsCell {
  final int studentId;
  final int quizId;
  final double? pct;
  final double? score;
  final double? max;
  final DateTime submittedAt;
  const InsightsCell(this.studentId, this.quizId, this.pct, this.score, this.max, this.submittedAt);
}

class QuizStat {
  final int quizId;
  final String title;
  final int order;
  final int submitted;
  final int expected;
  final double completion;
  final double? avg;
  final double? min;
  final double? max;
  final double? passRate;
  const QuizStat({
    required this.quizId,
    required this.title,
    required this.order,
    required this.submitted,
    required this.expected,
    required this.completion,
    required this.avg,
    required this.min,
    required this.max,
    required this.passRate,
  });
}

class StudentStat {
  final int id;
  final String name;
  final String email;
  final int submitted;
  final int expected;
  final double completion;
  final double? avg;
  final String grade;
  final int passed;
  final int failed;
  final double points;
  final double maxPoints;
  final DateTime? last;
  final bool risk;
  int? rank;

  StudentStat({
    required this.id,
    required this.name,
    required this.email,
    required this.submitted,
    required this.expected,
    required this.completion,
    required this.avg,
    required this.grade,
    required this.passed,
    required this.failed,
    required this.points,
    required this.maxPoints,
    required this.last,
    required this.risk,
  });
}

/// A sentence the page writes by itself about the class.
class Takeaway {
  final String key;

  /// good, warn, bad or info.
  final String tone;
  final String titleEn;
  final String titleFr;
  final String textEn;
  final String textFr;
  const Takeaway(this.key, this.tone, this.titleEn, this.titleFr, this.textEn, this.textFr);

  String title(bool fr) => fr ? titleFr : titleEn;
  String text(bool fr) => fr ? textFr : textEn;
}

class TimelinePoint {
  final DateTime day;
  final int count;
  final int cum;
  const TimelinePoint(this.day, this.count, this.cum);
}

class InsightsView {
  final List<QuizStat> quizStats;
  final List<StudentStat> studentStats;
  final List<InsightsCell> cells;
  final Map<String, InsightsCell> cellMap;
  final int expected;
  final double completion;
  final double? avg;
  final double? passRate;

  /// Students with an average, best first.
  final List<StudentStat> ranked;

  /// Students below the pass mark or with less than half the quizzes done, weakest first.
  final List<StudentStat> atRisk;

  /// Scored quizzes per letter band, in the order of [kGradeBands].
  final List<int> bandCounts;
  final int scoredCount;
  final int passedCount;
  final List<TimelinePoint> timeline;
  final List<Takeaway> takeaways;
  final int pass;

  const InsightsView({
    required this.quizStats,
    required this.studentStats,
    required this.cells,
    required this.cellMap,
    required this.expected,
    required this.completion,
    required this.avg,
    required this.passRate,
    required this.ranked,
    required this.atRisk,
    required this.bandCounts,
    required this.scoredCount,
    required this.passedCount,
    required this.timeline,
    required this.takeaways,
    required this.pass,
  });

  int get submitted => cells.length;

  InsightsCell? cell(int studentId, int quizId) => cellMap['$studentId:$quizId'];

  static String studentName(Map<String, dynamic> s) {
    final name = '${s['first_name'] ?? ''} ${s['last_name'] ?? ''}'.trim();
    if (name.isNotEmpty) return name;
    final email = '${s['email'] ?? ''}';
    return email.isNotEmpty ? email : 'Student';
  }

  /// Weighted average (points / max points); falls back to the mean of percentages.
  static double? _aggregate(Iterable<InsightsCell> cells) {
    var score = 0.0, max = 0.0, weighted = 0;
    for (final c in cells) {
      if (c.score != null && c.max != null && c.max! > 0) {
        score += c.score!;
        max += c.max!;
        weighted++;
      }
    }
    if (weighted > 0) return score / max * 100;
    final ps = [for (final c in cells) if (c.pct != null) c.pct!];
    return ps.isEmpty ? null : ps.reduce((a, b) => a + b) / ps.length;
  }

  /// The figures of a batch, from the answer of `GET /batches/:id/insights`.
  static InsightsView compute(List<Map<String, dynamic>> allQuizzes, List<Map<String, dynamic>> allStudents, InsightsFilters f) {
    final pass = f.passMark;
    final quizzes = [for (final q in allQuizzes) if (f.quizIds.isEmpty || f.quizIds.contains(_int(q['quiz_id']))) q];
    final quizIds = {for (final q in quizzes) _int(q['quiz_id'])};
    final students = [for (final s in allStudents) if (f.studentIds.isEmpty || f.studentIds.contains(_int(s['id']))) s];
    final from = f.from == null ? null : DateTime(f.from!.year, f.from!.month, f.from!.day);
    final toEnd = f.to == null ? null : DateTime(f.to!.year, f.to!.month, f.to!.day, 23, 59, 59, 999);
    bool inRange(DateTime d) => (from == null || !d.isBefore(from)) && (toEnd == null || !d.isAfter(toEnd));

    final cells = <InsightsCell>[];
    for (final s in students) {
      final rows = s['breakdown'] is List ? s['breakdown'] as List : const [];
      for (final raw in rows) {
        if (raw is! Map) continue;
        final quizId = _int(raw['quiz_id']);
        final at = _date(raw['submitted_at']);
        if (!quizIds.contains(quizId) || at == null || !inRange(at)) continue;
        final score = _num(raw['total_score']);
        final max = _num(raw['max_score']);
        final pct = score != null && max != null && max > 0 ? score / max * 100 : _num(raw['percentage']);
        cells.add(InsightsCell(_int(s['id']), quizId, pct, score, max, at));
      }
    }
    final cellMap = {for (final c in cells) '${c.studentId}:${c.quizId}': c};
    final scored = [for (final c in cells) if (c.pct != null) c];
    final passedCount = scored.where((c) => c.pct! >= pass).length;

    final expected = students.length * quizzes.length;
    final completion = expected > 0 ? cells.length / expected * 100 : 0.0;
    final avg = _aggregate(cells);
    final passRate = scored.isEmpty ? null : passedCount / scored.length * 100;

    final quizStats = <QuizStat>[];
    for (var i = 0; i < quizzes.length; i++) {
      final id = _int(quizzes[i]['quiz_id']);
      final cs = cells.where((c) => c.quizId == id).toList();
      final ps = [for (final c in cs) if (c.pct != null) c.pct!];
      quizStats.add(QuizStat(
        quizId: id,
        title: '${quizzes[i]['quiz_title'] ?? ''}',
        order: i + 1,
        submitted: cs.length,
        expected: students.length,
        completion: students.isEmpty ? 0 : cs.length / students.length * 100,
        avg: _aggregate(cs),
        min: ps.isEmpty ? null : ps.reduce((a, b) => a < b ? a : b),
        max: ps.isEmpty ? null : ps.reduce((a, b) => a > b ? a : b),
        passRate: ps.isEmpty ? null : ps.where((p) => p >= pass).length / ps.length * 100,
      ));
    }

    final studentStats = <StudentStat>[];
    for (final s in students) {
      final id = _int(s['id']);
      final cs = cells.where((c) => c.studentId == id).toList();
      final a = _aggregate(cs);
      final ps = [for (final c in cs) if (c.pct != null) c.pct!];
      final comp = quizzes.isEmpty ? 0.0 : cs.length / quizzes.length * 100;
      DateTime? last;
      for (final c in cs) {
        if (last == null || c.submittedAt.isAfter(last)) last = c.submittedAt;
      }
      studentStats.add(StudentStat(
        id: id,
        name: studentName(s),
        email: '${s['email'] ?? ''}',
        submitted: cs.length,
        expected: quizzes.length,
        completion: comp,
        avg: a,
        grade: a == null ? '—' : gradeFromPercent(a),
        passed: ps.where((p) => p >= pass).length,
        failed: ps.where((p) => p < pass).length,
        points: cs.fold(0.0, (t, c) => t + (c.score ?? 0)),
        maxPoints: cs.fold(0.0, (t, c) => t + (c.max ?? 0)),
        last: last,
        risk: (a != null && a < pass) || (quizzes.isNotEmpty && comp < 50),
      ));
    }
    final ranked = [for (final s in studentStats) if (s.avg != null) s]..sort((x, y) => y.avg!.compareTo(x.avg!));
    for (var i = 0; i < ranked.length; i++) {
      ranked[i].rank = i + 1;
    }
    final atRisk = [for (final s in studentStats) if (s.risk) s]..sort((x, y) => (x.avg ?? -1).compareTo(y.avg ?? -1));

    final bandCounts = [for (final b in kGradeBands) scored.where((c) => bandFor(c.pct!).label == b.label).length];

    // Submissions added up day after day.
    final perDay = <String, int>{};
    final dayOf = <String, DateTime>{};
    for (final c in cells) {
      final key = _dayKey(c.submittedAt);
      perDay[key] = (perDay[key] ?? 0) + 1;
      dayOf[key] = DateTime(c.submittedAt.year, c.submittedAt.month, c.submittedAt.day);
    }
    var running = 0;
    final timeline = <TimelinePoint>[];
    for (final key in perDay.keys.toList()..sort()) {
      running += perDay[key]!;
      timeline.add(TimelinePoint(dayOf[key]!, perDay[key]!, running));
    }

    // ── What stands out ──
    String pct(double? v) => fmtPct(v);
    String pctFr(double? v) => v == null || !v.isFinite ? '—' : '${v.round()}\u00A0%';
    final takeaways = <Takeaway>[];
    final withAvg = [for (final q in quizStats) if (q.avg != null) q];
    if (expected > 0 && completion < 70) {
      final missing = expected - cells.length;
      takeaways.add(Takeaway(
        'completion',
        completion < 50 ? 'bad' : 'warn',
        'Completion is ${completion.round()}%',
        '${completion.round()}\u00A0% des quiz rendus',
        '$missing of $expected expected submissions are missing.',
        'Il manque $missing rendu${missing > 1 ? 's' : ''} sur les $expected attendus.',
      ));
    }
    if (ranked.isNotEmpty) {
      final top = ranked.first;
      takeaways.add(Takeaway(
        'top',
        'good',
        '${top.name} leads the class',
        '${top.name} est en tête de la classe',
        '${pct(top.avg)} average over ${top.submitted} ${top.submitted == 1 ? 'quiz' : 'quizzes'}.',
        'Moyenne de ${pctFr(top.avg)} sur ${top.submitted} quiz.',
      ));
    }
    if (atRisk.isNotEmpty) {
      final names = atRisk.take(3).map((s) => s.name).join(', ');
      final more = atRisk.length - 3;
      takeaways.add(Takeaway(
        'risk',
        'bad',
        '${atRisk.length} ${atRisk.length == 1 ? 'student needs' : 'students need'} support',
        atRisk.length == 1 ? '1 étudiant a besoin d’aide' : '${atRisk.length} étudiants ont besoin d’aide',
        '$names${more > 0 ? ' and $more more' : ''} — below $pass% or less than half the quizzes done.',
        '$names${more > 0 ? ' et $more autre${more > 1 ? 's' : ''}' : ''} — moyenne sous $pass\u00A0% ou moins de la moitié des quiz rendus.',
      ));
    }
    if (withAvg.length > 1) {
      final byAvg = [...withAvg]..sort((a, b) => a.avg!.compareTo(b.avg!));
      final hardest = byAvg.first;
      final easiest = byAvg.last;
      takeaways.add(Takeaway(
        'hard',
        hardest.avg! < pass ? 'warn' : 'info',
        'Hardest quiz: ${hardest.title}',
        'Quiz le plus difficile : ${hardest.title}',
        '${pct(hardest.avg)} average · ${pct(hardest.passRate)} passed. Worth reviewing in class.',
        'Moyenne de ${pctFr(hardest.avg)} · ${pctFr(hardest.passRate)} de réussite. À revoir en classe.',
      ));
      takeaways.add(Takeaway(
        'easy',
        'good',
        'Strongest quiz: ${easiest.title}',
        'Quiz le mieux réussi : ${easiest.title}',
        '${pct(easiest.avg)} average · ${pct(easiest.passRate)} passed.',
        'Moyenne de ${pctFr(easiest.avg)} · ${pctFr(easiest.passRate)} de réussite.',
      ));
      final half = withAvg.length ~/ 2;
      if (half >= 1) {
        double mean(List<QuizStat> qs) => qs.fold(0.0, (s, q) => s + q.avg!) / qs.length;
        final early = mean(withAvg.sublist(0, half));
        final recent = mean(withAvg.sublist(withAvg.length - half));
        final diff = recent - early;
        if (diff.abs() >= 5) {
          takeaways.add(Takeaway(
            'trend',
            diff > 0 ? 'good' : 'warn',
            diff > 0 ? 'Scores are improving' : 'Scores are slipping',
            diff > 0 ? 'Les résultats progressent' : 'Les résultats baissent',
            'Recent quizzes average ${pct(recent)} vs ${pct(early)} for the earlier ones.',
            'Moyenne de ${pctFr(recent)} aux derniers quiz, contre ${pctFr(early)} aux premiers.',
          ));
        }
      }
    }
    final lowQuizzes = [for (final q in quizStats) if (q.expected > 0 && q.completion < 50) q];
    if (lowQuizzes.isNotEmpty) {
      final n = lowQuizzes.length;
      takeaways.add(Takeaway(
        'lowq',
        'info',
        '$n ${n == 1 ? 'quiz has' : 'quizzes have'} under 50% completion',
        n == 1 ? '1 quiz rendu par moins de la moitié de la classe' : '$n quiz rendus par moins de la moitié de la classe',
        lowQuizzes.take(3).map((q) => q.title).join(', '),
        lowQuizzes.take(3).map((q) => q.title).join(', '),
      ));
    }

    return InsightsView(
      quizStats: quizStats,
      studentStats: studentStats,
      cells: cells,
      cellMap: cellMap,
      expected: expected,
      completion: completion,
      avg: avg,
      passRate: passRate,
      ranked: ranked,
      atRisk: atRisk,
      bandCounts: bandCounts,
      scoredCount: scored.length,
      passedCount: passedCount,
      timeline: timeline,
      takeaways: takeaways,
      pass: pass,
    );
  }

  /// The gradebook as rows for a CSV file (first row = column names), as the
  /// website exports it.
  List<List<Object?>> gradebookRows({bool fr = false}) => [
        [fr ? 'Étudiant' : 'Student', fr ? 'E-mail' : 'Email', for (final q in quizStats) '#${q.order} ${q.title}', fr ? 'Moyenne %' : 'Average %', fr ? 'Quiz rendus' : 'Quizzes done'],
        for (final s in studentStats)
          [
            s.name,
            s.email,
            for (final q in quizStats)
              () {
                final c = cell(s.id, q.quizId);
                if (c == null) return '';
                return c.pct == null ? (fr ? 'rendu' : 'submitted') : c.pct!.round();
              }(),
            s.avg == null ? '' : s.avg!.round(),
            '${s.submitted}/${s.expected}',
          ],
      ];
}
