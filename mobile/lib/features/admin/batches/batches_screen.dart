import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../core/api/api_client.dart';
import '../../../core/constants/app_colors.dart';
import '../../../core/constants/app_typography.dart';
import '../../../core/localization/translations.dart';
import '../attendance/attendance_picker.dart' show PickChip;
import '../common/admin_export.dart';
import '../common/admin_kit.dart';
import '../common/admin_nav.dart';
import 'batch_detail_panel.dart';
import 'batch_editor_panel.dart';
import 'batch_filters.dart';
import 'batch_utils.dart';

/// Every batch of the school: filter by status, level, teacher and period,
/// sort, export, open one to manage its students and timetable, or create a
/// new one. A long press selects several batches to delete them together.
class BatchesScreen extends ConsumerStatefulWidget {
  const BatchesScreen({super.key});

  @override
  ConsumerState<BatchesScreen> createState() => _BatchesScreenState();
}

class _BatchesScreenState extends ConsumerState<BatchesScreen> {
  List<Map<String, dynamic>> _batches = [];
  List<Map<String, dynamic>> _teachers = [];
  bool _loading = true;
  String? _error;
  String _status = 'active';
  Set<String> _levels = {};
  Set<int> _teacherIds = {};
  DateTimeRange? _range;
  String _sort = 'status';
  String _search = '';
  int _searchKey = 0;
  final Set<int> _selected = {};
  bool _bulkBusy = false;

  @override
  void initState() {
    super.initState();
    _load();
  }

  Future<void> _load() async {
    setState(() {
      _loading = _batches.isEmpty;
      _error = null;
    });
    final api = ref.read(apiClientProvider);
    try {
      final results = await Future.wait([
        api.get('/batches'),
        api.get('/users/role/teachers').catchError((_) => api.get('/users', queryParameters: {'role': 'teacher'})),
      ]);
      if (!mounted) return;
      setState(() {
        _batches = J.list(results[0].data, ['batches']);
        _teachers = J.list(results[1].data, ['teachers', 'users']);
        _selected.removeWhere((id) => !_batches.any((b) => J.i(b['id']) == id));
        _loading = false;
      });
      _takeIntent();
    } catch (e) {
      if (!mounted) return;
      setState(() {
        _error = apiErrorText(context, e);
        _loading = false;
      });
    }
  }

  bool get _hasFilters => _search.trim().isNotEmpty || _levels.isNotEmpty || _teacherIds.isNotEmpty || _range != null;

  void _clearFilters() => setState(() {
        _search = '';
        _levels = {};
        _teacherIds = {};
        _range = null;
        _searchKey++;
      });

  static bool _empty(Map<String, dynamic> b) => BatchX.students(b) == 0 && BatchX.status(b) != 'ended';
  static DateTime _day(DateTime d) => DateTime(d.year, d.month, d.day);

