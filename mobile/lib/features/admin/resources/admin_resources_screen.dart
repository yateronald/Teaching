import 'dart:math' as math;
import 'package:fl_chart/fl_chart.dart';
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:intl/intl.dart';
import 'package:url_launcher/url_launcher.dart';
import '../../../core/api/api_client.dart';
import '../../../core/api/file_links.dart';
import '../../../core/constants/app_colors.dart';
import '../../../core/constants/app_typography.dart';
import '../../../core/localization/translations.dart';
import '../../teacher/resources/widgets/resource_preview_dialog.dart';
import '../batches/batch_utils.dart';
import '../common/admin_kit.dart';

/// Every file teachers shared: the library by type, where the files are
/// kept, who shares, which batches are served and how sharing moves from
/// month to month, with preview, download and delete.
class AdminResourcesScreen extends ConsumerStatefulWidget {
  const AdminResourcesScreen({super.key});

  @override
  ConsumerState<AdminResourcesScreen> createState() => _AdminResourcesScreenState();
}

/// Files and bytes of one teacher, one batch or one kind of storage.
class _Share {
  final String name;
  int files = 0;
  num bytes = 0;
  _Share(this.name);
}

class _AdminResourcesScreenState extends ConsumerState<AdminResourcesScreen> {
  static const _types = ['pdf', 'video', 'audio', 'image', 'document'];

  /// Value of the batch filter that means "shared with no batch".
  static const _noBatch = 0;

  final _search = TextEditingController();
  List<Map<String, dynamic>> _items = [];
  List<Map<String, dynamic>> _teachers = [];
  List<Map<String, dynamic>> _batches = [];
  bool _loading = true;
  String? _error;
  String? _type;
  int? _teacher;
  int? _batch;
  String? _storage;
  DateTimeRange? _range;
  String _sort = 'newest';
  String _q = '';
  int _limit = 30;

  /// The overview cards are open on a tablet and closed on a phone, until
  /// the administrator chooses.
  bool? _overview;

  @override
  void initState() {
    super.initState();
    _load();
  }

  @override
  void dispose() {
    _search.dispose();
    super.dispose();
  }

