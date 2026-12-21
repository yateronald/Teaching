import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../core/api/api_client.dart';
import '../../../core/constants/app_colors.dart';
import '../../../core/constants/app_typography.dart';
import '../../../core/localization/translations.dart';
import '../common/admin_kit.dart';
import 'exam_common.dart';
import 'import_files.dart';

// ════════════════════════════════════════════════════════════════════════
// A whole year of Expression Écrite or Expression Orale, from the JSON file
// the school prepares. The file is read on the phone, shown month by month,
// then sent one month at a time so a month that fails does not stop the
// others.
// ════════════════════════════════════════════════════════════════════════

/// The French month names the server recognises (first word of "Juillet 2024").
const _monthNumbers = {
  'janvier': 1, 'février': 2, 'mars': 3, 'avril': 4, 'mai': 5, 'juin': 6,
  'juillet': 7, 'août': 8, 'septembre': 9, 'octobre': 10, 'novembre': 11, 'décembre': 12,
};

/// The Expression Écrite task types the server recognises.
const _eeTaskTypes = {'message court', 'narration', 'argumentation'};

enum _Run { idle, sending, done, failed }

/// The digits of "Combinaison 12" or "Partie 3", as the server sorts them.
int _digits(String name) => int.tryParse(name.replaceAll(RegExp(r'\D'), '')) ?? 0;

/// A task number written 1, "1" or "1.0", read the way the server reads it.
int? _taskNumber(dynamic v) {
  if (v is num) return v.toInt();
  return int.tryParse(RegExp(r'^\s*(\d+)').firstMatch('${v ?? ''}')?.group(1) ?? '');
}

/// One combinaison (EE) or partie (EO) of a month of the file.
class _Group {
  final String name;
  final Set<int> tasks = {};
  int sujets = 0;
  _Group(this.name);
}

/// One month of the file: what it holds and how its import went.
class _Month {
  final String key;
  final int? number;
  final List<Map<String, dynamic>> entries = [];
  List<_Group> groups = [];

  /// Entries the server leaves out without saying so.
  int ignored = 0;

  /// Combinaisons or parties this month already has on the server.
  int existing = 0;
  bool include = true;
  _Run run = _Run.idle;
  String? failure;
  _Month(this.key) : number = _monthNumbers[key.split(' ').first.toLowerCase()];

  int get tasks => groups.fold(0, (n, g) => n + g.tasks.length);

  /// Works out the combinaisons or parties with the server's own rules.
  void read(Skill skill) {
    final byName = <String, _Group>{};
    ignored = 0;
    for (final e in entries) {
      final name = J.s(skill == Skill.ee ? e['combination'] : e['partie']).trim();
      final task = _taskNumber(e['task_number']);
      if (name.isEmpty) {
        ignored++;
        continue;
      }
      if (skill == Skill.ee) {
        final known = _eeTaskTypes.contains(J.s(e['task_type']).toLowerCase());
        if (task == null || task < 1 || task > 3 || !known || J.s(e['prompt']).trim().isEmpty) {
          ignored++;
          continue;
        }
        if (!byName.putIfAbsent(name, () => _Group(name)).tasks.add(task)) ignored++;
      } else {
        final g = byName.putIfAbsent(name, () => _Group(name));
        g.tasks.add(task ?? 0);
        if (task != 1) g.sujets++;
      }
    }
    groups = byName.values.toList()..sort((a, b) => _digits(a.name).compareTo(_digits(b.name)));
  }
}

class YearImportScreen extends ConsumerStatefulWidget {
  final Map<String, dynamic> category;
  final Skill skill;
  const YearImportScreen({super.key, required this.category, required this.skill});

  @override
  ConsumerState<YearImportScreen> createState() => _YearImportScreenState();
}

class _YearImportScreenState extends ConsumerState<YearImportScreen> {
  String? _fileName;
  String? _readError;
  int _entryCount = 0;
  int _year = 0;
  List<int> _otherYears = [];
  List<_Month> _months = [];

  bool _checking = false;
  bool _checkFailed = false;
  bool _yearExists = false;

  bool _busy = false;
  int _sent = 0;
  int _total = 0;
  String _current = '';
  bool _ran = false;
  bool _changed = false;

  // Totals of what the server said it created.
  int _doneMonths = 0;
  int _groupsCreated = 0;
  int _tasksCreated = 0;
  int _sujetsCreated = 0;