  List<Map<String, dynamic>> get _filtered {
    final q = _search.trim().toLowerCase();
    final list = _batches.where((b) {
      final s = BatchX.status(b);
      if (_status == 'active' && s == 'ended') return false;
      if (_status == 'empty' && !_empty(b)) return false;
      if (_status != 'active' && _status != 'all' && _status != 'empty' && s != _status) return false;
      if (_levels.isNotEmpty && !_levels.contains(J.s(b['french_level']).toUpperCase())) return false;
      if (_teacherIds.isNotEmpty && !_teacherIds.contains(J.i(b['teacher_id']))) return false;
      if (_range != null) {
        // Kept when the batch runs at some point of the chosen period.
        final start = J.date(b['start_date']), end = J.date(b['end_date']);
        if (start == null || end == null) return false;
        if (_day(start).isAfter(_day(_range!.end)) || _day(end).isBefore(_day(_range!.start))) return false;
      }
      if (q.isEmpty) return true;
      return '${J.s(b['name'])} ${BatchX.teacher(b)}'.toLowerCase().contains(q);
    }).toList();
    final none = DateTime(2000);
    int byName(Map<String, dynamic> a, Map<String, dynamic> b) => J.s(a['name']).toLowerCase().compareTo(J.s(b['name']).toLowerCase());
    switch (_sort) {
      case 'name':
        list.sort(byName);
      case 'start':
        list.sort((a, b) => (J.date(b['start_date']) ?? none).compareTo(J.date(a['start_date']) ?? none));
      case 'end':
        list.sort((a, b) => (J.date(a['end_date']) ?? none).compareTo(J.date(b['end_date']) ?? none));
      case 'students':
        list.sort((a, b) => BatchX.students(b).compareTo(BatchX.students(a)));
      case 'level':
        list.sort((a, b) {
          final r = J.s(a['french_level']).toUpperCase().compareTo(J.s(b['french_level']).toUpperCase());
          return r != 0 ? r : byName(a, b);
        });
      default:
        // Running first, then upcoming (soonest first), then ended (latest first).
        int rank(Map<String, dynamic> b) => const {'running': 0, 'upcoming': 1, 'ended': 2}[BatchX.status(b)]!;
        list.sort((a, b) {
          final r = rank(a).compareTo(rank(b));
          if (r != 0) return r;
          final da = J.date(a['start_date']) ?? none;
          final db = J.date(b['start_date']) ?? none;
          return rank(a) == 2 ? db.compareTo(da) : da.compareTo(db);
        });
    }
    return list;
  }

  Future<void> _open(Map<String, dynamic> b) async {
    await showAdminPanel(context, tabletWidth: 560, builder: (_) => BatchDetailPanel(batch: b, teachers: _teachers, onChanged: _load));
  }

