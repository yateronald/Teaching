import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../core/api/api_client.dart';
import '../../../core/constants/app_colors.dart';
import '../../../core/constants/app_typography.dart';
import '../../../core/localization/translations.dart';
import '../common/admin_kit.dart';
import 'ce_import_model.dart';
import 'exam_common.dart';
import 'import_files.dart';

// ════════════════════════════════════════════════════════════════════════
// Compréhension écrite: import series from their JSON files.
//
// The files are read and cleaned on the phone (ce_import_model.dart), the
// server says which series already exist, then the series are sent one at a
// time so that one failure does not stop the others.
// ════════════════════════════════════════════════════════════════════════

enum _Plan { none, loading, ready, failed }

/// "3 séries", "1 série", "0 série"; "3 files", "1 file", "0 files".
String _count(bool fr, int n, String one, String many) => '$n ${(fr ? n > 1 : n != 1) ? many : one}';

/// The same series name, whatever its case, spacing or quotes.
String _nameKey(String s) => s.toLowerCase().replaceAll(RegExp('[’‘`´]'), "'").replaceAll(RegExp(r'\s+'), ' ').trim();

Color _severityColor(CeSeverity s) => switch (s) {
      CeSeverity.error => AppColors.bad,
      CeSeverity.warning => AppColors.warn,
      CeSeverity.info => AppColors.textMuted,
    };

IconData _severityIcon(CeSeverity s) => switch (s) {
      CeSeverity.error => Icons.error_outline,
      CeSeverity.warning => Icons.warning_amber_rounded,
      CeSeverity.info => Icons.info_outline,
    };

/// What was found on a question, in words.
String _issueText(String code, bool fr) => switch (code) {
      'no-document' => fr ? 'Ni document ni question : rien à montrer à l’apprenant.' : 'No document and no question: nothing to show the learner.',
      'needs-website' => fr ? 'Le document est une image : cette question s’importe depuis le site web.' : 'The document is an image: this question is imported from the website.',
      'bad-option' => fr ? 'L’une des quatre réponses est vide.' : 'One of the four options is empty.',
      'bad-answer' => fr ? 'La bonne réponse n’est pas A, B, C ou D.' : 'The correct answer is not A, B, C or D.',
      'bad-level' => fr ? 'Le niveau n’est pas compris entre A1 et C2.' : 'The level is not A1 to C2.',
      'bad-points' => fr ? 'Les points ne sont pas un nombre.' : 'The points are not a number.',
      'duplicate-number' => fr ? 'Deux questions portent ce numéro dans le fichier.' : 'Two questions have this number in the file.',
      'no-question' => fr ? 'L’énoncé de la question manque : à écrire dans la série après l’import.' : 'The question sentence is missing: write it in the series after the import.',
      'question-in-document' => fr
          ? 'Le fichier avait mis le document à la place de l’énoncé : il a été replacé. L’énoncé reste à écrire.'
          : 'The file had the document in the question field: it was moved back. The question is still to write.',
      'question-from-image' => fr ? 'L’énoncé a été lu sur une image : vérifiez sa formulation.' : 'The question was read from an image: check its wording.',
      'ocr-document' => fr ? 'Le document a été lu sur une image : vérifiez le texte.' : 'The document was read from an image: check the text.',
      'cut-document' => fr ? 'Le document semble coupé en pleine phrase.' : 'The document seems cut off mid-sentence.',
      'ocr-noise-removed' => fr ? 'Le texte parasite d’une image décorative a été retiré.' : 'Stray text from a decorative image was removed.',
      'image-dropped' => fr ? 'L’image n’est pas importée : le document est enregistré en texte.' : 'The image is not imported: the document is stored as text.',
      'image-illustration' => fr ? 'Une illustration n’est pas importée ; le site web permet de la garder.' : 'An illustration is left out; the website can keep it.',
      'no-explanation' => fr ? 'Pas d’explication pour la réponse.' : 'No explanation for the answer.',
      'has-table' => fr ? 'Le document contient un tableau : vérifiez sa mise en page.' : 'The document has a table: check its layout.',
      _ => code,
    };

/// Why the phone cannot send a series.
String _blockedText(CeImportSeries s, bool fr) => switch (s.blocked) {
      'unreadable' => fr ? 'Ce fichier n’est pas un JSON valide.' : 'This file is not valid JSON.',
      'not-list' => fr ? 'Le fichier ne contient pas de liste de questions.' : 'The file holds no list of questions.',
      'no-name' => fr ? 'Le fichier ne donne pas le nom de la série (quiz_series).' : 'The file does not name its series (quiz_series).',
      'duplicate' => fr ? 'Cette série figure déjà dans la liste.' : 'This series is already in the list.',
      'website' => fr
          ? (s.forWebsite > 1
              ? '${s.forWebsite} questions ont un document en image : cette série s’importe depuis le site web.'
              : '1 question a un document en image : cette série s’importe depuis le site web.')
          : (s.forWebsite == 1
              ? '1 question has an image as its document: this series is imported from the website.'
              : '${s.forWebsite} questions have an image as their document: this series is imported from the website.'),
      'empty' => fr ? 'Aucune question à importer.' : 'No question to import.',
      'too-many' => fr ? 'Plus de $ceImportMaxQuestions questions : une série en contient $ceImportMaxQuestions au plus.' : 'More than $ceImportMaxQuestions questions: a series holds $ceImportMaxQuestions at most.',
      _ => '',
    };

