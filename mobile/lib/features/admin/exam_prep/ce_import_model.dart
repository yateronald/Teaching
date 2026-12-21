// ════════════════════════════════════════════════════════════════════════
// Compréhension écrite import, as the phone does it: reads the JSON file of
// a series, cleans every question with the rules of the website
// (ceImportModel.ts) and lists what needs a look before anything is sent.
//
// The phone sends text only. A question whose document is an image needs
// that image, which lives in the series folder: such a series is imported
// from the website.
// ════════════════════════════════════════════════════════════════════════

const ceLetters = ['A', 'B', 'C', 'D'];
const _levels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

/// A series holds at most this many questions (the server's limit).
const ceImportMaxQuestions = 200;

enum CeSeverity { error, warning, info }

/// What was found on a question or a series. The screen writes the sentence.
class CeIssue {
  final String code;
  final CeSeverity severity;
  const CeIssue(this.code, this.severity);
}

const _severity = <String, CeSeverity>{
  'no-document': CeSeverity.error,
  'needs-website': CeSeverity.error,
  'bad-option': CeSeverity.error,
  'bad-answer': CeSeverity.error,
  'bad-level': CeSeverity.error,
  'bad-points': CeSeverity.error,
  'duplicate-number': CeSeverity.error,
  'no-question': CeSeverity.warning,
  'question-in-document': CeSeverity.warning,
  'question-from-image': CeSeverity.warning,
  'ocr-document': CeSeverity.warning,
  'cut-document': CeSeverity.warning,
  'count-mismatch': CeSeverity.warning,
  'points-mismatch': CeSeverity.warning,
  'ocr-noise-removed': CeSeverity.info,
  'image-dropped': CeSeverity.info,
  'image-illustration': CeSeverity.info,
  'no-explanation': CeSeverity.info,
  'has-table': CeSeverity.info,
};

CeIssue _issue(String code) => CeIssue(code, _severity[code] ?? CeSeverity.info);

/// Tidy text: Windows line breaks, spaces around lines, runs of blank lines.
String ceTidy(dynamic v) => '${v ?? ''}'
    .replaceAll(RegExp(r'\r\n?'), '\n')
    .split('\n')
    .map((l) => l.replaceAll(RegExp(r'[ \t\u00a0]+$'), '').replaceAll(RegExp(r'^[ \t]+'), ''))
    .join('\n')
    .replaceAll(RegExp(r'\n{3,}'), '\n\n')
    .trim();

/// A number written 12, "12", "12,5" or "12 points". Null when there is none.
num? _toNumber(dynamic v) {
  if (v is num) return v.isFinite ? v : null;
  final m = RegExp(r'^\s*[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?').firstMatch('${v ?? ''}'.replaceAll(',', '.'));
  if (m == null) return null;
  final n = num.tryParse(m.group(0)!.trim());
  return n != null && n.isFinite ? n : null;
}

/// Last number in a text: "Série 26" → 26, "comprehension-ecrite-test-26" → 26.
int ceNumberIn(String s) => int.tryParse(RegExp(r'(\d+)(?!.*\d)').firstMatch(s)?.group(1) ?? '') ?? 0;

/// Words a finished French sentence practically never ends on.
final _functionWords = ('le la les l un une des du de d au aux à a et ou mais donc car ni que qu qui dont où sur sous dans en par pour avec '
        'sans chez vers entre contre selon sont est était sera ont ai avons avez ce cet cette ces son sa ses leur leurs mon '
        'ma mes ton ta tes notre nos votre vos ne pas très si comme')
    .split(' ')
    .toSet();

/// The document stops on a function word: the source lost its end.
bool _looksCut(String passage) {
  final last = RegExp(r"([A-Za-zÀ-ÿ’']+)$").firstMatch(passage.trim());
  if (last == null) return false;
  return _functionWords.contains(last.group(1)!.toLowerCase().split(RegExp(r"[’']")).last);
}

/// A sentence that asks something, rather than a document.
bool _looksLikeQuestion(String s) => s.length <= 200 && (RegExp(r'[?？]\s*$').hasMatch(s) || s.length < 90);

final _imageLine = RegExp(r'^\[image(?:\s+(\d+))?\]$', caseSensitive: false);
final _separator = RegExp(r'^\|(?:\s*:?-{3,}:?\s*\|)+$');
final _tableLine = RegExp(r'^\|.*\|$', multiLine: true);

/// Plain text of a document (without its markup), for the checks.
String _plain(String source) => source
    .split('\n')
    .where((l) => !_imageLine.hasMatch(l.trim()) && !_separator.hasMatch(l.trim()))
    .map((l) => l
        .replaceAll('**', '')
        .replaceAll(RegExp(r'^\|\s*|\s*\|$'), '')
        .replaceAll(RegExp(r'\s*\|\s*'), ' · ')
        .replaceAll(RegExp(r'\s*·\s*<(?=\s|$)'), ''))
    .join(' ')
    .replaceAll(RegExp(r'\s+'), ' ')
    .trim();

