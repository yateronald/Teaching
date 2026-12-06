import 'dart:async';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:url_launcher/url_launcher.dart';
import '../../../core/api/api_client.dart';
import '../../../core/api/api_endpoints.dart';
import '../../../core/constants/app_colors.dart';
import '../../../core/constants/app_typography.dart';
import '../../../core/localization/translations.dart';
import '../common/admin_kit.dart';
import 'online_courses_model.dart';

/// Certificates & Thresholds Admin tab inside [OnlineCoursesScreen].
/// Mirrors Web CertificatesAdmin: enable/disable certificate issuing,
/// module/final pass thresholds, KPI stats, searchable certificate registry,
/// verification launch, and recent final exam attempts.
class OnlineCertificatesTab extends ConsumerStatefulWidget {
  final int refreshSignal;

  const OnlineCertificatesTab({super.key, this.refreshSignal = 0});

  @override
  ConsumerState<OnlineCertificatesTab> createState() => _OnlineCertificatesTabState();
}

class _OnlineCertificatesTabState extends ConsumerState<OnlineCertificatesTab> {
  bool _loading = true;
  bool _savingSettings = false;
  String? _error;

  // Program settings drafts
  bool _enabled = true;
  bool _savedEnabled = true;
  int _modulePassPct = 80;
  int _savedModulePassPct = 80;
  int _finalPassPct = 80;
  int _savedFinalPassPct = 80;
  DateTime? _updatedAt;
  String _updatedBy = '';

  // KPI & list state
  int _totalIssued = 0;
  int _certifiedLearners = 0;
  int _attemptsTotal = 0;
  int _attemptsPassed = 0;
  int _modulesMastered = 0;

  List<Map<String, dynamic>> _rows = const [];
  List<Map<String, dynamic>> _attempts = const [];
  int _total = 0;
  int _page = 1;
  String _goal = '';
  String _level = '';
  final _searchCtrl = TextEditingController();
  String _query = '';
  Timer? _debounce;

  @override
  void initState() {
    super.initState();
    _load(resetPage: true);
  }

  @override
  void didUpdateWidget(covariant OnlineCertificatesTab oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (widget.refreshSignal != oldWidget.refreshSignal) {
      _load(resetPage: true);
    }
  }

  @override
  void dispose() {
    _debounce?.cancel();
    _searchCtrl.dispose();
    super.dispose();
  }

