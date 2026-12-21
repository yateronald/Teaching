import 'dart:async';
import 'dart:convert';
import 'package:dio/dio.dart';
import 'package:file_picker/file_picker.dart';
import 'package:fl_chart/fl_chart.dart';
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:just_audio/just_audio.dart';
import '../../../core/api/api_client.dart';
import '../../../core/api/file_links.dart';
import '../../../core/constants/app_colors.dart';
import '../../../core/constants/app_typography.dart';
import '../../../core/localization/translations.dart';
import '../../../core/widgets/audio_preview_player.dart';
import '../common/admin_kit.dart';
import 'assignments.dart';
import 'ce_import.dart';
import 'exam_common.dart';

/// A media address the app can open: a short-lived link for this one file, made
/// by the server, the same way the web plays audio and shows images. The session
/// token never goes in an address.
Future<String> authedUrl(WidgetRef ref, String pathOrUrl) => ref.read(apiClientProvider).fileLink(pathOrUrl);

/// The same, or null when no link could be made: the screen then shows no player or picture.
Future<String?> authedUrlOrNull(WidgetRef ref, String pathOrUrl) async {
  try {
    return await authedUrl(ref, pathOrUrl);
  } catch (_) {
    return null;
  }
}

Map<String, num> _parseThresholds(dynamic raw) {
  dynamic v = raw;
  if (v is String && v.isNotEmpty) {
    try {
      v = jsonDecode(v);
    } catch (_) {
      v = null;
    }
  }
  final m = v is Map ? v : const {};
  return {for (final l in cefrLevels) if (m[l] != null) l: J.n(m[l])};
}

// ── Series list ────────────────────────────────────────────────────────────

class SeriesListScreen extends ConsumerStatefulWidget {
  final Map<String, dynamic> category;
  final Skill skill;
  const SeriesListScreen({super.key, required this.category, required this.skill});

  @override
  ConsumerState<SeriesListScreen> createState() => _SeriesListScreenState();
}

class _SeriesListScreenState extends ConsumerState<SeriesListScreen> {
  List<Map<String, dynamic>> _series = [];
  bool _loading = true;
  String? _error;
  String _query = '';
  String _sort = 'number';

  Skill get _skill => widget.skill;
  String get _type => _skill == Skill.co ? 'co_series' : 'ce_series';

  @override
  void initState() {
    super.initState();
    _load();
  }

  Future<void> _load() async {
    try {
      final res = await ref.read(apiClientProvider).get('${_skill.prefix}/categories/${widget.category['id']}/series');
      if (!mounted) return;
      setState(() {
        _series = J.list(res.data, ['series']);
        _loading = false;
        _error = null;
      });
    } catch (e) {
      if (mounted) {
        setState(() {
          _error = apiErrorText(context, e);
          _loading = false;
        });
      }
    }
  }

  List<Map<String, dynamic>> get _sorted {
    final q = _query.trim().toLowerCase();
    final list = _series.where((s) => q.isEmpty || J.s(s['name']).toLowerCase().contains(q)).toList();
    int byNumber(Map a, Map b) {
      final c = numberIn(J.s(a['name'])).compareTo(numberIn(J.s(b['name'])));
      return c != 0 ? c : J.s(a['name']).compareTo(J.s(b['name']));
    }

    list.sort((a, b) => switch (_sort) {
          'newest' => (J.date(b['created_at']) ?? DateTime(0)).compareTo(J.date(a['created_at']) ?? DateTime(0)),
          'questions' => J.i(a['total_questions']).compareTo(J.i(b['total_questions'])) != 0 ? J.i(a['total_questions']).compareTo(J.i(b['total_questions'])) : byNumber(a, b),
          _ => byNumber(a, b),
        });
    return list;
  }

  Future<void> _edit([Map<String, dynamic>? series]) async {
    final saved = await showAdminPanel<bool>(context, builder: (_) => SeriesEditor(skill: _skill, categoryId: J.i(widget.category['id']), series: series));
    if (saved == true) _load();
  }

  Future<void> _delete(Map<String, dynamic> s) async {
    final fr = context.isFrench;
    final n = J.i(s['total_questions']);
    final ok = await confirmAdmin(
      context,
      title: fr ? 'Supprimer « ${J.s(s['name'])} » ?' : 'Delete “${J.s(s['name'])}”?',
      message: fr
          ? 'Ses $n questions${_skill == Skill.co ? ' et leurs audios' : ''} seront aussi supprimées. Action irréversible.'
          : 'Its $n questions${_skill == Skill.co ? ' and their audio files' : ''} are deleted too. This can’t be undone.',
      confirmLabel: fr ? 'Supprimer' : 'Delete',
    );
    if (!ok || !mounted) return;
    try {
      await ref.read(apiClientProvider).delete('${_skill.prefix}/series/${s['id']}');
      if (mounted) adminToast(context, fr ? 'Série supprimée' : 'Series deleted');
      _load();
    } catch (e) {
      if (mounted) adminToast(context, apiErrorText(context, e), error: true);
    }
  }

  /// Compréhension écrite only: series read from their JSON files.
  void _import() => openLevel(context, CeImportScreen(category: widget.category)).then((_) => _load());

  void _openDetail(Map<String, dynamic> s, List<Map<String, dynamic>> order) {
    openLevel(context, SeriesDetailScreen(skill: _skill, categoryId: J.i(widget.category['id']), seriesId: J.i(s['id']), order: [for (final x in order) (J.i(x['id']), J.s(x['name']))])).then((_) => _load());
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final counts = <int, int>{};
    for (final s in _series) {
      final c = J.i(s['total_questions']);
      if (c > 0) counts[c] = (counts[c] ?? 0) + 1;
    }
    final typical = counts.isEmpty ? 0 : (counts.entries.toList()..sort((a, b) => b.value != a.value ? b.value.compareTo(a.value) : b.key.compareTo(a.key))).first.key;
    final short = _series.where((s) => typical > 0 && J.i(s['total_questions']) < typical).toList();
    final totalQ = _series.fold<int>(0, (t, s) => t + J.i(s['total_questions']));
    final withIntro = _series.where((s) => s['intro_audio_kdrive_file_id'] != null).length;
    final sorted = _sorted;

    return ExamScaffold(
      title: J.s(widget.category['name']),
      subtitle: fr
          ? '${_series.length} séries · $totalQ questions${_skill == Skill.co ? ' · $withIntro avec intro audio' : ''}'
          : '${_series.length} series · $totalQ questions${_skill == Skill.co ? ' · $withIntro with intro audio' : ''}',
      skill: _skill,
      fab: ExamFab(fr ? 'Nouvelle série' : 'New series', onPressed: _edit),
      body: ExamBody(
        loading: _loading,
        error: _error,
        onRefresh: _load,
        empty: _series.isEmpty,
        emptyState: Column(mainAxisSize: MainAxisSize.min, children: [
          AdminEmpty(
            icon: Icons.description_outlined,
            title: fr ? 'Aucune série' : 'No series yet',
            message: _skill == Skill.co
                ? (fr
                    ? 'Créez la première série, puis ajoutez ses questions. Une série complète avec ses audios s’importe depuis le site web.'
                    : 'Create the first series, then add its questions. A whole series with its audio files is imported from the website.')
                : (fr
                    ? 'Créez la première série puis ajoutez ses questions, ou importez des séries depuis leurs fichiers JSON.'
                    : 'Create the first series then add its questions, or import series from their JSON files.'),
          ),
          if (_skill == Skill.ce) ...[
            AdminButton(fr ? 'Importer des séries (JSON)' : 'Import series (JSON)', icon: Icons.upload_file_outlined, primary: false, onPressed: _import),
            const SizedBox(height: 16),
          ],
        ]),
        toolbar: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            AdminSearchField(hint: fr ? 'Rechercher une série' : 'Search series', onChanged: (v) => setState(() => _query = v)),
            const SizedBox(height: 8),
            AdminFilterChips<String>(
              options: [
                FilterOption('number', fr ? 'Par numéro' : 'By number'),
                FilterOption('newest', fr ? 'Plus récentes' : 'Newest first'),
                FilterOption('questions', fr ? 'Moins de questions' : 'Fewest questions'),
              ],
              selected: _sort,
              onSelected: (v) => setState(() => _sort = v),
            ),
          ],
        ),
        children: [
          if (_skill == Skill.co)
            Padding(
              padding: const EdgeInsets.only(bottom: 12),
              child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
                const Padding(padding: EdgeInsets.only(top: 1), child: Icon(Icons.info_outline, size: 16, color: AppColors.textMuted)),
                const SizedBox(width: 8),
                Expanded(
                  child: Text(
                    fr ? 'Une série complète avec ses audios s’importe depuis le site web.' : 'A whole series with its audio files is imported from the website.',
                    style: AppTypography.caption.copyWith(color: AppColors.textMuted, height: 1.35),
                  ),
                ),
              ]),
            ),
          if (_skill == Skill.ce)
            Padding(
              padding: const EdgeInsets.only(bottom: 12),
              child: Align(
                alignment: Alignment.centerLeft,
                child: AdminButton(fr ? 'Importer des séries (JSON)' : 'Import series (JSON)', icon: Icons.upload_file_outlined, primary: false, onPressed: _import),
              ),
            ),
          if (short.isNotEmpty)
            WarnNote(fr
                ? '${short.length} série(s) ont moins de $typical questions : ${short.take(6).map((s) => '${J.s(s['name'])} (${J.i(s['total_questions'])})').join(', ')}${short.length > 6 ? '…' : ''}'
                : '${short.length} series have fewer than $typical questions: ${short.take(6).map((s) => '${J.s(s['name'])} (${J.i(s['total_questions'])})').join(', ')}${short.length > 6 ? '…' : ''}'),
          if (sorted.isEmpty)
            AdminCard(child: AdminEmpty(icon: Icons.search_off, title: fr ? 'Aucune série ne correspond' : 'No series match your search'))
          else
            TreeGrid(children: [
              for (final s in sorted)
                TreeCard(
                  warn: short.contains(s),
                  leading: NumberBadge(numberIn(J.s(s['name'])) == 0 ? '–' : '${numberIn(J.s(s['name']))}', color: _skill.color),
                  title: J.s(s['name']),
                  subtitle: '${J.i(s['total_questions'])} questions · ${J.i(s['total_points'])} pts · ${J.i(s['duration_minutes'])} min'
                      '${_skill == Skill.co && s['intro_audio_kdrive_file_id'] != null ? (fr ? ' · avec intro audio' : ' · with intro audio') : ''}',
                  footer: CefrBar({for (final e in J.map(s['cefr_distribution']).entries) e.key: J.n(e.value)}),
                  onTap: () => _openDetail(s, sorted),
                  menu: [
                    menuItem(Icons.edit_outlined, fr ? 'Modifier' : 'Edit details', () => _edit(s)),
                    menuItem(Icons.send_outlined, fr ? 'Attribuer…' : 'Assign…', () => openLevel(context, AssignContentScreen(preselect: ['$_type:${s['id']}']))),
                    menuItem(Icons.delete_outline, fr ? 'Supprimer' : 'Delete series', () => _delete(s), danger: true),
                  ],
                ),
            ]),
        ],
      ),
    );
  }
}