  Future<void> _load() async {
    setState(() {
      _loading = _items.isEmpty;
      _error = null;
    });
    final api = ref.read(apiClientProvider);
    try {
      final r = await Future.wait<dynamic>([
        api.get('/resources'),
        api.get('/users', queryParameters: {'role': 'teacher'}).then<dynamic>((v) => v).catchError((_) => null),
        api.get('/batches').then<dynamic>((v) => v).catchError((_) => null),
      ]);
      if (!mounted) return;
      setState(() {
        _items = J.list(r[0].data, ['resources']);
        _teachers = r[1] == null ? [] : J.list(r[1].data, ['users']);
        _batches = r[2] == null ? [] : J.list(r[2].data, ['batches']);
        _loading = false;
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

  static String typeOf(Map<String, dynamic> r) => _types.contains(J.s(r['category'])) ? J.s(r['category']) : 'document';

  static IconData typeIcon(String t) => const {
        'pdf': Icons.picture_as_pdf_outlined,
        'video': Icons.movie_outlined,
        'audio': Icons.graphic_eq,
        'image': Icons.image_outlined,
      }[t] ??
      Icons.description_outlined;

  static Color typeColor(String t) => const {
        'pdf': Color(0xFFDC2626),
        'video': Color(0xFF7C3AED),
        'audio': Color(0xFF0891B2),
        'image': Color(0xFF059669),
      }[t] ??
      const Color(0xFF2563EB);

  static String typeLabel(String t, bool fr) => {
        'pdf': 'PDF',
        'video': fr ? 'Vidéos' : 'Videos',
        'audio': 'Audio',
        'image': 'Images',
      }[t] ??
      'Documents';

  static List<int> batchIds(Map<String, dynamic> r) => r['batch_ids'] is List ? (r['batch_ids'] as List).where((x) => x != null).map(J.i).toList() : const [];

  /// Files sent to the cloud drive; the others stay on the school's server.
  static bool isCloud(Map<String, dynamic> r) => J.s(r['storage_type']) == 'kdrive';

  static String storageName(bool cloud, bool fr) => cloud ? 'Cloud' : (fr ? 'Serveur' : 'Server');

  static String size(num b, [bool fr = false]) {
    final units = fr ? const ['o', 'Ko', 'Mo', 'Go', 'To'] : const ['B', 'KB', 'MB', 'GB', 'TB'];
    if (b <= 0) return '0 ${units[0]}';
    final i = math.min(units.length - 1, (math.log(b) / math.log(1024)).floor());
    final v = b / math.pow(1024, i);
    final text = v.toStringAsFixed(v >= 10 || i == 0 ? 0 : 1);
    return '${fr ? text.replaceAll('.', ',') : text} ${units[i]}';
  }

  static String files(int n, bool fr) => fr ? '$n fichier${n > 1 ? 's' : ''}' : '$n file${n == 1 ? '' : 's'}';

  static DateTime _day(DateTime d) => DateTime(d.year, d.month, d.day);

  bool get _filtered => _type != null || _teacher != null || _batch != null || _storage != null || _range != null || _q.trim().isNotEmpty;

  void _clearFilters() {
    _search.clear();
    setState(() {
      _type = null;
      _teacher = null;
      _batch = null;
      _storage = null;
      _range = null;
      _q = '';
      _limit = 30;
    });
  }

  /// One filter changed: the list starts again from its first page.
  void _set(VoidCallback change) => setState(() {
        change();
        _limit = 30;
      });

  Future<void> _pickRange() async {
    final fr = context.isFrench;
    final today = _day(DateTime.now());
    final picked = await showDateRangePicker(
      context: context,
      firstDate: DateTime(2015),
      lastDate: today,
      initialDateRange: _range,
      helpText: fr ? 'Fichiers ajoutés entre' : 'Files added between',
      saveText: fr ? 'Appliquer' : 'Apply',
    );
    if (picked != null && mounted) _set(() => _range = picked);
  }

  /// A short-lived link the server makes for this one file ('preview' or
  /// 'download'). The session token never goes in an address.
  Future<String> _fileUrl(Map<String, dynamic> r, String action) =>
      ref.read(apiClientProvider).fileLink('/resources/${J.i(r['id'])}/$action');

  Future<void> _open(Map<String, dynamic> r) async {
    final fr = context.isFrench;
    final String previewUrl;
    final String downloadUrl;
    try {
      previewUrl = await _fileUrl(r, 'preview');
      downloadUrl = await _fileUrl(r, 'download');
    } catch (_) {
      if (mounted) adminToast(context, fr ? 'Le fichier n’a pas pu être ouvert.' : 'The file could not be opened.', error: true);
      return;
    }
    if (!mounted) return;
    final teacher = J.name(r, first: 'teacher_first_name', last: 'teacher_last_name');
    ResourcePreviewDialog.show(
      context,
      resource: r,
      previewUrl: previewUrl,
      downloadUrl: downloadUrl,
      sharedBy: teacher.isEmpty ? null : (fr ? 'Partagé par $teacher' : 'Shared by $teacher'),
      storageLabel: fr ? 'Stockage : ${storageName(isCloud(r), true).toLowerCase()}' : 'Storage: ${storageName(isCloud(r), false).toLowerCase()}',
      onDelete: () => _delete(r),
      linkFor: (action) => _fileUrl(r, action),
    );
  }

  /// Hands the file to the phone's browser, which downloads it.
  Future<void> _download(Map<String, dynamic> r) async {
    final failed = context.isFrench ? 'Le fichier n’a pas pu être ouvert sur cet appareil.' : 'The file could not be opened on this device.';
    var ok = false;
    try {
      ok = await launchUrl(Uri.parse(await _fileUrl(r, 'download')), mode: LaunchMode.externalApplication);
    } catch (_) {
      ok = false;
    }
    if (!ok && mounted) adminToast(context, failed, error: true);
  }

  Future<void> _delete(Map<String, dynamic> r) async {
    final fr = context.isFrench;
    final teacher = J.name(r, first: 'teacher_first_name', last: 'teacher_last_name');
    final cloud = isCloud(r);
    final ok = await confirmAdmin(
      context,
      title: fr ? 'Supprimer « ${J.s(r['title'])} » ?' : 'Delete “${J.s(r['title'])}”?',
      message: fr
          ? 'Le fichier est retiré pour ${teacher.isEmpty ? 'son professeur' : teacher} et pour toutes les promotions qui y ont accès${cloud ? ', puis supprimé du stockage cloud' : ''}. Cette action est définitive.'
          : 'The file is removed for ${teacher.isEmpty ? 'its teacher' : teacher} and every batch it is shared with${cloud ? ', and deleted from cloud storage' : ''}. This can’t be undone.',
      confirmLabel: fr ? 'Supprimer' : 'Delete',
    );
    if (!ok || !mounted) return;
    try {
      await ref.read(apiClientProvider).delete('/resources/${J.i(r['id'])}');
      if (!mounted) return;
      setState(() => _items.removeWhere((x) => J.i(x['id']) == J.i(r['id'])));
      adminToast(context, fr ? 'Ressource supprimée' : 'Resource deleted');
    } catch (e) {
      if (mounted) adminToast(context, apiErrorText(context, e), error: true);
    }
  }

  String _batchName(int id, bool fr) {
    final name = J.s(_batches.firstWhere((b) => J.i(b['id']) == id, orElse: () => const {})['name']);
    return name.isEmpty ? (fr ? 'Promotion nº $id' : 'Batch #$id') : name;
  }

  String _rangeLabel(BuildContext context, DateTimeRange r) {
    final sameYear = r.start.year == r.end.year && r.end.year == DateTime.now().year;
    String d(DateTime v) => sameYear ? AdminFmt.dayShort(context, v) : AdminFmt.day(context, v);
    return _day(r.start) == _day(r.end) ? d(r.start) : '${d(r.start)} – ${d(r.end)}';
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    if (_loading) return const AdminLoading();
    if (_error != null && _items.isEmpty) return AdminError(message: _error!, onRetry: _load);

    // Everything but the type: the figures and the type row read this list.
    final q = _q.trim().toLowerCase();
    final range = _range;
    final scoped = _items.where((r) {
      if (_teacher != null && J.i(r['teacher_id']) != _teacher) return false;
      if (_batch != null) {
        final ids = batchIds(r);
        if (_batch == _noBatch ? ids.isNotEmpty : !ids.contains(_batch)) return false;
      }
      if (_storage != null && isCloud(r) != (_storage == 'cloud')) return false;
      if (range != null) {
        final d = J.date(r['created_at']);
        if (d == null || _day(d).isBefore(_day(range.start)) || _day(d).isAfter(_day(range.end))) return false;
      }
      if (q.isEmpty) return true;
      final hay = '${J.s(r['title'])} ${J.s(r['file_name'])} ${J.s(r['description'])} ${J.s(r['batch_names'])} '
          '${J.name(r, first: 'teacher_first_name', last: 'teacher_last_name')}';
      return hay.toLowerCase().contains(q);
    }).toList();
    final list = scoped.where((r) => _type == null || typeOf(r) == _type).toList()
      ..sort((a, b) {
        switch (_sort) {
          case 'oldest':
            return J.s(a['created_at']).compareTo(J.s(b['created_at']));
          case 'name':
            return J.s(a['title']).toLowerCase().compareTo(J.s(b['title']).toLowerCase());
          case 'size':
            return J.n(b['file_size']).compareTo(J.n(a['file_size']));
          default:
            return J.s(b['created_at']).compareTo(J.s(a['created_at']));
        }
      });

    // Figures of the overview.
    final now = DateTime.now();
    final byType = {for (final t in _types) t: _Share(t)};
    final byTeacher = <int, _Share>{};
    final byBatch = <int, _Share>{};
    final cloud = _Share('cloud');
    final server = _Share('server');
    final firstMonth = DateTime(now.year, now.month - 5);
    final perMonth = List<int>.filled(6, 0);
    num totalSize = 0;
    var newThisWeek = 0;
    var unshared = 0;
    for (final r in scoped) {
      final bytes = J.n(r['file_size']);
      totalSize += bytes;
      byType[typeOf(r)]!
        ..files += 1
        ..bytes += bytes;
      (isCloud(r) ? cloud : server)
        ..files += 1
        ..bytes += bytes;
      final name = J.name(r, first: 'teacher_first_name', last: 'teacher_last_name');
      byTeacher.putIfAbsent(J.i(r['teacher_id']), () => _Share(name.isEmpty ? (fr ? 'Professeur inconnu' : 'Unknown teacher') : name))
        ..files += 1
        ..bytes += bytes;
      final ids = batchIds(r);
      if (ids.isEmpty) unshared++;
      for (final id in ids.toSet()) {
        byBatch.putIfAbsent(id, () => _Share(_batchName(id, fr)))
          ..files += 1
          ..bytes += bytes;
      }
      final created = J.date(r['created_at']);
      if (created != null) {
        if (created.isAfter(now.subtract(const Duration(days: 7)))) newThisWeek++;
        final month = (created.year - firstMonth.year) * 12 + created.month - firstMonth.month;
        if (month >= 0 && month < 6) perMonth[month]++;
      }
    }
    final topTeachers = byTeacher.entries.toList()..sort((a, b) => b.value.files.compareTo(a.value.files));
    final topBatches = byBatch.entries.toList()..sort((a, b) => b.value.files.compareTo(a.value.files));
    final sharing = _items.map((r) => J.i(r['teacher_id'])).toSet();
    final silent = _teachers.where((t) => !sharing.contains(J.i(t['id']))).toList();
    final covered = _items.expand(batchIds).toSet();
    final bare = _batches.where((b) => BatchX.status(b) != 'ended' && !covered.contains(J.i(b['id']))).toList();
    final cloudShare = totalSize > 0 ? (cloud.bytes / totalSize * 100).round() : 0;
    final showOverview = _overview ?? MediaQuery.sizeOf(context).width >= 600;

    return AdminPage(
      onRefresh: _load,
      toolbar: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Row(
            children: [
              Expanded(
                child: AdminSearchField(
                  controller: _search,
                  hint: fr ? 'Titre, fichier, professeur, promotion' : 'Title, file, teacher or batch',
                  onChanged: (v) => _set(() => _q = v),
                ),
              ),
              const SizedBox(width: 4),
              PopupMenuButton<String>(
                tooltip: fr ? 'Trier' : 'Sort',
                initialValue: _sort,
                onSelected: (v) => setState(() => _sort = v),
                icon: const Icon(Icons.sort, color: AppColors.textMuted),
                itemBuilder: (_) => [
                  PopupMenuItem(value: 'newest', child: Text(fr ? 'Plus récents' : 'Newest')),
                  PopupMenuItem(value: 'oldest', child: Text(fr ? 'Plus anciens' : 'Oldest')),
                  PopupMenuItem(value: 'name', child: Text(fr ? 'Nom' : 'Name')),
                  PopupMenuItem(value: 'size', child: Text(fr ? 'Taille' : 'Size')),
                ],
              ),
            ],
          ),
          const SizedBox(height: 8),
          AdminFilterChips<String?>(
            options: [
              FilterOption<String?>(null, fr ? 'Tous' : 'All', count: scoped.length),
              for (final t in _types)
                FilterOption<String?>(
                  t,
                  byType[t]!.files == 0 ? typeLabel(t, fr) : '${typeLabel(t, fr)} · ${size(byType[t]!.bytes, fr)}',
                  count: byType[t]!.files,
                ),
            ],
            selected: _type,
            onSelected: (v) => _set(() => _type = v),
          ),
          const SizedBox(height: 2),
          SingleChildScrollView(
            scrollDirection: Axis.horizontal,
            child: Row(
              children: [
                _Menu<int>(
                  icon: Icons.person_outline,
                  label: _teacher == null ? (fr ? 'Professeur' : 'Teacher') : J.name(_teachers.firstWhere((t) => J.i(t['id']) == _teacher, orElse: () => const {})),
                  fallback: fr ? 'Professeur' : 'Teacher',
                  selected: _teacher,
                  items: [(null, fr ? 'Tous les professeurs' : 'All teachers'), for (final t in _teachers) (J.i(t['id']), J.name(t))],
                  onSelected: (v) => _set(() => _teacher = v),
                ),
                const SizedBox(width: 6),
                _Menu<int>(
                  icon: Icons.groups_outlined,
                  label: _batch == null
                      ? (fr ? 'Promotion' : 'Batch')
                      : _batch == _noBatch
                          ? (fr ? 'Sans promotion' : 'Not shared')
                          : _batchName(_batch!, fr),
                  fallback: fr ? 'Promotion' : 'Batch',
                  selected: _batch,
                  items: [
                    (null, fr ? 'Toutes les promotions' : 'All batches'),
                    (_noBatch, fr ? 'Partagés avec aucune promotion' : 'Not shared with any batch'),
                    for (final b in _batches) (J.i(b['id']), J.s(b['name'])),
                  ],
                  onSelected: (v) => _set(() => _batch = v),
                ),
                const SizedBox(width: 6),
                _Menu<String>(
                  icon: Icons.storage_outlined,
                  label: _storage == null ? (fr ? 'Stockage' : 'Storage') : storageName(_storage == 'cloud', fr),
                  fallback: fr ? 'Stockage' : 'Storage',
                  selected: _storage,
                  items: [(null, fr ? 'Tout le stockage' : 'All storage'), ('cloud', storageName(true, fr)), ('server', storageName(false, fr))],
                  onSelected: (v) => _set(() => _storage = v),
                ),
                const SizedBox(width: 6),
                _FilterTap(
                  onTap: _pickRange,
                  child: _FilterFace(
                    icon: Icons.date_range_outlined,
                    label: range == null ? (fr ? 'Dates' : 'Dates') : _rangeLabel(context, range),
                    active: range != null,
                  ),
                ),
                if (range != null)
                  IconButton(
                    tooltip: fr ? 'Retirer les dates' : 'Remove the dates',
                    onPressed: () => _set(() => _range = null),
                    icon: const Icon(Icons.close, size: 18, color: AppColors.textMuted),
                    constraints: const BoxConstraints(minWidth: 40, minHeight: 44),
                  ),
                if (_filtered) ...[
                  const SizedBox(width: 6),
                  TextButton.icon(
                    onPressed: _clearFilters,
                    icon: const Icon(Icons.filter_alt_off_outlined, size: 18),
                    label: Text(fr ? 'Effacer les filtres' : 'Clear filters'),
                    style: TextButton.styleFrom(
                      foregroundColor: AppColors.adminAccent,
                      minimumSize: const Size(0, 44),
                      textStyle: AppTypography.caption.copyWith(fontWeight: FontWeight.w700, fontSize: 12.5),
                    ),
                  ),
                ],
              ],
            ),
          ),
        ],
      ),
      children: [
        AdminGrid(
          minTileWidth: 150,
          maxColumns: 4,
          spacing: 10,
          children: [
            StatTile(
              label: fr ? 'Fichiers' : 'Files',
              value: '${scoped.length}',
              sub: unshared == 0 ? null : (fr ? '$unshared sans promotion' : '$unshared not shared'),
              icon: Icons.folder_open_outlined,
            ),
            StatTile(
              label: fr ? 'Espace utilisé' : 'Storage used',
              value: size(totalSize, fr),
              sub: totalSize <= 0 ? null : (fr ? '$cloudShare % dans le cloud' : '$cloudShare% in the cloud'),
              icon: Icons.storage_outlined,
              color: const Color(0xFF0891B2),
            ),
            StatTile(label: fr ? 'Nouveaux (7 j)' : 'New (7 days)', value: '$newThisWeek', icon: Icons.fiber_new_outlined, color: AppColors.good),
            StatTile(
              label: fr ? 'Professeurs qui partagent' : 'Teachers sharing',
              value: '${byTeacher.length}',
              sub: silent.isEmpty ? null : (fr ? '${silent.length} sans fichier' : '${silent.length} with no file'),
              icon: Icons.co_present_outlined,
              color: const Color(0xFF7C3AED),
            ),
          ],
        ),
        PanelSection(
          fr ? 'Vue d’ensemble' : 'Overview',
          trailing: TextButton.icon(
            onPressed: () => setState(() => _overview = !showOverview),
            icon: Icon(showOverview ? Icons.expand_less : Icons.expand_more, size: 18),
            label: Text(showOverview ? (fr ? 'Masquer' : 'Hide') : (fr ? 'Afficher' : 'Show')),
            style: TextButton.styleFrom(
              foregroundColor: AppColors.adminAccent,
              minimumSize: const Size(0, 44),
              textStyle: AppTypography.caption.copyWith(fontWeight: FontWeight.w700, fontSize: 12.5),
            ),
          ),
        ),
        if (showOverview)
          AdminGrid(
            minTileWidth: 320,
            maxColumns: 2,
            children: [
              AdminCard(
                title: fr ? 'Fichiers partagés par mois' : 'Files shared per month',
                icon: Icons.bar_chart_outlined,
                child: _Activity(firstMonth: firstMonth, perMonth: perMonth),
              ),
              AdminCard(
                title: fr ? 'Stockage' : 'Storage',
                icon: Icons.storage_outlined,
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.stretch,
                  children: [
                    for (final s in [cloud, server])
                      _ShareRow(
                        label: storageName(s == cloud, fr),
                        detail: '${files(s.files, fr)} · ${size(s.bytes, fr)}',
                        value: totalSize > 0 ? s.bytes / totalSize : 0,
                        color: s == cloud ? const Color(0xFF0891B2) : AppColors.textMuted,
                        selected: _storage == s.name,
                        onTap: () => _set(() => _storage = _storage == s.name ? null : s.name),
                      ),
                    const SizedBox(height: 6),
                    Text(
                      fr
                          ? 'Les fichiers du cloud sont sur le drive de l’école ; les autres sont gardés sur le serveur.'
                          : 'Cloud files are on the school’s drive; the others are kept on the server.',
                      style: AppTypography.caption.copyWith(color: AppColors.textMuted, height: 1.35),
                    ),
                  ],
                ),
              ),
              AdminCard(
                title: fr ? 'Professeurs' : 'Teachers',
                icon: Icons.leaderboard_outlined,
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.stretch,
                  children: [
                    if (topTeachers.isEmpty)
                      Text(fr ? 'Aucun fichier pour ces filtres.' : 'No file for these filters.', style: AppTypography.bodySmall.copyWith(color: AppColors.textMuted)),
                    for (final t in topTeachers.take(5))
                      _ShareRow(
                        label: t.value.name,
                        detail: '${t.value.files} · ${size(t.value.bytes, fr)}',
                        value: t.value.files / math.max(1, topTeachers.first.value.files),
                        color: AppColors.adminAccent,
                        selected: _teacher == t.key,
                        onTap: () => _set(() => _teacher = _teacher == t.key ? null : t.key),
                      ),
                    if (silent.isNotEmpty) ...[
                      const SizedBox(height: 8),
                      Text(
                        '${fr ? 'Aucun fichier partagé' : 'No file shared yet'} (${silent.length}) : '
                        '${silent.take(8).map(J.name).join(', ')}'
                        '${silent.length > 8 ? (fr ? ' et ${silent.length - 8} autres' : ' and ${silent.length - 8} more') : ''}',
                        style: AppTypography.caption.copyWith(color: AppColors.textMuted, height: 1.35),
                      ),
                    ],
                  ],
                ),
              ),
              AdminCard(
                title: fr ? 'Promotions' : 'Batches',
                icon: Icons.groups_outlined,
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.stretch,
                  children: [
                    if (topBatches.isEmpty)
                      Text(
                        fr ? 'Aucun de ces fichiers n’est partagé avec une promotion.' : 'None of these files is shared with a batch.',
                        style: AppTypography.bodySmall.copyWith(color: AppColors.textMuted),
                      ),
                    for (final b in topBatches.take(5))
                      _ShareRow(
                        label: b.value.name,
                        detail: files(b.value.files, fr),
                        value: b.value.files / math.max(1, topBatches.first.value.files),
                        color: AppColors.adminAccent,
                        selected: _batch == b.key,
                        onTap: () => _set(() => _batch = _batch == b.key ? null : b.key),
                      ),
                    if (unshared > 0 && _batch != _noBatch)
                      _Flag(
                        text: fr
                            ? (unshared > 1 ? '$unshared fichiers ne sont partagés avec aucune promotion' : '1 fichier n’est partagé avec aucune promotion')
                            : (unshared > 1 ? '$unshared files aren’t shared with any batch' : '1 file isn’t shared with any batch'),
                        onTap: () => _set(() => _batch = _noBatch),
                      ),
                    const SizedBox(height: 8),
                    Text(
                      bare.isEmpty
                          ? (fr ? 'Chaque promotion en cours ou à venir a au moins un fichier.' : 'Every running or upcoming batch has at least one file.')
                          : '${fr ? 'Promotions sans aucun fichier' : 'Batches with no file'} (${bare.length}) : '
                              '${bare.take(8).map((b) => J.s(b['name'])).join(', ')}'
                              '${bare.length > 8 ? (fr ? ' et ${bare.length - 8} autres' : ' and ${bare.length - 8} more') : ''}',
                      style: AppTypography.caption.copyWith(color: bare.isEmpty ? AppColors.textMuted : AppColors.warn, height: 1.35),
                    ),
                  ],
                ),
              ),
            ],
          ),
        PanelSection(_filtered ? (fr ? 'Fichiers trouvés : ${list.length}' : 'Files found: ${list.length}') : (fr ? 'Tous les fichiers' : 'All files')),
        if (list.isEmpty)
          AdminCard(
            child: Column(
              children: [
                AdminEmpty(
                  icon: Icons.folder_off_outlined,
                  title: fr ? 'Aucun fichier' : 'No files',
                  message: _filtered
                      ? (fr ? 'Aucune ressource ne correspond à ces filtres.' : 'No resource matches these filters.')
                      : (fr ? 'Les professeurs n’ont encore rien partagé.' : 'Teachers have not shared anything yet.'),
                ),
                if (_filtered) AdminButton(fr ? 'Effacer les filtres' : 'Clear filters', icon: Icons.filter_alt_off_outlined, primary: false, onPressed: _clearFilters),
              ],
            ),
          )
        else
          AdminGrid(
            minTileWidth: 330,
            maxColumns: 3,
            spacing: 10,
            children: [
              for (final r in list.take(_limit))
                _ResourceCard(r: r, onOpen: () => _open(r), onDownload: () => _download(r), onDelete: () => _delete(r)),
            ],
          ),
        if (list.length > _limit)
          Padding(
            padding: const EdgeInsets.only(top: 12),
            child: Center(child: AdminButton(fr ? 'Afficher plus' : 'Show more', primary: false, onPressed: () => setState(() => _limit += 30))),
          ),
      ],
    );
  }
}