class CeImportScreen extends ConsumerStatefulWidget {
  final Map<String, dynamic> category;
  const CeImportScreen({super.key, required this.category});

  @override
  ConsumerState<CeImportScreen> createState() => _CeImportScreenState();
}

class _CeImportScreenState extends ConsumerState<CeImportScreen> {
  final List<CeImportSeries> _series = [];
  int _fileCount = 0;
  _Plan _plan = _Plan.none;

  /// False when the server cannot store documents as text yet.
  bool _dbReady = true;
  String _filter = 'all';

  /// Existing series the administrator has agreed to update.
  final _agreed = <String>{};

  bool _busy = false;
  int _sent = 0;
  int _total = 0;
  String _current = '';
  bool _ran = false;
  bool _changed = false;

  int get _categoryId => J.i(widget.category['id']);
  List<CeImportSeries> get _queue => [for (final s in _series) if (s.willRun) s];

  /// What happens to a series: 'create', 'update' or 'skip'.
  String _action(CeImportSeries s) {
    if (s.run == CeRun.done) return J.s(s.result?['mode']) == 'update' ? 'update' : 'create';
    if (!s.wanted || s.blocked != null) return 'skip';
    return s.existing != null ? 'update' : 'create';
  }

  bool _toCheck(CeImportSeries s) =>
      s.blocked != null || s.run == CeRun.failed || s.warnings > 0 || s.seriesIssues.isNotEmpty || s.questions.any((q) => !q.include);

  Future<void> _pick({bool add = false}) async {
    final fr = context.isFrench;
    List<PickedJson>? picked;
    try {
      picked = await pickJsonFiles(multiple: true);
    } catch (_) {
      if (mounted) adminToast(context, fr ? 'Les fichiers n’ont pas pu être ouverts.' : 'The files could not be opened.', error: true);
      return;
    }
    if (picked == null || !mounted) return;
    final list = add ? [..._series] : <CeImportSeries>[];
    for (final f in picked) {
      final s = ceNormalizeSeries('s${++_fileCount}', f.name, f.unreadable ? null : f.data);
      if (s.fileError == null && list.any((o) => o.fileError == null && _nameKey(o.name) == _nameKey(s.name))) s.fileError = 'duplicate';
      list.add(s);
    }
    list.sort((a, b) {
      final c = ceNumberIn(a.name).compareTo(ceNumberIn(b.name));
      return c != 0 ? c : a.name.compareTo(b.name);
    });
    setState(() {
      _series
        ..clear()
        ..addAll(list);
      _ran = list.any((s) => s.run != CeRun.idle);
      _filter = 'all';
      if (!add) _agreed.clear();
    });
    await _loadPlan();
  }

  /// Asks the server which of the series already exist, and what an update
  /// would change in them. Nothing is written.
  Future<void> _loadPlan() async {
    final ask = [for (final s in _series) if (s.fileError == null) s];
    if (ask.isEmpty) {
      setState(() => _plan = _series.isEmpty ? _Plan.none : _Plan.ready);
      return;
    }
    setState(() => _plan = _Plan.loading);
    try {
      final res = await ref.read(apiClientProvider).post(
            '/tcf/series/import/plan',
            data: {'category_id': _categoryId, 'series': [for (final s in ask) s.planEntry()]},
            options: importOptions,
          );
      final data = J.map(res.data);
      final byKey = {for (final e in J.list(data['series'])) J.s(e['key']): e};
      if (!mounted) return;
      setState(() {
        _dbReady = data['ready'] != false;
        for (final s in ask) {
          final e = byKey[s.key];
          final ex = e?['existing'];
          s.existing = ex is Map ? Map<String, dynamic>.from(ex) : null;
          s.matched = J.i(e?['matched']);
          s.added = J.i(e?['added']);
          s.removed = J.i(e?['removed']);
        }
        _plan = _Plan.ready;
      });
    } catch (_) {
      if (mounted) setState(() => _plan = _Plan.failed);
    }
  }

  Future<void> _openQuestions(CeImportSeries s) async {
    String mark() => [for (final q in s.questions) q.include ? '1' : '0'].join();
    final before = mark();
    await showAdminPanel<void>(
      context,
      tabletWidth: 600,
      builder: (_) => _QuestionsPanel(series: s, locked: _busy || s.run == CeRun.done),
    );
    if (!mounted) return;
    setState(() {});
    if (mark() != before) {
      // What an update would change is no longer what was agreed to.
      _agreed.remove(s.key);
      _loadPlan();
    }
  }