  bool get _ee => widget.skill == Skill.ee;
  String get _tree => widget.skill.tree;
  String get _groupWord => _ee ? 'combinaison' : 'partie';

  Future<void> _pick() async {
    final fr = context.isFrench;
    List<PickedJson>? picked;
    try {
      picked = await pickJsonFiles();
    } catch (_) {
      if (mounted) adminToast(context, fr ? 'Le fichier n’a pas pu être ouvert.' : 'The file could not be opened.', error: true);
      return;
    }
    if (picked == null || !mounted) return;
    final file = picked.first;
    String? problem;
    var year = 0;
    final months = <String, _Month>{};
    final years = <int>{};
    var count = 0;
    if (file.unreadable) {
      problem = fr ? 'Ce fichier n’est pas un JSON valide.' : 'This file is not valid JSON.';
    } else if (file.data is! List) {
      problem = fr ? 'Le fichier doit contenir une liste d’entrées.' : 'The file must hold a list of entries.';
    } else {
      final entries = J.list(file.data);
      count = entries.length;
      if (entries.isEmpty) {
        problem = fr ? 'Le fichier ne contient aucune entrée.' : 'The file holds no entry.';
      } else {
        year = J.i(entries.first['year']);
        for (final e in entries) {
          if (J.i(e['year']) > 0) years.add(J.i(e['year']));
          final key = J.s(e['month']).trim();
          if (key.isEmpty) continue;
          months.putIfAbsent(key, () => _Month(key)).entries.add(e);
        }
        if (year <= 0) {
          problem = fr ? 'L’année est introuvable dans la première entrée du fichier.' : 'The year is missing from the first entry of the file.';
        } else if (months.isEmpty) {
          problem = fr ? 'Aucune entrée du fichier n’indique son mois.' : 'No entry of the file names its month.';
        }
      }
    }
    for (final m in months.values) {
      m.read(widget.skill);
      if (m.number == null) m.include = false;
    }
    final list = months.values.toList()..sort((a, b) => (a.number ?? 99).compareTo(b.number ?? 99));
    setState(() {
      _fileName = file.name;
      _readError = problem;
      _entryCount = count;
      _year = problem == null ? year : 0;
      _otherYears = (years..remove(year)).toList()..sort();
      _months = problem == null ? list : [];
      _ran = false;
      _doneMonths = _groupsCreated = _tasksCreated = _sujetsCreated = 0;
      _yearExists = false;
      _checkFailed = false;
    });
    if (problem == null) await _check();
  }

  /// Reads what the year already holds on the server. In Expression Orale
  /// a month that already has parties is left out until it is ticked again.
  Future<void> _check() async {
    if (_year <= 0 || _months.isEmpty) return;
    setState(() {
      _checking = true;
      _checkFailed = false;
    });
    try {
      final api = ref.read(apiClientProvider);
      final years = J.list((await api.get('$_tree/categories/${widget.category['id']}/years')).data);
      final row = years.firstWhere((y) => J.i(y['year']) == _year, orElse: () => const {});
      final counts = <int, int>{};
      if (row.isNotEmpty) {
        final months = J.list((await api.get('$_tree/years/${row['id']}/months')).data);
        for (final m in months) {
          counts[J.i(m['month'])] = J.i(m[_ee ? 'combinaison_count' : 'partie_count']);
        }
      }
      if (!mounted) return;
      setState(() {
        _yearExists = row.isNotEmpty;
        for (final m in _months) {
          m.existing = counts[m.number] ?? 0;
          if (!_ee && m.existing > 0 && m.run != _Run.done) m.include = false;
        }
        _checking = false;
      });
    } catch (_) {
      if (mounted) {
        setState(() {
          _checking = false;
          _checkFailed = true;
        });
      }
    }
  }

  List<_Month> get _queue => [for (final m in _months) if (m.include && m.number != null && m.run != _Run.done) m];