/// The look of a filter of the second row: an icon, a name, an arrow.
class _FilterFace extends StatelessWidget {
  final IconData icon;
  final String label;
  final bool active;
  final bool arrow;
  const _FilterFace({required this.icon, required this.label, required this.active, this.arrow = false});

  @override
  Widget build(BuildContext context) {
    final ink = active ? AppColors.adminAccent : AppColors.text;
    return Container(
      height: 36,
      padding: EdgeInsets.only(left: 10, right: arrow ? 4 : 12),
      decoration: BoxDecoration(
        color: active ? AppColors.adminAccentBg : AppColors.pureWhite,
        borderRadius: BorderRadius.circular(8),
        border: Border.all(color: active ? AppColors.adminAccent : AppColors.border, width: active ? 1.4 : 1),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Icon(icon, size: 16, color: active ? AppColors.adminAccent : AppColors.textMuted),
          const SizedBox(width: 6),
          ConstrainedBox(
            constraints: const BoxConstraints(maxWidth: 150),
            child: Text(
              label,
              maxLines: 1,
              overflow: TextOverflow.ellipsis,
              style: AppTypography.caption.copyWith(fontWeight: active ? FontWeight.w700 : FontWeight.w600, fontSize: 12.5, color: ink),
            ),
          ),
          if (arrow) Icon(Icons.arrow_drop_down, size: 20, color: active ? AppColors.adminAccent : AppColors.textMuted),
        ],
      ),
    );
  }
}