  Future<void> _import([CeImportSeries? only]) async {
    final fr = context.isFrench;
    final queue = only != null ? [only] : _queue;
    if (queue.isEmpty || _busy || _plan != _Plan.ready || !_dbReady) return;

    // An update rewrites a series that learners may be using: say what it does.
    final updates = [for (final s in queue) if (s.existing != null && !_agreed.contains(s.key)) s];
    if (updates.isNotEmpty) {
      final removed = updates.fold<int>(0, (n, s) => n + s.removed);
      final images = updates.fold<int>(0, (n, s) => n + J.i(s.existing?['image_count']));
      final names = updates.take(4).map((s) => s.name).join(', ') + (updates.length > 4 ? '…' : '');
      final ok = await confirmAdmin(
        context,
        title: fr
            ? (updates.length > 1 ? 'Mettre à jour ${updates.length} séries déjà en ligne ?' : 'Mettre à jour une série déjà en ligne ?')
            : (updates.length == 1 ? 'Update a series already online?' : 'Update ${updates.length} series already online?'),
        message: fr
            ? '$names. Les questions en ligne seront remplacées par celles des fichiers.'
                '${removed > 1 ? ' $removed questions absentes des fichiers seront retirées.' : removed == 1 ? ' 1 question absente des fichiers sera retirée.' : ''}'
                '${images > 1 ? ' $images documents en image laisseront la place au texte.' : images == 1 ? ' 1 document en image laissera la place au texte.' : ''}'
                ' Les résultats des apprenants sont conservés.'
            : '$names. The questions online are replaced by those of the files.'
                '${removed == 1 ? ' 1 question missing from the files will be removed.' : removed > 1 ? ' $removed questions missing from the files will be removed.' : ''}'
                '${images == 1 ? ' 1 image document gives way to the text.' : images > 1 ? ' $images image documents give way to the text.' : ''}'
                ' Learners keep their results.',
        confirmLabel: fr ? 'Mettre à jour' : 'Update',
        danger: false,
      );
      if (!ok || !mounted) return;
      _agreed.addAll(updates.map((s) => s.key));
    }

    final api = ref.read(apiClientProvider);
    setState(() {
      _busy = true;
      _sent = 0;
      _total = queue.length;
    });
    for (final s in queue) {
      if (!mounted) return;
      setState(() {
        s.run = CeRun.sending;
        s.failure = null;
        _current = s.name;
      });
      try {
        final res = await api.post('/tcf/series/import', data: s.payload(_categoryId), options: importOptions);
        s.result = J.map(res.data);
        s.run = CeRun.done;
        _changed = true;
      } catch (e) {
        s.run = CeRun.failed;
        if (e is ApiException && e.details is Map && (e.details as Map)['code'] == 'MIGRATION_REQUIRED') {
          _dbReady = false;
          s.failure = fr ? 'Le serveur n’est pas encore prêt à enregistrer les documents en texte.' : 'The server cannot store documents as text yet.';
        } else {
          s.failure = mounted ? importErrorText(context, e) : '$e';
        }
      }
      if (mounted) setState(() => _sent++);
      if (!_dbReady) break;
    }
    if (!mounted) return;
    setState(() {
      _busy = false;
      _ran = true;
    });
    await _loadPlan();
    if (!mounted) return;
    final failed = _series.where((s) => s.run == CeRun.failed).length;
    adminToast(
      context,
      failed == 0
          ? (fr ? 'Import terminé' : 'Import finished')
          : (fr
              ? (failed > 1 ? '$failed séries n’ont pas pu être importées' : '1 série n’a pas pu être importée')
              : (failed == 1 ? '1 series could not be imported' : '$failed series could not be imported')),
      error: failed > 0,
    );
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final queue = _queue;
    final has = _series.isNotEmpty;
    final planned = _plan == _Plan.ready;
    final creates = _series.where((s) => _action(s) == 'create').length;
    final updates = _series.where((s) => _action(s) == 'update').length;
    final skips = _series.where((s) => _action(s) == 'skip').length;
    final forWebsite = _series.where((s) => s.blocked == 'website').length;
    final toCheck = _series.where(_toCheck).length;
    final failed = [for (final s in _series) if (s.run == CeRun.failed) s];
    final done = [for (final s in _series) if (s.run == CeRun.done) s];
    final created = done.where((s) => _action(s) == 'create').length;
    final questions = queue.fold<int>(0, (n, s) => n + s.kept.length);
    final shown = [
      for (final s in _series)
        if (_filter == 'all' || (_filter == 'check' ? _toCheck(s) : _action(s) == _filter)) s,
    ];

    return PopScope(
      canPop: !_busy,
      child: ExamScaffold(
        title: fr ? 'Importer des séries' : 'Import series',
        subtitle: J.s(widget.category['name']),
        skill: Skill.ce,
        body: Column(children: [
          Expanded(
            child: AdminPage(
              onRefresh: _loadPlan,
              children: [
                AdminCard(
                  title: fr ? 'Fichiers des séries' : 'Series files',
                  icon: Icons.upload_file_outlined,
                  child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
                    Text(
                      fr
                          ? 'Choisissez le fichier JSON de chaque série (tcf_questions.json), plusieurs à la fois si vous le souhaitez. Chaque question est nettoyée et vérifiée avant l’envoi. Une série déjà en ligne est mise à jour, sans doublon : les apprenants gardent leurs résultats.'
                          : 'Choose the JSON file of each series (tcf_questions.json), several at once if you like. Every question is cleaned and checked before anything is sent. A series already online is updated, not duplicated: learners keep their results.',
                      style: AppTypography.bodySmall.copyWith(color: AppColors.textMuted, height: 1.45),
                    ),
                    const SizedBox(height: 8),
                    Text(
                      fr
                          ? 'Le téléphone envoie les documents en texte. Une série dont un document est une image s’importe depuis le site web.'
                          : 'The phone sends documents as text. A series with a document that is an image is imported from the website.',
                      style: AppTypography.caption.copyWith(color: AppColors.textMuted, height: 1.4),
                    ),
                    const SizedBox(height: 12),
                    if (has) ...[
                      Row(children: [
                        const Icon(Icons.description_outlined, size: 18, color: AppColors.adminAccent),
                        const SizedBox(width: 8),
                        Expanded(
                          child: Text(
                            fr ? _count(fr, _series.length, 'fichier lu', 'fichiers lus') : '${_count(fr, _series.length, 'file', 'files')} read',
                            style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink),
                          ),
                        ),
                      ]),
                      const SizedBox(height: 12),
                    ],
                    Wrap(spacing: 8, runSpacing: 8, children: [
                      AdminButton(
                        has ? (fr ? 'Ajouter des fichiers' : 'Add files') : (fr ? 'Choisir des fichiers JSON' : 'Choose JSON files'),
                        icon: has ? Icons.add : Icons.folder_open_outlined,
                        primary: !has,
                        onPressed: _busy ? null : () => _pick(add: has),
                      ),
                      if (has)
                        AdminButton(
                          fr ? 'Vider la liste' : 'Clear the list',
                          icon: Icons.close,
                          primary: false,
                          onPressed: _busy
                              ? null
                              : () => setState(() {
                                    _series.clear();
                                    _agreed.clear();
                                    _plan = _Plan.none;
                                    _ran = false;
                                    _filter = 'all';
                                  }),
                        ),
                    ]),
                  ]),
                ),
                if (has) ...[
                  const SizedBox(height: 14),
                  AdminGrid(minTileWidth: 150, maxColumns: 4, spacing: 10, children: [
                    StatTile(
                      label: fr ? 'Nouvelles' : 'New',
                      value: planned || _ran ? '$creates' : '–',
                      sub: fr ? 'à créer' : 'to create',
                      icon: Icons.add_circle_outline,
                      color: AppColors.good,
                      onTap: () => setState(() => _filter = 'create'),
                    ),
                    StatTile(
                      label: fr ? 'Mises à jour' : 'Updates',
                      value: planned || _ran ? '$updates' : '–',
                      sub: fr ? 'déjà en ligne' : 'already online',
                      icon: Icons.sync,
                      onTap: () => setState(() => _filter = 'update'),
                    ),
                    StatTile(
                      label: fr ? 'Laissées de côté' : 'Skipped',
                      value: '$skips',
                      sub: forWebsite > 0 ? (fr ? '$forWebsite pour le site web' : '$forWebsite for the website') : null,
                      icon: Icons.block,
                      color: AppColors.textMuted,
                      onTap: () => setState(() => _filter = 'skip'),
                    ),
                    StatTile(
                      label: 'Questions',
                      value: '$questions',
                      sub: fr ? 'à envoyer' : 'to send',
                      icon: Icons.checklist_outlined,
                      color: Skill.ce.color,
                    ),
                  ]),
                  const SizedBox(height: 14),
                  if (!_dbReady)
                    WarnNote(fr
                        ? 'Le serveur n’est pas encore prêt à enregistrer les documents en texte : sa base de données doit d’abord être mise à jour. L’import est bloqué en attendant.'
                        : 'The server cannot store documents as text yet: its database has to be updated first. The import is blocked until then.'),
                  if (_plan == _Plan.loading)
                    Padding(
                      padding: const EdgeInsets.only(bottom: 12),
                      child: Row(children: [
                        const SizedBox(width: 16, height: 16, child: CircularProgressIndicator(strokeWidth: 2, color: AppColors.adminAccent)),
                        const SizedBox(width: 10),
                        Expanded(
                          child: Text(
                            fr ? 'Comparaison avec les séries déjà en ligne…' : 'Comparing with the series already online…',
                            style: AppTypography.caption.copyWith(color: AppColors.textMuted),
                          ),
                        ),
                      ]),
                    ),
                  if (_plan == _Plan.failed)
                    Container(
                      margin: const EdgeInsets.only(bottom: 12),
                      padding: const EdgeInsets.fromLTRB(12, 10, 8, 10),
                      decoration: BoxDecoration(color: AppColors.warnBg, borderRadius: BorderRadius.circular(12), border: Border.all(color: AppColors.warn.withValues(alpha: 0.35))),
                      child: Row(children: [
                        const Icon(Icons.warning_amber_rounded, color: AppColors.warn, size: 20),
                        const SizedBox(width: 10),
                        Expanded(
                          child: Text(
                            fr
                                ? 'Les fichiers n’ont pas pu être comparés aux séries déjà en ligne. L’import attend cette vérification.'
                                : 'The files could not be compared with the series already online. The import waits for this check.',
                            style: AppTypography.bodySmall.copyWith(color: AppColors.ink, height: 1.4),
                          ),
                        ),
                        TextButton(onPressed: _busy ? null : _loadPlan, child: Text(fr ? 'Réessayer' : 'Retry')),
                      ]),
                    ),
                  if (_busy || _ran)
                    Padding(
                      padding: const EdgeInsets.only(bottom: 12),
                      child: AdminCard(
                        title: _busy ? (fr ? 'Import en cours' : 'Importing') : (fr ? 'Résultat' : 'Result'),
                        icon: _busy ? Icons.cloud_upload_outlined : (failed.isEmpty ? Icons.check_circle_outline : Icons.error_outline),
                        accent: _busy ? AppColors.adminAccent : (failed.isEmpty ? AppColors.good : AppColors.warn),
                        child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
                          if (_busy) ...[
                            ClipRRect(
                              borderRadius: BorderRadius.circular(4),
                              child: LinearProgressIndicator(value: _total == 0 ? null : _sent / _total, minHeight: 6, color: AppColors.adminAccent, backgroundColor: AppColors.borderSoft),
                            ),
                            const SizedBox(height: 8),
                            Text(
                              fr ? '$_current : série ${(_sent + 1).clamp(1, _total)} sur $_total' : '$_current: series ${(_sent + 1).clamp(1, _total)} of $_total',
                              style: AppTypography.bodySmall.copyWith(color: AppColors.text),
                            ),
                            const SizedBox(height: 4),
                            Text(
                              fr ? 'Gardez cet écran ouvert jusqu’à la fin.' : 'Keep this screen open until it ends.',
                              style: AppTypography.caption.copyWith(color: AppColors.textMuted),
                            ),
                          ] else ...[
                            Text(
                              done.isEmpty
                                  ? (fr ? 'Aucune série n’a été importée.' : 'No series was imported.')
                                  : (fr
                                      ? '${_count(fr, created, 'série créée', 'séries créées')}, ${_count(fr, done.length - created, 'mise à jour', 'mises à jour')}.'
                                      : '$created created, ${done.length - created} updated.'),
                              style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink, height: 1.4),
                            ),
                            if (failed.isNotEmpty) ...[
                              const SizedBox(height: 6),
                              Text(
                                fr ? 'Séries en échec : ${failed.map((s) => s.name).join(', ')}.' : 'Series that failed: ${failed.map((s) => s.name).join(', ')}.',
                                style: AppTypography.bodySmall.copyWith(color: AppColors.bad, height: 1.4),
                              ),
                              const SizedBox(height: 4),
                              Text(
                                fr ? 'Les séries déjà enregistrées ne sont pas renvoyées.' : 'The series already saved are not sent again.',
                                style: AppTypography.caption.copyWith(color: AppColors.textMuted),
                              ),
                            ],
                          ],
                        ]),
                      ),
                    ),
                  AdminFilterChips<String>(
                    options: [
                      FilterOption('all', fr ? 'Toutes' : 'All', count: _series.length),
                      FilterOption('create', fr ? 'Nouvelles' : 'New', count: creates),
                      FilterOption('update', fr ? 'Mises à jour' : 'Updates', count: updates),
                      FilterOption('skip', fr ? 'Laissées de côté' : 'Skipped', count: skips),
                      FilterOption('check', fr ? 'À vérifier' : 'To check', count: toCheck),
                    ],
                    selected: _filter,
                    onSelected: (v) => setState(() => _filter = v),
                  ),
                  const SizedBox(height: 12),
                  if (shown.isEmpty)
                    AdminCard(child: AdminEmpty(icon: Icons.filter_alt_off_outlined, title: fr ? 'Aucune série dans cette liste' : 'No series in this list')),
                  for (final s in shown)
                    Padding(
                      padding: const EdgeInsets.only(bottom: 10),
                      child: _SeriesCard(
                        series: s,
                        action: _action(s),
                        planned: planned,
                        locked: _busy,
                        onWanted: (v) => setState(() => s.wanted = v),
                        onQuestions: () => _openQuestions(s),
                        onRetry: _busy || !planned || !_dbReady ? null : () => _import(s),
                      ),
                    ),
                ],
              ],
            ),
          ),
          if (has)
            Container(
              decoration: const BoxDecoration(color: AppColors.pureWhite, border: Border(top: BorderSide(color: AppColors.border))),
              padding: const EdgeInsets.fromLTRB(16, 10, 16, 10),
              child: SafeArea(
                top: false,
                child: Row(children: [
                  if (_ran && !_busy) ...[
                    Expanded(
                      child: AdminButton(fr ? 'Terminé' : 'Done', primary: queue.isEmpty, onPressed: () => Navigator.of(context).pop(_changed)),
                    ),
                    if (queue.isNotEmpty) const SizedBox(width: 10),
                  ],
                  if (queue.isNotEmpty || !_ran)
                    Expanded(
                      flex: 2,
                      child: AdminButton(
                        _ran && failed.isNotEmpty
                            ? (fr ? 'Réessayer ${_count(fr, queue.length, 'série', 'séries')}' : 'Retry ${queue.length} series')
                            : (fr ? 'Importer ${_count(fr, queue.length, 'série', 'séries')}' : 'Import ${queue.length} series'),
                        icon: Icons.cloud_upload_outlined,
                        busy: _busy,
                        onPressed: queue.isEmpty || !planned || !_dbReady ? null : () => _import(),
                      ),
                    ),
                ]),
              ),
            ),
        ]),
      ),
    );
  }
}