/// A drop cap is its own block on the page: "**D**" + "epuis un an…" → "Depuis un an…".
String _joinDropCaps(String text) =>
    text.replaceAllMapped(RegExp(r'^(?:\*\*)?([A-ZÀ-ÖØ-Þ])(?:\*\*)?\n(?=[a-zà-öø-ÿ])', multiLine: true), (m) => m.group(1)!);

/// The document as the phone stores it: the image slots are taken out.
String _withoutImageSlots(String passage) =>
    passage.split('\n').where((l) => !_imageLine.hasMatch(l.trim())).join('\n').replaceAll(RegExp(r'\n{3,}'), '\n\n').trim();

const _accents = {
  'à': 'a', 'â': 'a', 'ä': 'a', 'á': 'a', 'ã': 'a', 'å': 'a', 'ç': 'c', 'é': 'e', 'è': 'e', 'ê': 'e', 'ë': 'e',
  'î': 'i', 'ï': 'i', 'í': 'i', 'ì': 'i', 'ô': 'o', 'ö': 'o', 'ó': 'o', 'ò': 'o', 'õ': 'o', 'ù': 'u', 'û': 'u',
  'ü': 'u', 'ú': 'u', 'ÿ': 'y', 'ñ': 'n',
};

/// The same text for comparing: no accents, no case, no punctuation.
String _compareKey(String s) => s
    .toLowerCase()
    .split('')
    .map((c) => _accents[c] ?? c)
    .join()
    .replaceAll(RegExp(r'[^a-z0-9]+'), ' ')
    .trim();

/// Explanations of the source, without the same one twice.
String _mergeExplanations(Map<String, dynamic> raw) {
  final many = raw['explanations'] is List && (raw['explanations'] as List).isNotEmpty;
  final list = (many ? raw['explanations'] as List : [raw['explanation']]).map(ceTidy).where((t) => t.isNotEmpty);
  final out = <String>[];
  for (final t in list) {
    final k = _compareKey(t);
    final dup = out.indexWhere((o) {
      final ok = _compareKey(o);
      return ok == k || ok.contains(k) || k.contains(ok);
    });
    if (dup == -1) {
      out.add(t);
    } else if (t.length > out[dup].length) {
      out[dup] = t;
    }
  }
  return out.join('\n\n');
}

/// File names the source gives to icons and cut-outs placed next to a text.
final _decorativeName = RegExp(r'(?:^|[-_/])(?:icon|icone|picto|flag|drapeau|logo|nobg|emoji|avatar|badge|sticker)(?:[-_.]|$)', caseSensitive: false);

/// One question of a series file, cleaned.
class CeImportQuestion {
  /// Number in the source file.
  final num number;

  /// The document as it is stored (text, tables; no image slot).
  final String passage;
  final String question;
  final Map<String, String> options;
  final String answer;
  final String level;
  final num points;
  final String explanation;

  /// The document is an image: only the website can import this question.
  final bool needsWebsite;
  final List<CeIssue> issues;
  bool include;

  CeImportQuestion({
    required this.number,
    required this.passage,
    required this.question,
    required this.options,
    required this.answer,
    required this.level,
    required this.points,
    required this.explanation,
    required this.needsWebsite,
    required this.issues,
    required this.include,
  });

  bool get blocked => issues.any((i) => i.severity == CeSeverity.error);
  bool get hasWarning => issues.any((i) => i.severity == CeSeverity.warning);

  /// "12" rather than "12.0".
  String get numberText => number == number.roundToDouble() ? '${number.round()}' : '$number';
}

