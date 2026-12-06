import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../core/api/api_client.dart';
import '../../../core/constants/app_colors.dart';
import '../../../core/constants/app_typography.dart';
import '../../../core/localization/translations.dart';
import '../common/admin_kit.dart';

/// Admin Settings screen:
///  - Session & attendance rules with plain-language summary and validation warnings
///  - Quick Website Courses Mode switcher (Free vs Paid Plans)
///  - Quick Certificate Program settings (enable toggle & pass percentages)
class AdminSettingsScreen extends ConsumerStatefulWidget {
  const AdminSettingsScreen({super.key});

  @override
  ConsumerState<AdminSettingsScreen> createState() => _AdminSettingsScreenState();
}

class _AdminSettingsScreenState extends ConsumerState<AdminSettingsScreen> {
  static const _defaults = <String, Object>{
    'code_length': 6,
    'code_expiry_minutes': 30,
    'early_start_minutes': 15,
    'late_join_minutes': 10,
    'auto_end_minutes': 15,
    'require_code_for_attendance': true,
  };
  static const _limits = {
    'code_length': (4, 12),
    'code_expiry_minutes': (1, 120),
    'early_start_minutes': (0, 60),
    'late_join_minutes': (0, 60),
    'auto_end_minutes': (0, 180),
  };

  Map<String, Object> _saved = Map.of(_defaults);
  Map<String, Object> _values = Map.of(_defaults);
  DateTime? _updated;
  bool _loading = true;
  bool _saving = false;
  String? _error;

  // Website courses mode ('free' | 'premium')
  String _learnMode = 'free';
  bool _modeLoaded = false;
  bool _modeBusy = false;

  // Certificate program settings
  bool _certsLoaded = false;
  bool _certsSaving = false;
  bool _certsEnabled = true;
  bool _savedCertsEnabled = true;
  int _modulePassPct = 80;
  int _savedModulePassPct = 80;
  int _finalPassPct = 80;
  int _savedFinalPassPct = 80;

  @override
  void initState() {
    super.initState();
    _load();
  }