// ── Series detail ──────────────────────────────────────────────────────────

class SeriesDetailScreen extends ConsumerStatefulWidget {
  final Skill skill;
  final int categoryId;
  final int seriesId;

  /// The list the admin came from, for previous / next.
  final List<(int, String)> order;

  const SeriesDetailScreen({super.key, required this.skill, required this.categoryId, required this.seriesId, this.order = const []});

  @override
  ConsumerState<SeriesDetailScreen> createState() => _SeriesDetailScreenState();
}

class _SeriesDetailScreenState extends ConsumerState<SeriesDetailScreen> {
  Map<String, dynamic>? _d;
  bool _loading = true;
  String? _error;
  String _level = 'all';
  String _query = '';
  int? _open;
  String? _introUrl;

  // One player for the play buttons of the question rows.
  AudioPlayer? _player;
  StreamSubscription<PlayerState>? _playerSub;
  int? _playing;
  bool _playLoading = false;

  Skill get _skill => widget.skill;
  bool get _co => _skill == Skill.co;

  @override
  void initState() {
    super.initState();
    _load();
  }

  @override
  void dispose() {
    _playerSub?.cancel();
    _player?.dispose();
    super.dispose();
  }

  /// Plays the audio of a question from its row, or stops it.
  Future<void> _togglePlay(Map<String, dynamic> q) async {
    final id = J.i(q['id']);
    final failed = context.isFrench ? 'L’audio n’a pas pu être lu.' : 'The audio could not be played.';
    final player = _player ??= AudioPlayer();
    _playerSub ??= player.playerStateStream.listen((s) {
      if (s.processingState == ProcessingState.completed && mounted) setState(() => _playing = null);
    });
    if (_playing == id) {
      setState(() {
        _playing = null;
        _playLoading = false;
      });
      await player.stop();
      return;
    }
    setState(() {
      _playing = id;
      _playLoading = true;
    });
    try {
      await player.stop();
      await player.setUrl(await authedUrl(ref, '/tcf/co/questions/$id/audio'));
      if (!mounted || _playing != id) return;
      setState(() => _playLoading = false);
      await player.play();
    } catch (_) {
      if (!mounted || _playing != id) return;
      setState(() {
        _playing = null;
        _playLoading = false;
      });
      adminToast(context, failed, error: true);
    }
  }

  void _stopPlay() {
    if (_playing == null) return;
    _player?.stop();
    setState(() {
      _playing = null;
      _playLoading = false;
    });
  }

  Future<void> _load() async {
    try {
      final res = await ref.read(apiClientProvider).get('${_skill.prefix}/series/${widget.seriesId}');
      final d = J.map(res.data);
      String? intro;
      if (_co && d['intro_audio_kdrive_file_id'] != null) intro = await authedUrlOrNull(ref, '/tcf/co/series/${widget.seriesId}/intro-audio');
      if (!mounted) return;
      setState(() {
        _d = d;
        _introUrl = intro;
        _loading = false;
        _error = null;
      });
    } catch (e) {
      if (mounted) {
        setState(() {
          _error = apiErrorText(context, e);
          _loading = false;
        });
      }
    }
  }

  List<Map<String, dynamic>> get _questions => J.list(_d?['questions'])..sort((a, b) => J.i(a['question_order']).compareTo(J.i(b['question_order'])));

  Future<void> _editSeries() async {
    final saved = await showAdminPanel<bool>(context, builder: (_) => SeriesEditor(skill: _skill, categoryId: widget.categoryId, series: _d));
    if (saved == true) _load();
  }

  Future<void> _editQuestion([Map<String, dynamic>? q]) async {
    final saved = await showAdminPanel<bool>(context, tabletWidth: 600, builder: (_) => QuestionEditor(skill: _skill, seriesId: widget.seriesId, question: q));
    if (saved == true) _load();
  }

  Future<void> _deleteQuestion(Map<String, dynamic> q) async {
    final fr = context.isFrench;
    final ok = await confirmAdmin(
      context,
      title: fr ? 'Supprimer la question ${J.i(q['question_order'])} ?' : 'Delete question ${J.i(q['question_order'])}?',
      message: fr ? 'Action irréversible.' : 'This can’t be undone.',
      confirmLabel: fr ? 'Supprimer' : 'Delete',
    );
    if (!ok || !mounted) return;
    try {
      await ref.read(apiClientProvider).delete('${_skill.prefix}/questions/${q['id']}');
      if (mounted) adminToast(context, fr ? 'Question supprimée' : 'Question deleted');
      _load();
    } catch (e) {
      if (mounted) adminToast(context, apiErrorText(context, e), error: true);
    }
  }

  /// Swaps two neighbours on screen at once, then saves only those two rows.
  Future<void> _move(int index, int delta) async {
    final list = _questions;
    final j = index + delta;
    if (j < 0 || j >= list.length) return;
    final a = list[index], b = list[j];
    final oa = J.i(a['question_order']), ob = J.i(b['question_order']);
    final previous = _d;
    setState(() {
      _d = {
        ..._d!,
        'questions': [
          for (final q in list)
            if (q['id'] == a['id']) {...q, 'question_order': ob} else if (q['id'] == b['id']) {...q, 'question_order': oa} else q,
        ],
      };
    });
    try {
      await ref.read(apiClientProvider).put('${_skill.prefix}/series/${widget.seriesId}/questions/reorder', data: {
        'questions': [
          {'id': a['id'], 'question_order': ob},
          {'id': b['id'], 'question_order': oa},
        ],
      });
    } catch (e) {
      if (!mounted) return;
      setState(() => _d = previous);
      adminToast(context, context.isFrench ? 'Le nouvel ordre n’a pas pu être enregistré.' : 'The new order could not be saved.', error: true);
    }
  }

  void _goTo(int id) {
    Navigator.of(context).pushReplacement(MaterialPageRoute(
      builder: (_) => SeriesDetailScreen(skill: _skill, categoryId: widget.categoryId, seriesId: id, order: widget.order),
    ));
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final d = _d;
    final pos = widget.order.indexWhere((e) => e.$1 == widget.seriesId);
    final prev = pos > 0 ? widget.order[pos - 1] : null;
    final next = pos >= 0 && pos < widget.order.length - 1 ? widget.order[pos + 1] : null;
    final type = _co ? 'co_series' : 'ce_series';

    return ExamScaffold(
      title: d == null ? (fr ? 'Série' : 'Series') : J.s(d['name']),
      subtitle: d == null || J.s(d['description']).isEmpty ? null : J.s(d['description']),
      skill: _skill,
      actions: [
        if (widget.order.length > 1) ...[
          IconButton(tooltip: prev?.$2, onPressed: prev == null ? null : () => _goTo(prev.$1), icon: const Icon(Icons.chevron_left)),
          IconButton(tooltip: next?.$2, onPressed: next == null ? null : () => _goTo(next.$1), icon: const Icon(Icons.chevron_right)),
        ],
        if (d != null)
          PopupMenuButton<VoidCallback>(
            onSelected: (a) => a(),
            itemBuilder: (_) => [
              menuItem(Icons.edit_outlined, fr ? 'Modifier la série' : 'Edit series', _editSeries),
              menuItem(Icons.send_outlined, fr ? 'Attribuer…' : 'Assign…', () => openLevel(context, AssignContentScreen(preselect: ['$type:${widget.seriesId}']))),
            ],
          ),
      ],
      fab: d == null ? null : ExamFab(fr ? 'Question' : 'Add question', onPressed: _editQuestion),
      body: _body(context),
    );
  }