  Future<void> _import() async {
    final fr = context.isFrench;
    final queue = _queue;
    if (queue.isEmpty || _busy) return;
    if (!_ee) {
      final doubled = [for (final m in queue) if (m.existing > 0) m.key];
      if (doubled.isNotEmpty || _checkFailed) {
        final ok = await confirmAdmin(
          context,
          title: fr ? 'Des parties existent peut-être déjà' : 'Some parties may already exist',
          message: doubled.isNotEmpty
              ? (fr
                  ? 'Ces mois ont déjà des parties : ${doubled.join(', ')}. Le serveur ne compare pas : les parties du fichier y seraient ajoutées une seconde fois. Importer quand même ?'
                  : 'These months already have parties: ${doubled.join(', ')}. The server does not compare: the parties of the file would be added a second time. Import anyway?')
              : (fr
                  ? 'Le contenu déjà en ligne pour $_year n’a pas pu être vérifié. Si l’un de ces mois a déjà des parties, elles seraient ajoutées une seconde fois. Importer quand même ?'
                  : 'What is already online for $_year could not be checked. If one of these months already has parties, they would be added a second time. Import anyway?'),
          confirmLabel: fr ? 'Importer quand même' : 'Import anyway',
        );
        if (!ok || !mounted) return;
      }
    }
    final api = ref.read(apiClientProvider);
    setState(() {
      _busy = true;
      _sent = 0;
      _total = queue.length;
    });
    for (final m in queue) {
      if (!mounted) return;
      setState(() {
        m.run = _Run.sending;
        m.failure = null;
        _current = m.key;
      });
      try {
        final res = await api.post(
          '$_tree/years/bulk-import',
          data: {'category_id': J.i(widget.category['id']), 'year': _year, 'data': m.entries},
          options: importOptions,
        );
        final s = J.map(res.data);
        m.run = _Run.done;
        _changed = true;
        _doneMonths++;
        _groupsCreated += J.i(_ee ? s['combinaisons_created'] : s['parties_created']);
        _tasksCreated += J.i(s['taches_created']);
        _sujetsCreated += J.i(s['sujets_created']);
      } catch (e) {
        m.run = _Run.failed;
        m.failure = mounted ? importErrorText(context, e) : '$e';
      }
      if (mounted) setState(() => _sent++);
    }
    if (!mounted) return;
    setState(() {
      _busy = false;
      _ran = true;
    });
    await _check();
    if (!mounted) return;
    final failed = _months.where((m) => m.run == _Run.failed).length;
    adminToast(
      context,
      failed == 0 ? (fr ? 'Import terminé' : 'Import finished') : (fr ? '$failed mois n’ont pas pu être importés' : '$failed month(s) could not be imported'),
      error: failed > 0,
    );
  }