/// One series of the selection: what happens to it, what was found in it,
/// and how its import went.
class _SeriesCard extends StatelessWidget {
  final CeImportSeries series;
  final String action;
  final bool planned;
  final bool locked;
  final ValueChanged<bool> onWanted;
  final VoidCallback onQuestions;
  final VoidCallback? onRetry;
  const _SeriesCard({
    required this.series,
    required this.action,
    required this.planned,
    required this.locked,
    required this.onWanted,
    required this.onQuestions,
    required this.onRetry,
  });

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final s = series;
    final blocked = s.blocked;
    final kept = s.kept.length;
    final left = s.questions.length - kept;
    final ex = s.existing;
    final result = s.result ?? const <String, dynamic>{};
    String number(num v) => AdminFmt.number(context, v);

    final (String label, Color color) = switch (s.run) {
      CeRun.sending => (fr ? 'Envoi…' : 'Sending…', AppColors.adminAccent),
      CeRun.done => (action == 'update' ? (fr ? 'Mise à jour faite' : 'Updated') : (fr ? 'Créée' : 'Created'), AppColors.good),
      CeRun.failed => (fr ? 'Échec' : 'Failed', AppColors.bad),
      CeRun.idle => blocked == 'website'
          ? (fr ? 'Sur le site web' : 'On the website', AppColors.warn)
          : blocked != null
              ? (fr ? 'Non importable' : 'Cannot be imported', AppColors.bad)
              : !s.wanted
                  ? (fr ? 'Laissée de côté' : 'Skipped', AppColors.textMuted)
                  : !planned
                      ? (fr ? 'Comparaison…' : 'Comparing…', AppColors.textMuted)
                      : ex != null
                          ? (fr ? 'Mise à jour' : 'Update', AppColors.adminAccent)
                          : (fr ? 'Nouvelle' : 'New', AppColors.good),
    };