  Widget _body(BuildContext context) {
    final fr = context.isFrench;
    if (_loading) return const AdminLoading();
    if (_error != null && _d == null) return AdminError(message: _error!, onRetry: _load);
    final d = _d!;
    final questions = _questions;
    final dist = {for (final l in cefrLevels) l: 0};
    for (final q in questions) {
      final l = J.s(q['cefr_level']);
      if (dist.containsKey(l)) dist[l] = dist[l]! + 1;
    }
    final thresholds = _parseThresholds(d['cefr_thresholds']);
    final points = questions.fold<num>(0, (t, q) => t + J.n(q['points']));
    final missingAudio = _co ? questions.where((q) => q['audio_kdrive_file_id'] == null).length : 0;
    final noExplanation = _co ? 0 : questions.where((q) => J.s(q['explanation']).trim().isEmpty).length;
    final duration = J.i(d['duration_minutes']);
    final perQ = questions.isEmpty ? 0 : (duration * 60 / questions.length).round();
    final needle = _query.trim().toLowerCase();
    final shown = questions.where((q) {
      if (_level != 'all' && J.s(q['cefr_level']) != _level) return false;
      if (needle.isEmpty) return true;
      return [q['question_text'], q['passage_text'], q['option_a'], q['option_b'], q['option_c'], q['option_d']].map(J.s).join(' ').toLowerCase().contains(needle);
    }).toList();
    final reorderable = needle.isEmpty && _level == 'all';

    return AdminPage(
      onRefresh: _load,
      children: [
        AdminGrid(
          minTileWidth: 100,
          maxColumns: 3,
          spacing: 10,
          children: [
            StatTile(
              label: 'Questions',
              value: '${questions.length}',
              sub: missingAudio > 0
                  ? (fr ? '$missingAudio sans audio' : '$missingAudio without audio')
                  : noExplanation > 0
                      ? (fr ? '$noExplanation sans explication' : '$noExplanation without explanation')
                      : (_co ? (fr ? 'toutes avec audio' : 'all with audio') : (fr ? 'toutes expliquées' : 'all explained')),
              icon: Icons.help_outline,
              color: missingAudio > 0 || noExplanation > 0 ? AppColors.warn : _skill.color,
            ),
            StatTile(label: 'Points', value: AdminFmt.number(context, points), sub: fr ? 'score maximum' : 'maximum score', icon: Icons.star_outline, color: AppColors.good),
            StatTile(label: fr ? 'Durée' : 'Duration', value: '$duration min', sub: perQ > 0 ? (fr ? '≈ $perQ s par question' : '≈ $perQ s per question') : null, icon: Icons.timer_outlined, color: AppColors.warn),
          ],
        ),
        const SizedBox(height: 12),
        AdminCard(
          title: fr ? 'Niveaux · points requis' : 'Level mix · points needed',
          icon: Icons.stacked_bar_chart,
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              CefrBar(dist, height: 10),
              const SizedBox(height: 12),
              Wrap(
                spacing: 14,
                runSpacing: 8,
                children: [
                  for (final l in cefrLevels)
                    Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        Row(mainAxisSize: MainAxisSize.min, children: [
                          Container(width: 9, height: 9, decoration: BoxDecoration(color: Pill.levelColor(l), borderRadius: BorderRadius.circular(3))),
                          const SizedBox(width: 5),
                          Text('$l · ${dist[l]}', style: AppTypography.caption.copyWith(fontWeight: FontWeight.w800)),
                        ]),
                        Text(thresholds[l] == null ? '—' : '≥ ${thresholds[l]} pts', style: AppTypography.caption.copyWith(color: AppColors.textMuted, fontSize: 11)),
                      ],
                    ),
                ],
              ),
            ],
          ),
        ),
        if (_introUrl != null) ...[
          const SizedBox(height: 12),
          AdminCard(
            title: fr ? 'Audio d’introduction' : 'Introduction audio',
            icon: Icons.headphones_outlined,
            child: AudioPreviewPlayer(audioUrl: _introUrl, title: J.s(d['intro_audio_file_name']).isEmpty ? (fr ? 'Joué avant la question 1' : 'Played before question 1') : J.s(d['intro_audio_file_name'])),
          ),
        ],
        const SizedBox(height: 14),
        AdminSearchField(
          hint: _co ? (fr ? 'Rechercher dans les questions et réponses' : 'Search questions and answers') : (fr ? 'Questions, documents, réponses' : 'Questions, documents, answers'),
          onChanged: (v) => setState(() => _query = v),
        ),
        const SizedBox(height: 8),
        AdminFilterChips<String>(
          options: [
            FilterOption('all', fr ? 'Tous' : 'All', count: questions.length),
            for (final l in cefrLevels) if (dist[l]! > 0) FilterOption(l, l, count: dist[l]),
          ],
          selected: _level,
          onSelected: (v) => setState(() => _level = v),
        ),
        if (!reorderable && questions.length > 1)
          Padding(
            padding: const EdgeInsets.only(top: 6),
            child: Text(fr ? 'Effacez la recherche et le filtre pour réordonner.' : 'Clear the search and level filter to reorder questions.', style: AppTypography.caption.copyWith(color: AppColors.textMuted)),
          ),
        const SizedBox(height: 10),
        if (questions.isEmpty)
          AdminCard(child: AdminEmpty(icon: Icons.help_outline, title: fr ? 'Aucune question' : 'No questions yet', message: fr ? 'Ajoutez la première question de la série.' : 'Add the first question of this series.'))
        else if (shown.isEmpty)
          AdminCard(child: AdminEmpty(icon: Icons.search_off, title: fr ? 'Aucune question ne correspond' : 'No question matches'))
        else
          for (final q in shown)
            Padding(
              padding: const EdgeInsets.only(bottom: 8),
              child: _QuestionCard(
                q: q,
                skill: _skill,
                open: _open == J.i(q['id']),
                onToggle: () {
                  // The opened question has its own player: the row player gives way.
                  _stopPlay();
                  setState(() => _open = _open == J.i(q['id']) ? null : J.i(q['id']));
                },
                playing: _playing == J.i(q['id']),
                playLoading: _playing == J.i(q['id']) && _playLoading,
                onPlay: _co && q['audio_kdrive_file_id'] != null && _open != J.i(q['id']) ? () => _togglePlay(q) : null,
                canUp: reorderable && questions.indexOf(q) > 0,
                canDown: reorderable && questions.indexOf(q) < questions.length - 1,
                onUp: () => _move(questions.indexOf(q), -1),
                onDown: () => _move(questions.indexOf(q), 1),
                onEdit: () => _editQuestion(q),
                onDelete: () => _deleteQuestion(q),
              ),
            ),
        const SizedBox(height: 72),
      ],
    );
  }
}

class _QuestionCard extends ConsumerWidget {
  final Map<String, dynamic> q;
  final Skill skill;
  final bool open;
  final VoidCallback onToggle;
  final bool canUp;
  final bool canDown;
  final VoidCallback onUp;
  final VoidCallback onDown;
  final VoidCallback onEdit;
  final VoidCallback onDelete;

  /// Plays or stops the audio from the row (Compréhension Orale).
  final VoidCallback? onPlay;
  final bool playing;
  final bool playLoading;

  const _QuestionCard({
    required this.q,
    required this.skill,
    required this.open,
    required this.onToggle,
    this.onPlay,
    this.playing = false,
    this.playLoading = false,
    required this.canUp,
    required this.canDown,
    required this.onUp,
    required this.onDown,
    required this.onEdit,
    required this.onDelete,
  });

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final fr = context.isFrench;
    final co = skill == Skill.co;
    final level = J.s(q['cefr_level']);
    final answer = J.s(q['correct_answer']);
    final hasImage = co ? q['image_kdrive_file_id'] != null : J.s(q['image_url']).isNotEmpty;
    final hasAudio = q['audio_kdrive_file_id'] != null;
    final hasDocument = !co && J.s(q['passage_text']).trim().isNotEmpty;
    return Material(
      color: AppColors.pureWhite,
      borderRadius: BorderRadius.circular(14),
      child: Container(
        decoration: BoxDecoration(borderRadius: BorderRadius.circular(14), border: Border.all(color: open ? skill.color.withValues(alpha: 0.5) : AppColors.border)),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            InkWell(
              borderRadius: BorderRadius.circular(14),
              onTap: onToggle,
              child: Padding(
                padding: const EdgeInsets.fromLTRB(12, 10, 4, 10),
                child: Row(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    NumberBadge('${J.i(q['question_order'])}', color: skill.color, size: 34),
                    const SizedBox(width: 10),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(J.s(q['question_text']).isNotEmpty ? J.s(q['question_text']) : J.s(q['passage_text']).replaceAll(RegExp(r'\*\*|\||\[image[^\]]*\]|-{3,}'), ' ').replaceAll(RegExp(r'\s+'), ' ').trim(), style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink), maxLines: open ? 20 : 2, overflow: TextOverflow.ellipsis),
                          const SizedBox(height: 5),
                          Wrap(
                            spacing: 6,
                            runSpacing: 4,
                            crossAxisAlignment: WrapCrossAlignment.center,
                            children: [
                              Pill(level, color: Pill.levelColor(level)),
                              Text('${J.n(q['points'])} pts · ${fr ? 'réponse' : 'answer'} $answer', style: AppTypography.caption.copyWith(color: AppColors.textMuted)),
                              if (hasDocument)
                                Tooltip(message: fr ? 'Document en texte' : 'Document as text', child: const Icon(Icons.article_outlined, size: 15, color: AppColors.textMuted)),
                              if (hasImage) Tooltip(message: fr ? 'Avec une image' : 'Has an image', child: const Icon(Icons.image_outlined, size: 15, color: AppColors.textMuted)),
                              if (co && !hasAudio) Pill(fr ? 'Sans audio' : 'No audio', color: AppColors.warn, icon: Icons.warning_amber_rounded),
                            ],
                          ),
                        ],
                      ),
                    ),
                    if (onPlay != null)
                      IconButton(
                        tooltip: playing ? (fr ? 'Arrêter' : 'Stop') : (fr ? 'Écouter' : 'Listen'),
                        onPressed: onPlay,
                        constraints: const BoxConstraints(minWidth: 44, minHeight: 44),
                        icon: playLoading
                            ? SizedBox(width: 20, height: 20, child: CircularProgressIndicator(strokeWidth: 2, color: skill.color))
                            : Icon(playing ? Icons.stop_circle_outlined : Icons.play_circle_outline, color: skill.color, size: 26),
                      ),
                    PopupMenuButton<VoidCallback>(
                      icon: const Icon(Icons.more_vert, color: AppColors.textMuted),
                      onSelected: (a) => a(),
                      itemBuilder: (_) => [
                        menuItem(Icons.edit_outlined, fr ? 'Modifier' : 'Edit', onEdit),
                        if (canUp) menuItem(Icons.arrow_upward, fr ? 'Monter' : 'Move up', onUp),
                        if (canDown) menuItem(Icons.arrow_downward, fr ? 'Descendre' : 'Move down', onDown),
                        menuItem(Icons.delete_outline, fr ? 'Supprimer' : 'Delete', onDelete, danger: true),
                      ],
                    ),
                  ],
                ),
              ),
            ),
            if (open) _QuestionDetail(q: q, skill: skill),
          ],
        ),
      ),
    );
  }
}

