import 'dart:async';
import 'package:dio/dio.dart';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:url_launcher/url_launcher.dart';
import '../../../core/api/api_client.dart';
import '../../../core/api/api_endpoints.dart';
import '../../../core/constants/app_colors.dart';
import '../../../core/constants/app_typography.dart';
import '../../../core/localization/translations.dart';
import '../common/admin_export.dart';
import '../common/admin_kit.dart';
import 'online_courses_model.dart';
import 'online_parts.dart';

/// Certificates tab inside [OnlineCoursesScreen]: the program switch and its
/// two pass marks, the figures, every certificate issued (verify page, PDF)
/// and the latest final exams with their sections.
class OnlineCertificatesTab extends ConsumerStatefulWidget {
  final int refreshSignal;

  const OnlineCertificatesTab({super.key, this.refreshSignal = 0});

  @override
  ConsumerState<OnlineCertificatesTab> createState() => _OnlineCertificatesTabState();
}

class _OnlineCertificatesTabState extends ConsumerState<OnlineCertificatesTab> {
  bool _loading = true;
  bool _loaded = false;
  bool _savingSettings = false;
  String? _error;

  // Program settings: what the server holds, and what is being typed
  bool _enabled = true;
  bool _savedEnabled = true;
  int _savedModulePassPct = 80;
  int _savedFinalPassPct = 80;
  final _modCtrl = TextEditingController(text: '80');
  final _finalCtrl = TextEditingController(text: '80');
  DateTime? _updatedAt;
  String _updatedBy = '';

  // Figures and lists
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