    final online = ex != null && blocked == null && s.run != CeRun.done;
    final attempts = J.i(ex?['attempt_count']);
    final images = J.i(ex?['image_count']);
    final flags = <(IconData, String, Color)>[
      if (blocked != null) (blocked == 'website' ? Icons.language : Icons.block, _blockedText(s, fr), blocked == 'website' ? AppColors.warn : AppColors.bad),
      if (online)
        (
          Icons.sync,
          fr
              ? 'Déjà en ligne avec ${_count(fr, J.i(ex['question_count']), 'question', 'questions')} : ${_count(fr, s.matched, 'mise à jour', 'mises à jour')}, ${_count(fr, s.added, 'ajoutée', 'ajoutées')}, ${_count(fr, s.removed, 'retirée', 'retirées')}.'
                  '${attempts > 1 ? ' Les $attempts résultats des apprenants sont conservés.' : attempts == 1 ? ' Le résultat déjà obtenu par un apprenant est conservé.' : ''}'
              : 'Already online with ${_count(fr, J.i(ex['question_count']), 'question', 'questions')}: ${s.matched} updated, ${s.added} added, ${s.removed} removed.'
                  '${attempts == 1 ? ' The learner result already there is kept.' : attempts > 1 ? ' The $attempts learner results are kept.' : ''}',
          AppColors.text,
        ),
      if (online && images > 0)
        (
          Icons.image_outlined,
          fr
              ? (images > 1 ? '$images documents en image, aujourd’hui en ligne, laisseront la place au texte.' : '1 document en image, aujourd’hui en ligne, laissera la place au texte.')
              : (images == 1 ? '1 image document online today gives way to the text.' : '$images image documents online today give way to the text.'),
          AppColors.warn,
        ),
      if (left > 0 && s.fileError == null && blocked != 'website')
        (
          Icons.remove_circle_outline,
          fr ? '${_count(fr, left, 'question laissée', 'questions laissées')} de côté.' : '${_count(fr, left, 'question', 'questions')} left out.',
          AppColors.warn,
        ),
      if (s.warnings > 0 && blocked == null)
        (
          Icons.warning_amber_rounded,
          fr ? '${_count(fr, s.warnings, 'question', 'questions')} à vérifier.' : '${_count(fr, s.warnings, 'question', 'questions')} to check.',
          AppColors.warn,
        ),
      if (blocked == null && s.run != CeRun.done)
        for (final i in s.seriesIssues)
          (
            Icons.warning_amber_rounded,
            i.code == 'count-mismatch'
                ? (fr
                    ? '${_count(fr, kept, 'question sera importée', 'questions seront importées')}, le fichier en annonce ${number(s.expectedQuestions ?? 0)}.'
                    : '${_count(fr, kept, 'question', 'questions')} will be imported, the file announces ${number(s.expectedQuestions ?? 0)}.')
                : (fr
                    ? 'Les questions totalisent ${number(s.points)} points, le fichier en annonce ${number(s.expectedPoints ?? 0)}.'
                    : 'The questions add up to ${number(s.points)} points, the file announces ${number(s.expectedPoints ?? 0)}.'),
            AppColors.warn,
          ),
      if (s.run == CeRun.failed) (Icons.error_outline, s.failure ?? (fr ? 'L’import a échoué.' : 'The import failed.'), AppColors.bad),
      if (s.run == CeRun.done)
        (
          Icons.check_circle_outline,
          action == 'update'
              ? (fr
                  ? '${_count(fr, J.i(result['updated']), 'question mise à jour', 'questions mises à jour')}, ${_count(fr, J.i(result['added']), 'ajoutée', 'ajoutées')}, ${_count(fr, J.i(result['removed']), 'retirée', 'retirées')} : ${J.i(result['total_questions'])} au total.'
                  : '${J.i(result['updated'])} updated, ${J.i(result['added'])} added, ${J.i(result['removed'])} removed: ${J.i(result['total_questions'])} in all.')
              : (fr
                  ? 'Série créée avec ${_count(fr, J.i(result['total_questions']), 'question', 'questions')} (${number(J.n(result['total_points']))} points).'
                  : 'Series created with ${_count(fr, J.i(result['total_questions']), 'question', 'questions')} (${number(J.n(result['total_points']))} points).'),
          AppColors.good,
        ),
    ];

