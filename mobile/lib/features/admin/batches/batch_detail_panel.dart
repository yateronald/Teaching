import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../core/api/api_client.dart';
import '../../../core/constants/app_colors.dart';
import '../../../core/constants/app_typography.dart';
import 'package:url_launcher/url_launcher.dart';
import '../../../core/localization/translations.dart';
import '../../teacher/batches/screens/batch_insights_screen.dart';
import '../common/admin_kit.dart';
import 'batch_editor_panel.dart';
import 'batch_utils.dart';

/// One batch: its dates, teacher, weekly classes and students, with the
/// actions an admin takes on it (enrol, remove, edit, insights, delete).
class BatchDetailPanel extends ConsumerStatefulWidget {
  final Map<String, dynamic> batch;
  final List<Map<String, dynamic>> teachers;
  final Future<void> Function() onChanged;

  const BatchDetailPanel({super.key, required this.batch, required this.teachers, required this.onChanged});

  @override
  ConsumerState<BatchDetailPanel> createState() => _BatchDetailPanelState();
}

class _BatchDetailPanelState extends ConsumerState<BatchDetailPanel> {
  late Map<String, dynamic> _b = Map.of(widget.batch);
  List<Map<String, dynamic>> _students = [];
  List<Map<String, dynamic>> _timetable = [];
  bool _loading = true;
  bool _busy = false;
  String _q = '';

  int get _id => J.i(_b['id']);

  @override
  void initState() {
    super.initState();
    _load();
  }

  Future<void> _load() async {
    final api = ref.read(apiClientProvider);
    try {
      final results = await Future.wait([api.get('/batches/$_id'), api.get('/batches/$_id/timetable')]);
      if (!mounted) return;
      final detail = J.map(results[0].data);
      setState(() {
        _b = {..._b, ...detail};
        _students = J.list(detail['students']);
        _timetable = J.list(results[1].data, ['timetable'])
          ..sort((a, b) {
            final d = BatchX.weekOrder(J.i(a['day_of_week'])).compareTo(BatchX.weekOrder(J.i(b['day_of_week'])));
            return d != 0 ? d : BatchX.hhmm(a['start_time']).compareTo(BatchX.hhmm(b['start_time']));
          });
        _loading = false;
      });
    } catch (e) {
      if (mounted) {
        setState(() => _loading = false);
        adminToast(context, apiErrorText(context, e), error: true);
      }
    }
  }

  Future<void> _changed() async {
    await _load();
    await widget.onChanged();
  }

  Future<void> _edit({int step = 0}) async {
    final saved = await showAdminPanel<bool>(
      context,
      tabletWidth: 600,
      builder: (_) => BatchEditorPanel(teachers: widget.teachers, batch: _b, timetable: _timetable, initialStep: step),
    );
    if (saved == true) await _changed();
  }