/// Cleans one scraped question and lists its problems.
CeImportQuestion ceNormalizeQuestion(Map<String, dynamic> raw, int index) {
  final issues = <CeIssue>[];
  final number = _toNumber(raw['number']) ?? index + 1;
  final v2 = (_toNumber(raw['schema_version']) ?? 0) >= 2 && raw['document_text'] is String;
  final pageText = ceTidy(raw['page_text']);
  final text = ceTidy(raw['text']);
  final imagePaths = raw['image_paths'] is List ? [for (final p in raw['image_paths'] as List) if (p != null && '$p'.isNotEmpty) '$p'] : <String>[];
  final hadImage = raw['question_has_image'] == 'yes' || imagePaths.isNotEmpty;
  var question = ceTidy(raw['question'] ?? raw['prompt']);

  var passage = '';
  var source = 'none';
  if (v2 && ceTidy(raw['document_text']).isNotEmpty) {
    passage = _joinDropCaps(ceTidy(raw['document_text']));
    source = 'page';
  } else if (pageText.isNotEmpty) {
    passage = pageText;
    source = 'page';
    if (text.isNotEmpty && text != pageText && text.startsWith(pageText)) issues.add(_issue('ocr-noise-removed'));
  } else if (text.isNotEmpty) {
    passage = text;
    source = hadImage ? 'ocr' : 'page';
    if (hadImage && !v2) issues.add(_issue('ocr-document'));
  }

  // Some sources lost the document and put it in the question field instead.
  if (passage.isEmpty && question.isNotEmpty && !_looksLikeQuestion(question)) {
    passage = question;
    question = '';
    source = 'question';
    issues.add(_issue('question-in-document'));
  }

  // Images: one that is part of the document cannot travel from the phone.
  var needsWebsite = false;
  var illustrationLeftOut = false;
  var listedImages = false;
  if (v2 && raw['images'] is List) {
    for (final img in (raw['images'] as List).whereType<Map>()) {
      listedImages = true;
      if (img['role'] == 'document' && img['keep'] == true) needsWebsite = true;
      if (img['role'] == 'illustration') illustrationLeftOut = true;
    }
  }
  if (!listedImages && imagePaths.isNotEmpty) {
    final ocrText = ceTidy(raw['image_text']);
    final imageOnly = source == 'ocr' || (pageText.isEmpty && ocrText.isNotEmpty && (passage == ocrText || passage == text));
    if (imageOnly) {
      needsWebsite = true;
      issues.removeWhere((i) => i.code == 'ocr-document' || i.code == 'ocr-noise-removed');
    } else {
      final candidates = raw['image_candidates'] is List ? (raw['image_candidates'] as List).join(' ') : '';
      if (_decorativeName.hasMatch('$candidates ${imagePaths.first}')) {
        issues.add(_issue('image-dropped'));
      } else {
        illustrationLeftOut = true;
      }
    }
  } else if (!listedImages && hadImage && source != 'ocr') {
    issues.add(_issue('image-dropped'));
  }
  if (illustrationLeftOut) issues.add(_issue('image-illustration'));
  if (needsWebsite) issues.add(_issue('needs-website'));

  final stored = _withoutImageSlots(passage);
  if (stored.isEmpty && question.isEmpty && !needsWebsite) {
    issues.add(_issue('no-document'));
  } else if (question.isEmpty && source != 'question') {
    issues.add(_issue('no-question'));
  }
  final plain = _plain(stored);
  if (plain.isNotEmpty && _looksCut(plain)) issues.add(_issue('cut-document'));
  if (raw['question_on_image'] == 'yes' && question.isNotEmpty) issues.add(_issue('question-from-image'));
  if (v2 ? raw['document_has_table'] == true : _tableLine.hasMatch(stored)) issues.add(_issue('has-table'));

  final rawOptions = raw['options'] is Map ? raw['options'] as Map : const {};
  final options = {for (final k in ceLetters) k: ceTidy(rawOptions[k])};
  if (options.values.any((o) => o.isEmpty)) issues.add(_issue('bad-option'));

  final letter = '${raw['correct_letter'] ?? ''}'.trim().toUpperCase();
  final answer = ceLetters.contains(letter) ? letter : '';
  if (answer.isEmpty) issues.add(_issue('bad-answer'));

  final lvl = '${raw['level'] ?? ''}'.trim().toUpperCase();
  final level = _levels.contains(lvl) ? lvl : '';
  if (level.isEmpty) issues.add(_issue('bad-level'));

  final pts = _toNumber(raw['points']);
  if (pts == null || pts < 0) issues.add(_issue('bad-points'));

  final explanation = _mergeExplanations(raw);
  if (explanation.isEmpty) issues.add(_issue('no-explanation'));

  return CeImportQuestion(
    number: number,
    passage: stored,
    question: question,
    options: options,
    answer: answer,
    level: level,
    points: pts ?? 0,
    explanation: explanation,
    needsWebsite: needsWebsite,
    issues: issues,
    // A question that cannot be stored is left out.
    include: !issues.any((i) => i.severity == CeSeverity.error),
  );
}

/// How the import of one series went.
enum CeRun { idle, sending, done, failed }

/// One series file, cleaned, with what the server knows about it.
class CeImportSeries {
  final String key;
  final String fileName;
  final String name;
  final String description;
  final int durationMinutes;
  final num? expectedQuestions;
  final num? expectedPoints;
  final List<CeImportQuestion> questions;

  /// Why the file itself cannot be used: 'unreadable', 'not-list', 'no-name'
  /// or 'duplicate' (the same series as another chosen file).
  String? fileError;