  /// Opens the form when the dashboard asked for it, once the list is
  /// ready (the screen may be opened for the first time by that request).
  void _takeIntent() {
    if (_loading || ref.read(adminIntentProvider) != AdminIntent.newBatch) return;
    ref.read(adminIntentProvider.notifier).state = null;
    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (mounted) _create();
    });
  }

  Future<void> _create() async {
    final saved = await showAdminPanel<bool>(context, tabletWidth: 600, builder: (_) => BatchEditorPanel(teachers: _teachers));
    if (saved == true) _load();
  }

  // ── Filters ──────────────────────────────────────────────────────────

  Future<void> _pickLevels() async {
    final fr = context.isFrench;
    final picked = await showAdminPanel<Set<String>>(
      context,
      builder: (_) => MultiPickPanel<String>(
        title: fr ? 'Niveaux' : 'Levels',
        items: [for (final l in BatchX.levels) MultiPickItem(l, l, BatchX.levelHint(l, fr))],
        selected: _levels,
      ),
    );
    if (picked != null && mounted) setState(() => _levels = picked);
  }

  Future<void> _pickTeachers() async {
    final fr = context.isFrench;
    final picked = await showAdminPanel<Set<int>>(
      context,
      builder: (_) => MultiPickPanel<int>(
        title: fr ? 'Professeurs' : 'Teachers',
        items: [for (final t in _teachers) MultiPickItem(J.i(t['id']), J.name(t), J.s(t['email']))],
        selected: _teacherIds,
      ),
    );
    if (picked != null && mounted) setState(() => _teacherIds = picked);
  }

  Future<void> _pickRange() async {
    final now = DateTime.now();
    final r = await showDateRangePicker(context: context, firstDate: DateTime(now.year - 6), lastDate: DateTime(now.year + 4), initialDateRange: _range);
    if (r != null && mounted) setState(() => _range = r);
  }

  String _teacherLabel(bool fr) {
    if (_teacherIds.isEmpty) return fr ? 'Professeur' : 'Teacher';
    if (_teacherIds.length > 1) return fr ? '${_teacherIds.length} professeurs' : '${_teacherIds.length} teachers';
    return J.name(_teachers.firstWhere((t) => J.i(t['id']) == _teacherIds.first, orElse: () => const {}));
  }

  // ── Several batches at once ──────────────────────────────────────────

  void _toggle(int id) => setState(() {
        if (!_selected.remove(id)) _selected.add(id);
      });

  Future<void> _deleteSelected() async {
    final fr = context.isFrench;
    final targets = _batches.where((b) => _selected.contains(J.i(b['id']))).toList();
    final n = targets.length;
    if (n == 0) return;
    final enrolled = targets.fold<int>(0, (s, b) => s + BatchX.students(b));
    final ok = await confirmAdmin(
      context,
      title: fr ? 'Supprimer $n promotion${n > 1 ? 's' : ''} ?' : 'Delete $n batch${n == 1 ? '' : 'es'}?',
      message: enrolled == 0
          ? (fr
              ? 'Aucun étudiant n’y est inscrit. Les emplois du temps sont supprimés aussi. Cette action est définitive.'
              : 'No student is enrolled in ${n == 1 ? 'it' : 'them'}. The timetable${n == 1 ? ' is' : 's are'} removed too. This cannot be undone.')
          : (fr
              ? '$enrolled inscription${enrolled > 1 ? 's sont supprimées' : ' est supprimée'} en même temps, ainsi que les emplois du temps. Les comptes des étudiants sont conservés. Cette action est définitive.'
              : '$enrolled enrolment${enrolled == 1 ? ' is' : 's are'} removed with ${n == 1 ? 'it' : 'them'}, and the timetable${n == 1 ? '' : 's'} too. Student accounts are kept. This cannot be undone.'),
      confirmLabel: fr ? 'Supprimer' : 'Delete',
    );
    if (!ok || !mounted) return;
    setState(() => _bulkBusy = true);
    final api = ref.read(apiClientProvider);
    var done = 0;
    for (final b in targets) {
      try {
        await api.delete('/batches/${J.i(b['id'])}');
        done++;
      } catch (_) {/* counted below */}
    }
    if (!mounted) return;
    setState(() {
      _bulkBusy = false;
      _selected.clear();
    });
    if (done == n) {
      adminToast(context, fr ? '$n promotion${n > 1 ? 's supprimées' : ' supprimée'}' : '$n batch${n == 1 ? '' : 'es'} deleted');
    } else {
      adminToast(
        context,
        fr ? '$done sur $n supprimée${done > 1 ? 's' : ''} : les autres n’ont pas pu être supprimées.' : '$done of $n deleted — the others could not be removed.',
        error: true,
      );
    }
    _load();
  }

  Future<void> _export(List<Map<String, dynamic>> list) async {
    final fr = context.isFrench;
    String day(dynamic v) => J.date(v) == null ? '' : adminFileDay(J.date(v));
    await saveAdminCsv(
      context,
      fileName: 'batches-${adminFileDay()}.csv',
      quoteAll: true,
      rows: [
        fr
            ? ['ID', 'Nom', 'Niveau', 'Professeur', 'Statut', 'Début', 'Fin', 'Étudiants', 'Fuseau horaire']
            : ['ID', 'Name', 'Level', 'Teacher', 'Status', 'Start', 'End', 'Students', 'Timezone'],
        for (final b in list)
          [
            J.i(b['id']),
            J.s(b['name']),
            J.s(b['french_level']).toUpperCase(),
            BatchX.teacher(b),
            BatchX.statusLabel(BatchX.status(b), fr),
            day(b['start_date']),
            day(b['end_date']),
            BatchX.students(b),
            J.s(b['timezone']).isEmpty ? 'UTC' : J.s(b['timezone']),
          ],
      ],
      emptyMessage: fr ? 'Aucune promotion à exporter avec ces filtres.' : 'There is no batch to export with these filters.',
    );
  }

  @override
  Widget build(BuildContext context) {
    ref.listen<AdminIntent?>(adminIntentProvider, (_, next) {
      if (next == AdminIntent.newBatch) _takeIntent();
    });
    final fr = context.isFrench;
    if (_loading) return const AdminLoading();
    if (_error != null && _batches.isEmpty) return AdminError(message: _error!, onRetry: _load);

    int count(String s) => _batches.where((b) => BatchX.status(b) == s).length;
    final running = count('running');
    final upcoming = count('upcoming');
    final ended = count('ended');
    final live = running + upcoming;
    final enrolled = _batches.where((b) => BatchX.status(b) != 'ended').fold<int>(0, (s, b) => s + BatchX.students(b));
    final empty = _batches.where(_empty).length;
    final list = _filtered;
    final selecting = _selected.isNotEmpty;
    final sorts = [
      ('status', fr ? 'En cours d’abord' : 'Running first'),
      ('name', fr ? 'Nom (A–Z)' : 'Name (A–Z)'),
      ('start', fr ? 'Début le plus récent' : 'Latest start'),
      ('end', fr ? 'Fin la plus proche' : 'Earliest end'),
      ('students', fr ? 'Le plus d’étudiants' : 'Most students'),
      ('level', fr ? 'Niveau' : 'Level'),
    ];
    void status(String s) => setState(() => _status = s);

    final page = AdminPage(
      onRefresh: _load,
      toolbar: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Row(
            children: [
              Expanded(
                child: AdminSearchField(key: ValueKey(_searchKey), hint: fr ? 'Promotion ou professeur' : 'Batch or teacher', onChanged: (v) => setState(() => _search = v)),
              ),
              const SizedBox(width: 10),
              AdminButton(fr ? 'Nouvelle' : 'New', icon: Icons.add, onPressed: _create),
            ],
          ),
          const SizedBox(height: 10),
          AdminFilterChips<String>(
            options: [
              FilterOption('active', fr ? 'Actives' : 'Active', count: live),
              FilterOption('running', BatchX.statusLabel('running', fr), count: running),
              FilterOption('upcoming', BatchX.statusLabel('upcoming', fr), count: upcoming),
              FilterOption('ended', fr ? 'Terminées' : 'Ended', count: ended),
              FilterOption('empty', fr ? 'Sans étudiants' : 'Without students', count: empty),
              FilterOption('all', fr ? 'Toutes' : 'All', count: _batches.length),
            ],
            selected: _status,
            onSelected: status,
          ),
          const SizedBox(height: 6),
          SingleChildScrollView(
            scrollDirection: Axis.horizontal,
            child: Row(
              children: [
                PickChip(
                  icon: Icons.signal_cellular_alt,
                  label: _levels.isEmpty ? (fr ? 'Niveau' : 'Level') : (BatchX.levels.where(_levels.contains).join(', ')),
                  active: _levels.isNotEmpty,
                  onTap: _pickLevels,
                ),
                const SizedBox(width: 6),
                PickChip(icon: Icons.co_present_outlined, label: _teacherLabel(fr), active: _teacherIds.isNotEmpty, onTap: _pickTeachers),
                const SizedBox(width: 6),
                PickChip(
                  icon: Icons.date_range,
                  label: _range == null ? (fr ? 'Période' : 'Period') : '${AdminFmt.dayShort(context, _range!.start)} – ${AdminFmt.dayShort(context, _range!.end)}',
                  active: _range != null,
                  onTap: _pickRange,
                ),
                if (_hasFilters) ...[
                  const SizedBox(width: 4),
                  TextButton(onPressed: _clearFilters, child: Text(fr ? 'Tout effacer' : 'Clear all')),
                ],
              ],
            ),
          ),
        ],
      ),
      children: [
        AdminGrid(
          minTileWidth: 150,
          maxColumns: 5,
          spacing: 10,
          children: [
            StatTile(
              label: fr ? 'En cours' : 'Running',
              value: '$running',
              sub: fr ? 'Ont commencé' : 'In progress now',
              icon: Icons.play_circle_outline,
              color: const Color(0xFF4F46E5),
              onTap: () => status('running'),
            ),
            StatTile(
              label: fr ? 'À venir' : 'Upcoming',
              value: '$upcoming',
              sub: fr ? 'Pas encore commencées' : 'Not started yet',
              icon: Icons.schedule,
              color: const Color(0xFF0891B2),
              onTap: () => status('upcoming'),
            ),
            StatTile(
              label: fr ? 'Terminées' : 'Ended',
              value: '$ended',
              sub: fr ? 'Période finie' : 'Finished',
              icon: Icons.history,
              color: AppColors.textMuted,
              onTap: () => status('ended'),
            ),
            StatTile(
              label: fr ? 'Inscriptions' : 'Enrolments',
              value: '$enrolled',
              sub: fr
                  ? '≈ ${live == 0 ? 0 : (enrolled / live).round()} par promotion active · ${_teachers.length} professeur${_teachers.length > 1 ? 's' : ''}'
                  : '≈ ${live == 0 ? 0 : (enrolled / live).round()} per active batch · ${_teachers.length} teacher${_teachers.length == 1 ? '' : 's'}',
              icon: Icons.school_outlined,
              color: AppColors.good,
            ),
            StatTile(
              label: fr ? 'Sans étudiants' : 'Without students',
              value: '$empty',
              sub: fr ? 'Promotions actives à remplir' : 'Active batches to fill',
              icon: Icons.warning_amber_rounded,
              color: empty > 0 ? AppColors.warn : AppColors.textMuted,
              onTap: () => status('empty'),
            ),
          ],
        ),
        const SizedBox(height: 8),
        Row(
          children: [
            Expanded(
              child: Text(
                fr ? '${list.length} promotion${list.length > 1 ? 's' : ''}' : '${list.length} batch${list.length == 1 ? '' : 'es'}',
                style: AppTypography.caption.copyWith(color: AppColors.textMuted, fontWeight: FontWeight.w600),
              ),
            ),
            PopupMenuButton<String>(
              tooltip: fr ? 'Trier' : 'Sort',
              icon: const Icon(Icons.sort, color: AppColors.textMuted),
              onSelected: (v) => setState(() => _sort = v),
              itemBuilder: (_) => [
                for (final s in sorts)
                  PopupMenuItem(
                    value: s.$1,
                    child: Row(
                      children: [
                        Expanded(child: Text(s.$2)),
                        if (_sort == s.$1) const Icon(Icons.check, size: 18, color: AppColors.adminAccent),
                      ],
                    ),
                  ),
              ],
            ),
            IconButton(
              tooltip: fr ? 'Exporter cette liste (CSV)' : 'Export this list (CSV)',
              icon: const Icon(Icons.download_outlined, color: AppColors.adminAccent),
              onPressed: () => _export(list),
            ),
          ],
        ),
        const SizedBox(height: 4),
        if (list.isEmpty)
          AdminCard(
            child: Column(
              children: [
                AdminEmpty(
                  icon: Icons.groups_outlined,
                  title: _batches.isEmpty ? (fr ? 'Aucune promotion' : 'No batches yet') : (fr ? 'Aucune promotion ne correspond' : 'No batches match'),
                  message: _batches.isEmpty
                      ? (fr ? 'Créez une première promotion avec son professeur et ses étudiants.' : 'Create a first batch with its teacher and students.')
                      : (fr ? 'Essayez un autre filtre.' : 'Try another filter.'),
                ),
                if (_batches.isNotEmpty)
                  Wrap(
                    spacing: 10,
                    runSpacing: 8,
                    alignment: WrapAlignment.center,
                    children: [
                      if (_hasFilters) AdminButton(fr ? 'Effacer les filtres' : 'Clear filters', primary: false, onPressed: _clearFilters),
                      if (_status != 'all') AdminButton(fr ? 'Voir toutes les promotions' : 'Show all batches', primary: false, onPressed: () => status('all')),
                    ],
                  ),
              ],
            ),
          )
        else ...[
          AdminGrid(
            minTileWidth: 300,
            maxColumns: 3,
            spacing: 12,
            children: [
              for (final b in list)
                _BatchCard(
                  b: b,
                  selecting: selecting,
                  selected: _selected.contains(J.i(b['id'])),
                  onTap: selecting ? () => _toggle(J.i(b['id'])) : () => _open(b),
                  onLongPress: () => _toggle(J.i(b['id'])),
                ),
            ],
          ),
          if (!selecting)
            Padding(
              padding: const EdgeInsets.only(top: 10),
              child: Text(
                fr ? 'Appui long sur une promotion pour en sélectionner plusieurs.' : 'Press and hold a batch to select several.',
                textAlign: TextAlign.center,
                style: AppTypography.caption.copyWith(color: AppColors.textSubtle),
              ),
            ),
        ],
      ],
    );

    if (!selecting) return page;
    final all = list.every((b) => _selected.contains(J.i(b['id'])));
    return Column(
      children: [
        Expanded(child: page),
        Material(
          color: AppColors.pureWhite,
          child: Container(
            decoration: const BoxDecoration(border: Border(top: BorderSide(color: AppColors.border))),
            padding: const EdgeInsets.fromLTRB(8, 4, 12, 10),
            child: SafeArea(
              top: false,
              child: Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  Row(
                    children: [
                      IconButton(
                        tooltip: fr ? 'Annuler la sélection' : 'Cancel the selection',
                        icon: const Icon(Icons.close, color: AppColors.textMuted),
                        onPressed: _bulkBusy ? null : () => setState(_selected.clear),
                      ),
                      Expanded(
                        child: Text(
                          fr ? '${_selected.length} sélectionnée${_selected.length > 1 ? 's' : ''}' : '${_selected.length} selected',
                          style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w800, color: AppColors.ink),
                        ),
                      ),
                      if (!all)
                        TextButton(
                          onPressed: _bulkBusy ? null : () => setState(() => _selected.addAll(list.map((b) => J.i(b['id'])))),
                          child: Text(fr ? 'Tout sélectionner (${list.length})' : 'Select all (${list.length})'),
                        ),
                    ],
                  ),
                  Padding(
                    padding: const EdgeInsets.only(left: 4),
                    child: SizedBox(
                      width: double.infinity,
                      child: AdminButton(
                        fr ? 'Supprimer la sélection (${_selected.length})' : 'Delete the selection (${_selected.length})',
                        icon: Icons.delete_outline,
                        primary: false,
                        danger: true,
                        busy: _bulkBusy,
                        onPressed: _deleteSelected,
                      ),
                    ),
                  ),
                ],
              ),
            ),
          ),
        ),
      ],
    );
  }
}