  Future<void> _addStudents() async {
    final fr = context.isFrench;
    final ids = await showAdminPanel<List<int>>(
      context,
      builder: (_) => StudentPicker(exclude: _students.map((s) => J.i(s['id'])).toSet(), title: fr ? 'Ajouter des étudiants' : 'Add students'),
    );
    if (ids == null || ids.isEmpty || !mounted) return;
    setState(() => _busy = true);
    try {
      await ref.read(apiClientProvider).post('/batches/$_id/students', data: {'student_ids': ids});
      if (!mounted) return;
      adminToast(context, fr ? '${ids.length} étudiant${ids.length > 1 ? 's ajoutés' : ' ajouté'}' : '${ids.length} student${ids.length > 1 ? 's' : ''} added');
      await _changed();
    } catch (e) {
      if (mounted) adminToast(context, apiErrorText(context, e), error: true);
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  Future<void> _remove(Map<String, dynamic> s) async {
    final fr = context.isFrench;
    final ok = await confirmAdmin(
      context,
      title: fr ? 'Retirer ${J.name(s)} ?' : 'Remove ${J.name(s)}?',
      message: fr ? 'Cet étudiant quitte la promotion. Son compte est conservé.' : 'The student leaves this batch. Their account is kept.',
      confirmLabel: fr ? 'Retirer' : 'Remove',
    );
    if (!ok || !mounted) return;
    setState(() => _busy = true);
    try {
      await ref.read(apiClientProvider).delete('/batches/$_id/students/${J.i(s['id'])}');
      await _changed();
    } catch (e) {
      if (mounted) adminToast(context, apiErrorText(context, e), error: true);
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  Future<void> _delete() async {
    final fr = context.isFrench;
    final ok = await confirmAdmin(
      context,
      title: fr ? 'Supprimer « ${J.s(_b['name'])} » ?' : 'Delete “${J.s(_b['name'])}”?',
      message: fr
          ? 'La promotion, son emploi du temps et les inscriptions sont supprimés. Les comptes des étudiants sont conservés.'
          : 'The batch, its timetable and enrolments are removed. Student accounts are kept.',
      confirmLabel: fr ? 'Supprimer' : 'Delete',
    );
    if (!ok || !mounted) return;
    setState(() => _busy = true);
    try {
      await ref.read(apiClientProvider).delete('/batches/$_id');
      await widget.onChanged();
      if (!mounted) return;
      adminToast(context, fr ? 'Promotion supprimée' : 'Batch deleted');
      Navigator.of(context).maybePop();
    } catch (e) {
      if (mounted) {
        adminToast(context, apiErrorText(context, e), error: true);
        setState(() => _busy = false);
      }
    }
  }

  /// "12 days left", "Starts in 5 days", "Ended 8 days ago".
  String _statusLine(String status, bool fr) {
    final now = DateTime.now();
    final start = J.date(_b['start_date']), end = J.date(_b['end_date']);
    if (status == 'upcoming' && start != null) {
      final d = start.difference(now).inDays;
      if (d <= 0) return fr ? 'Commence aujourd’hui' : 'Starts today';
      return fr ? 'Commence dans $d jour${d > 1 ? 's' : ''}' : 'Starts in $d day${d == 1 ? '' : 's'}';
    }
    if (status == 'ended' && end != null) {
      final d = now.difference(end).inDays;
      if (d <= 0) return fr ? 'Terminée aujourd’hui' : 'Ended today';
      return fr ? 'Terminée depuis $d jour${d > 1 ? 's' : ''}' : 'Ended $d day${d == 1 ? '' : 's'} ago';
    }
    if (end != null) {
      final d = end.difference(now).inDays;
      if (d <= 0) return fr ? 'Se termine aujourd’hui' : 'Ends today';
      return fr ? '$d jour${d > 1 ? 's' : ''} restant${d > 1 ? 's' : ''}' : '$d day${d == 1 ? '' : 's'} left';
    }
    return '';
  }

  String _placeText(Map<String, dynamic> t, bool fr) => J.s(t['location_mode']) == 'physical'
      ? (J.s(t['location']).isEmpty ? (fr ? 'En présentiel' : 'In person') : J.s(t['location']))
      : (fr ? 'En ligne' : 'Online');

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final status = BatchX.status(_b);
    final teacher = BatchX.teacher(_b);
    final level = J.s(_b['french_level']).toUpperCase();
    final p = BatchX.progress(_b);
    final weekly = _timetable.fold<int>(0, (s, t) => s + (BatchX.minutes(J.s(t['end_time'])) - BatchX.minutes(J.s(t['start_time']))).clamp(0, 24 * 60));
    final mode = J.s(_b['default_location_mode']).isEmpty ? 'online' : J.s(_b['default_location_mode']);
    final link = J.s(_b['default_link']);
    final created = J.date(_b['created_at']);
    final line = _statusLine(status, fr);
    final q = _q.trim().toLowerCase();
    final shown = q.isEmpty ? _students : _students.where((s) => '${J.name(s)} ${J.s(s['email'])} ${J.s(s['username'])}'.toLowerCase().contains(q)).toList();
    final muted = AppTypography.caption.copyWith(color: AppColors.textMuted);

    return AdminPanel(
      title: J.s(_b['name']),
      subtitle: '${BatchX.levelHint(level, fr)} · ${teacher.isEmpty ? (fr ? 'Sans professeur' : 'Unassigned') : teacher}',
      leading: Pill.level(J.s(_b['french_level'])),
      actions: [
        AdminButton(fr ? 'Modifier' : 'Edit', icon: Icons.edit_outlined, primary: false, onPressed: _busy ? null : () => _edit()),
        AdminButton(fr ? 'Ajouter' : 'Add students', icon: Icons.person_add_alt_1, busy: _busy, onPressed: _addStudents),
      ],
      children: [
        Row(
          children: [
            Pill(BatchX.statusLabel(status, fr), color: BatchX.statusColor(status)),
            const SizedBox(width: 8),
            Expanded(child: Text(line, style: muted.copyWith(fontWeight: FontWeight.w600))),
          ],
        ),
        const SizedBox(height: 8),
        ClipRRect(
          borderRadius: BorderRadius.circular(4),
          child: LinearProgressIndicator(value: status == 'upcoming' ? 0 : p, minHeight: 6, color: BatchX.statusColor(status), backgroundColor: AppColors.borderSoft),
        ),
        const SizedBox(height: 4),
        Text(fr ? '${(p * 100).round()} % de la période écoulée' : '${(p * 100).round()}% of the period elapsed', style: muted.copyWith(fontSize: 11)),
        const SizedBox(height: 12),
        Row(
          children: [
            Expanded(child: _Fact(label: fr ? 'Étudiants' : 'Students', value: '${_loading ? BatchX.students(_b) : _students.length}')),
            const SizedBox(width: 8),
            Expanded(child: _Fact(label: fr ? 'Cours par semaine' : 'Classes a week', value: _loading ? '–' : '${_timetable.length}')),
            const SizedBox(width: 8),
            Expanded(child: _Fact(label: fr ? 'Heures par semaine' : 'Hours a week', value: _loading ? '–' : (weekly == 0 ? '0' : BatchX.hoursText(weekly)))),
          ],
        ),
        const SizedBox(height: 10),
        AdminButton(
          fr ? 'Voir les résultats de la promotion' : 'View batch insights',
          icon: Icons.bar_chart,
          primary: false,
          onPressed: () => Navigator.of(context).push(MaterialPageRoute(builder: (_) => BatchInsightsScreen(batch: _b))),
        ),
        PanelSection(fr ? 'Informations' : 'Details'),
        AdminCard(
          padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 6),
          child: Column(
            children: [
              InfoRow(icon: Icons.co_present_outlined, label: fr ? 'Professeur' : 'Teacher', value: teacher.isEmpty ? (fr ? 'Sans professeur' : 'Unassigned') : teacher),
              InfoRow(icon: Icons.signal_cellular_alt, label: fr ? 'Niveau' : 'Level', value: level.isEmpty ? '' : '$level · ${BatchX.levelHint(level, fr)}'),
              InfoRow(
                icon: Icons.date_range_outlined,
                label: fr ? 'Période' : 'Period',
                value: '${AdminFmt.day(context, J.date(_b['start_date']))} → ${AdminFmt.day(context, J.date(_b['end_date']))}',
              ),
              InfoRow(icon: Icons.timelapse, label: fr ? 'Durée' : 'Length', value: BatchX.duration(_b, fr)),
              InfoRow(icon: Icons.public, label: fr ? 'Fuseau horaire' : 'Timezone', value: J.s(_b['timezone']).isEmpty ? 'UTC' : J.s(_b['timezone'])),
              InfoRow(
                icon: mode == 'physical' ? Icons.place_outlined : Icons.videocam_outlined,
                label: fr ? 'Lieu des cours' : 'Classes take place',
                value: mode == 'physical'
                    ? (J.s(_b['default_location']).isEmpty ? (fr ? 'En présentiel' : 'In person') : J.s(_b['default_location']))
                    : (link.isEmpty ? (fr ? 'En ligne' : 'Online') : link),
                trailing: mode != 'physical' && Uri.tryParse(link)?.hasScheme == true
                    ? IconButton(
                        tooltip: fr ? 'Ouvrir le lien de réunion' : 'Open the meeting link',
                        icon: const Icon(Icons.open_in_new, size: 18, color: AppColors.adminAccent),
                        onPressed: () => launchUrl(Uri.parse(link), mode: LaunchMode.externalApplication),
                      )
                    : null,
              ),
              InfoRow(
                icon: Icons.tag,
                label: fr ? 'Créée le' : 'Created',
                value: created == null ? '#$_id' : '${AdminFmt.day(context, created)} · #$_id',
              ),
            ],
          ),
        ),
        PanelSection(
          fr ? 'Cours hebdomadaires' : 'Weekly classes',
          trailing: TextButton.icon(onPressed: _busy ? null : () => _edit(step: 1), icon: const Icon(Icons.edit_calendar_outlined, size: 16), label: Text(fr ? 'Modifier' : 'Edit')),
        ),
        AdminCard(
          padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 8),
          child: _loading
              ? const Padding(padding: EdgeInsets.all(12), child: Center(child: CircularProgressIndicator(strokeWidth: 2)))
              : Column(
                  crossAxisAlignment: CrossAxisAlignment.stretch,
                  children: [
                    // The whole week, so the days without a class are seen too.
                    for (final d in BatchX.week)
                      Padding(
                        padding: const EdgeInsets.symmetric(vertical: 6),
                        child: Row(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            SizedBox(
                              width: 44,
                              child: Text(
                                BatchX.dayShort(d, fr),
                                style: AppTypography.bodySmall.copyWith(
                                  fontWeight: FontWeight.w800,
                                  color: _timetable.any((t) => J.i(t['day_of_week']) == d) ? AppColors.adminAccent : AppColors.textSubtle,
                                ),
                              ),
                            ),
                            Expanded(
                              child: _timetable.any((t) => J.i(t['day_of_week']) == d)
                                  ? Column(
                                      crossAxisAlignment: CrossAxisAlignment.start,
                                      children: [
                                        for (final t in _timetable.where((t) => J.i(t['day_of_week']) == d))
                                          Row(
                                            children: [
                                              Text('${BatchX.hhmm(t['start_time'])} – ${BatchX.hhmm(t['end_time'])}', style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700)),
                                              const SizedBox(width: 10),
                                              Icon(J.s(t['location_mode']) == 'physical' ? Icons.place_outlined : Icons.videocam_outlined, size: 15, color: AppColors.textSubtle),
                                              const SizedBox(width: 4),
                                              Expanded(child: Text(_placeText(t, fr), style: muted, maxLines: 1, overflow: TextOverflow.ellipsis)),
                                            ],
                                          ),
                                      ],
                                    )
                                  : Text(fr ? 'Pas de cours' : 'No class', style: AppTypography.bodySmall.copyWith(color: AppColors.textSubtle)),
                            ),
                          ],
                        ),
                      ),
                    const Divider(height: 14, color: AppColors.borderSoft),
                    Text(
                      _timetable.isEmpty
                          ? (fr ? 'Pas encore de cours réguliers.' : 'No regular classes yet.')
                          : [
                              fr ? '${_timetable.length} cours par semaine' : '${_timetable.length} class${_timetable.length == 1 ? '' : 'es'} a week',
                              BatchX.hoursText(weekly),
                              J.s(_b['timezone']).replaceAll('_', ' '),
                            ].where((t) => t.isNotEmpty).join(' · '),
                      style: muted,
                    ),
                  ],
                ),
        ),
        PanelSection(fr ? 'Étudiants (${_students.length})' : 'Students (${_students.length})'),
        if (_students.length > 5) ...[
          AdminSearchField(hint: fr ? 'Nom ou e-mail' : 'Name or email', onChanged: (v) => setState(() => _q = v)),
          const SizedBox(height: 8),
        ],
        AdminCard(
          padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 4),
          child: _loading
              ? const Padding(padding: EdgeInsets.all(12), child: Center(child: CircularProgressIndicator(strokeWidth: 2)))
              : _students.isEmpty
                  ? AdminEmpty(icon: Icons.group_add_outlined, title: fr ? 'Aucun étudiant' : 'No students yet', message: fr ? 'Ajoutez des étudiants à cette promotion.' : 'Add students to this batch.')
                  : shown.isEmpty
                      ? Padding(
                          padding: const EdgeInsets.all(14),
                          child: Text(fr ? 'Aucun étudiant ne correspond à cette recherche.' : 'No student matches this search.', style: AppTypography.bodySmall.copyWith(color: AppColors.textMuted)),
                        )
                      : Column(
                          children: [
                            for (final s in shown)
                              ListTile(
                                dense: true,
                                leading: InitialsAvatar(J.name(s).isEmpty ? J.s(s['email']) : J.name(s), size: 34),
                                title: Text(J.name(s).isEmpty ? J.s(s['username']) : J.name(s), style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700)),
                                subtitle: Text(
                                  [
                                    J.s(s['email']),
                                    if (J.date(s['enrolled_at']) != null) '${fr ? 'depuis le' : 'since'} ${AdminFmt.day(context, J.date(s['enrolled_at']))}',
                                  ].where((t) => t.isNotEmpty).join(' · '),
                                  style: muted,
                                  maxLines: 2,
                                  overflow: TextOverflow.ellipsis,
                                ),
                                trailing: IconButton(
                                  tooltip: fr ? 'Retirer de la promotion' : 'Remove from batch',
                                  icon: const Icon(Icons.person_remove_outlined, color: AppColors.bad, size: 20),
                                  onPressed: _busy ? null : () => _remove(s),
                                ),
                              ),
                          ],
                        ),
        ),
        const SizedBox(height: 18),
        AdminButton(fr ? 'Supprimer la promotion' : 'Delete batch', icon: Icons.delete_outline, primary: false, danger: true, onPressed: _busy ? null : _delete),
      ],
    );
  }
}