  String _monthLine(_Month m, bool fr) {
    final g = m.groups.length;
    final t = m.tasks;
    final groups = '$g $_groupWord${g > 1 ? 's' : ''}';
    final tasks = fr ? '$t tâche${t > 1 ? 's' : ''}' : '$t tâche${t == 1 ? '' : 's'}';
    if (_ee) return '$groups · $tasks';
    final s = m.groups.fold<int>(0, (n, x) => n + x.sujets);
    return '$groups · $tasks · $s sujet${s > 1 ? 's' : ''}';
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final queue = _queue;
    final failed = [for (final m in _months) if (m.run == _Run.failed) m];
    final unknown = [for (final m in _months) if (m.number == null) m];
    final groups = _months.fold<int>(0, (n, m) => n + m.groups.length);
    final tasks = _months.fold<int>(0, (n, m) => n + m.tasks);
    final ready = _months.isNotEmpty;

    return PopScope(
      canPop: !_busy,
      child: ExamScaffold(
        title: fr ? 'Importer une année' : 'Import a year',
        subtitle: J.s(widget.category['name']),
        skill: widget.skill,
        body: Column(children: [
          Expanded(
            child: AdminPage(
              onRefresh: _check,
              children: [
                AdminCard(
                  title: fr ? 'Fichier de l’année' : 'Year file',
                  icon: Icons.upload_file_outlined,
                  child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
                    Text(
                      _ee
                          ? (fr
                              ? 'Le fichier JSON d’une année : une liste de tâches, chacune avec son année, son mois (« Juillet 2024 »), sa combinaison, son numéro, son type, sa consigne et sa correction.'
                              : 'The JSON file of one year: a list of tâches, each with its year, month (“Juillet 2024”), combinaison, number, type, prompt and correction.')
                          : (fr
                              ? 'Le fichier JSON d’une année : une liste de sujets, chacun avec son année, son mois (« Juillet 2024 »), sa partie, son numéro de tâche, son texte et sa correction.'
                              : 'The JSON file of one year: a list of sujets, each with its year, month (“Juillet 2024”), partie, task number, text and correction.'),
                      style: AppTypography.bodySmall.copyWith(color: AppColors.textMuted, height: 1.45),
                    ),
                    const SizedBox(height: 12),
                    if (_fileName != null) ...[
                      Row(children: [
                        Icon(_readError == null ? Icons.description_outlined : Icons.error_outline, size: 18, color: _readError == null ? AppColors.adminAccent : AppColors.bad),
                        const SizedBox(width: 8),
                        Expanded(
                          child: Text(
                            _readError == null ? '$_fileName · ${fr ? '$_entryCount entrées' : '$_entryCount entries'}' : _fileName!,
                            style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink),
                            maxLines: 2,
                            overflow: TextOverflow.ellipsis,
                          ),
                        ),
                      ]),
                      if (_readError != null) ...[
                        const SizedBox(height: 6),
                        Text(_readError!, style: AppTypography.bodySmall.copyWith(color: AppColors.bad, height: 1.4)),
                      ],
                      const SizedBox(height: 12),
                    ],
                    Align(
                      alignment: Alignment.centerLeft,
                      child: AdminButton(
                        _fileName == null ? (fr ? 'Choisir un fichier JSON' : 'Choose a JSON file') : (fr ? 'Choisir un autre fichier' : 'Choose another file'),
                        icon: Icons.folder_open_outlined,
                        primary: _fileName == null,
                        onPressed: _busy ? null : _pick,
                      ),
                    ),
                  ]),
                ),
                if (ready) ...[
                  const SizedBox(height: 14),
                  AdminGrid(minTileWidth: 150, maxColumns: 4, spacing: 10, children: [
                    StatTile(
                      label: fr ? 'Année' : 'Year',
                      value: '$_year',
                      sub: _checking
                          ? (fr ? 'Vérification…' : 'Checking…')
                          : _checkFailed
                              ? null
                              : _yearExists
                                  ? (fr ? 'existe déjà' : 'already exists')
                                  : (fr ? 'sera créée' : 'will be created'),
                      icon: Icons.calendar_month_outlined,
                      color: widget.skill.color,
                    ),
                    StatTile(label: fr ? 'Mois' : 'Months', value: '${_months.length - unknown.length}', icon: Icons.calendar_today_outlined, color: widget.skill.color),
                    StatTile(label: _ee ? 'Combinaisons' : 'Parties', value: '$groups', icon: Icons.folder_copy_outlined, color: widget.skill.color),
                    StatTile(label: 'Tâches', value: '$tasks', icon: Icons.checklist_outlined, color: widget.skill.color),
                  ]),
                  const SizedBox(height: 14),
                  if (_otherYears.isNotEmpty)
                    WarnNote(fr
                        ? 'Le fichier mélange plusieurs années (${_otherYears.join(', ')}). Tout sera importé dans $_year.'
                        : 'The file mixes several years (${_otherYears.join(', ')}). Everything goes into $_year.'),
                  if (unknown.isNotEmpty)
                    WarnNote(fr
                        ? 'Mois non reconnus : ${unknown.map((m) => m.key).join(', ')}. Le serveur attend un mois français avec ses accents (Février, Août, Décembre) : ces mois ne seront pas importés.'
                        : 'Months not recognised: ${unknown.map((m) => m.key).join(', ')}. The server expects a French month with its accents (Février, Août, Décembre): these months will not be imported.'),
                  if (_checkFailed)
                    Container(
                      margin: const EdgeInsets.only(bottom: 12),
                      padding: const EdgeInsets.fromLTRB(12, 10, 8, 10),
                      decoration: BoxDecoration(color: AppColors.warnBg, borderRadius: BorderRadius.circular(12), border: Border.all(color: AppColors.warn.withValues(alpha: 0.35))),
                      child: Row(children: [
                        const Icon(Icons.warning_amber_rounded, color: AppColors.warn, size: 20),
                        const SizedBox(width: 10),
                        Expanded(
                          child: Text(
                            fr ? 'Le contenu déjà en ligne pour $_year n’a pas pu être vérifié.' : 'What is already online for $_year could not be checked.',
                            style: AppTypography.bodySmall.copyWith(color: AppColors.ink, height: 1.4),
                          ),
                        ),
                        TextButton(onPressed: _busy ? null : _check, child: Text(fr ? 'Vérifier' : 'Check')),
                      ]),
                    ),
                  if (_yearExists && _ee && !_ran)
                    Padding(
                      padding: const EdgeInsets.only(bottom: 12),
                      child: Text(
                        fr
                            ? '$_year existe déjà : les tâches déjà en ligne ne sont pas modifiées, seules celles qui manquent sont ajoutées.'
                            : '$_year already exists: tâches already online are left as they are, only the missing ones are added.',
                        style: AppTypography.caption.copyWith(color: AppColors.textMuted, height: 1.4),
                      ),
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
                              fr ? '$_current : mois ${(_sent + 1).clamp(1, _total)} sur $_total' : '$_current: month ${(_sent + 1).clamp(1, _total)} of $_total',
                              style: AppTypography.bodySmall.copyWith(color: AppColors.text),
                            ),
                            const SizedBox(height: 4),
                            Text(
                              fr ? 'Gardez cet écran ouvert jusqu’à la fin.' : 'Keep this screen open until it ends.',
                              style: AppTypography.caption.copyWith(color: AppColors.textMuted),
                            ),
                          ] else ...[
                            Text(
                              _doneMonths == 0
                                  ? (fr ? 'Aucun mois n’a été importé.' : 'No month was imported.')
                                  : _ee
                                      ? (fr
                                          ? '$_tasksCreated tâche${_tasksCreated > 1 ? 's' : ''} ajoutée${_tasksCreated > 1 ? 's' : ''}, $_groupsCreated combinaison${_groupsCreated > 1 ? 's' : ''} créée${_groupsCreated > 1 ? 's' : ''}, sur $_doneMonths mois.'
                                          : '$_tasksCreated tâche(s) added and $_groupsCreated combinaison(s) created, across $_doneMonths month(s).')
                                      : (fr
                                          ? '$_groupsCreated partie${_groupsCreated > 1 ? 's' : ''}, $_tasksCreated tâche${_tasksCreated > 1 ? 's' : ''} et $_sujetsCreated sujet${_sujetsCreated > 1 ? 's' : ''} ajoutés, sur $_doneMonths mois.'
                                          : '$_groupsCreated partie(s), $_tasksCreated tâche(s) and $_sujetsCreated sujet(s) added, across $_doneMonths month(s).'),
                              style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink, height: 1.4),
                            ),
                            if (failed.isNotEmpty) ...[
                              const SizedBox(height: 6),
                              Text(
                                fr ? 'Mois en échec : ${failed.map((m) => m.key).join(', ')}.' : 'Months that failed: ${failed.map((m) => m.key).join(', ')}.',
                                style: AppTypography.bodySmall.copyWith(color: AppColors.bad, height: 1.4),
                              ),
                            ],
                          ],
                        ]),
                      ),
                    ),
                  AdminCard(
                    title: fr ? 'Contenu du fichier' : 'What the file holds',
                    icon: Icons.list_alt_outlined,
                    padding: const EdgeInsets.fromLTRB(4, 6, 4, 6),
                    child: Column(children: [
                      for (final (i, m) in _months.indexed) ...[
                        if (i > 0) const Divider(height: 1, color: AppColors.borderSoft),
                        _MonthTile(
                          month: m,
                          ee: _ee,
                          line: _monthLine(m, fr),
                          locked: _busy,
                          onInclude: (v) => setState(() => m.include = v),
                        ),
                      ],
                    ]),
                  ),
                ],
              ],
            ),
          ),
          if (ready)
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
                            ? (fr ? 'Réessayer ${queue.length} mois' : 'Retry ${queue.length} month(s)')
                            : (fr ? 'Importer ${queue.length} mois' : 'Import ${queue.length} month${queue.length == 1 ? '' : 's'}'),
                        icon: Icons.cloud_upload_outlined,
                        busy: _busy,
                        onPressed: queue.isEmpty || _checking ? null : _import,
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