  /// The certificate whose PDF is being fetched.
  String? _downloadingId;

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
    _modCtrl.dispose();
    _finalCtrl.dispose();
    super.dispose();
  }

  /// A pass mark as typed: a whole number from 1 to 100, or null.
  static int? _mark(String text) {
    final v = int.tryParse(text.trim());
    return v != null && v >= 1 && v <= 100 ? v : null;
  }

  int? get _modDraft => _mark(_modCtrl.text);
  int? get _finalDraft => _mark(_finalCtrl.text);

  bool get _dirty =>
      _enabled != _savedEnabled || _modCtrl.text.trim() != '$_savedModulePassPct' || _finalCtrl.text.trim() != '$_savedFinalPassPct';

  void _resetDrafts() {
    _enabled = _savedEnabled;
    _modCtrl.text = '$_savedModulePassPct';
    _finalCtrl.text = '$_savedFinalPassPct';
  }

  Future<void> _load({bool resetPage = false}) async {
    final targetPage = resetPage ? 1 : _page;
    setState(() {
      _loading = true;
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
      final incoming = J.list(d, ['rows']);
      // Marks being typed are not thrown away by a search or by "Show more".
      final typing = _loaded && _dirty;

      setState(() {
        _rows = resetPage ? incoming : [..._rows, ...incoming];
        _total = J.i(d['total']);
        _page = targetPage;
        _attempts = J.list(d, ['attempts']);
        _totalIssued = J.i(stats['total_issued']);
        _certifiedLearners = J.i(stats['certified_learners']);
        _attemptsTotal = J.i(stats['attempts_total']);
        _attemptsPassed = J.i(stats['attempts_passed']);
        _modulesMastered = J.i(stats['modules_mastered_total']);
        _savedEnabled = d['certificatesEnabled'] != false;
        _savedModulePassPct = (d['modulePassPercent'] == null ? 80 : J.i(d['modulePassPercent'])).clamp(1, 100);
        _savedFinalPassPct = (d['passPercent'] == null ? 80 : J.i(d['passPercent'])).clamp(1, 100);
        _updatedAt = J.date(d['updatedAt']);
        _updatedBy = J.s(d['updatedBy']);
        if (!typing) _resetDrafts();
        _loading = false;
        _loaded = true;
      });
    } catch (e) {
      if (!mounted) return;
      setState(() {
        _error = apiErrorText(context, e);
        _loading = false;
      });
    }
  }

  Future<void> _saveSettings() async {
    final fr = context.isFrench;
    final mod = _modDraft;
    final fin = _finalDraft;
    if (mod == null || fin == null) {
      adminToast(context, fr ? 'Chaque note de réussite doit être un nombre entier de 1 à 100.' : 'Each pass mark must be a whole number from 1 to 100.', error: true);
      return;
    }
    setState(() => _savingSettings = true);
    try {
      final res = await ref.read(apiClientProvider).put('/admin/learners/certificates/settings', data: {
        'certificatesEnabled': _enabled,
        'modulePassPercent': mod,
        'passPercent': fin,
      });
      if (!mounted) return;
      final saved = J.map(res.data);
      setState(() {
        _savedEnabled = saved['certificatesEnabled'] == null ? _enabled : saved['certificatesEnabled'] != false;
        _savedModulePassPct = saved['modulePassPercent'] == null ? mod : J.i(saved['modulePassPercent']);
        _savedFinalPassPct = saved['passPercent'] == null ? fin : J.i(saved['passPercent']);
        if (saved.containsKey('updatedAt')) _updatedAt = J.date(saved['updatedAt']);
        if (saved.containsKey('updatedBy')) _updatedBy = J.s(saved['updatedBy']);
        _resetDrafts();
      });
      adminToast(context, fr ? 'Réglages enregistrés : ils s’appliquent tout de suite.' : 'Settings saved: they apply at once.');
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

  Future<void> _downloadPdf(String certId) async {
    final fr = context.isFrench;
    setState(() => _downloadingId = certId);
    try {
      final res = await ref.read(apiClientProvider).get<dynamic>(
            '/admin/learners/certificates/${Uri.encodeComponent(certId)}/pdf',
            options: Options(responseType: ResponseType.bytes),
          );
      if (!mounted) return;
      final data = res.data;
      final bytes = data is Uint8List ? data : (data is List ? Uint8List.fromList(data.cast<int>()) : Uint8List(0));
      if (bytes.isEmpty) throw StateError('empty file');
      await saveAdminFile(context, fileName: '$certId.pdf', bytes: bytes);
    } catch (_) {
      if (mounted) {
        adminToast(context, fr ? 'Le certificat PDF n’a pas pu être téléchargé.' : 'Could not download the certificate PDF.', error: true);
      }
    } finally {
      if (mounted) setState(() => _downloadingId = null);
    }
  }

  static String _pct(num value, bool fr) => fr ? '${value.round()}\u00A0%' : '${value.round()}%';

  static String _sectionName(Map<String, dynamic> section, bool fr) {
    final label = J.map(section['label']);
    final text = J.s(label[fr ? 'fr' : 'en']).trim();
    if (text.isNotEmpty) return text;
    return switch (J.s(section['id'])) {
      'grammar' => fr ? 'Grammaire' : 'Grammar',
      'vocabulary' => fr ? 'Vocabulaire' : 'Vocabulary',
      'reading' => fr ? 'Lecture' : 'Reading',
      'applied' => fr ? 'Mise en pratique' : 'Applied',
      final other => other,
    };
  }

  Widget _passMarkRow({required String label, required String help, required TextEditingController controller, required Key fieldKey, required bool fr}) {
    final valid = _mark(controller.text) != null;
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 8),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Text(label, style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink)),
          const SizedBox(height: 2),
          Text(help, style: AppTypography.caption.copyWith(color: AppColors.textMuted, height: 1.4)),
          const SizedBox(height: 8),
          Align(
            alignment: Alignment.centerLeft,
            child: SizedBox(
              width: 170,
              child: TextField(
                key: fieldKey,
                controller: controller,
                enabled: !_savingSettings,
                keyboardType: TextInputType.number,
                inputFormatters: [FilteringTextInputFormatter.digitsOnly, LengthLimitingTextInputFormatter(3)],
                style: AppTypography.bodyMedium,
                decoration: adminInputDecoration(fr ? 'De 1 à 100' : '1 to 100').copyWith(
                  suffixText: '%',
                  errorText: valid ? null : (fr ? 'Entre 1 et 100' : 'From 1 to 100'),
                ),
                onChanged: (_) => setState(() {}),
              ),
            ),
          ),
        ],
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    if (!_loaded) {
      return _error != null ? AdminError(message: _error!, onRetry: () => _load(resetPage: true)) : const AdminLoading();
    }

    final passRate = _attemptsTotal > 0 ? ((_attemptsPassed * 100) / _attemptsTotal).round() : 0;
    final filtered = _query.isNotEmpty || _goal.isNotEmpty || _level.isNotEmpty;
    final canSave = _dirty && _modDraft != null && _finalDraft != null;

    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        if (_error != null) ...[
          _ReloadNotice(text: _error!),
          const SizedBox(height: 12),
        ],

        // 1. The program: switch and pass marks
        AdminCard(
          title: fr ? 'Programme de certificats' : 'Certificate program',
          icon: Icons.verified_outlined,
          action: FitPill(
            _savedEnabled ? (fr ? 'Actif' : 'Issuing') : (fr ? 'En pause' : 'Paused'),
            color: _savedEnabled ? AppColors.good : AppColors.warn,
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              Text(
                fr
                    ? 'Les apprenants qui réussissent tous les modules d’un parcours peuvent passer son examen final et obtenir un certificat que chacun peut vérifier.'
                    : 'Learners who pass every module of a path can sit its final exam and earn a certificate that anyone can verify.',
                style: AppTypography.bodySmall.copyWith(color: AppColors.textMuted, height: 1.4),
              ),
              const SizedBox(height: 4),
              SwitchListTile.adaptive(
                key: const Key('certificates-enabled'),
                contentPadding: EdgeInsets.zero,
                title: Text(
                  fr ? 'Examens finaux et certificats' : 'Final exams and certificates',
                  style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink),
                ),
                subtitle: Text(
                  _enabled
                      ? (fr
                          ? 'Activé : les apprenants qui réussissent tous les modules peuvent passer l’examen final du parcours et obtenir un certificat.'
                          : 'On: learners who pass all modules may sit the final path exam and earn a certificate.')
                      : (fr
                          ? 'En pause : aucun nouvel examen final ni certificat (pendant une maintenance, par exemple). Les certificats déjà délivrés restent valables.'
                          : 'Paused: no new final exams or certificates (for example during maintenance). Issued certificates stay valid.'),
                  style: AppTypography.caption.copyWith(color: AppColors.textMuted, height: 1.4),
                ),
                value: _enabled,
                onChanged: _savingSettings ? null : (v) => setState(() => _enabled = v),
              ),
              const Divider(height: 12, color: AppColors.borderSoft),
              _passMarkRow(
                label: fr ? 'Note de réussite des quiz de module' : 'Module quiz pass mark',
                help: fr ? 'Score à obtenir à chaque quiz pour que le module compte comme réussi.' : 'Score needed on each module quiz to count the module as passed.',
                controller: _modCtrl,
                fieldKey: const Key('certificates-module-mark'),
                fr: fr,
              ),
              const Divider(height: 12, color: AppColors.borderSoft),
              _passMarkRow(
                label: fr ? 'Note de réussite de l’examen final' : 'Final exam pass mark',
                help: fr ? 'Score à obtenir à l’examen final du parcours pour recevoir le certificat.' : 'Score needed on the final path exam to receive the certificate.',
                controller: _finalCtrl,
                fieldKey: const Key('certificates-final-mark'),
                fr: fr,
              ),
              const SizedBox(height: 4),
              Text(
                _updatedAt != null
                    ? (fr
                        ? 'Dernière modification le ${AdminFmt.day(context, _updatedAt)}${_updatedBy.isNotEmpty ? ' par $_updatedBy' : ''}'
                        : 'Last changed ${AdminFmt.day(context, _updatedAt)}${_updatedBy.isNotEmpty ? ' by $_updatedBy' : ''}')
                    : (fr ? 'Réglages par défaut' : 'Default settings'),
                style: AppTypography.caption.copyWith(color: AppColors.textSubtle),
              ),
              const SizedBox(height: 10),
              Wrap(
                spacing: 8,
                runSpacing: 8,
                children: [
                  AdminButton(
                    fr ? 'Enregistrer' : 'Save changes',
                    key: const Key('certificates-save'),
                    icon: Icons.save_outlined,
                    busy: _savingSettings,
                    onPressed: canSave ? _saveSettings : null,
                  ),
                  if (_dirty)
                    AdminButton(
                      fr ? 'Annuler les changements' : 'Discard',
                      primary: false,
                      onPressed: _savingSettings ? null : () => setState(_resetDrafts),
                    ),
                ],
              ),
            ],
          ),
        ),
        const SizedBox(height: 14),

        // 2. Figures
        AdminGrid(
          minTileWidth: 150,
          maxColumns: 4,
          spacing: 10,
          children: [
            StatTile(
              label: fr ? 'Certificats délivrés' : 'Certificates issued',
              value: AdminFmt.number(context, _totalIssued),
              sub: fr ? 'Tous les parcours' : 'All learning paths',
              icon: Icons.workspace_premium_outlined,
              color: const Color(0xFF4F46E5),
            ),
            StatTile(
              label: fr ? 'Apprenants certifiés' : 'Certified learners',
              value: AdminFmt.number(context, _certifiedLearners),
              sub: fr ? 'Au moins un certificat' : 'At least one certificate',
              icon: Icons.school_outlined,
              color: const Color(0xFF0F766E),
            ),
            StatTile(
              label: fr ? 'Réussite à l’examen final' : 'Final exam pass rate',
              value: _pct(passRate, fr),
              sub: _attemptsTotal > 0
                  ? (fr
                      ? '$_attemptsPassed réussite${_attemptsPassed > 1 ? 's' : ''} sur $_attemptsTotal tentative${_attemptsTotal > 1 ? 's' : ''}'
                      : '$_attemptsPassed of $_attemptsTotal attempts passed')
                  : (fr ? 'Aucune tentative pour le moment' : 'No attempts yet'),
              icon: Icons.emoji_events_outlined,
              color: const Color(0xFF2563EB),
            ),
            StatTile(
              label: fr ? 'Modules maîtrisés' : 'Modules mastered',
              value: AdminFmt.number(context, _modulesMastered),
              sub: fr ? 'Quiz de module réussis' : 'Module quizzes passed',
              icon: Icons.menu_book_outlined,
              color: const Color(0xFFB45309),
            ),
          ],
        ),
        const SizedBox(height: 14),

        // 3. Certificates issued
        AdminCard(
          title: fr ? 'Certificats délivrés ($_total)' : 'Issued certificates ($_total)',
          icon: Icons.badge_outlined,
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              AdminSearchField(
                controller: _searchCtrl,
                hint: fr ? 'Apprenant, parcours ou numéro de certificat' : 'Learner, path, or certificate ID',
                onChanged: (v) {
                  _debounce?.cancel();
                  _debounce = Timer(const Duration(milliseconds: 280), () {
                    if (!mounted || v.trim() == _query) return;
                    setState(() => _query = v.trim());
                    _load(resetPage: true);
                  });
                },
              ),
              const SizedBox(height: 10),
              AdminGrid(
                minTileWidth: 200,
                maxColumns: 2,
                spacing: 10,
                children: [
                  AdminSelect<String>(
                    label: fr ? 'Parcours' : 'Study path',
                    value: _goal,
                    options: [
                      FilterOption('', fr ? 'Tous les parcours' : 'All study paths'),
                      FilterOption('complete', fr ? 'Français complet' : 'Complete French'),
                      FilterOption('exams', fr ? 'Préparation TEF / TCF' : 'TEF / TCF Preparation'),
                      FilterOption('diploma', fr ? 'Préparation DELF / DALF' : 'DELF / DALF Preparation'),
                      FilterOption('fluency', fr ? 'Aisance au quotidien et expression orale' : 'Everyday Fluency & Speaking'),
                    ],
                    onChanged: (v) {
                      setState(() => _goal = v ?? '');
                      _load(resetPage: true);
                    },
                  ),
                  AdminSelect<String>(
                    label: fr ? 'Niveau' : 'CEFR level',
                    value: _level,
                    options: [
                      FilterOption('', fr ? 'Tous les niveaux' : 'All levels'),
                      for (final lvl in ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']) FilterOption(lvl, lvl),
                    ],
                    onChanged: (v) {
                      setState(() => _level = v ?? '');
                      _load(resetPage: true);
                    },
                  ),
                ],
              ),
              if (_rows.isEmpty)
                AdminEmpty(
                  icon: Icons.verified_outlined,
                  title: filtered
                      ? (fr ? 'Aucun certificat ne correspond à ces filtres' : 'No certificates match these filters')
                      : (fr ? 'Aucun certificat pour le moment' : 'No certificate yet'),
                  message: filtered
                      ? null
                      : (fr
                          ? 'Les apprenants qui réussissent un examen final de parcours apparaîtront ici.'
                          : 'Learners who pass a final path exam will appear here.'),
                )
              else ...[
                for (final row in _rows) _buildCertificate(row, fr),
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
        const SizedBox(height: 14),

        // 4. Latest final exams
        AdminCard(
          title: fr ? 'Derniers examens finaux' : 'Recent final exams',
          icon: Icons.fact_check_outlined,
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              Text(
                fr ? 'Les 20 dernières tentatives à l’examen final d’un parcours.' : 'The latest 20 attempts at a final path exam.',
                style: AppTypography.caption.copyWith(color: AppColors.textMuted),
              ),
              const SizedBox(height: 6),
              if (_attempts.isEmpty)
                Padding(
                  padding: const EdgeInsets.symmetric(vertical: 8),
                  child: Text(
                    fr ? 'Aucun examen final de parcours n’a encore été passé.' : 'No final path exam attempts have been submitted yet.',
                    style: AppTypography.bodySmall.copyWith(color: AppColors.textMuted),
                  ),
                )
              else
                for (var i = 0; i < _attempts.length; i++) ...[
                  if (i > 0) const Divider(height: 1, color: AppColors.borderSoft),
                  _buildAttempt(_attempts[i], fr),
                ],
            ],
          ),
        ),
      ],
    );
  }

  Widget _buildCertificate(Map<String, dynamic> row, bool fr) {
    final id = J.s(row['id']);
    final ready = row['ready'] == true;
    final correct = J.i(row['correct']);
    final total = J.i(row['total']);
    final score = row['scorePercent'] != null ? J.i(row['scorePercent']) : (correct * 100 / (total < 1 ? 1 : total)).round();
    final modulesTotal = row['modulesTotal'] == null ? null : J.i(row['modulesTotal']);
    final modulesPassed = row['modulesPassed'] == null ? modulesTotal : J.i(row['modulesPassed']);
    final moduleMark = row['modulePassPercent'] == null ? 80 : J.i(row['modulePassPercent']);

    return Container(
      margin: const EdgeInsets.only(bottom: 10),
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: AppColors.surfaceSoft,
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: AppColors.border),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Expanded(
                child: Text(J.s(row['recipient']), style: AppTypography.bodyMedium.copyWith(fontWeight: FontWeight.w800, color: AppColors.ink)),
              ),
              const SizedBox(width: 8),
              FitPill(J.s(row['level']), color: OnlineFmt.levelColor(J.s(row['level']))),
            ],
          ),
          const SizedBox(height: 2),
          Text(J.s(row['pathTitle']), style: AppTypography.caption.copyWith(color: AppColors.textMuted, fontWeight: FontWeight.w600)),
          const SizedBox(height: 6),
          FactLine(fr ? 'Score final' : 'Final score', '${_pct(score, fr)} ($correct/$total)'),
          FactLine(
            'Modules',
            modulesTotal != null ? '$modulesPassed/$modulesTotal · ${fr ? '$moduleMark % et plus' : '$moduleMark%+'}' : (fr ? 'Ancien format' : 'Legacy'),
          ),
          FactLine(fr ? 'Note de réussite' : 'Pass mark', _pct(J.i(row['passPercent']), fr)),
          FactLine(fr ? 'Délivré le' : 'Issued on', AdminFmt.day(context, J.date(row['issuedAt']))),
          const SizedBox(height: 4),
          Row(
            children: [
              Expanded(
                child: Text(
                  id,
                  style: AppTypography.caption.copyWith(color: AppColors.ink, fontWeight: FontWeight.w700, letterSpacing: 0.3),
                ),
              ),
              IconButton(
                tooltip: fr ? 'Copier le numéro' : 'Copy the ID',
                constraints: const BoxConstraints(minWidth: 44, minHeight: 44),
                icon: const Icon(Icons.copy_outlined, size: 18, color: AppColors.textMuted),
                onPressed: () {
                  Clipboard.setData(ClipboardData(text: id));
                  adminToast(context, fr ? 'Numéro de certificat copié' : 'Certificate ID copied');
                },
              ),
            ],
          ),
          if (ready)
            Wrap(
              spacing: 8,
              runSpacing: 8,
              children: [
                AdminButton(
                  fr ? 'Page de vérification' : 'Verify page',
                  icon: Icons.open_in_new,
                  primary: false,
                  onPressed: () => _openVerify(id),
                ),
                AdminButton(
                  'PDF',
                  key: Key('certificate-pdf-$id'),
                  icon: Icons.download_outlined,
                  primary: false,
                  busy: _downloadingId == id,
                  onPressed: _downloadingId != null ? null : () => _downloadPdf(id),
                ),
              ],
            )
          else
            Align(
              alignment: Alignment.centerLeft,
              child: FitPill(fr ? 'PDF en préparation' : 'PDF pending', color: const Color(0xFFB45309), icon: Icons.hourglass_empty),
            ),
        ],
      ),
    );
  }

  Widget _buildAttempt(Map<String, dynamic> a, bool fr) {
    final passed = a['passed'] == true;
    final mark = J.i(a['passPercent']);
    final sections = J.list(a, ['sectionBreakdown']);
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 10),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(J.s(a['recipient']), style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink)),
                    Text(
                      '${J.s(a['pathTitle'])} · ${J.s(a['level'])}',
                      style: AppTypography.caption.copyWith(color: AppColors.textMuted),
                    ),
                  ],
                ),
              ),
              const SizedBox(width: 8),
              Text(
                '${_pct(J.i(a['scorePercent']), fr)} (${J.i(a['correct'])}/${J.i(a['total'])})',
                style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w800, color: AppColors.ink),
              ),
            ],
          ),
          const SizedBox(height: 6),
          Wrap(
            spacing: 6,
            runSpacing: 6,
            crossAxisAlignment: WrapCrossAlignment.center,
            children: [
              FitPill(
                passed
                    ? (fr ? 'Réussi ($mark % et plus)' : 'Passed ($mark%+)')
                    : (fr ? 'Sous les $mark %' : 'Below $mark%'),
                color: passed ? AppColors.good : AppColors.bad,
              ),
              for (final s in sections) FitPill('${_sectionName(s, fr)}${fr ? ' :' : ':'} ${_pct(J.i(s['percent']), fr)}', color: AppColors.textMuted),
            ],
          ),
          const SizedBox(height: 4),
          Text(
            fr ? 'Passé le ${AdminFmt.day(context, J.date(a['submittedAt']))}' : 'Submitted ${AdminFmt.day(context, J.date(a['submittedAt']))}',
            style: AppTypography.caption.copyWith(color: AppColors.textSubtle),
          ),
        ],
      ),
    );
  }
}

/// A plain warning line above the cards (a reload that failed).
class _ReloadNotice extends StatelessWidget {
  final String text;
  const _ReloadNotice({required this.text});

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: AppColors.badBg,
        borderRadius: BorderRadius.circular(10),
        border: Border.all(color: AppColors.badBorder),
      ),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          const Padding(padding: EdgeInsets.only(top: 1), child: Icon(Icons.error_outline, size: 17, color: AppColors.bad)),
          const SizedBox(width: 8),
          Expanded(child: Text(text, style: AppTypography.caption.copyWith(color: AppColors.text, height: 1.4))),
        ],
      ),
    );
  }
}