/// Makes a filter face a 44-high touch target.
class _FilterTap extends StatelessWidget {
  final VoidCallback onTap;
  final Widget child;
  const _FilterTap({required this.onTap, required this.child});

  @override
  Widget build(BuildContext context) => InkWell(
        onTap: onTap,
        borderRadius: BorderRadius.circular(8),
        child: Padding(padding: const EdgeInsets.symmetric(vertical: 4), child: child),
      );
}

/// A filter that opens a list of choices. The first choice (value null)
/// removes the filter.
class _Menu<T> extends StatelessWidget {
  final IconData icon;
  final String label;
  final String fallback;
  final T? selected;
  final List<(T?, String)> items;
  final ValueChanged<T?> onSelected;
  const _Menu({required this.icon, required this.label, required this.fallback, required this.selected, required this.items, required this.onSelected});

  @override
  Widget build(BuildContext context) => PopupMenuButton<int>(
        tooltip: fallback,
        onSelected: (i) => onSelected(items[i].$1),
        itemBuilder: (_) => [
          for (var i = 0; i < items.length; i++)
            PopupMenuItem(
              value: i,
              child: Row(
                children: [
                  Expanded(child: Text(items[i].$2.isEmpty ? '—' : items[i].$2, maxLines: 1, overflow: TextOverflow.ellipsis)),
                  if (items[i].$1 == selected) const Icon(Icons.check, size: 18, color: AppColors.adminAccent),
                ],
              ),
            ),
        ],
        child: Padding(
          padding: const EdgeInsets.symmetric(vertical: 4),
          child: _FilterFace(icon: icon, label: label.isEmpty ? fallback : label, active: selected != null, arrow: true),
        ),
      );
}