    return Container(
      decoration: BoxDecoration(
        color: AppColors.pureWhite,
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: s.run == CeRun.failed ? AppColors.bad.withValues(alpha: 0.45) : AppColors.border),
      ),
      padding: const EdgeInsets.fromLTRB(14, 12, 8, 4),
      child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
        Padding(
          padding: const EdgeInsets.only(right: 6),
          child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Expanded(
              child: Text(
                s.name,
                style: AppTypography.titleSmall.copyWith(fontWeight: FontWeight.w700, color: action == 'skip' ? AppColors.textMuted : AppColors.ink),
                maxLines: 2,
                overflow: TextOverflow.ellipsis,
              ),
            ),
            const SizedBox(width: 8),
            if (s.run == CeRun.sending)
              const Padding(
                padding: EdgeInsets.only(right: 8, top: 2),
                child: SizedBox(width: 16, height: 16, child: CircularProgressIndicator(strokeWidth: 2, color: AppColors.adminAccent)),
              ),
            Pill(label, color: color),
          ]),
        ),
        const SizedBox(height: 4),
        Padding(
          padding: const EdgeInsets.only(right: 6),
          child: Text(
            s.fileError != null
                ? s.fileName
                : '${_count(fr, kept, 'question', 'questions')} · ${number(s.points)} pts · ${s.durationMinutes} min · ${s.fileName}',
            style: AppTypography.caption.copyWith(color: AppColors.textMuted),
            maxLines: 2,
            overflow: TextOverflow.ellipsis,
          ),
        ),
        for (final f in flags)
          Padding(
            padding: const EdgeInsets.only(top: 6, right: 6),
            child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
              Padding(padding: const EdgeInsets.only(top: 1), child: Icon(f.$1, size: 15, color: f.$3 == AppColors.text ? AppColors.adminAccent : f.$3)),
              const SizedBox(width: 7),
              Expanded(child: Text(f.$2, style: AppTypography.caption.copyWith(color: f.$3, fontWeight: FontWeight.w600, height: 1.35))),
            ]),
          ),
        const SizedBox(height: 2),
        Row(children: [
          Expanded(
            child: s.questions.isEmpty
                ? const SizedBox(height: 44)
                : Align(
                    alignment: Alignment.centerLeft,
                    child: TextButton.icon(
                      onPressed: onQuestions,
                      icon: const Icon(Icons.list_alt_outlined, size: 18),
                      label: Text(fr ? 'Voir les questions' : 'See the questions', maxLines: 1, overflow: TextOverflow.ellipsis),
                      style: TextButton.styleFrom(
                        foregroundColor: AppColors.adminAccent,
                        minimumSize: const Size(0, 44),
                        padding: const EdgeInsets.symmetric(horizontal: 6),
                        textStyle: AppTypography.caption.copyWith(fontWeight: FontWeight.w700, fontSize: 12.5),
                      ),
                    ),
                  ),
          ),
          if (s.run == CeRun.failed)
            TextButton(
              onPressed: onRetry,
              style: TextButton.styleFrom(foregroundColor: AppColors.adminAccent, minimumSize: const Size(0, 44)),
              child: Text(fr ? 'Réessayer' : 'Retry'),
            )
          else if (blocked == null && s.run == CeRun.idle) ...[
            Text(fr ? 'Importer' : 'Import', style: AppTypography.caption.copyWith(color: AppColors.text, fontWeight: FontWeight.w600)),
            const SizedBox(width: 4),
            Switch(value: s.wanted, activeThumbColor: AppColors.adminAccent, onChanged: locked ? null : onWanted),
          ],
        ]),
      ]),
    );
  }
}