  /// The admin's choice: import it (create or update) or leave it.
  bool wanted = true;

  // What the server answered to the plan request.
  Map<String, dynamic>? existing;
  int matched = 0;
  int added = 0;
  int removed = 0;

  CeRun run = CeRun.idle;
  String? failure;
  Map<String, dynamic>? result;

  CeImportSeries({
    required this.key,
    required this.fileName,
    required this.name,
    this.description = '',
    this.durationMinutes = 60,
    this.expectedQuestions,
    this.expectedPoints,
    this.questions = const [],
    this.fileError,
  });

  List<CeImportQuestion> get kept => [for (final q in questions) if (q.include) q];
  num get points => kept.fold<num>(0, (t, q) => t + q.points);
  int get warnings => kept.where((q) => q.hasWarning).length;
  int get forWebsite => questions.where((q) => q.needsWebsite).length;

  /// Why the phone cannot send this series, or null when it can:
  /// a file error, 'website', 'empty' or 'too-many'.
  String? get blocked {
    if (fileError != null) return fileError;
    if (forWebsite > 0) return 'website';
    final n = kept.length;
    if (n == 0) return 'empty';
    if (n > ceImportMaxQuestions) return 'too-many';
    return null;
  }

  bool get willRun => wanted && blocked == null && run != CeRun.done;

  /// Counts and points against what the source announces.
  List<CeIssue> get seriesIssues => [
        if (expectedQuestions != null && kept.length != expectedQuestions) _issue('count-mismatch'),
        if (expectedPoints != null && points.round() != expectedPoints!.round()) _issue('points-mismatch'),
      ];

  /// The body of the import request. Questions are renumbered 1..n in their
  /// source order.
  Map<String, dynamic> payload(int categoryId) => {
        'category_id': categoryId,
        if (existing != null) 'series_id': (existing!['id'] as num).toInt(),
        'series': {'name': name, 'description': description, 'duration_minutes': durationMinutes},
        'questions': [
          for (final (i, q) in kept.indexed)
            {
              'question_order': i + 1,
              'question_text': q.question,
              'passage_text': q.passage,
              'explanation': q.explanation,
              'option_a': q.options['A'],
              'option_b': q.options['B'],
              'option_c': q.options['C'],
              'option_d': q.options['D'],
              'correct_answer': q.answer,
              'cefr_level': q.level,
              'points': q.points,
            },
        ],
      };

  /// What the plan request needs: the name and the answer options, enough
  /// for the server to match an existing series.
  Map<String, dynamic> planEntry() => {
        'key': key,
        'name': name,
        'questions': [
          for (final q in kept) {'option_a': q.options['A'], 'option_b': q.options['B'], 'option_c': q.options['C'], 'option_d': q.options['D']},
        ],
      };
}

/// Cleans one series file. [data] is the decoded JSON, null when the file
/// could not be read.
CeImportSeries ceNormalizeSeries(String key, String fileName, dynamic data) {
  final base = fileName.replaceAll(RegExp(r'\.json$', caseSensitive: false), '');
  String fallback() => ceNumberIn(base) > 0 ? 'Série ${ceNumberIn(base)}' : '';
  if (data == null) return CeImportSeries(key: key, fileName: fileName, name: fallback().isEmpty ? base : fallback(), fileError: 'unreadable');
  final list = data is List ? [for (final e in data.whereType<Map>()) Map<String, dynamic>.from(e)] : <Map<String, dynamic>>[];
  if (list.isEmpty) return CeImportSeries(key: key, fileName: fileName, name: fallback().isEmpty ? base : fallback(), fileError: 'not-list');

  final first = list.first;
  final name = ceTidy(first['quiz_series']).isNotEmpty ? ceTidy(first['quiz_series']) : fallback();
  final questions = [for (final (i, q) in list.indexed) ceNormalizeQuestion(q, i)]..sort((a, b) => a.number.compareTo(b.number));

  final seen = <num, int>{};
  for (final q in questions) {
    seen[q.number] = (seen[q.number] ?? 0) + 1;
  }
  for (final q in questions) {
    if ((seen[q.number] ?? 0) > 1) {
      q.issues.add(_issue('duplicate-number'));
      q.include = false;
    }
  }

  final minutes = _toNumber(first['quiz_minutes']) ?? 60;
  return CeImportSeries(
    key: key,
    fileName: fileName,
    name: name.isEmpty ? base : name,
    description: ceTidy(first['quiz_description']),
    durationMinutes: minutes.round() < 1 ? 1 : minutes.round(),
    expectedQuestions: _toNumber(first['quiz_question_count']),
    expectedPoints: _toNumber(first['quiz_total_points']),
    questions: questions,
    fileError: name.isEmpty ? 'no-name' : null,
  );
}