/// One line of an overview card: a name, its figures, a bar. Tapping it
/// puts the matching filter on, tapping again takes it off.
class _ShareRow extends StatelessWidget {
  final String label;
  final String detail;
  final double value;
  final Color color;
  final bool selected;
  final VoidCallback onTap;
  const _ShareRow({required this.label, required this.detail, required this.value, required this.color, required this.selected, required this.onTap});

  @override
  Widget build(BuildContext context) {
    return Semantics(
      button: true,
      selected: selected,
      child: InkWell(
        onTap: onTap,
        borderRadius: BorderRadius.circular(8),
        child: ConstrainedBox(
          constraints: const BoxConstraints(minHeight: 44),
          child: Padding(
            padding: const EdgeInsets.symmetric(vertical: 6),
            child: Column(
              mainAxisAlignment: MainAxisAlignment.center,
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                Row(
                  children: [
                    if (selected) ...[const Icon(Icons.check_circle, size: 15, color: AppColors.adminAccent), const SizedBox(width: 5)],
                    Expanded(
                      child: Text(
                        label,
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: AppTypography.caption.copyWith(fontWeight: FontWeight.w700, color: selected ? AppColors.adminAccent : AppColors.ink, fontSize: 12.5),
                      ),
                    ),
                    const SizedBox(width: 8),
                    Text(
                      detail,
                      style: AppTypography.caption.copyWith(color: AppColors.textMuted, fontWeight: FontWeight.w600, fontFeatures: const [FontFeature.tabularFigures()]),
                    ),
                  ],
                ),
                const SizedBox(height: 6),
                ClipRRect(
                  borderRadius: BorderRadius.circular(4),
                  child: LinearProgressIndicator(value: value.clamp(0, 1).toDouble(), minHeight: 6, color: color, backgroundColor: AppColors.borderSoft),
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}

/// A warning line that leads to the files it speaks of.
class _Flag extends StatelessWidget {
  final String text;
  final VoidCallback onTap;
  const _Flag({required this.text, required this.onTap});

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.only(top: 8),
      child: Material(
        color: AppColors.warnBg,
        borderRadius: BorderRadius.circular(8),
        child: InkWell(
          onTap: onTap,
          borderRadius: BorderRadius.circular(8),
          child: Container(
            constraints: const BoxConstraints(minHeight: 44),
            padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 8),
            decoration: BoxDecoration(borderRadius: BorderRadius.circular(8), border: Border.all(color: AppColors.warnBorder)),
            child: Row(
              children: [
                const Icon(Icons.warning_amber_rounded, size: 18, color: AppColors.warn),
                const SizedBox(width: 8),
                Expanded(child: Text(text, style: AppTypography.caption.copyWith(color: AppColors.text, fontWeight: FontWeight.w600, height: 1.3))),
                const SizedBox(width: 6),
                const Icon(Icons.chevron_right, size: 18, color: AppColors.warn),
              ],
            ),
          ),
        ),
      ),
    );
  }
}

/// Files shared in each of the last six months, and this month against the last.
class _Activity extends StatelessWidget {
  final DateTime firstMonth;
  final List<int> perMonth;
  const _Activity({required this.firstMonth, required this.perMonth});

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final monthFmt = DateFormat('MMM', fr ? 'fr_FR' : 'en_US');
    final thisMonth = perMonth.last;
    final lastMonth = perMonth[perMonth.length - 2];
    final diff = thisMonth - lastMonth;
    final top = perMonth.fold<int>(0, math.max);
    final String trend;
    if (diff == 0) {
      trend = fr ? 'Autant que le mois dernier' : 'Same as last month';
    } else if (diff > 0) {
      trend = fr ? '$diff de plus que le mois dernier' : '$diff more than last month';
    } else {
      trend = fr ? '${-diff} de moins que le mois dernier' : '${-diff} fewer than last month';
    }
    final trendColor = diff > 0 ? AppColors.good : (diff < 0 ? AppColors.warn : AppColors.textMuted);
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          fr
              ? '$thisMonth fichier${thisMonth > 1 ? 's' : ''} partagé${thisMonth > 1 ? 's' : ''} ce mois-ci'
              : '$thisMonth file${thisMonth == 1 ? '' : 's'} shared this month',
          style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink),
        ),
        const SizedBox(height: 3),
        Row(
          children: [
            if (diff != 0) ...[Icon(diff > 0 ? Icons.arrow_upward : Icons.arrow_downward, size: 14, color: trendColor), const SizedBox(width: 4)],
            Expanded(child: Text(trend, style: AppTypography.caption.copyWith(color: trendColor, fontWeight: FontWeight.w600))),
          ],
        ),
        const SizedBox(height: 12),
        SizedBox(
          height: 120,
          child: BarChart(
            BarChartData(
              maxY: math.max(1, top) * 1.2,
              gridData: const FlGridData(show: false),
              borderData: FlBorderData(show: false),
              titlesData: FlTitlesData(
                leftTitles: const AxisTitles(sideTitles: SideTitles(showTitles: false)),
                rightTitles: const AxisTitles(sideTitles: SideTitles(showTitles: false)),
                topTitles: const AxisTitles(sideTitles: SideTitles(showTitles: false)),
                bottomTitles: AxisTitles(
                  sideTitles: SideTitles(
                    showTitles: true,
                    reservedSize: 36,
                    getTitlesWidget: (v, meta) {
                      final i = v.toInt();
                      if (i < 0 || i >= perMonth.length) return const SizedBox.shrink();
                      return Padding(
                        padding: const EdgeInsets.only(top: 4),
                        child: Column(
                          mainAxisSize: MainAxisSize.min,
                          children: [
                            Text(
                              '${perMonth[i]}',
                              style: AppTypography.caption.copyWith(fontSize: 11, fontWeight: FontWeight.w800, color: AppColors.ink, height: 1.1),
                            ),
                            Text(
                              monthFmt.format(DateTime(firstMonth.year, firstMonth.month + i)),
                              style: AppTypography.caption.copyWith(fontSize: 10, color: AppColors.textMuted, height: 1.2),
                            ),
                          ],
                        ),
                      );
                    },
                  ),
                ),
              ),
              barTouchData: BarTouchData(enabled: false),
              barGroups: [
                for (var i = 0; i < perMonth.length; i++)
                  BarChartGroupData(x: i, barRods: [
                    BarChartRodData(
                      toY: perMonth[i].toDouble(),
                      width: 20,
                      borderRadius: BorderRadius.circular(4),
                      color: i == perMonth.length - 1 ? AppColors.adminAccent : AppColors.adminAccentLine,
                    ),
                  ]),
              ],
            ),
          ),
        ),
      ],
    );
  }
}