class _BatchCard extends StatelessWidget {
  final Map<String, dynamic> b;
  final bool selecting;
  final bool selected;
  final VoidCallback onTap;
  final VoidCallback onLongPress;
  const _BatchCard({required this.b, required this.selecting, required this.selected, required this.onTap, required this.onLongPress});

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final status = BatchX.status(b);
    final count = BatchX.students(b);
    final teacher = BatchX.teacher(b);
    final start = J.date(b['start_date']);
    final end = J.date(b['end_date']);
    final created = J.date(b['created_at']);
    final p = BatchX.progress(b);
    final soon = status == 'upcoming' && start != null ? start.difference(DateTime.now()).inDays : null;
    final left = status == 'running' && end != null ? end.difference(DateTime.now()).inDays : null;
    final small = AppTypography.caption.copyWith(color: AppColors.textMuted, fontSize: 11.5);
    return Material(
      color: selected ? AppColors.adminAccentBg : AppColors.pureWhite,
      borderRadius: BorderRadius.circular(14),
      child: InkWell(
        onTap: onTap,
        onLongPress: onLongPress,
        borderRadius: BorderRadius.circular(14),
        child: Container(
          padding: const EdgeInsets.all(14),
          decoration: BoxDecoration(
            borderRadius: BorderRadius.circular(14),
            border: Border.all(color: selected ? AppColors.adminAccent : (count == 0 && status != 'ended' ? AppColors.badBorder : AppColors.border)),
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                children: [
                  if (selecting) ...[
                    Icon(selected ? Icons.check_circle : Icons.radio_button_unchecked, size: 20, color: selected ? AppColors.adminAccent : AppColors.textSubtle),
                    const SizedBox(width: 8),
                  ],
                  Pill.level(J.s(b['french_level'])),
                  const SizedBox(width: 8),
                  Expanded(
                    child: Text(J.s(b['name']), style: AppTypography.bodyMedium.copyWith(fontWeight: FontWeight.w800, color: AppColors.ink), maxLines: 1, overflow: TextOverflow.ellipsis),
                  ),
                  Pill(BatchX.statusLabel(status, fr), color: BatchX.statusColor(status)),
                ],
              ),
              const SizedBox(height: 10),
              Row(
                children: [
                  const Icon(Icons.person_outline, size: 15, color: AppColors.textSubtle),
                  const SizedBox(width: 6),
                  Expanded(child: Text(teacher.isEmpty ? (fr ? 'Sans professeur' : 'Unassigned') : teacher, style: AppTypography.caption.copyWith(color: AppColors.text), maxLines: 1, overflow: TextOverflow.ellipsis)),
                  const Icon(Icons.groups_outlined, size: 15, color: AppColors.textSubtle),
                  const SizedBox(width: 4),
                  Text(
                    '$count',
                    style: AppTypography.caption.copyWith(fontWeight: FontWeight.w800, color: count == 0 && status != 'ended' ? AppColors.bad : AppColors.ink),
                  ),
                ],
              ),
              const SizedBox(height: 6),
              Row(
                children: [
                  const Icon(Icons.date_range_outlined, size: 15, color: AppColors.textSubtle),
                  const SizedBox(width: 6),
                  Expanded(
                    child: Text(
                      '${AdminFmt.dayShort(context, start)} → ${AdminFmt.day(context, end)} · ${BatchX.duration(b, fr)}',
                      style: AppTypography.caption.copyWith(color: AppColors.textMuted),
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 10),
              ClipRRect(
                borderRadius: BorderRadius.circular(4),
                child: LinearProgressIndicator(
                  value: status == 'upcoming' ? 0 : p,
                  minHeight: 5,
                  color: BatchX.statusColor(status),
                  backgroundColor: AppColors.borderSoft,
                ),
              ),
              const SizedBox(height: 6),
              Row(
                children: [
                  Expanded(
                    child: Text(
                      status == 'upcoming'
                          ? (soon != null && soon <= 0 ? (fr ? "Commence aujourd'hui" : 'Starts today') : (fr ? 'Commence dans $soon j' : 'Starts in $soon days'))
                          : status == 'running'
                              ? (fr ? '${(p * 100).round()} % écoulé · ${left ?? 0} j restants' : '${(p * 100).round()}% done · ${left ?? 0} days left')
                              : (fr ? 'Terminée' : 'Finished'),
                      style: small,
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                    ),
                  ),
                  Text(
                    created == null ? '#${J.i(b['id'])}' : '#${J.i(b['id'])} · ${fr ? 'créée le' : 'created'} ${AdminFmt.dayShort(context, created)}',
                    style: small.copyWith(color: AppColors.textSubtle),
                  ),
                ],
              ),
            ],
          ),
        ),
      ),
    );
  }
}