class _QuestionDetail extends ConsumerStatefulWidget {
  final Map<String, dynamic> q;
  final Skill skill;
  const _QuestionDetail({required this.q, required this.skill});

  @override
  ConsumerState<_QuestionDetail> createState() => _QuestionDetailState();
}

class _QuestionDetailState extends ConsumerState<_QuestionDetail> {
  String? _audio;
  String? _image;

  @override
  void initState() {
    super.initState();
    _resolve();
  }

  Future<void> _resolve() async {
    final q = widget.q;
    final co = widget.skill == Skill.co;
    final audio = co && q['audio_kdrive_file_id'] != null ? await authedUrlOrNull(ref, '/tcf/co/questions/${q['id']}/audio') : null;
    // A reading document keeps its image when it needs one (shown under the text).
    final image = co
        ? (q['image_kdrive_file_id'] != null ? await authedUrlOrNull(ref, '/tcf/co/questions/${q['id']}/image') : null)
        : (J.s(q['image_url']).isNotEmpty ? await authedUrlOrNull(ref, J.s(q['image_url'])) : null);
    if (mounted) {
      setState(() {
        _audio = audio;
        _image = image;
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final q = widget.q;
    final answer = J.s(q['correct_answer']);
    return Container(
      padding: const EdgeInsets.fromLTRB(12, 0, 12, 12),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          const Divider(color: AppColors.borderSoft),
          if (_audio != null) ...[
            AudioPreviewPlayer(audioUrl: _audio, title: J.s(q['audio_file_name']).isEmpty ? null : J.s(q['audio_file_name'])),
            if (J.s(q['audio_file_name']).isNotEmpty)
              Padding(
                padding: const EdgeInsets.only(top: 4),
                child: Text(
                  fr ? 'Fichier audio : ${J.s(q['audio_file_name'])}' : 'Audio file: ${J.s(q['audio_file_name'])}',
                  style: AppTypography.caption.copyWith(color: AppColors.textMuted),
                ),
              ),
            const SizedBox(height: 10),
          ],
          if (J.s(q['passage_text']).isNotEmpty) ...[
            Container(
              padding: const EdgeInsets.all(14),
              decoration: BoxDecoration(
                color: AppColors.pureWhite,
                borderRadius: BorderRadius.circular(12),
                border: Border.all(color: Skill.ce.color.withValues(alpha: 0.35)),
              ),
              child: CeDocumentView(J.s(q['passage_text'])),
            ),
            const SizedBox(height: 10),
          ],
          if (_image != null) ...[
            ClipRRect(
              borderRadius: BorderRadius.circular(10),
              child: ConstrainedBox(
                constraints: const BoxConstraints(maxHeight: 260),
                child: Image.network(
                  _image!,
                  fit: BoxFit.contain,
                  errorBuilder: (_, _, _) => Container(
                    height: 80,
                    color: AppColors.borderSoft,
                    alignment: Alignment.center,
                    child: Text(fr ? 'Image indisponible' : 'Image unavailable', style: AppTypography.caption),
                  ),
                ),
              ),
            ),
            const SizedBox(height: 10),
          ],
          for (final k in ['A', 'B', 'C', 'D'])
            Container(
              margin: const EdgeInsets.only(bottom: 6),
              padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 8),
              decoration: BoxDecoration(
                color: answer == k ? AppColors.goodBg : AppColors.frenchPaper,
                borderRadius: BorderRadius.circular(10),
                border: Border.all(color: answer == k ? AppColors.good.withValues(alpha: 0.4) : AppColors.borderSoft),
              ),
              child: Row(
                children: [
                  Text(k, style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w800, color: answer == k ? AppColors.good : AppColors.textMuted)),
                  const SizedBox(width: 10),
                  Expanded(child: Text(J.s(q['option_${k.toLowerCase()}']).isEmpty ? '—' : J.s(q['option_${k.toLowerCase()}']), style: AppTypography.bodySmall)),
                  if (answer == k) const Icon(Icons.check_circle, color: AppColors.good, size: 18),
                ],
              ),
            ),
          if (widget.skill == Skill.ce)
            Container(
              margin: const EdgeInsets.only(top: 4),
              padding: const EdgeInsets.all(10),
              decoration: BoxDecoration(
                color: J.s(q['explanation']).isEmpty ? AppColors.frenchPaper : const Color(0xFFEFF6FF),
                borderRadius: BorderRadius.circular(10),
              ),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(fr ? 'EXPLICATION' : 'EXPLANATION', style: AppTypography.caption.copyWith(fontSize: 10.5, fontWeight: FontWeight.w800, letterSpacing: 0.6, color: const Color(0xFF2563EB))),
                  const SizedBox(height: 3),
                  Text(
                    J.s(q['explanation']).isEmpty ? (fr ? 'Pas encore d’explication.' : 'No explanation yet.') : J.s(q['explanation']),
                    style: AppTypography.bodySmall.copyWith(height: 1.45, color: J.s(q['explanation']).isEmpty ? AppColors.textMuted : const Color(0xFF1E3A8A)),
                  ),
                ],
              ),
            ),
        ],
      ),
    );
  }
}

// ── Media picking ──────────────────────────────────────────────────────────

class _PickedFile {
  final String path;
  final String name;
  const _PickedFile(this.path, this.name);
}

Future<_PickedFile?> _pick(List<String> extensions) async {
  final res = await FilePicker.platform.pickFiles(type: FileType.custom, allowedExtensions: extensions);
  final f = res?.files.single;
  if (f == null || f.path == null) return null;
  return _PickedFile(f.path!, f.name);
}

class _FileSlot extends StatelessWidget {
  final IconData icon;
  final String label;
  final String? current;
  final _PickedFile? picked;
  final VoidCallback onPick;
  final VoidCallback? onClear;
  final bool required;

  const _FileSlot({required this.icon, required this.label, this.current, this.picked, required this.onPick, this.onClear, this.required = false});

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final name = picked?.name ?? current;
    return Container(
      margin: const EdgeInsets.only(bottom: 12),
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(color: AppColors.pureWhite, borderRadius: BorderRadius.circular(12), border: Border.all(color: AppColors.border)),
      child: Row(
        children: [
          Icon(icon, color: AppColors.adminAccent),
          const SizedBox(width: 10),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text('$label${required ? ' *' : ''}', style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700)),
                Text(
                  name ?? (fr ? 'Aucun fichier' : 'No file'),
                  style: AppTypography.caption.copyWith(color: picked != null ? AppColors.good : AppColors.textMuted),
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                ),
              ],
            ),
          ),
          if (onClear != null && name != null) IconButton(onPressed: onClear, icon: const Icon(Icons.close, size: 18, color: AppColors.textMuted)),
          TextButton(onPressed: onPick, child: Text(name == null ? (fr ? 'Choisir' : 'Choose') : (fr ? 'Remplacer' : 'Replace'))),
        ],
      ),
    );
  }
}

const _audioExt = ['mp3', 'wav', 'ogg', 'm4a', 'webm'];
const _imageExt = ['jpg', 'jpeg', 'png', 'gif', 'webp'];

// ── Series editor ──────────────────────────────────────────────────────────

class SeriesEditor extends ConsumerStatefulWidget {
  final Skill skill;
  final int categoryId;
  final Map<String, dynamic>? series;
  const SeriesEditor({super.key, required this.skill, required this.categoryId, this.series});

  @override
  ConsumerState<SeriesEditor> createState() => _SeriesEditorState();
}

class _SeriesEditorState extends ConsumerState<SeriesEditor> {
  final _form = GlobalKey<FormState>();
  late final _name = TextEditingController(text: J.s(widget.series?['name']));
  late final _description = TextEditingController(text: J.s(widget.series?['description']));
  late final _duration = TextEditingController(text: widget.series == null ? '60' : '${J.i(widget.series!['duration_minutes'])}');
  late final Map<String, TextEditingController> _thresholds = () {
    final t = _parseThresholds(widget.series?['cefr_thresholds']);
    return {for (final l in cefrLevels) l: TextEditingController(text: t[l] == null ? '' : '${t[l]}')};
  }();
  _PickedFile? _intro;
  bool _saving = false;

  @override
  void dispose() {
    _name.dispose();
    _description.dispose();
    _duration.dispose();
    for (final c in _thresholds.values) {
      c.dispose();
    }
    super.dispose();
  }

