import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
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

  /// The number boxes whose text is not a number in their range.
  final Set<String> _invalid = {};

  /// Changes when the values come from elsewhere (loaded, discarded), so
  /// the number boxes show them again.
  int _boxes = 0;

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
        _invalid.clear();
        _boxes++;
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

  void _valid(String key, bool ok) {
    if (ok == !_invalid.contains(key)) return;
    setState(() => ok ? _invalid.remove(key) : _invalid.add(key));
  }

  /// A setting typed as a number: its name and help on the left, the box on
  /// the right. Out of range, the help line says what is accepted.
  Widget _numberRow({
    required String key,
    required String label,
    required String help,
    required String unit,
    required int value,
    required int min,
    required int max,
    required ValueChanged<int> onChanged,
    bool enabled = true,
  }) {
    final fr = context.isFrench;
    final bad = _invalid.contains(key);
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
                Text(
                  bad ? (fr ? 'Saisissez un nombre entre $min et $max.' : 'Enter a number from $min to $max.') : help,
                  style: AppTypography.caption.copyWith(color: bad ? AppColors.bad : AppColors.textMuted, fontWeight: bad ? FontWeight.w600 : null),
                ),
              ],
            ),
          ),
          const SizedBox(width: 12),
          _NumberBox(
            key: ValueKey('$key-$_boxes'),
            value: value,
            min: min,
            max: max,
            unit: unit,
            enabled: enabled,
            semanticLabel: label,
            onChanged: onChanged,
            onValidity: (ok) => _valid(key, ok),
          ),
        ],
      ),
    );
  }

  Widget _number(String key, String label, String unit, String help) {
    final (min, max) = _limits[key]!;
    return _numberRow(
      key: key,
      label: label,
      help: help,
      unit: unit,
      value: _values[key] as int,
      min: min,
      max: max,
      onChanged: (v) => setState(() => _values[key] = v),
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

    // (true = something to look at, false = simply good to know)
    final notes = <(bool, String)>[
      if (!requireCode)
        (
          true,
          fr
              ? 'Le code de présence est désactivé : les étudiants sont marqués présents dès qu’ils rejoignent la séance.'
              : 'Attendance code is disabled: students are marked present automatically on join.',
        ),
      if (requireCode && codeLen < 5)
        (
          true,
          fr
              ? 'Un code à 4 chiffres se devine facilement. Cinq chiffres ou plus, c’est plus sûr.'
              : 'A 4-digit code is short enough to be guessed. Five digits or more is safer.',
        ),
      if (requireCode && codeExp < lateJoin)
        (
          true,
          fr
              ? 'Le code expire ($codeExp min) avant la fin du délai de retard ($lateJoin min).'
              : 'Check-in code expires (${codeExp}m) before late-join grace ends (${lateJoin}m).',
        ),
      if (autoEnd == 0)
        (
          true,
          fr
              ? 'Les séances se ferment exactement à l’heure de fin prévue, sans aucune marge.'
              : 'Sessions auto-close with 0 min overtime grace after scheduled end.',
        ),
      if (earlyStart == 0)
        (
          false,
          fr ? 'Les professeurs ne peuvent pas ouvrir une séance avant l’heure prévue.' : 'Teachers cannot open a session before its scheduled time.',
        ),
      if (lateJoin == 0)
        (
          false,
          fr ? 'Les étudiants ne peuvent plus pointer une fois la séance commencée.' : 'Students cannot check in once the session has started.',
        ),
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
        for (final n in notes) ...[
          const SizedBox(height: 10),
          Container(
            padding: const EdgeInsets.all(12),
            decoration: BoxDecoration(
              color: n.$1 ? AppColors.warnBg : AppColors.pureWhite,
              borderRadius: BorderRadius.circular(12),
              border: Border.all(color: n.$1 ? AppColors.warnBorder : AppColors.border),
            ),
            child: Row(
              children: [
                Icon(n.$1 ? Icons.warning_amber_rounded : Icons.info_outline, size: 18, color: n.$1 ? const Color(0xFFB45309) : AppColors.textMuted),
                const SizedBox(width: 9),
                Expanded(
                  child: Text(
                    n.$2,
                    style: AppTypography.caption.copyWith(color: n.$1 ? const Color(0xFF92400E) : AppColors.text, fontWeight: FontWeight.w600),
                  ),
                ),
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
        Padding(
          padding: const EdgeInsets.fromLTRB(4, 10, 4, 0),
          child: Text(
            fr
                ? 'Les modifications s’appliquent aux séances démarrées à partir de maintenant. Les séances déjà en cours gardent les règles qu’elles avaient au départ.'
                : 'Changes apply to sessions started from now on. Sessions already running keep the rules they started with.',
            style: AppTypography.caption.copyWith(color: AppColors.textMuted),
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
                _numberRow(
                  key: 'module_pass',
                  label: fr ? 'Seuil des quiz de module' : 'Module quizzes pass mark',
                  help: fr ? 'Score minimum à chaque quiz de module, de 1 à 100 %.' : 'Minimum score on each module quiz, from 1 to 100%.',
                  unit: '%',
                  value: _modulePassPct,
                  min: 1,
                  max: 100,
                  enabled: !_certsSaving,
                  onChanged: (v) => setState(() => _modulePassPct = v),
                ),
                const Divider(color: AppColors.borderSoft),
                _numberRow(
                  key: 'final_pass',
                  label: fr ? 'Seuil de l’examen final' : 'Final exam pass mark',
                  help: fr ? 'Score minimum à l’examen final du parcours, de 1 à 100 %.' : 'Minimum score on the path final exam, from 1 to 100%.',
                  unit: '%',
                  value: _finalPassPct,
                  min: 1,
                  max: 100,
                  enabled: !_certsSaving,
                  onChanged: (v) => setState(() => _finalPassPct = v),
                ),
                if (_certsDirty) ...[
                  const SizedBox(height: 10),
                  Align(
                    alignment: Alignment.centerRight,
                    child: AdminButton(
                      fr ? 'Enregistrer certificats' : 'Save certificate rules',
                      icon: Icons.save_outlined,
                      busy: _certsSaving,
                      onPressed: _invalid.contains('module_pass') || _invalid.contains('final_pass') ? null : _saveCertSettings,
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
                        onPressed: _saving
                            ? null
                            : () => setState(() {
                                  _values = Map.of(_saved);
                                  _invalid.removeAll(_limits.keys);
                                  _boxes++;
                                }),
                        style: TextButton.styleFrom(foregroundColor: AppColors.pureWhite),
                        child: Text(fr ? 'Annuler' : 'Discard'),
                      ),
                      const SizedBox(width: 6),
                      FilledButton(
                        onPressed: _saving || _limits.keys.any(_invalid.contains) ? null : _save,
                        style: FilledButton.styleFrom(backgroundColor: AppColors.adminAccent, disabledBackgroundColor: AppColors.textSubtle, disabledForegroundColor: AppColors.pureWhite),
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

/// A whole number typed on the keyboard. A number in the range is passed on
/// as it is typed; anything else is flagged, then brought back into the
/// range when the box is left.
class _NumberBox extends StatefulWidget {
  final int value;
  final int min;
  final int max;
  final String unit;
  final bool enabled;
  final String semanticLabel;
  final ValueChanged<int> onChanged;
  final ValueChanged<bool> onValidity;
  const _NumberBox({
    super.key,
    required this.value,
    required this.min,
    required this.max,
    required this.unit,
    required this.semanticLabel,
    required this.onChanged,
    required this.onValidity,
    this.enabled = true,
  });

  @override
  State<_NumberBox> createState() => _NumberBoxState();
}

class _NumberBoxState extends State<_NumberBox> {
  late final TextEditingController _text = TextEditingController(text: '${widget.value}');
  final FocusNode _focus = FocusNode();
  bool _bad = false;

  @override
  void initState() {
    super.initState();
    _focus.addListener(_left);
  }

  @override
  void dispose() {
    _focus.removeListener(_left);
    _focus.dispose();
    _text.dispose();
    super.dispose();
  }

  bool _inRange(int? n) => n != null && n >= widget.min && n <= widget.max;

  void _typed(String v) {
    final n = int.tryParse(v);
    final ok = _inRange(n);
    if (ok != !_bad) {
      setState(() => _bad = !ok);
      widget.onValidity(ok);
    }
    if (ok && n != widget.value) widget.onChanged(n!);
  }

  /// On leaving the box: an empty box takes its last value back, a number
  /// out of range takes the nearest limit.
  void _left() {
    if (!mounted || _focus.hasFocus) return;
    final n = (int.tryParse(_text.text) ?? widget.value).clamp(widget.min, widget.max).toInt();
    if (_text.text != '$n') _text.text = '$n';
    if (_bad) {
      setState(() => _bad = false);
      widget.onValidity(true);
    }
    if (n != widget.value) widget.onChanged(n);
  }

  @override
  Widget build(BuildContext context) {
    OutlineInputBorder border(Color c, [double w = 1]) => OutlineInputBorder(borderRadius: BorderRadius.circular(10), borderSide: BorderSide(color: c, width: w));
    return SizedBox(
      width: 104,
      child: Semantics(
        label: widget.semanticLabel,
        child: TextField(
          controller: _text,
          focusNode: _focus,
          enabled: widget.enabled,
          keyboardType: TextInputType.number,
          textInputAction: TextInputAction.done,
          inputFormatters: [FilteringTextInputFormatter.digitsOnly, LengthLimitingTextInputFormatter(3)],
          textAlign: TextAlign.end,
          style: AppTypography.titleSmall.copyWith(fontWeight: FontWeight.w800, color: AppColors.ink),
          onChanged: _typed,
          onTapOutside: (_) => _focus.unfocus(),
          decoration: InputDecoration(
            filled: true,
            fillColor: AppColors.pureWhite,
            isDense: true,
            contentPadding: const EdgeInsets.symmetric(horizontal: 10, vertical: 13),
            suffixText: widget.unit,
            suffixStyle: AppTypography.caption.copyWith(color: AppColors.textMuted, fontWeight: FontWeight.w600),
            border: border(AppColors.border),
            enabledBorder: border(_bad ? AppColors.bad : AppColors.border),
            disabledBorder: border(AppColors.borderSoft),
            focusedBorder: border(_bad ? AppColors.bad : AppColors.adminAccent, 1.5),
          ),
        ),
      ),
    );
  }
}