class _ResourceCard extends StatelessWidget {
  final Map<String, dynamic> r;
  final VoidCallback onOpen;
  final VoidCallback onDownload;
  final VoidCallback onDelete;
  const _ResourceCard({required this.r, required this.onOpen, required this.onDownload, required this.onDelete});

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final t = _AdminResourcesScreenState.typeOf(r);
    final color = _AdminResourcesScreenState.typeColor(t);
    final teacher = J.name(r, first: 'teacher_first_name', last: 'teacher_last_name');
    final title = J.s(r['title']);
    final fileName = J.s(r['file_name']);
    final batches = J.s(r['batch_names']);
    final shared = batches.isNotEmpty || _AdminResourcesScreenState.batchIds(r).isNotEmpty;
    final cloud = _AdminResourcesScreenState.isCloud(r);
    final created = J.date(r['created_at']);
    final isNew = created != null && created.isAfter(DateTime.now().subtract(const Duration(days: 7)));
    return Material(
      color: AppColors.pureWhite,
      borderRadius: BorderRadius.circular(12),
      child: InkWell(
        onTap: onOpen,
        borderRadius: BorderRadius.circular(12),
        child: Container(
          padding: const EdgeInsets.fromLTRB(12, 12, 2, 12),
          decoration: BoxDecoration(borderRadius: BorderRadius.circular(12), border: Border.all(color: AppColors.border)),
          child: Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Container(
                padding: const EdgeInsets.all(10),
                decoration: BoxDecoration(color: color.withValues(alpha: 0.1), borderRadius: BorderRadius.circular(10)),
                child: Icon(_AdminResourcesScreenState.typeIcon(t), color: color),
              ),
              const SizedBox(width: 12),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      title.isEmpty ? fileName : title,
                      style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w800, color: AppColors.ink),
                      maxLines: 2,
                      overflow: TextOverflow.ellipsis,
                    ),
                    if (fileName.isNotEmpty && fileName != title) ...[
                      const SizedBox(height: 2),
                      Text(fileName, style: AppTypography.caption.copyWith(color: AppColors.textSubtle), maxLines: 1, overflow: TextOverflow.ellipsis),
                    ],
                    const SizedBox(height: 3),
                    Text(
                      '${teacher.isEmpty ? '—' : teacher} · ${_AdminResourcesScreenState.size(J.n(r['file_size']), fr)} · ${AdminFmt.dateTime(context, created)}',
                      style: AppTypography.caption.copyWith(color: AppColors.textMuted, height: 1.35),
                      maxLines: 2,
                      overflow: TextOverflow.ellipsis,
                    ),
                    const SizedBox(height: 6),
                    Wrap(
                      spacing: 6,
                      runSpacing: 4,
                      children: [
                        if (isNew) Pill(fr ? 'Nouveau' : 'New', color: AppColors.good),
                        Pill(
                          _AdminResourcesScreenState.storageName(cloud, fr),
                          color: cloud ? const Color(0xFF0891B2) : AppColors.textMuted,
                          icon: cloud ? Icons.cloud_outlined : Icons.dns_outlined,
                        ),
                        if (!shared) Pill(fr ? 'Non partagé' : 'Not shared', color: AppColors.warn, icon: Icons.warning_amber_rounded),
                      ],
                    ),
                    if (batches.isNotEmpty) ...[
                      const SizedBox(height: 5),
                      Text(batches, style: AppTypography.caption.copyWith(color: AppColors.adminAccent, fontWeight: FontWeight.w600), maxLines: 1, overflow: TextOverflow.ellipsis),
                    ],
                  ],
                ),
              ),
              IconButton(
                tooltip: fr ? 'Télécharger' : 'Download',
                onPressed: onDownload,
                icon: const Icon(Icons.download_outlined, size: 20, color: AppColors.textMuted),
                constraints: const BoxConstraints(minWidth: 40, minHeight: 44),
                padding: EdgeInsets.zero,
              ),
              PopupMenuButton<String>(
                tooltip: fr ? 'Autres actions' : 'More actions',
                icon: const Icon(Icons.more_vert, size: 20, color: AppColors.textMuted),
                constraints: const BoxConstraints(minWidth: 160),
                padding: EdgeInsets.zero,
                onSelected: (v) {
                  if (v == 'open') onOpen();
                  if (v == 'download') onDownload();
                  if (v == 'delete') onDelete();
                },
                itemBuilder: (_) => [
                  PopupMenuItem(value: 'open', child: Text(fr ? 'Ouvrir' : 'Open')),
                  PopupMenuItem(value: 'download', child: Text(fr ? 'Télécharger' : 'Download')),
                  PopupMenuItem(value: 'delete', child: Text(fr ? 'Supprimer' : 'Delete', style: const TextStyle(color: AppColors.bad))),
                ],
              ),
            ],
          ),
        ),
      ),
    );
  }
}