  Future<void> _load({bool resetPage = false}) async {
    final targetPage = resetPage ? 1 : _page;
    setState(() {
      _loading = _rows.isEmpty && _attempts.isEmpty;
      _error = null;
    });
    try {
      final res = await ref.read(apiClientProvider).get(
        '/admin/learners/certificates',
        queryParameters: {
          'page': targetPage,
          if (_query.isNotEmpty) 'q': _query,
          if (_goal.isNotEmpty) 'goal': _goal,
          if (_level.isNotEmpty) 'level': _level,
        },
      );
      if (!mounted) return;
      final d = J.map(res.data);
      final stats = J.map(d['stats']);
      final incoming = J.list(d, ['rows']).map((e) => J.map(e)).toList();
      final att = J.list(d, ['attempts']).map((e) => J.map(e)).toList();
      final certEn = d['certificatesEnabled'] != false;
      final modPct = (d['modulePassPercent'] == null ? 80 : J.i(d['modulePassPercent'])).clamp(1, 100);
      final finPct = (d['passPercent'] == null ? 80 : J.i(d['passPercent'])).clamp(1, 100);

      setState(() {
        _rows = resetPage ? incoming : [..._rows, ...incoming];
        _total = J.i(d['total']);
        _page = targetPage;
        _attempts = att;
        _totalIssued = J.i(stats['total_issued']);
        _certifiedLearners = J.i(stats['certified_learners']);
        _attemptsTotal = J.i(stats['attempts_total']);
        _attemptsPassed = J.i(stats['attempts_passed']);
        _modulesMastered = J.i(stats['modules_mastered_total']);
        _enabled = certEn;
        _savedEnabled = certEn;
        _modulePassPct = modPct;
        _savedModulePassPct = modPct;
        _finalPassPct = finPct;
        _savedFinalPassPct = finPct;
        _updatedAt = J.date(d['updatedAt']);
        _updatedBy = J.s(d['updatedBy']);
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

  bool get _dirty =>
      _enabled != _savedEnabled ||
      _modulePassPct != _savedModulePassPct ||
      _finalPassPct != _savedFinalPassPct;

  Future<void> _saveSettings() async {
    final fr = context.isFrench;
    setState(() => _savingSettings = true);
    try {
      await ref.read(apiClientProvider).put('/admin/learners/certificates/settings', data: {
        'certificatesEnabled': _enabled,
        'modulePassPercent': _modulePassPct,
        'passPercent': _finalPassPct,
      });
      if (!mounted) return;
      adminToast(context, fr ? 'Paramètres des certificats enregistrés' : 'Certificate settings saved');
      await _load(resetPage: true);
    } catch (e) {
      if (mounted) adminToast(context, apiErrorText(context, e), error: true);
    } finally {
      if (mounted) setState(() => _savingSettings = false);
    }
  }

  Future<void> _openVerify(String certId) async {
    final uri = Uri.parse('${ApiEndpoints.siteUrl}/verify/?id=${Uri.encodeComponent(certId)}');
    if (!await launchUrl(uri, mode: LaunchMode.externalApplication) && mounted) {
      adminToast(context, context.isFrench ? 'Impossible d’ouvrir la page de vérification.' : 'Could not open verification page.', error: true);
    }
  }

  Widget _pctRow(String label, int value, ValueChanged<int> onChanged, String help) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 6),
      child: Row(
        children: [
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(label, style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink)),
                const SizedBox(height: 2),
                Text(help, style: AppTypography.caption.copyWith(color: AppColors.textMuted)),
              ],
            ),
          ),
          const SizedBox(width: 8),
          IconButton.outlined(
            onPressed: value <= 50 ? null : () => onChanged(value - 5 < 50 ? 50 : value - 5),
            icon: const Icon(Icons.remove, size: 18),
            visualDensity: VisualDensity.compact,
          ),
          SizedBox(
            width: 54,
            child: Center(
              child: Text('$value%', style: AppTypography.titleSmall.copyWith(fontWeight: FontWeight.w800)),
            ),
          ),
          IconButton.outlined(
            onPressed: value >= 100 ? null : () => onChanged(value + 5 > 100 ? 100 : value + 5),
            icon: const Icon(Icons.add, size: 18),
            visualDensity: VisualDensity.compact,
          ),
        ],
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    if (_loading && _rows.isEmpty && _attempts.isEmpty) return const AdminLoading();
    if (_error != null && _rows.isEmpty && _attempts.isEmpty) return AdminError(message: _error!, onRetry: () => _load(resetPage: true));