/// The questions of one series: what was found on each, and a switch to
/// leave one out.
class _QuestionsPanel extends StatefulWidget {
  final CeImportSeries series;
  final bool locked;
  const _QuestionsPanel({required this.series, required this.locked});

  @override
  State<_QuestionsPanel> createState() => _QuestionsPanelState();
}

class _QuestionsPanelState extends State<_QuestionsPanel> {
  String _show = 'all';
  final _open = <CeImportQuestion>{};

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final s = widget.series;
    final kept = s.kept.length;
    final flagged = [for (final q in s.questions) if (q.blocked || q.hasWarning) q];
    final out = [for (final q in s.questions) if (!q.include) q];
    final list = switch (_show) { 'flagged' => flagged, 'out' => out, _ => s.questions };
    return AdminPanel(
      title: s.name,
      subtitle: fr ? '$kept sur ${_count(fr, s.questions.length, 'question', 'questions')} à importer' : '$kept of ${_count(fr, s.questions.length, 'question', 'questions')} to import',
      padding: const EdgeInsets.fromLTRB(14, 8, 8, 24),
      actions: [AdminButton(fr ? 'Fermer' : 'Close', onPressed: () => Navigator.pop(context))],
      children: [
        Padding(
          padding: const EdgeInsets.only(right: 6, bottom: 4),
          child: AdminFilterChips<String>(
            options: [
              FilterOption('all', fr ? 'Toutes' : 'All', count: s.questions.length),
              FilterOption('flagged', fr ? 'À vérifier' : 'To check', count: flagged.length),
              FilterOption('out', fr ? 'Laissées de côté' : 'Left out', count: out.length),
            ],
            selected: _show,
            onSelected: (v) => setState(() => _show = v),
          ),
        ),
        if (list.isEmpty)
          Padding(
            padding: const EdgeInsets.symmetric(vertical: 18),
            child: Text(fr ? 'Aucune question dans cette liste.' : 'No question in this list.', style: AppTypography.bodySmall.copyWith(color: AppColors.textMuted)),
          ),
        for (final (i, q) in list.indexed) ...[
          if (i > 0) const Divider(height: 1, color: AppColors.borderSoft),
          _QuestionRow(
            question: q,
            open: _open.contains(q),
            locked: widget.locked,
            onOpen: () => setState(() => _open.contains(q) ? _open.remove(q) : _open.add(q)),
            onInclude: (v) => setState(() => q.include = v),
          ),
        ],
      ],
    );
  }
}