  Future<void> _load() async {
    setState(() {
      _loading = _updated == null && !_certsLoaded;
      _error = null;
    });
    try {
      final api = ref.read(apiClientProvider);
      final res = await api.get('/admin/settings');
      final rows = J.list(res.data, ['settings']);
      final map = {for (final r in rows) J.s(r['setting_key']): J.s(r['setting_value'])};
      DateTime? updated;
      for (final r in rows) {
        final d = J.date(r['updated_at']);
        if (d != null && (updated == null || d.isAfter(updated))) updated = d;
      }
      final values = <String, Object>{
        for (final k in _limits.keys) k: int.tryParse(map[k] ?? '') ?? _defaults[k]!,
        'require_code_for_attendance': (map['require_code_for_attendance'] ?? 'true') == 'true',
      };

      // Non-blocking fetches for website mode & certificate program settings.
      String nextLearnMode = _learnMode;
      bool modeLoaded = _modeLoaded;
      try {
        final mRes = await api.get('/admin/learners/mode');
        final m = J.map(mRes.data);
        nextLearnMode = J.s(m['mode']) == 'premium' ? 'premium' : 'free';
        modeLoaded = true;
      } catch (_) {}

      bool certEnabled = _certsEnabled;
      int modPct = _modulePassPct;
      int finPct = _finalPassPct;
      bool certsLoaded = _certsLoaded;
      try {
        final cRes = await api.get('/admin/learners/certificates');
        final cData = J.map(cRes.data);
        if (cData.containsKey('certificatesEnabled') || cData.containsKey('passPercent')) {
          certEnabled = cData['certificatesEnabled'] != false;
          modPct = (cData['modulePassPercent'] == null ? 80 : J.i(cData['modulePassPercent'])).clamp(1, 100);
          finPct = (cData['passPercent'] == null ? 80 : J.i(cData['passPercent'])).clamp(1, 100);
          certsLoaded = true;
        }
      } catch (_) {}

      if (!mounted) return;
      setState(() {
        _saved = values;
        _values = Map.of(values);
        _updated = updated;
        _learnMode = nextLearnMode;
        _modeLoaded = modeLoaded;
        _certsEnabled = certEnabled;
        _savedCertsEnabled = certEnabled;
        _modulePassPct = modPct;
        _savedModulePassPct = modPct;
        _finalPassPct = finPct;
        _savedFinalPassPct = finPct;
        _certsLoaded = certsLoaded;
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

  bool get _certsDirty =>
      _certsEnabled != _savedCertsEnabled ||
      _modulePassPct != _savedModulePassPct ||
      _finalPassPct != _savedFinalPassPct;

  Future<void> _switchLearnMode(String nextMode) async {
    if (_modeBusy || nextMode == _learnMode) return;
    final fr = context.isFrench;
    final toPrem = nextMode == 'premium';
    final ok = await confirmAdmin(
      context,
      title: toPrem
          ? (fr ? 'Activer les forfaits payants ?' : 'Turn on Paid Plans?')
          : (fr ? 'Rendre tous les cours gratuits ?' : 'Make website courses free?'),
      message: toPrem
          ? (fr
              ? 'Gratuit, Standard, Simulateur d’examen et Premium seront actifs immédiatement sur le site.'
              : 'Free, Standard, Exam Simulator Only, and Premium plans go live immediately on the website.')
          : (fr
              ? 'Tous les cours s’ouvrent gratuitement. L’accès au Simulateur d’examen reste réservé aux comptes payants.'
              : 'All website courses open for free. Exam Simulator Portal access still requires an Exam or Premium plan.'),
      confirmLabel: toPrem ? (fr ? 'Activer' : 'Enable Paid Plans') : (fr ? 'Passer en gratuit' : 'Switch to Free'),
      danger: false,
    );
    if (!ok || !mounted) return;
    setState(() => _modeBusy = true);
    try {
      await ref.read(apiClientProvider).put('/admin/learners/mode', data: {'mode': nextMode});
      if (!mounted) return;
      setState(() => _learnMode = nextMode);
      adminToast(context, toPrem ? (fr ? 'Forfaits payants activés' : 'Paid plans enabled') : (fr ? 'Cours gratuits activés' : 'Website courses set to Free'));
    } catch (e) {
      if (mounted) adminToast(context, apiErrorText(context, e), error: true);
    } finally {
      if (mounted) setState(() => _modeBusy = false);
    }
  }

  Future<void> _saveCertSettings() async {
    final fr = context.isFrench;
    setState(() => _certsSaving = true);
    try {
      await ref.read(apiClientProvider).put('/admin/learners/certificates/settings', data: {
        'certificatesEnabled': _certsEnabled,
        'modulePassPercent': _modulePassPct,
        'passPercent': _finalPassPct,
      });
      if (!mounted) return;
      setState(() {
        _savedCertsEnabled = _certsEnabled;
        _savedModulePassPct = _modulePassPct;
        _savedFinalPassPct = _finalPassPct;
      });
      adminToast(context, fr ? 'Paramètres des certificats enregistrés' : 'Certificate settings saved');
    } catch (e) {
      if (mounted) adminToast(context, apiErrorText(context, e), error: true);
    } finally {
      if (mounted) setState(() => _certsSaving = false);
    }
  }

  bool get _dirty => _defaults.keys.any((k) => _values[k] != _saved[k]);

  Future<void> _save() async {
    final fr = context.isFrench;
    setState(() => _saving = true);
    try {
      await ref.read(apiClientProvider).put('/admin/settings', data: {
        'settings': {for (final e in _values.entries) e.key: '${e.value}'},
      });
      if (!mounted) return;
      adminToast(context, fr ? 'Réglages enregistrés : ils s’appliquent aux nouvelles séances' : 'Settings saved: they apply to new sessions');
      await _load();
    } catch (e) {
      if (mounted) adminToast(context, apiErrorText(context, e), error: true);
    } finally {
      if (mounted) setState(() => _saving = false);
    }
  }

  Widget _number(String key, String label, String unit, String help) {
    final (min, max) = _limits[key]!;
    final v = _values[key] as int;
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 8),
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
            onPressed: v <= min ? null : () => setState(() => _values[key] = v - 1),
            icon: const Icon(Icons.remove, size: 18),
            visualDensity: VisualDensity.compact,
          ),
          SizedBox(
            width: 64,
            child: Column(
              children: [
                Text('$v', style: AppTypography.titleMedium.copyWith(fontWeight: FontWeight.w800)),
                Text(unit, style: AppTypography.caption.copyWith(fontSize: 10.5, color: AppColors.textMuted)),
              ],
            ),
          ),
          IconButton.outlined(
            onPressed: v >= max ? null : () => setState(() => _values[key] = v + 1),
            icon: const Icon(Icons.add, size: 18),
            visualDensity: VisualDensity.compact,
          ),
        ],
      ),
    );
  }

  Widget _pctStepper(String label, int value, ValueChanged<int> onChanged, String help) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 8),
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
            width: 58,
            child: Center(
              child: Text('$value%', style: AppTypography.titleMedium.copyWith(fontWeight: FontWeight.w800)),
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
    if (_loading) return const AdminLoading();
    if (_error != null) return AdminError(message: _error!, onRetry: _load);
    final requireCode = _values['require_code_for_attendance'] as bool;
    final codeLen = _values['code_length'] as int;
    final codeExp = _values['code_expiry_minutes'] as int;
    final earlyStart = _values['early_start_minutes'] as int;
    final lateJoin = _values['late_join_minutes'] as int;
    final autoEnd = _values['auto_end_minutes'] as int;

    final warnings = <String>[
      if (!requireCode)
        fr
            ? 'Le code de présence est désactivé : les étudiants sont marqués présents sans validation.'
            : 'Attendance code is disabled: students are marked present automatically on join.',
      if (requireCode && codeExp < lateJoin)
        fr
            ? 'Le code expire ($codeExp min) avant la fin du délai de retard ($lateJoin min).'
            : 'Check-in code expires (${codeExp}m) before late-join grace ends (${lateJoin}m).',
      if (autoEnd == 0)
        fr
            ? 'Les séances ferment exactement à l’heure de fin prévue (0 min de marge).'
            : 'Sessions auto-close with 0 min overtime grace after scheduled end.',
    ];

    final page = AdminPage(
      onRefresh: _load,
      maxWidth: 820,
      children: [
        AdminHeader(
          overline: fr ? 'Réglages globaux' : 'Administration',
          title: fr ? 'Réglages de la plateforme' : 'Platform settings',
          subtitle: _updated == null ? null : (fr ? 'Dernière modification ${AdminFmt.relative(context, _updated)}' : 'Last changed ${AdminFmt.relative(context, _updated)}'),
        ),
        // Plain-language live summary banner matching Web AdminSettings
        Container(
          padding: const EdgeInsets.all(14),
          decoration: BoxDecoration(
            color: AppColors.adminAccentBg,
            borderRadius: BorderRadius.circular(14),
            border: Border.all(color: AppColors.adminAccentLine),
          ),
          child: Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              const Icon(Icons.summarize_outlined, size: 19, color: AppColors.adminAccent),
              const SizedBox(width: 10),
              Expanded(
                child: Text(
                  fr
                      ? 'Résumé : démarrage $earlyStart min avant, retard $lateJoin min, fermeture +$autoEnd min après la fin. ${requireCode ? 'Code à $codeLen chiffres valable $codeExp min.' : 'Pointage sans code.'}'
                      : 'Active rule: teachers open ${earlyStart}m early, students have ${lateJoin}m late grace, rooms close ${autoEnd}m after end. ${requireCode ? '$codeLen-digit code valid for ${codeExp}m.' : 'No check-in code required.'}',
                  style: AppTypography.bodySmall.copyWith(color: AppColors.ink, fontWeight: FontWeight.w600, height: 1.4),
                ),
              ),
            ],
          ),
        ),
        for (final w in warnings) ...[
          const SizedBox(height: 10),
          Container(
            padding: const EdgeInsets.all(12),
            decoration: BoxDecoration(
              color: AppColors.warnBg,
              borderRadius: BorderRadius.circular(12),
              border: Border.all(color: AppColors.warnBorder),
            ),
            child: Row(
              children: [
                const Icon(Icons.warning_amber_rounded, size: 18, color: Color(0xFFB45309)),
                const SizedBox(width: 9),
                Expanded(child: Text(w, style: AppTypography.caption.copyWith(color: const Color(0xFF92400E), fontWeight: FontWeight.w600))),
              ],
            ),
          ),
        ],
        const SizedBox(height: 14),
        AdminCard(
          title: fr ? 'Code de présence' : 'Check-in code',
          icon: Icons.pin_outlined,
          child: Column(
            children: [
              _number('code_length', fr ? 'Longueur du code' : 'Code length', fr ? 'chiffres' : 'digits', fr ? 'Entre 4 et 12 chiffres.' : 'Between 4 and 12 digits.'),
              const Divider(color: AppColors.borderSoft),
              _number('code_expiry_minutes', fr ? 'Validité du code' : 'Code stays valid for', 'min', fr ? 'Ensuite, le professeur doit en générer un nouveau.' : 'After this, the teacher must generate a new code.'),
            ],
          ),
        ),
        const SizedBox(height: 14),
        AdminCard(
          title: fr ? 'Horaires des séances' : 'Session timing',
          icon: Icons.timer_outlined,
          child: Column(
            children: [
              _number('early_start_minutes', fr ? 'Démarrage anticipé' : 'Teachers can start early by', 'min', fr ? '0 = seulement à l’heure prévue.' : '0 means only at the scheduled time.'),
              const Divider(color: AppColors.borderSoft),
              _number('late_join_minutes', fr ? 'Arrivée tardive acceptée' : 'Students can join late by', 'min', fr ? 'Compté depuis le début de la séance.' : 'Counted from the moment the session starts.'),
              const Divider(color: AppColors.borderSoft),
              _number('auto_end_minutes', fr ? 'Fermeture après la fin' : 'Close session after end by', 'min', fr ? 'Compté depuis l’heure de fin prévue.' : 'Counted from the scheduled end time.'),
            ],
          ),
        ),
        const SizedBox(height: 14),
        AdminCard(
          title: fr ? 'Règle de pointage' : 'Check-in rule',
          icon: Icons.rule,
          child: Column(
            children: [
              for (final on in [true, false])
                Padding(
                  padding: const EdgeInsets.only(bottom: 8),
                  child: Material(
                    color: requireCode == on ? (on ? AppColors.adminAccentBg : AppColors.warnBg) : AppColors.pureWhite,
                    borderRadius: BorderRadius.circular(12),
                    child: InkWell(
                      onTap: () => setState(() => _values['require_code_for_attendance'] = on),
                      borderRadius: BorderRadius.circular(12),
                      child: Container(
                        padding: const EdgeInsets.all(12),
                        decoration: BoxDecoration(
                          borderRadius: BorderRadius.circular(12),
                          border: Border.all(color: requireCode == on ? (on ? AppColors.adminAccent : AppColors.warn) : AppColors.border),
                        ),
                        child: Row(
                          children: [
                            Icon(requireCode == on ? Icons.radio_button_checked : Icons.radio_button_off, color: requireCode == on ? (on ? AppColors.adminAccent : AppColors.warn) : AppColors.textSubtle),
                            const SizedBox(width: 10),
                            Expanded(
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Text(on ? (fr ? 'Code obligatoire' : 'Code required') : (fr ? 'Sans code' : 'No code needed'), style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w800)),
                                  Text(
                                    on
                                        ? (fr ? 'Les étudiants saisissent le code donné par le professeur. Recommandé.' : 'Students must type the code the teacher shares. Recommended.')
                                        : (fr ? 'Les étudiants sont marqués présents sans rien saisir.' : 'Students are marked present without entering anything.'),
                                    style: AppTypography.caption.copyWith(color: AppColors.textMuted),
                                  ),
                                ],
                              ),
                            ),
                          ],
                        ),
                      ),
                    ),
                  ),
                ),
            ],
          ),
        ),
        if (_modeLoaded) ...[
          const SizedBox(height: 14),
          AdminCard(
            title: fr ? 'Mode des cours du site web' : 'Website courses access mode',
            icon: Icons.public_outlined,
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                Text(
                  _learnMode == 'premium'
                      ? (fr
                          ? 'Mode Payant actif : Gratuit (Module 1), Standard, Simulateur d’examen seul et Premium.'
                          : 'Paid Plans active: Free starter, Standard, Exam Simulator Only, and Premium are live on the website.')
                      : (fr
                          ? 'Mode Gratuit actif : tous les cours sont ouverts. Le Simulateur d’examen reste réservé aux abonnés.'
                          : 'Free Courses active: every course is free on the website. Exam Simulator still requires a paid Exam or Premium pass.'),
                  style: AppTypography.caption.copyWith(color: AppColors.textMuted),
                ),
                const SizedBox(height: 12),
                SegmentedButton<String>(
                  showSelectedIcon: false,
                  selected: {_learnMode},
                  onSelectionChanged: _modeBusy ? null : (v) => _switchLearnMode(v.first),
                  segments: [
                    ButtonSegment(
                      value: 'free',
                      icon: const Icon(Icons.card_giftcard, size: 16),
                      label: Text(fr ? 'Cours gratuits' : 'Free courses', overflow: TextOverflow.ellipsis),
                    ),
                    ButtonSegment(
                      value: 'premium',
                      icon: const Icon(Icons.workspace_premium, size: 16),
                      label: Text(fr ? 'Forfaits payants' : 'Paid Plans (4 tiers)', overflow: TextOverflow.ellipsis),
                    ),
                  ],
                ),
              ],
            ),
          ),
        ],
        if (_certsLoaded) ...[
          const SizedBox(height: 14),
          AdminCard(
            title: fr ? 'Certificats de fin de parcours' : 'Certificate Program Settings',
            icon: Icons.verified_outlined,
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                SwitchListTile.adaptive(
                  contentPadding: EdgeInsets.zero,
                  title: Text(fr ? 'Activer les certificats' : 'Enable verifiable certificates', style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700)),
                  subtitle: Text(
                    fr ? 'Délivre un certificat PDF après validation des modules et de l’examen final.' : 'Issues verifiable PDF certificates once module & final pass thresholds are met.',
                    style: AppTypography.caption.copyWith(color: AppColors.textMuted),
                  ),
                  value: _certsEnabled,
                  onChanged: _certsSaving ? null : (v) => setState(() => _certsEnabled = v),
                ),
                const Divider(color: AppColors.borderSoft),
                _pctStepper(
                  fr ? 'Seuil moyen des modules' : 'Module quizzes average',
                  _modulePassPct,
                  (v) => setState(() => _modulePassPct = v),
                  fr ? 'Score minimum sur chaque quiz de module (50–100%).' : 'Minimum score on module checkpoints (50–100%).',
                ),
                const Divider(color: AppColors.borderSoft),
                _pctStepper(
                  fr ? 'Seuil de l’examen final' : 'Final exam pass mark',
                  _finalPassPct,
                  (v) => setState(() => _finalPassPct = v),
                  fr ? 'Score minimum requis à l’examen final du parcours.' : 'Minimum score required to pass the path final exam.',
                ),
                if (_certsDirty) ...[
                  const SizedBox(height: 10),
                  Align(
                    alignment: Alignment.centerRight,
                    child: AdminButton(
                      fr ? 'Enregistrer certificats' : 'Save certificate rules',
                      icon: Icons.save_outlined,
                      busy: _certsSaving,
                      onPressed: _saveCertSettings,
                    ),
                  ),
                ],
              ],
            ),
          ),
        ],
        const SizedBox(height: 90),
      ],
    );

    return Stack(
      children: [
        page,
        if (_dirty)
          Positioned(
            left: 12,
            right: 12,
            bottom: 12,
            child: SafeArea(
              child: Material(
                elevation: 6,
                borderRadius: BorderRadius.circular(14),
                color: AppColors.ink,
                child: Padding(
                  padding: const EdgeInsets.fromLTRB(16, 10, 10, 10),
                  child: Row(
                    children: [
                      Expanded(
                        child: Text(
                          fr ? 'Modifications non enregistrées' : 'You have unsaved changes',
                          style: AppTypography.bodySmall.copyWith(color: AppColors.pureWhite, fontWeight: FontWeight.w700),
                        ),
                      ),
                      TextButton(
                        onPressed: _saving ? null : () => setState(() => _values = Map.of(_saved)),
                        style: TextButton.styleFrom(foregroundColor: AppColors.pureWhite),
                        child: Text(fr ? 'Annuler' : 'Discard'),
                      ),
                      const SizedBox(width: 6),
                      FilledButton(
                        onPressed: _saving ? null : _save,
                        style: FilledButton.styleFrom(backgroundColor: AppColors.adminAccent),
                        child: _saving
                            ? const SizedBox(width: 16, height: 16, child: CircularProgressIndicator(strokeWidth: 2, color: AppColors.pureWhite))
                            : Text(fr ? 'Enregistrer' : 'Save'),
                      ),
                    ],
                  ),
                ),
              ),
            ),
          ),
      ],
    );
  }
}