    final passRate = _attemptsTotal > 0 ? ((_attemptsPassed * 100) / _attemptsTotal).round() : 0;

    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        // 1. Settings Card
        AdminCard(
          title: fr ? 'Paramètres des certificats' : 'Certificate Program Settings',
          icon: Icons.verified_outlined,
          action: Pill(
            _enabled ? (fr ? 'Actif' : 'Enabled') : (fr ? 'En pause' : 'Paused'),
            color: _enabled ? AppColors.good : AppColors.warn,
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              SwitchListTile.adaptive(
                contentPadding: EdgeInsets.zero,
                title: Text(fr ? 'Délivrance des certificats active' : 'Issue verifiable PDF certificates', style: AppTypography.bodyMedium.copyWith(fontWeight: FontWeight.w700)),
                subtitle: Text(
                  fr
                      ? 'Les apprenants Standard et Premium débloquent leur certificat après validation des modules et de l’examen final.'
                      : 'Standard and Premium learners earn verifiable certificates after passing module checkpoints and the final exam.',
                  style: AppTypography.caption.copyWith(color: AppColors.textMuted),
                ),
                value: _enabled,
                onChanged: _savingSettings ? null : (v) => setState(() => _enabled = v),
              ),
              const Divider(color: AppColors.borderSoft),
              _pctRow(
                fr ? 'Score minimum par module' : 'Module quiz pass score',
                _modulePassPct,
                (v) => setState(() => _modulePassPct = v),
                fr ? 'Requis pour valider chaque module d’un parcours.' : 'Required score on module checkpoints.',
              ),
              const Divider(color: AppColors.borderSoft),
              _pctRow(
                fr ? 'Score minimum examen final' : 'Final exam pass score',
                _finalPassPct,
                (v) => setState(() => _finalPassPct = v),
                fr ? 'Requis à l’examen final du parcours pour générer le certificat.' : 'Required score on the final assessment.',
              ),
              if (_updatedAt != null) ...[
                const SizedBox(height: 6),
                Text(
                  '${fr ? 'Modifié le' : 'Updated'} ${AdminFmt.day(context, _updatedAt)}${_updatedBy.isNotEmpty ? ' · $_updatedBy' : ''}',
                  style: AppTypography.caption.copyWith(color: AppColors.textSubtle),
                ),
              ],
              if (_dirty) ...[
                const SizedBox(height: 10),
                Wrap(
                  spacing: 8,
                  runSpacing: 8,
                  alignment: WrapAlignment.end,
                  children: [
                    AdminButton(
                      fr ? 'Annuler' : 'Discard',
                      primary: false,
                      onPressed: _savingSettings
                          ? null
                          : () => setState(() {
                                _enabled = _savedEnabled;
                                _modulePassPct = _savedModulePassPct;
                                _finalPassPct = _savedFinalPassPct;
                              }),
                    ),
                    AdminButton(
                      fr ? 'Enregistrer' : 'Save settings',
                      icon: Icons.save_outlined,
                      busy: _savingSettings,
                      onPressed: _saveSettings,
                    ),
                  ],
                ),
              ],
            ],
          ),
        ),
        const SizedBox(height: 14),

        // 2. KPI Summary
        AdminGrid(
          minTileWidth: 150,
          maxColumns: 4,
          spacing: 10,
          children: [
            StatTile(
              label: fr ? 'Certificats délivrés' : 'Certificates issued',
              value: AdminFmt.number(context, _totalIssued),
              sub: fr ? '$_modulesMastered modules validés' : '$_modulesMastered modules passed',
              icon: Icons.workspace_premium_outlined,
              color: const Color(0xFF4F46E5),
            ),
            StatTile(
              label: fr ? 'Apprenants certifiés' : 'Certified learners',
              value: AdminFmt.number(context, _certifiedLearners),
              icon: Icons.school_outlined,
              color: const Color(0xFF0F766E),
            ),
            StatTile(
              label: fr ? 'Taux de réussite' : 'Final pass rate',
              value: '$passRate%',
              sub: '$_attemptsPassed / $_attemptsTotal',
              icon: Icons.check_circle_outline,
              color: AppColors.good,
            ),
            StatTile(
              label: fr ? 'Examens passés' : 'Final attempts',
              value: AdminFmt.number(context, _attemptsTotal),
              icon: Icons.quiz_outlined,
              color: const Color(0xFF2563EB),
            ),
          ],
        ),
        const SizedBox(height: 14),

        // 3. Registry & Filters
        AdminCard(
          title: fr ? 'Registre des certificats ($_total)' : 'Issued Certificates ($_total)',
          icon: Icons.badge_outlined,
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              AdminSearchField(
                controller: _searchCtrl,
                hint: fr ? 'Nom, ID (LFWN-...) ou parcours' : 'Search name, ID (LFWN-...) or path',
                onChanged: (v) {
                  _debounce?.cancel();
                  _debounce = Timer(const Duration(milliseconds: 280), () {
                    setState(() => _query = v.trim());
                    _load(resetPage: true);
                  });
                },
              ),
              const SizedBox(height: 10),
              Row(
                children: [
                  Expanded(
                    child: AdminSelect<String>(
                      label: fr ? 'Parcours' : 'Study Path',
                      value: _goal,
                      options: [
                        FilterOption('', fr ? 'Tous' : 'All paths'),
                        FilterOption('complete', fr ? 'Français complet' : 'Complete French'),
                        FilterOption('exams', 'TEF / TCF Prep'),
                        FilterOption('tcf', 'TCF Canada'),
                        FilterOption('tef', 'TEF Canada'),
                        FilterOption('diploma', 'DELF / DALF'),
                        FilterOption('fluency', fr ? 'Aisance orale' : 'Daily Fluency'),
                      ],
                      onChanged: (v) {
                        setState(() => _goal = v ?? '');
                        _load(resetPage: true);
                      },
                    ),
                  ),
                  const SizedBox(width: 10),
                  Expanded(
                    child: AdminSelect<String>(
                      label: fr ? 'Niveau' : 'CEFR Level',
                      value: _level,
                      options: [
                        FilterOption('', fr ? 'Tous' : 'All levels'),
                        for (final lvl in ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']) FilterOption(lvl, lvl),
                      ],
                      onChanged: (v) {
                        setState(() => _level = v ?? '');
                        _load(resetPage: true);
                      },
                    ),
                  ),
                ],
              ),
              if (_rows.isEmpty)
                AdminEmpty(
                  icon: Icons.verified_outlined,
                  title: fr ? 'Aucun certificat trouvé' : 'No matching certificates',
                  message: fr ? 'Les certificats délivrés s’afficheront ici.' : 'Issued certificates will appear here.',
                )
              else ...[
                for (final row in _rows) ...[
                  Container(
                    margin: const EdgeInsets.only(bottom: 10),
                    padding: const EdgeInsets.all(12),
                    decoration: BoxDecoration(
                      color: AppColors.surfaceSoft,
                      borderRadius: BorderRadius.circular(12),
                      border: Border.all(color: AppColors.border),
                    ),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Wrap(
                          spacing: 6,
                          runSpacing: 4,
                          crossAxisAlignment: WrapCrossAlignment.center,
                          children: [
                            Text(J.s(row['recipient']), style: AppTypography.bodyMedium.copyWith(fontWeight: FontWeight.w800, color: AppColors.ink)),
                            Pill(J.s(row['level']), color: OnlineFmt.levelColor(J.s(row['level']))),
                            Pill('${J.i(row['scorePercent'])}%', color: AppColors.good),
                          ],
                        ),
                        const SizedBox(height: 4),
                        Text(
                          '${J.s(row['pathTitle'])} · ${J.s(row['id'])}',
                          style: AppTypography.caption.copyWith(color: AppColors.textMuted, fontWeight: FontWeight.w600),
                        ),
                        const SizedBox(height: 8),
                        Wrap(
                          spacing: 8,
                          runSpacing: 6,
                          children: [
                            AdminButton(
                              fr ? 'Copier ID' : 'Copy ID',
                              icon: Icons.copy_outlined,
                              primary: false,
                              onPressed: () {
                                Clipboard.setData(ClipboardData(text: J.s(row['id'])));
                                adminToast(context, fr ? 'ID copié' : 'Certificate ID copied');
                              },
                            ),
                            AdminButton(
                              fr ? 'Vérifier en ligne' : 'Open verify page',
                              icon: Icons.open_in_new,
                              primary: false,
                              onPressed: () => _openVerify(J.s(row['id'])),
                            ),
                          ],
                        ),
                      ],
                    ),
                  ),
                ],
                if (_rows.length < _total)
                  Center(
                    child: AdminButton(
                      fr ? 'Afficher plus (${_rows.length}/$_total)' : 'Show more (${_rows.length}/$_total)',
                      primary: false,
                      busy: _loading,
                      onPressed: () {
                        setState(() => _page += 1);
                        _load();
                      },
                    ),
                  ),
              ],
            ],
          ),
        ),
        if (_attempts.isNotEmpty) ...[
          const SizedBox(height: 14),
          AdminCard(
            title: fr ? 'Derniers examens finaux' : 'Recent Final Exam Attempts',
            icon: Icons.fact_check_outlined,
            child: Column(
              children: [
                for (var i = 0; i < _attempts.length; i++) ...[
                  if (i > 0) const Divider(height: 12, color: AppColors.borderSoft),
                  Builder(builder: (ctx) {
                    final a = _attempts[i];
                    final passed = a['passed'] == true;
                    return Row(
                      children: [
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(J.s(a['recipient']), style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700)),
                              Text(
                                '${J.s(a['pathTitle'])} (${J.s(a['level'])}) · ${AdminFmt.relative(ctx, J.date(a['submittedAt']))}',
                                style: AppTypography.caption.copyWith(color: AppColors.textMuted),
                              ),
                            ],
                          ),
                        ),
                        Pill('${J.i(a['scorePercent'])}%', color: passed ? AppColors.good : AppColors.bad),
                      ],
                    );
                  }),
                ],
              ],
            ),
          ),
        ],
      ],
    );
  }
}