class _Fact extends StatelessWidget {
  final String label;
  final String value;
  const _Fact({required this.label, required this.value});

  @override
  Widget build(BuildContext context) => Container(
        padding: const EdgeInsets.all(10),
        decoration: BoxDecoration(color: AppColors.pureWhite, borderRadius: BorderRadius.circular(10), border: Border.all(color: AppColors.border)),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(label, maxLines: 2, overflow: TextOverflow.ellipsis, style: AppTypography.caption.copyWith(color: AppColors.textMuted, fontWeight: FontWeight.w600, fontSize: 11, height: 1.2)),
            const SizedBox(height: 3),
            FittedBox(
              fit: BoxFit.scaleDown,
              alignment: Alignment.centerLeft,
              child: Text(value, style: AppTypography.titleMedium.copyWith(fontWeight: FontWeight.w800, color: AppColors.ink)),
            ),
          ],
        ),
      );
}

/// Picks students (search, multi-select). Pops the chosen ids.
class StudentPicker extends ConsumerStatefulWidget {
  final Set<int> exclude;
  final Set<int> initial;
  final String title;
  const StudentPicker({super.key, this.exclude = const {}, this.initial = const {}, required this.title});

  @override
  ConsumerState<StudentPicker> createState() => _StudentPickerState();
}