/// One month of the preview: what it holds, what stands in its way, and its
/// combinaisons or parties when opened.
class _MonthTile extends StatelessWidget {
  final _Month month;
  final bool ee;
  final String line;
  final bool locked;
  final ValueChanged<bool> onInclude;
  const _MonthTile({required this.month, required this.ee, required this.line, required this.locked, required this.onInclude});

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final m = month;
    final notes = <(String, Color)>[
      if (m.number == null) (fr ? 'Nom de mois non reconnu : ce mois ne sera pas importé.' : 'Month name not recognised: this month will not be imported.', AppColors.bad),
      if (m.run == _Run.done) (fr ? 'Importé' : 'Imported', AppColors.good),
      if (m.run == _Run.failed) (m.failure ?? (fr ? 'Échec de l’import' : 'Import failed'), AppColors.bad),
      if (m.existing > 0 && m.run != _Run.done)
        ee
            ? (
                fr
                    ? 'Déjà ${m.existing} combinaison${m.existing > 1 ? 's' : ''} en ligne : seules les tâches manquantes seront ajoutées.'
                    : 'Already ${m.existing} combinaison${m.existing == 1 ? '' : 's'} online: only the missing tâches are added.',
                AppColors.textMuted,
              )
            : (
                fr
                    ? 'Déjà ${m.existing} partie${m.existing > 1 ? 's' : ''} en ligne : un nouvel import les ajouterait une seconde fois.'
                    : 'Already ${m.existing} partie${m.existing == 1 ? '' : 's'} online: importing again would add them a second time.',
                AppColors.warn,
              ),
      if (m.ignored > 0)
        (
          ee
              ? (fr
                  ? '${m.ignored} entrée${m.ignored > 1 ? 's' : ''} laissée${m.ignored > 1 ? 's' : ''} de côté : type de tâche inconnu, numéro hors de 1 à 3, consigne vide ou doublon.'
                  : '${m.ignored} entr${m.ignored == 1 ? 'y' : 'ies'} left out: unknown task type, number outside 1–3, empty prompt or duplicate.')
              : (fr
                  ? '${m.ignored} entrée${m.ignored > 1 ? 's' : ''} sans nom de partie, laissée${m.ignored > 1 ? 's' : ''} de côté.'
                  : '${m.ignored} entr${m.ignored == 1 ? 'y' : 'ies'} with no partie name, left out.'),
          AppColors.warn,
        ),
    ];
    final Widget leading;
    if (m.run == _Run.sending) {
      leading = const SizedBox(width: 44, height: 44, child: Center(child: SizedBox(width: 18, height: 18, child: CircularProgressIndicator(strokeWidth: 2, color: AppColors.adminAccent))));
    } else if (m.run == _Run.done) {
      leading = const SizedBox(width: 44, height: 44, child: Icon(Icons.check_circle, color: AppColors.good, size: 22));
    } else if (m.number == null) {
      leading = const SizedBox(width: 44, height: 44, child: Icon(Icons.block, color: AppColors.textSubtle, size: 20));
    } else {
      leading = SizedBox(
        width: 44,
        height: 44,
        child: Checkbox(
          value: m.include,
          activeColor: AppColors.adminAccent,
          onChanged: locked ? null : (v) => onInclude(v ?? false),
        ),
      );
    }
    return ExpansionTile(
      shape: const Border(),
      collapsedShape: const Border(),
      tilePadding: const EdgeInsets.only(left: 4, right: 10),
      childrenPadding: const EdgeInsets.fromLTRB(56, 0, 14, 12),
      expandedCrossAxisAlignment: CrossAxisAlignment.stretch,
      iconColor: AppColors.textMuted,
      collapsedIconColor: AppColors.textMuted,
      leading: leading,
      title: Text(m.key, style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w800, color: AppColors.ink)),
      subtitle: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Text(line, style: AppTypography.caption.copyWith(color: AppColors.textMuted)),
        for (final n in notes)
          Padding(
            padding: const EdgeInsets.only(top: 3),
            child: Text(n.$1, style: AppTypography.caption.copyWith(color: n.$2, fontWeight: FontWeight.w600, height: 1.3)),
          ),
      ]),
      children: [
        if (m.groups.isEmpty)
          Text(fr ? 'Rien à importer dans ce mois.' : 'Nothing to import in this month.', style: AppTypography.caption.copyWith(color: AppColors.textMuted)),
        for (final g in m.groups)
          Padding(
            padding: const EdgeInsets.symmetric(vertical: 4),
            child: Row(children: [
              Expanded(child: Text(g.name, style: AppTypography.caption.copyWith(color: AppColors.ink, fontWeight: FontWeight.w700, fontSize: 12.5))),
              const SizedBox(width: 8),
              Text(
                ee
                    ? [for (var t = 1; t <= 3; t++) if (g.tasks.contains(t)) 'T$t'].join(' · ') +
                        (g.tasks.length < 3 ? (fr ? '  (incomplète)' : '  (incomplete)') : '')
                    : '${g.tasks.length} tâche${g.tasks.length > 1 ? 's' : ''} · ${g.sujets} sujet${g.sujets > 1 ? 's' : ''}',
                style: AppTypography.caption.copyWith(color: ee && g.tasks.length < 3 ? AppColors.warn : AppColors.textMuted, fontWeight: FontWeight.w600),
              ),
            ]),
          ),
      ],
    );
  }
}