class _QuestionRow extends StatelessWidget {
  final CeImportQuestion question;
  final bool open;
  final bool locked;
  final VoidCallback onOpen;
  final ValueChanged<bool> onInclude;
  const _QuestionRow({required this.question, required this.open, required this.locked, required this.onOpen, required this.onInclude});

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final q = question;
    final muted = !q.include;
    final summary = q.question.isNotEmpty ? q.question : q.passage;
    return Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
      InkWell(
        onTap: onOpen,
        child: Padding(
          padding: const EdgeInsets.symmetric(vertical: 8),
          child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Expanded(
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                Row(children: [
                  Text('Question ${q.numberText}', style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w800, color: muted ? AppColors.textMuted : AppColors.ink)),
                  const SizedBox(width: 8),
                  if (q.level.isNotEmpty) ...[Pill(q.level, color: Pill.levelColor(q.level)), const SizedBox(width: 8)],
                  Expanded(
                    child: Text(
                      '${AdminFmt.number(context, q.points)} pts',
                      style: AppTypography.caption.copyWith(color: AppColors.textMuted),
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                    ),
                  ),
                  Icon(open ? Icons.expand_less : Icons.expand_more, size: 20, color: AppColors.textMuted),
                ]),
                if (summary.isNotEmpty && !open)
                  Padding(
                    padding: const EdgeInsets.only(top: 3),
                    child: Text(
                      summary.replaceAll(RegExp(r'\s+'), ' '),
                      style: AppTypography.caption.copyWith(color: muted ? AppColors.textSubtle : AppColors.text, height: 1.35),
                      maxLines: 2,
                      overflow: TextOverflow.ellipsis,
                    ),
                  ),
                for (final i in q.issues)
                  Padding(
                    padding: const EdgeInsets.only(top: 4),
                    child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
                      Padding(padding: const EdgeInsets.only(top: 1), child: Icon(_severityIcon(i.severity), size: 14, color: _severityColor(i.severity))),
                      const SizedBox(width: 6),
                      Expanded(
                        child: Text(
                          _issueText(i.code, fr),
                          style: AppTypography.caption.copyWith(color: _severityColor(i.severity), fontWeight: i.severity == CeSeverity.info ? FontWeight.w500 : FontWeight.w600, height: 1.3),
                        ),
                      ),
                    ]),
                  ),
              ]),
            ),
            const SizedBox(width: 4),
            Tooltip(
              message: q.blocked
                  ? (fr ? 'Cette question ne peut pas être importée' : 'This question cannot be imported')
                  : (fr ? 'Importer cette question' : 'Import this question'),
              child: Switch(value: q.include, activeThumbColor: AppColors.adminAccent, onChanged: q.blocked || locked ? null : onInclude),
            ),
          ]),
        ),
      ),
      if (open)
        Padding(
          padding: const EdgeInsets.only(right: 8, bottom: 12),
          child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
            if (q.passage.isNotEmpty) ...[
              _label(fr ? 'Document' : 'Document'),
              Container(
                padding: const EdgeInsets.all(12),
                decoration: BoxDecoration(color: AppColors.surfaceSoft, borderRadius: BorderRadius.circular(10), border: Border.all(color: AppColors.borderSoft)),
                child: CeDocumentView(q.passage, style: AppTypography.bodySmall.copyWith(color: AppColors.text, height: 1.5)),
              ),
              const SizedBox(height: 10),
            ],
            if (q.question.isNotEmpty) ...[
              _label(fr ? 'Énoncé' : 'Question'),
              Text(q.question, style: AppTypography.bodySmall.copyWith(color: AppColors.ink, fontWeight: FontWeight.w600, height: 1.45)),
              const SizedBox(height: 10),
            ],
            _label(fr ? 'Réponses' : 'Options'),
            for (final k in ceLetters)
              Padding(
                padding: const EdgeInsets.only(bottom: 4),
                child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
                  SizedBox(
                    width: 22,
                    child: Text('$k.', style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w800, color: q.answer == k ? AppColors.good : AppColors.textMuted)),
                  ),
                  Expanded(
                    child: Text(
                      (q.options[k] ?? '').isEmpty ? (fr ? '(vide)' : '(empty)') : q.options[k]!,
                      style: AppTypography.bodySmall.copyWith(
                        color: (q.options[k] ?? '').isEmpty ? AppColors.bad : (q.answer == k ? AppColors.good : AppColors.text),
                        fontWeight: q.answer == k ? FontWeight.w700 : FontWeight.w400,
                        height: 1.4,
                      ),
                    ),
                  ),
                  if (q.answer == k) const Padding(padding: EdgeInsets.only(left: 6, top: 1), child: Icon(Icons.check, size: 16, color: AppColors.good)),
                ]),
              ),
            if (q.explanation.isNotEmpty) ...[
              const SizedBox(height: 6),
              _label(fr ? 'Explication' : 'Explanation'),
              Text(q.explanation, style: AppTypography.bodySmall.copyWith(color: AppColors.text, height: 1.45)),
            ],
          ]),
        ),
    ]);
  }

  Widget _label(String text) => Padding(
        padding: const EdgeInsets.only(bottom: 4),
        child: Text(text.toUpperCase(), style: AppTypography.caption.copyWith(color: AppColors.textMuted, fontWeight: FontWeight.w700, fontSize: 10.5, letterSpacing: 0.4)),
      );
}