class _StudentPickerState extends ConsumerState<StudentPicker> {
  List<Map<String, dynamic>> _all = [];
  late final Set<int> _picked = {...widget.initial};
  String _q = '';
  bool _loading = true;

  @override
  void initState() {
    super.initState();
    _load();
  }

  Future<void> _load() async {
    try {
      final res = await ref.read(apiClientProvider).get('/users/role/students');
      if (!mounted) return;
      setState(() {
        _all = J.list(res.data, ['students', 'users']).where((s) => !widget.exclude.contains(J.i(s['id']))).toList()
          ..sort((a, b) => J.name(a).toLowerCase().compareTo(J.name(b).toLowerCase()));
        _loading = false;
      });
    } catch (e) {
      if (mounted) {
        setState(() => _loading = false);
        adminToast(context, apiErrorText(context, e), error: true);
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final q = _q.trim().toLowerCase();
    final list = _all.where((s) => q.isEmpty || '${J.name(s)} ${J.s(s['email'])}'.toLowerCase().contains(q)).toList();
    return AdminPanel(
      title: widget.title,
      subtitle: fr ? '${_picked.length} sélectionné${_picked.length > 1 ? 's' : ''}' : '${_picked.length} selected',
      actions: [
        AdminButton(fr ? 'Annuler' : 'Cancel', primary: false, onPressed: () => Navigator.of(context).pop()),
        AdminButton(fr ? 'Valider (${_picked.length})' : 'Confirm (${_picked.length})', icon: Icons.check, onPressed: () => Navigator.of(context).pop(_picked.toList())),
      ],
      children: [
        AdminSearchField(hint: fr ? 'Nom ou e-mail' : 'Name or email', onChanged: (v) => setState(() => _q = v)),
        if (!_loading && (list.isNotEmpty || _picked.isNotEmpty))
          SizedBox(
            width: double.infinity,
            child: Wrap(
              alignment: WrapAlignment.spaceBetween,
              children: [
              if (list.isNotEmpty)
                TextButton(
                  onPressed: () => setState(() => _picked.addAll(list.map((s) => J.i(s['id'])))),
                  child: Text(
                    q.isEmpty
                        ? (fr ? 'Tout sélectionner (${list.length})' : 'Select all (${list.length})')
                        : (fr ? 'Sélectionner les ${list.length} affichés' : 'Select the ${list.length} shown'),
                  ),
                ),
              if (_picked.isNotEmpty) TextButton(onPressed: () => setState(_picked.clear), child: Text(fr ? 'Tout désélectionner' : 'Clear')),
              ],
            ),
          )
        else
          const SizedBox(height: 10),
        if (_loading)
          const AdminLoading()
        else if (list.isEmpty)
          AdminEmpty(icon: Icons.person_search_outlined, title: fr ? 'Aucun étudiant disponible' : 'No students available')
        else
          for (final s in list)
            CheckboxListTile(
              value: _picked.contains(J.i(s['id'])),
              onChanged: (v) => setState(() => v == true ? _picked.add(J.i(s['id'])) : _picked.remove(J.i(s['id']))),
              activeColor: AppColors.adminAccent,
              controlAffinity: ListTileControlAffinity.trailing,
              contentPadding: const EdgeInsets.symmetric(horizontal: 4),
              secondary: InitialsAvatar(J.name(s).isEmpty ? J.s(s['email']) : J.name(s), size: 34),
              title: Text(J.name(s).isEmpty ? J.s(s['username']) : J.name(s), style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700)),
              subtitle: Text(J.s(s['email']), style: AppTypography.caption.copyWith(color: AppColors.textMuted)),
            ),
      ],
    );
  }
}