  Future<void> _save() async {
    final fr = context.isFrench;
    if (!_form.currentState!.validate()) return;
    final t = {for (final l in cefrLevels) l: parseNum(_thresholds[l]!.text) ?? 0};
    for (var i = 1; i < cefrLevels.length; i++) {
      if (t[cefrLevels[i]]! < t[cefrLevels[i - 1]]!) {
        adminToast(context, fr ? 'Les seuils doivent être croissants (A1 ≤ A2 ≤ … ≤ C2).' : 'Thresholds must go up: A1 ≤ A2 ≤ B1 ≤ B2 ≤ C1 ≤ C2.', error: true);
        return;
      }
    }
    setState(() => _saving = true);
    final editing = widget.series != null;
    final url = editing ? '${widget.skill.prefix}/series/${widget.series!['id']}' : '${widget.skill.prefix}/categories/${widget.categoryId}/series';
    final duration = parseNum(_duration.text)!.round();
    try {
      final api = ref.read(apiClientProvider);
      dynamic body;
      if (widget.skill == Skill.co) {
        body = FormData.fromMap({
          'name': _name.text.trim(),
          'description': _description.text.trim(),
          'duration_minutes': '$duration',
          'cefr_thresholds': jsonEncode(t),
          if (_intro != null) 'intro_audio': await MultipartFile.fromFile(_intro!.path, filename: _intro!.name),
        });
      } else {
        body = {
          'name': _name.text.trim(),
          'description': _description.text.trim().isEmpty ? null : _description.text.trim(),
          'duration_minutes': duration,
          'cefr_thresholds': t,
        };
      }
      if (editing) {
        await api.put(url, data: body);
      } else {
        await api.post(url, data: body);
      }
      if (!mounted) return;
      adminToast(context, editing ? (fr ? 'Série mise à jour' : 'Series updated') : (fr ? 'Série créée' : 'Series created'));
      Navigator.pop(context, true);
    } catch (e) {
      if (mounted) {
        setState(() => _saving = false);
        adminToast(context, apiErrorText(context, e), error: true);
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final wide = wideForm(context);
    return Form(
      key: _form,
      child: AdminPanel(
        title: widget.series == null ? (fr ? 'Nouvelle série' : 'New series') : (fr ? 'Modifier la série' : 'Edit series'),
        subtitle: widget.skill.label(fr),
        actions: [
          AdminButton(fr ? 'Annuler' : 'Cancel', primary: false, onPressed: () => Navigator.pop(context)),
          AdminButton(fr ? 'Enregistrer' : 'Save', busy: _saving, onPressed: _save),
        ],
        children: [
          const SizedBox(height: 10),
          AdminField(label: fr ? 'Nom' : 'Name', controller: _name, hint: 'Série 1', validator: (v) => (v ?? '').trim().isEmpty ? (fr ? 'Obligatoire' : 'Required') : null),
          AdminField(label: 'Description', controller: _description, maxLines: 2),
          NumberField(label: fr ? 'Durée (minutes)' : 'Duration (minutes)', controller: _duration, min: 1),
          if (widget.skill == Skill.co)
            _FileSlot(
              icon: Icons.headphones_outlined,
              label: fr ? 'Audio d’introduction (facultatif)' : 'Introduction audio (optional)',
              current: J.s(widget.series?['intro_audio_file_name']).isEmpty ? null : J.s(widget.series?['intro_audio_file_name']),
              picked: _intro,
              onPick: () async {
                final f = await _pick(_audioExt);
                if (f != null) setState(() => _intro = f);
              },
            ),
          PanelSection(fr ? 'Seuils CECR (points minimum)' : 'CEFR thresholds (minimum points)'),
          Text(fr ? 'Valeurs croissantes : A1 ≤ A2 ≤ B1 ≤ B2 ≤ C1 ≤ C2' : 'Ascending: A1 ≤ A2 ≤ B1 ≤ B2 ≤ C1 ≤ C2', style: AppTypography.caption.copyWith(color: AppColors.textMuted)),
          const SizedBox(height: 10),
          FieldGrid(
            columns: wide ? 6 : 3,
            spacing: 8,
            children: [for (final l in cefrLevels) NumberField(label: l, controller: _thresholds[l]!, min: 0)],
          ),
        ],
      ),
    );
  }
}

// ── Question editor ────────────────────────────────────────────────────────

class QuestionEditor extends ConsumerStatefulWidget {
  final Skill skill;
  final int seriesId;
  final Map<String, dynamic>? question;
  const QuestionEditor({super.key, required this.skill, required this.seriesId, this.question});

  @override
  ConsumerState<QuestionEditor> createState() => _QuestionEditorState();
}

class _QuestionEditorState extends ConsumerState<QuestionEditor> {
  final _form = GlobalKey<FormState>();
  Map<String, dynamic>? get _q => widget.question;
  late final _text = TextEditingController(text: J.s(_q?['question_text']));
  late final _passage = TextEditingController(text: J.s(_q?['passage_text']));
  late final _explanation = TextEditingController(text: J.s(_q?['explanation']));
  late final _options = {for (final k in ['a', 'b', 'c', 'd']) k: TextEditingController(text: J.s(_q?['option_$k']))};
  late final _points = TextEditingController(text: _q == null ? '1' : '${J.n(_q!['points'])}');
  late String? _answer = _q == null ? null : J.s(_q!['correct_answer']);
  late String? _level = _q == null ? null : J.s(_q!['cefr_level']);
  _PickedFile? _audio;
  _PickedFile? _image;
  bool _removeImage = false;
  bool _saving = false;

  bool get _co => widget.skill == Skill.co;

  @override
  void dispose() {
    _text.dispose();
    _passage.dispose();
    _explanation.dispose();
    _points.dispose();
    for (final c in _options.values) {
      c.dispose();
    }
    super.dispose();
  }

  Future<void> _save() async {
    final fr = context.isFrench;
    if (!_form.currentState!.validate()) return;
    if (_answer == null || _level == null) {
      adminToast(context, fr ? 'Choisissez la bonne réponse et le niveau.' : 'Choose the correct answer and the level.', error: true);
      return;
    }
    if (_co && _q == null && _audio == null) {
      adminToast(context, fr ? 'L’audio est obligatoire en compréhension orale.' : 'An audio file is required for listening questions.', error: true);
      return;
    }
    setState(() => _saving = true);
    try {
      final body = FormData.fromMap({
        if (_audio != null) 'audio': await MultipartFile.fromFile(_audio!.path, filename: _audio!.name),
        if (_image != null) 'image': await MultipartFile.fromFile(_image!.path, filename: _image!.name),
        if (!_co && _q != null && _image == null && _removeImage) 'remove_image': 'true',
        'question_text': _text.text.trim(),
        if (!_co) 'passage_text': _passage.text.trim(),
        if (!_co) 'explanation': _explanation.text.trim(),
        for (final e in _options.entries) 'option_${e.key}': e.value.text.trim(),
        'correct_answer': _answer,
        'cefr_level': _level,
        'points': '${parseNum(_points.text) ?? 1}',
      });
      final api = ref.read(apiClientProvider);
      if (_q == null) {
        await api.post('${widget.skill.prefix}/series/${widget.seriesId}/questions', data: body);
      } else {
        await api.put('${widget.skill.prefix}/questions/${_q!['id']}', data: body);
      }
      if (!mounted) return;
      adminToast(context, _q == null ? (fr ? 'Question ajoutée' : 'Question added') : (fr ? 'Question mise à jour' : 'Question updated'));
      Navigator.pop(context, true);
    } catch (e) {
      if (mounted) {
        setState(() => _saving = false);
        adminToast(context, apiErrorText(context, e), error: true);
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final wide = wideForm(context);
    String? required(String? v) => (v ?? '').trim().isEmpty ? (fr ? 'Obligatoire' : 'Required') : null;
    final existingImage = _co ? J.s(_q?['image_file_name']) : (J.s(_q?['image_url']).isNotEmpty ? (fr ? 'Image actuelle' : 'Current image') : '');
    return Form(
      key: _form,
      child: AdminPanel(
        title: _q == null ? (fr ? 'Nouvelle question' : 'Add question') : (fr ? 'Question ${J.i(_q!['question_order'])}' : 'Question ${J.i(_q!['question_order'])}'),
        subtitle: widget.skill.label(fr),
        actions: [
          AdminButton(fr ? 'Annuler' : 'Cancel', primary: false, onPressed: () => Navigator.pop(context)),
          AdminButton(fr ? 'Enregistrer' : 'Save', busy: _saving, onPressed: _save),
        ],
        children: [
          const SizedBox(height: 10),
          if (_co)
            _FileSlot(
              icon: Icons.headphones_outlined,
              label: 'Audio',
              required: _q == null,
              current: J.s(_q?['audio_file_name']).isEmpty ? null : J.s(_q?['audio_file_name']),
              picked: _audio,
              onPick: () async {
                final f = await _pick(_audioExt);
                if (f != null) setState(() => _audio = f);
              },
            ),
          _FileSlot(
            icon: Icons.image_outlined,
            label: fr ? 'Image (facultative)' : 'Image (optional)',
            current: _removeImage || existingImage.isEmpty ? null : existingImage,
            picked: _image,
            onPick: () async {
              final f = await _pick(_imageExt);
              if (f != null) setState(() => _image = f);
            },
            onClear: _co
                ? null
                : () => setState(() {
                      _image = null;
                      _removeImage = true;
                    }),
          ),
          if (!_co)
            AdminField(
              label: fr ? 'Document (le texte que lit l’apprenant)' : 'Document (the text learners read)',
              controller: _passage,
              maxLines: 8,
            ),
          AdminField(label: fr ? 'Énoncé' : 'Question text', controller: _text, maxLines: 3, validator: required),
          PanelSection(fr ? 'Options de réponse' : 'Answer options'),
          FieldGrid(
            columns: wide ? 2 : 1,
            children: [
              for (final e in _options.entries)
                AdminField(label: 'Option ${e.key.toUpperCase()}', controller: e.value, validator: required),
            ],
          ),
          PanelSection(fr ? 'Bonne réponse' : 'Correct answer'),
          SegmentedButton<String>(
            segments: [for (final k in ['A', 'B', 'C', 'D']) ButtonSegment(value: k, label: Text(k, style: const TextStyle(fontWeight: FontWeight.w800)))],
            selected: {?_answer},
            emptySelectionAllowed: true,
            showSelectedIcon: false,
            onSelectionChanged: (v) => setState(() => _answer = v.isEmpty ? null : v.first),
          ),
          PanelSection(fr ? 'Niveau CECR' : 'CEFR level'),
          Wrap(
            spacing: 8,
            runSpacing: 8,
            children: [
              for (final l in cefrLevels)
                ChoiceChip(
                  label: Text(l, style: TextStyle(fontWeight: FontWeight.w800, color: _level == l ? AppColors.pureWhite : Pill.levelColor(l))),
                  selected: _level == l,
                  selectedColor: Pill.levelColor(l),
                  showCheckmark: false,
                  onSelected: (_) => setState(() => _level = l),
                ),
            ],
          ),
          const SizedBox(height: 14),
          NumberField(label: 'Points', controller: _points, decimal: true, min: 0),
          if (!_co)
            AdminField(
              label: fr ? 'Explication (montrée dans la correction)' : 'Explanation (shown in the correction)',
              controller: _explanation,
              maxLines: 5,
            ),
        ],
      ),
    );
  }
}

/// ── Listening analytics ────────────────────────────────────────────────────

/// How a student or a batch does in Compréhension Orale, on the 699-point scale.
class CoAnalyticsScreen extends ConsumerStatefulWidget {
  const CoAnalyticsScreen({super.key});

  @override
  ConsumerState<CoAnalyticsScreen> createState() => _CoAnalyticsScreenState();
}

class _CoAnalyticsScreenState extends ConsumerState<CoAnalyticsScreen> {
  String _mode = 'batch';
  List<Map<String, dynamic>> _students = [];
  List<Map<String, dynamic>> _batches = [];
  int? _selected;
  Map<String, dynamic>? _data;
  bool _loadingLists = true;
  bool _loading = false;
  String? _error;

  static String levelOf(num p) => p >= 600 ? 'C2' : p >= 500 ? 'C1' : p >= 400 ? 'B2' : p >= 300 ? 'B1' : p >= 200 ? 'A2' : 'A1';

  @override
  void initState() {
    super.initState();
    _lists();
  }

  Future<void> _lists() async {
    final api = ref.read(apiClientProvider);
    setState(() {
      _loadingLists = true;
      _error = null;
    });
    try {
      final r = await Future.wait([api.get('/users', queryParameters: {'role': 'student'}), api.get('/batches')]);
      if (!mounted) return;
      setState(() {
        _students = J.list(r[0].data, ['users'])..sort((a, b) => J.name(a).toLowerCase().compareTo(J.name(b).toLowerCase()));
        _batches = J.list(r[1].data, ['batches'])..sort((a, b) => J.s(a['name']).toLowerCase().compareTo(J.s(b['name']).toLowerCase()));
        _loadingLists = false;
      });
    } catch (e) {
      if (mounted) {
        setState(() {
          _loadingLists = false;
          _error = apiErrorText(context, e);
        });
      }
    }
  }

  Future<void> _load(int id) async {
    setState(() {
      _selected = id;
      _loading = true;
      _error = null;
    });
    try {
      final res = await ref.read(apiClientProvider).get('/tcf/admin/co/analytics/${_mode == 'batch' ? 'batch' : 'student'}/$id');
      if (mounted) {
        setState(() {
          _data = J.map(res.data);
          _loading = false;
        });
      }
    } catch (e) {
      if (mounted) {
        setState(() {
          _error = apiErrorText(context, e);
          _loading = false;
        });
      }
    }
  }

  Future<void> _refresh() async {
    if (_selected != null) {
      await _load(_selected!);
    } else if (_students.isEmpty && _batches.isEmpty) {
      await _lists();
    }
  }

  String _nameOf(Map<String, dynamic> x) => _mode == 'batch' ? J.s(x['name']) : J.name(x);

  /// The batch or the student to analyse, from a list that can be searched.
  Future<void> _choose() async {
    final fr = context.isFrench;
    final list = _mode == 'batch' ? _batches : _students;
    final id = await showAdminPanel<int>(
      context,
      builder: (_) => _ChoicePanel(
        title: _mode == 'batch' ? (fr ? 'Choisir une promotion' : 'Choose a batch') : (fr ? 'Choisir un étudiant' : 'Choose a student'),
        hint: _mode == 'batch' ? (fr ? 'Nom ou niveau' : 'Name or level') : (fr ? 'Nom ou e-mail' : 'Name or email'),
        selected: _selected,
        items: [
          for (final x in list) (J.i(x['id']), _nameOf(x), _mode == 'batch' ? J.s(x['french_level']) : J.s(x['email'])),
        ],
      ),
    );
    if (id != null && mounted) _load(id);
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final list = _mode == 'batch' ? _batches : _students;
    final chosen = _selected == null ? null : list.where((x) => J.i(x['id']) == _selected).firstOrNull;
    return ExamScaffold(
      title: fr ? 'Analyse de l’écoute' : 'Listening analytics',
      subtitle: fr ? 'Compréhension orale · score sur 699' : 'Compréhension orale · scored out of 699',
      skill: Skill.co,
      body: _loadingLists
          ? const AdminLoading()
          : AdminPage(
              onRefresh: _refresh,
              toolbar: Column(
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  SegmentedButton<String>(
                    segments: [
                      ButtonSegment(value: 'batch', icon: const Icon(Icons.groups_outlined, size: 18), label: Text(fr ? 'Promotion' : 'Batch')),
                      ButtonSegment(value: 'student', icon: const Icon(Icons.person_outline, size: 18), label: Text(fr ? 'Étudiant' : 'Student')),
                    ],
                    selected: {_mode},
                    showSelectedIcon: false,
                    onSelectionChanged: (v) => setState(() {
                      _mode = v.first;
                      _selected = null;
                      _data = null;
                      if (_students.isNotEmpty || _batches.isNotEmpty) _error = null;
                    }),
                  ),
                  const SizedBox(height: 8),
                  InkWell(
                    onTap: _choose,
                    borderRadius: BorderRadius.circular(10),
                    child: InputDecorator(
                      isEmpty: chosen == null,
                      decoration: adminInputDecoration(
                        _mode == 'batch' ? (fr ? 'Choisir une promotion' : 'Choose a batch') : (fr ? 'Choisir un étudiant' : 'Choose a student'),
                        suffix: const Icon(Icons.search, size: 20, color: AppColors.textMuted),
                      ),
                      child: chosen == null ? null : Text(_nameOf(chosen), style: AppTypography.bodyMedium, maxLines: 1, overflow: TextOverflow.ellipsis),
                    ),
                  ),
                ],
              ),
              children: [
                if (_loading)
                  const AdminLoading()
                else if (_error != null)
                  AdminError(message: _error!, onRetry: _selected == null ? _lists : _refresh)
                else if (_data == null)
                  AdminCard(
                    child: AdminEmpty(
                      icon: Icons.insights_outlined,
                      title: fr ? 'Choisissez qui analyser' : 'Choose who to analyse',
                      message: _mode == 'batch'
                          ? (fr ? '${_batches.length} promotions dans la liste' : '${_batches.length} batches in the list')
                          : (fr ? '${_students.length} étudiants dans la liste' : '${_students.length} students in the list'),
                    ),
                  )
                else if (_mode == 'batch')
                  ..._batch(context, _data!)
                else
                  ..._student(context, _data!),
              ],
            ),
    );
  }

  Widget _dist(String title, dynamic raw) {
    final m = J.map(raw);
    return AdminCard(
      title: title,
      icon: Icons.bar_chart,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          CefrBar({for (final l in cefrLevels) l: J.n(m[l])}, height: 10),
          const SizedBox(height: 10),
          Wrap(spacing: 12, runSpacing: 6, children: [
            for (final l in cefrLevels) Text('$l · ${J.i(m[l])}', style: AppTypography.caption.copyWith(fontWeight: FontWeight.w700, color: Pill.levelColor(l))),
          ]),
        ],
      ),
    );
  }

  /// One line of a list: a name, what is known about it, a score and a level.
  /// [flag] replaces the score by a warning (a student with no attempt).
  Widget _row(String name, String sub, String score, String level, {String? flag}) => ListTile(
        dense: true,
        contentPadding: EdgeInsets.zero,
        title: Text(name, style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700, color: flag == null ? null : AppColors.bad), maxLines: 1, overflow: TextOverflow.ellipsis),
        subtitle: sub.isEmpty ? null : Text(sub, style: AppTypography.caption.copyWith(color: AppColors.textMuted)),
        trailing: flag != null
            ? Pill(flag, color: AppColors.bad, icon: Icons.warning_amber_rounded)
            : Row(mainAxisSize: MainAxisSize.min, children: [
                Text(score, style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w800, color: AppColors.good)),
                const SizedBox(width: 8),
                if (level.isNotEmpty) Pill(level, color: Pill.levelColor(level)),
              ]),
      );

  /// What the figures say, in sentences.
  Widget _insights(BuildContext context, List<(IconData, String, Color)> lines) => AdminCard(
        title: context.isFrench ? 'À retenir' : 'Insights',
        icon: Icons.lightbulb_outline,
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            for (final l in lines)
              Padding(
                padding: const EdgeInsets.symmetric(vertical: 4),
                child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
                  Padding(padding: const EdgeInsets.only(top: 2), child: Icon(l.$1, size: 16, color: l.$3)),
                  const SizedBox(width: 8),
                  Expanded(child: Text(l.$2, style: AppTypography.bodySmall.copyWith(color: AppColors.text, height: 1.4))),
                ]),
              ),
          ],
        ),
      );

  /// The score of each attempt, oldest first, coloured by the level reached.
  Widget _progression(BuildContext context, List<Map<String, dynamic>> steps) {
    final fr = context.isFrench;
    final first = J.date(steps.first['date']);
    final last = J.date(steps.last['date']);
    return AdminCard(
      title: fr ? 'Progression des scores' : 'Score progression',
      icon: Icons.show_chart,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          SizedBox(
            height: 170,
            child: BarChart(
              BarChartData(
                minY: 0,
                maxY: 699,
                borderData: FlBorderData(show: false),
                gridData: FlGridData(
                  drawVerticalLine: false,
                  horizontalInterval: 100,
                  checkToShowHorizontalLine: (v) => v >= 200 && v <= 600,
                  getDrawingHorizontalLine: (_) => const FlLine(color: AppColors.borderSoft, strokeWidth: 1),
                ),
                titlesData: FlTitlesData(
                  topTitles: const AxisTitles(sideTitles: SideTitles(showTitles: false)),
                  rightTitles: const AxisTitles(sideTitles: SideTitles(showTitles: false)),
                  bottomTitles: const AxisTitles(sideTitles: SideTitles(showTitles: false)),
                  leftTitles: AxisTitles(
                    sideTitles: SideTitles(
                      showTitles: true,
                      reservedSize: 28,
                      interval: 100,
                      getTitlesWidget: (v, _) => v >= 200 && v <= 600 && v % 100 == 0
                          ? Text(levelOf(v), style: AppTypography.caption.copyWith(fontSize: 10, fontWeight: FontWeight.w700, color: Pill.levelColor(levelOf(v))))
                          : const SizedBox.shrink(),
                    ),
                  ),
                ),
                barTouchData: BarTouchData(
                  touchTooltipData: BarTouchTooltipData(
                    getTooltipColor: (_) => AppColors.ink,
                    getTooltipItem: (group, _, _, _) {
                      final a = steps[group.x];
                      return BarTooltipItem(
                        '${J.s(a['series'])}\n${J.n(a['earned'])}/${J.n(a['total'])} · ${J.s(a['level'])}\n${AdminFmt.dayShort(context, J.date(a['date']))}',
                        AppTypography.caption.copyWith(color: AppColors.pureWhite, fontWeight: FontWeight.w700, height: 1.35),
                      );
                    },
                  ),
                ),
                barGroups: [
                  for (final (i, a) in steps.indexed)
                    BarChartGroupData(x: i, barRods: [
                      BarChartRodData(
                        toY: J.n(a['earned']).clamp(0, 699).toDouble(),
                        width: steps.length > 12 ? 8 : 14,
                        borderRadius: BorderRadius.circular(3),
                        color: Pill.levelColor(J.s(a['level'])),
                      ),
                    ]),
                ],
              ),
            ),
          ),
          const SizedBox(height: 8),
          Text(
            fr
                ? '${steps.length} tentatives, de la plus ancienne (${AdminFmt.dayShort(context, first)}) à la plus récente (${AdminFmt.dayShort(context, last)}). Touchez une barre pour voir la série.'
                : '${steps.length} attempts, from the oldest (${AdminFmt.dayShort(context, first)}) to the latest (${AdminFmt.dayShort(context, last)}). Touch a bar to see the series.',
            style: AppTypography.caption.copyWith(color: AppColors.textMuted, height: 1.35),
          ),
        ],
      ),
    );
  }

  List<Widget> _student(BuildContext context, Map<String, dynamic> d) {
    final fr = context.isFrench;
    final name = J.s(J.map(d['student'])['name']).trim();
    if (J.i(d['total_attempts']) == 0) {
      return [
        AdminCard(
          child: AdminEmpty(
            icon: Icons.headphones_outlined,
            title: fr ? 'Aucune tentative en compréhension orale' : 'No listening attempt yet',
            message: fr ? '${name.isEmpty ? 'Cet étudiant' : name} n’a encore terminé aucune série.' : '${name.isEmpty ? 'This student' : name} has not finished any series yet.',
          ),
        ),
      ];
    }
    final series = J.list(d['series_breakdown']);
    final steps = J.list(d['score_progression']);
    final byBest = [...series]..sort((a, b) => J.n(b['best_earned']).compareTo(J.n(a['best_earned'])));
    final level = J.s(d['overall_level']);
    return [
      AdminGrid(minTileWidth: 150, maxColumns: 4, spacing: 10, children: [
        StatTile(label: fr ? 'Tentatives' : 'Attempts', value: '${J.i(d['total_attempts'])}', icon: Icons.replay),
        StatTile(label: fr ? 'Séries faites' : 'Series practiced', value: '${J.i(d['series_count'])}', icon: Icons.library_books_outlined, color: const Color(0xFF7C3AED)),
        StatTile(label: fr ? 'Meilleur score moyen' : 'Avg best score', value: '${J.n(d['overall_earned'])}/${J.n(d['overall_total'])}', icon: Icons.emoji_events_outlined, color: AppColors.good),
        StatTile(label: fr ? 'Niveau' : 'Overall level', value: level.isEmpty ? '—' : level, icon: Icons.school_outlined, color: Pill.levelColor(level)),
      ]),
      const SizedBox(height: 12),
      _insights(context, [
        (
          Icons.school_outlined,
          fr
              ? 'Niveau global en CO : $level, d’après le meilleur score de ${series.length} série${series.length > 1 ? 's' : ''}.'
              : 'Overall CO level: $level, based on the best score across ${series.length} series.',
          Pill.levelColor(level),
        ),
        if (byBest.isNotEmpty)
          (
            Icons.arrow_upward,
            fr
                ? 'Meilleure série : ${J.s(byBest.first['series_name'])} (${J.n(byBest.first['best_earned'])}/${J.n(byBest.first['best_total'])}).'
                : 'Best series: ${J.s(byBest.first['series_name'])} (${J.n(byBest.first['best_earned'])}/${J.n(byBest.first['best_total'])}).',
            AppColors.good,
          ),
        if (byBest.length > 1)
          (
            Icons.arrow_downward,
            fr
                ? 'Série la plus faible : ${J.s(byBest.last['series_name'])} (${J.n(byBest.last['best_earned'])}/${J.n(byBest.last['best_total'])}).'
                : 'Weakest series: ${J.s(byBest.last['series_name'])} (${J.n(byBest.last['best_earned'])}/${J.n(byBest.last['best_total'])}).',
            AppColors.warn,
          ),
      ]),
      if (steps.length >= 2) ...[
        const SizedBox(height: 12),
        _progression(context, steps),
      ],
      const SizedBox(height: 12),
      _dist(fr ? 'Répartition CECRL (toutes tentatives)' : 'CEFR distribution (all attempts)', d['cefr_distribution']),
      const SizedBox(height: 12),
      if (series.isNotEmpty)
        AdminCard(
          title: fr ? 'Par série' : 'Series breakdown',
          icon: Icons.emoji_events_outlined,
          child: Column(children: [
            for (final s in series)
              _row(
                J.s(s['series_name']),
                fr
                    ? '${J.i(s['attempts'])} tentative${J.i(s['attempts']) > 1 ? 's' : ''} · dernière ${J.n(s['latest_earned'])}/${J.n(s['latest_total'])}'
                    : '${J.i(s['attempts'])} attempt${J.i(s['attempts']) == 1 ? '' : 's'} · latest ${J.n(s['latest_earned'])}/${J.n(s['latest_total'])}',
                '${J.n(s['best_earned'])}/${J.n(s['best_total'])}',
                levelOf(J.n(s['best_earned'])),
              ),
          ]),
        ),
      const SizedBox(height: 12),
      if (J.list(d['recent_attempts']).isNotEmpty)
        AdminCard(
          title: fr ? 'Dernières tentatives' : 'Recent attempts',
          icon: Icons.history,
          child: Column(children: [
            for (final a in J.list(d['recent_attempts']).take(5))
              _row(
                J.s(a['series_name']),
                [
                  AdminFmt.dateTime(context, J.date(a['completed_at'])),
                  if (J.i(a['total_questions']) > 0) (fr ? '${J.i(a['correct_count'])}/${J.i(a['total_questions'])} bonnes' : '${J.i(a['correct_count'])}/${J.i(a['total_questions'])} correct'),
                  if (secondsText(J.n(a['time_spent_seconds'])).isNotEmpty) secondsText(J.n(a['time_spent_seconds'])),
                ].join(' · '),
                '${J.n(a['earned_points'])}/${J.n(a['total_points'])}',
                J.s(a['level']),
              ),
          ]),
        ),
    ];
  }

  List<Widget> _batch(BuildContext context, Map<String, dynamic> d) {
    final fr = context.isFrench;
    final students = J.i(d['student_count']);
    final practiced = J.i(d['students_with_attempts']);
    final idle = students - practiced;
    final batchName = J.s(J.map(d['batch'])['name']);
    final everyone = J.list(d['per_student']);
    if (J.i(d['total_attempts']) == 0) {
      return [
        AdminCard(
          child: AdminEmpty(
            icon: Icons.headphones_outlined,
            title: fr ? 'Aucune tentative en compréhension orale' : 'No listening attempt yet',
            message: students == 0
                ? (fr ? '${batchName.isEmpty ? 'Cette promotion' : batchName} n’a pas encore d’étudiants.' : '${batchName.isEmpty ? 'This batch' : batchName} has no students yet.')
                : (fr
                    ? 'Aucun des $students étudiants de ${batchName.isEmpty ? 'cette promotion' : batchName} n’a encore terminé de série.'
                    : 'None of the $students students of ${batchName.isEmpty ? 'this batch' : batchName} has finished a series yet.'),
          ),
        ),
      ];
    }
    final level = J.s(d['overall_level']);
    final top = J.list(d['leaderboard']).firstOrNull;
    final share = students == 0 ? 0 : (practiced / students * 100).round();
    return [
      AdminGrid(minTileWidth: 150, maxColumns: 5, spacing: 10, children: [
        StatTile(
          label: fr ? 'Étudiants' : 'Students',
          value: '$students',
          sub: fr ? '$practiced se sont entraînés' : '$practiced have practised',
          icon: Icons.groups_outlined,
          color: idle > 0 ? AppColors.warn : AppColors.adminAccent,
        ),
        StatTile(label: fr ? 'Tentatives' : 'Attempts', value: '${J.i(d['total_attempts'])}', icon: Icons.replay, color: const Color(0xFF7C3AED)),
        StatTile(
          label: fr ? 'Moyenne' : 'Average',
          value: '${J.n(d['batch_avg'])}/699',
          sub: fr ? 'meilleur score ${J.n(d['batch_best'])}' : 'best score ${J.n(d['batch_best'])}',
          icon: Icons.functions,
          color: AppColors.good,
        ),
        StatTile(
          label: fr ? 'Médiane' : 'Median',
          value: '${J.n(d['batch_median'])}',
          sub: fr ? 'écart-type ${J.n(d['batch_std_dev'])}' : 'std deviation ${J.n(d['batch_std_dev'])}',
          icon: Icons.align_vertical_center,
          color: AppColors.warn,
        ),
        StatTile(label: fr ? 'Niveau' : 'Batch level', value: level.isEmpty ? '—' : level, icon: Icons.school_outlined, color: Pill.levelColor(level)),
      ]),
      const SizedBox(height: 12),
      _insights(context, [
        (
          Icons.how_to_reg_outlined,
          fr
              ? '$practiced étudiant${practiced > 1 ? 's' : ''} sur $students ${practiced > 1 ? 'se sont entraînés' : 's’est entraîné'} ($share %).'
              : '$practiced of $students student${students == 1 ? '' : 's'} ${practiced == 1 ? 'has' : 'have'} practised ($share%).',
          AppColors.adminAccent,
        ),
        (
          Icons.functions,
          fr
              ? 'Moyenne de la promotion : ${J.n(d['batch_avg'])} points (niveau $level), médiane ${J.n(d['batch_median'])}, écart-type ${J.n(d['batch_std_dev'])}.'
              : 'Batch average: ${J.n(d['batch_avg'])} pts (level $level), median ${J.n(d['batch_median'])}, standard deviation ${J.n(d['batch_std_dev'])}.',
          AppColors.good,
        ),
        if (top != null)
          (
            Icons.emoji_events_outlined,
            fr
                ? 'Meilleur score : ${J.s(top['name']).trim()}, ${J.n(top['best_earned'])}/${J.n(top['best_total'])}.'
                : 'Top performer: ${J.s(top['name']).trim()}, ${J.n(top['best_earned'])}/${J.n(top['best_total'])}.',
            AppColors.good,
          ),
        if (idle > 0)
          (
            Icons.warning_amber_rounded,
            fr
                ? (idle > 1 ? '$idle étudiants n’ont encore fait aucune série de CO.' : '1 étudiant n’a encore fait aucune série de CO.')
                : (idle > 1 ? '$idle students have not attempted any CO series yet.' : '1 student has not attempted any CO series yet.'),
            AppColors.warn,
          ),
      ]),
      const SizedBox(height: 12),
      AdminGrid(minTileWidth: 320, maxColumns: 2, children: [
        _dist(fr ? 'Niveau des étudiants (meilleur score)' : 'Student levels (best score)', d['level_distribution_by_student']),
        _dist(fr ? 'Répartition CECRL (toutes tentatives)' : 'CEFR distribution (all attempts)', d['cefr_distribution']),
      ]),
      const SizedBox(height: 12),
      if (J.list(d['leaderboard']).isNotEmpty)
        AdminCard(
          title: fr ? 'Classement' : 'Leaderboard',
          icon: Icons.emoji_events_outlined,
          child: Column(children: [
            for (final (i, s) in J.list(d['leaderboard']).indexed)
              _row(
                '${i + 1}.  ${J.s(s['name']).trim()}',
                fr
                    ? '${J.i(s['attempts'])} tentative${J.i(s['attempts']) > 1 ? 's' : ''} · ${J.i(s['series_count'])} série${J.i(s['series_count']) > 1 ? 's' : ''} · moyenne ${J.n(s['avg_earned'])}'
                    : '${J.i(s['attempts'])} attempt${J.i(s['attempts']) == 1 ? '' : 's'} · ${J.i(s['series_count'])} series · avg ${J.n(s['avg_earned'])}',
                '${J.n(s['best_earned'])}/${J.n(s['best_total'])}',
                J.s(s['level']),
              ),
          ]),
        ),
      const SizedBox(height: 12),
      if (J.list(d['series_stats']).isNotEmpty)
        AdminCard(
          title: fr ? 'Par série' : 'Series performance',
          icon: Icons.library_books_outlined,
          child: Column(children: [
            for (final s in J.list(d['series_stats']))
              _row(
                J.s(s['series_name']),
                [
                  fr ? '${J.i(s['attempts'])} tentative${J.i(s['attempts']) > 1 ? 's' : ''}' : '${J.i(s['attempts'])} attempt${J.i(s['attempts']) == 1 ? '' : 's'}',
                  fr ? '${J.i(s['student_count'])} étudiant${J.i(s['student_count']) > 1 ? 's' : ''}' : '${J.i(s['student_count'])} student${J.i(s['student_count']) == 1 ? '' : 's'}',
                  fr ? 'moyenne ${J.n(s['avg_earned'])}' : 'avg ${J.n(s['avg_earned'])}',
                  if (J.s(s['best_student']).trim().isNotEmpty) (fr ? 'meilleur : ${J.s(s['best_student']).trim()}' : 'best: ${J.s(s['best_student']).trim()}'),
                ].join(' · '),
                '${J.n(s['best_earned'])}',
                J.s(s['level']),
              ),
          ]),
        ),
      const SizedBox(height: 12),
      if (everyone.isNotEmpty)
        AdminCard(
          title: fr ? 'Tous les étudiants' : 'All students',
          icon: Icons.people_outline,
          child: Column(children: [
            for (final s in everyone)
              J.i(s['attempts']) > 0
                  ? _row(
                      J.s(s['name']).trim(),
                      fr
                          ? '${J.i(s['attempts'])} tentative${J.i(s['attempts']) > 1 ? 's' : ''} · ${J.i(s['series_count'])} série${J.i(s['series_count']) > 1 ? 's' : ''} · moyenne ${J.n(s['avg_earned'])}'
                          : '${J.i(s['attempts'])} attempt${J.i(s['attempts']) == 1 ? '' : 's'} · ${J.i(s['series_count'])} series · avg ${J.n(s['avg_earned'])}',
                      '${J.n(s['best_earned'])}/${J.n(s['best_total'])}',
                      J.s(s['level']),
                    )
                  : _row(J.s(s['name']).trim(), J.s(s['email']), '', '', flag: fr ? 'Aucune tentative' : 'No attempt'),
          ]),
        ),
    ];
  }
}

/// A list to choose one batch or one student from, with a search field.
class _ChoicePanel extends StatefulWidget {
  final String title;
  final String hint;
  final int? selected;

  /// Id, name and a second line (level, e-mail).
  final List<(int, String, String)> items;
  const _ChoicePanel({required this.title, required this.hint, required this.selected, required this.items});

  @override
  State<_ChoicePanel> createState() => _ChoicePanelState();
}

class _ChoicePanelState extends State<_ChoicePanel> {
  String _q = '';

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final q = _q.trim().toLowerCase();
    final shown = [for (final i in widget.items) if (q.isEmpty || '${i.$2} ${i.$3}'.toLowerCase().contains(q)) i];
    return AdminPanel(
      title: widget.title,
      subtitle: fr ? '${shown.length} sur ${widget.items.length}' : '${shown.length} of ${widget.items.length}',
      children: [
        const SizedBox(height: 8),
        AdminSearchField(hint: widget.hint, onChanged: (v) => setState(() => _q = v)),
        const SizedBox(height: 8),
        if (shown.isEmpty)
          AdminEmpty(icon: Icons.search_off, title: fr ? 'Aucun résultat' : 'No results')
        else
          AdminCard(
            padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 4),
            child: Column(children: [
              for (final (n, i) in shown.indexed) ...[
                if (n > 0) const Divider(height: 1, color: AppColors.borderSoft),
                InkWell(
                  onTap: () => Navigator.of(context).pop(i.$1),
                  child: ConstrainedBox(
                    constraints: const BoxConstraints(minHeight: 48),
                    child: Padding(
                      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
                      child: Row(children: [
                        Expanded(
                          child: Column(crossAxisAlignment: CrossAxisAlignment.start, mainAxisSize: MainAxisSize.min, children: [
                            Text(
                              i.$2.isEmpty ? '—' : i.$2,
                              style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700, color: i.$1 == widget.selected ? AppColors.adminAccent : AppColors.ink),
                              maxLines: 1,
                              overflow: TextOverflow.ellipsis,
                            ),
                            if (i.$3.isNotEmpty) Text(i.$3, style: AppTypography.caption.copyWith(color: AppColors.textMuted), maxLines: 1, overflow: TextOverflow.ellipsis),
                          ]),
                        ),
                        if (i.$1 == widget.selected) const Icon(Icons.check, size: 18, color: AppColors.adminAccent),
                      ]),
                    ),
                  ),
                ),
              ],
            ]),
          ),
      ],
    );
  }
}
