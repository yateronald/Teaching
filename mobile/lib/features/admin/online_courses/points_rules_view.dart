import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../core/api/api_client.dart';
import '../../../core/constants/app_colors.dart';
import '../../../core/constants/app_typography.dart';
import '../../../core/localization/translations.dart';
import '../common/admin_kit.dart';
import 'points_model.dart';
import 'online_courses_model.dart';

/// Points → Rules: every amount of the program. Each save creates a new
/// version; older versions stay in the list at the bottom and can be restored.
class PointsRulesView extends ConsumerStatefulWidget {
  final int refreshSignal;

  /// Called after a save or a restore, so the screen behind can reload its figures.
  final VoidCallback? onSaved;

  const PointsRulesView({super.key, this.refreshSignal = 0, this.onSaved});

  @override
  ConsumerState<PointsRulesView> createState() => _PointsRulesViewState();
}

class _PointsRulesViewState extends ConsumerState<PointsRulesView> {
  static const _versionsPage = 8;

  bool _loading = true;
  bool _saving = false;
  String? _error;

  /// The rules in force, and the copy being edited.
  Map<String, dynamic>? _saved;
  Map<String, dynamic>? _draft;
  Map<String, dynamic>? _defaults;
  int _id = 0;
  List<Map<String, dynamic>> _versions = const [];
  int _versionsShown = _versionsPage;

  final _noteCtrl = TextEditingController();

  /// One text field per amount, by its place in the rules ("invite.signup").
  final Map<String, TextEditingController> _ctrls = {};

  /// The places that differ from the rules in force (set at each build).
  List<String> _changedNow = const [];

  bool get _dirty => _saved != null && _draft != null && PointsRules.changed(_saved, _draft).isNotEmpty;

  @override
  void initState() {
    super.initState();
    _load();
  }

  @override
  void didUpdateWidget(covariant PointsRulesView oldWidget) {
    super.didUpdateWidget(oldWidget);
    // Amounts being typed are not thrown away by a refresh of the screen.
    if (widget.refreshSignal != oldWidget.refreshSignal && !_dirty) _load();
  }

  @override
  void dispose() {
    _noteCtrl.dispose();
    for (final c in _ctrls.values) {
      c.dispose();
    }
    super.dispose();
  }

  Future<void> _load() async {
    setState(() {
      _loading = _draft == null;
      _error = null;
    });
    try {
      final res = await ref.read(apiClientProvider).get('/admin/learn-points/policy');
      if (!mounted) return;
      final data = J.map(res.data);
      final policy = PointsRules.copy(J.map(data['policy']));
      setState(() {
        _saved = policy;
        _draft = PointsRules.copy(policy);
        _defaults = data['defaults'] is Map ? PointsRules.copy(J.map(data['defaults'])) : null;
        _id = J.i(data['id']);
        _versions = J.list(data, ['versions']);
        _loading = false;
        _syncFields();
      });
    } catch (e) {
      if (!mounted) return;
      setState(() {
        _error = apiErrorText(context, e);
        _loading = false;
      });
    }
  }

  // ── The amounts and their text fields ───────────────────────────────────

  static String _plain(dynamic v) {
    if (v is! num) return v == null ? '' : '$v';
    return v == v.roundToDouble() ? '${v.round()}' : v.toStringAsFixed(1);
  }

  TextEditingController _ctrl(String path) => _ctrls.putIfAbsent(path, () => TextEditingController(text: _plain(PointsRules.at(_draft, path))));

  /// Writes the amounts of the draft back into the fields (after a load,
  /// "Defaults", "Discard", or when a reward was added or removed).
  void _syncFields() {
    for (final e in _ctrls.entries) {
      final text = _plain(PointsRules.at(_draft, e.key));
      if (e.value.text != text) e.value.text = text;
    }
  }

  void _set(String path, dynamic value) => setState(() => PointsRules.put(_draft!, path, value));

  void _replaceDraft(Map<String, dynamic> policy) {
    setState(() {
      _draft = PointsRules.copy(policy);
      _syncFields();
    });
  }

  List<Map<String, dynamic>> get _rewards {
    final raw = PointsRules.at(_draft, 'shop.rewards');
    return raw is List ? [for (final r in raw) J.map(r)] : const [];
  }

  void _setRewards(List<Map<String, dynamic>> rewards) {
    setState(() {
      PointsRules.put(_draft!, 'shop.rewards', rewards);
      _syncFields();
    });
  }

  void _addReward() {
    final rewards = _rewards;
    const days = 14;
    var id = 'premium-$days';
    var k = 2;
    while (rewards.any((r) => J.s(r['id']) == id)) {
      id = 'premium-$days-${k++}';
    }
    final perDay = PointsRules.pointsPerDay(_draft!) ?? 35;
    _setRewards([
      ...rewards,
      {'id': id, 'days': days, 'points': (perDay * days).round(), 'active': true},
    ]);
  }

  Future<void> _removeReward(int index) async {
    final fr = context.isFrench;
    final ok = await confirmAdmin(
      context,
      title: fr ? 'Retirer cette récompense ?' : 'Remove this reward?',
      message: fr ? 'Rien n’est enregistré tant que vous n’avez pas appuyé sur Enregistrer.' : 'Nothing is saved until you press Save.',
      confirmLabel: fr ? 'Retirer' : 'Remove',
    );
    if (!ok || !mounted) return;
    final rewards = _rewards;
    if (index < 0 || index >= rewards.length) return;
    _setRewards([...rewards]..removeAt(index));
  }

  /// "≈ 3.5 days": what an amount of points is worth with the cheapest reward.
  String? _daysOf(num points, bool fr) {
    final perDay = PointsRules.pointsPerDay(_draft!);
    if (perDay == null || perDay <= 0 || points <= 0) return null;
    final days = points / perDay;
    final text = days < 10 ? days.toStringAsFixed(1) : '${days.round()}';
    return fr ? '≈ $text jour${days >= 2 ? 's' : ''}' : '≈ $text days';
  }

  // ── Save, defaults, restore ─────────────────────────────────────────────

  String _show(dynamic v, bool fr) {
    if (v is bool) return v ? (fr ? 'activé' : 'on') : (fr ? 'désactivé' : 'off');
    if (v is Map || v is List) return fr ? 'modifié' : 'edited';
    if (v == null) return '—';
    return switch ('$v') {
      'auto' => fr ? 'automatique' : 'automatic',
      'open' => fr ? 'ouverte' : 'open',
      'closed' => fr ? 'fermée' : 'closed',
      'premium' => 'Premium',
      'standard' => 'Standard',
      _ => _plain(v),
    };
  }

  Future<void> _save() async {
    final fr = context.isFrench;
    final saved = _saved;
    final draft = _draft;
    if (saved == null || draft == null) return;
    final changed = PointsRules.changed(saved, draft);
    if (changed.isEmpty) return;
    const shown = 10;
    final note = _noteCtrl.text.trim();

    final ok = await confirmAdmin(
      context,
      title: fr ? 'Enregistrer ces règles ?' : 'Save these rules?',
      message: fr
          ? 'Elles s’appliquent aux points gagnés à partir de maintenant. Les points déjà donnés gardent leur montant.'
          : 'They apply to points earned from now on. Points already given keep their amount.',
      confirmLabel: fr ? 'Enregistrer une nouvelle version' : 'Save as a new version',
      danger: false,
      content: ConstrainedBox(
        constraints: const BoxConstraints(maxHeight: 240),
        child: SingleChildScrollView(
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              for (final path in changed.take(shown))
                Padding(
                  padding: const EdgeInsets.symmetric(vertical: 3),
                  child: Row(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Expanded(child: Text(PointsText.pathLabel(path, fr), style: AppTypography.caption.copyWith(color: AppColors.text))),
                      const SizedBox(width: 10),
                      Text(
                        '${_show(PointsRules.at(saved, path), fr)} → ${_show(PointsRules.at(draft, path), fr)}',
                        style: AppTypography.caption.copyWith(color: AppColors.ink, fontWeight: FontWeight.w800),
                      ),
                    ],
                  ),
                ),
              if (changed.length > shown)
                Padding(
                  padding: const EdgeInsets.only(top: 3),
                  child: Text(
                    fr ? '… et ${changed.length - shown} de plus' : '…and ${changed.length - shown} more',
                    style: AppTypography.caption.copyWith(color: AppColors.textMuted),
                  ),
                ),
              if (note.isEmpty)
                Padding(
                  padding: const EdgeInsets.only(top: 8),
                  child: Text(
                    fr ? 'Conseil : ajoutez une note pour que l’historique dise pourquoi.' : 'Tip: add a note so the history says why.',
                    style: AppTypography.caption.copyWith(color: AppColors.textMuted),
                  ),
                ),
            ],
          ),
        ),
      ),
    );
    if (!ok || !mounted) return;

    setState(() => _saving = true);
    try {
      final res = await ref.read(apiClientProvider).put('/admin/learn-points/policy', data: {'policy': draft, 'note': note});
      if (!mounted) return;
      final out = J.map(res.data);
      final adjusted = out['policy'] is Map ? PointsRules.changed(draft, J.map(out['policy'])) : const <String>[];
      final labels = {for (final p in adjusted) PointsText.pathLabel(p, fr)}.join(', ');
      adminToast(
        context,
        (fr ? 'Règles enregistrées : version ${J.i(out['id'])}.' : 'Rules saved as version ${J.i(out['id'])}.') +
            (adjusted.isEmpty
                ? ''
                : (fr ? ' Certaines valeurs ont été ramenées dans leurs limites : $labels.' : ' Some values were brought within their limits: $labels.')),
      );
      _noteCtrl.clear();
      await _load();
      widget.onSaved?.call();
    } catch (e) {
      if (mounted) adminToast(context, apiErrorText(context, e), error: true);
    } finally {
      if (mounted) setState(() => _saving = false);
    }
  }

  Future<void> _fillDefaults() async {
    final fr = context.isFrench;
    final defaults = _defaults;
    if (defaults == null) return;
    final ok = await confirmAdmin(
      context,
      title: fr ? 'Remplir le formulaire avec les valeurs d’origine ?' : 'Fill the form with the original values?',
      message: fr ? 'Rien n’est enregistré tant que vous n’avez pas appuyé sur Enregistrer.' : 'Nothing is saved until you press Save.',
      confirmLabel: fr ? 'Remplir' : 'Fill',
      danger: false,
    );
    if (!ok || !mounted) return;
    _replaceDraft(defaults);
  }

  Future<void> _restore(int id) async {
    final fr = context.isFrench;
    final ok = await confirmAdmin(
      context,
      title: fr ? 'Rétablir la version $id ?' : 'Restore version $id?',
      message: fr
          ? 'Elle devient la version en vigueur, enregistrée comme une nouvelle version.${_dirty ? ' Vos changements non enregistrés seront perdus.' : ''}'
          : 'It becomes the rules in force, saved as a new version.${_dirty ? ' Your unsaved changes will be lost.' : ''}',
      confirmLabel: fr ? 'Rétablir' : 'Restore',
      danger: false,
    );
    if (!ok || !mounted) return;
    setState(() => _saving = true);
    try {
      final res = await ref.read(apiClientProvider).post(
        '/admin/learn-points/policy/restore/$id',
        data: {'note': fr ? 'Version $id rétablie' : 'Restored version $id'},
      );
      if (!mounted) return;
      final newId = J.i(J.map(res.data)['id']);
      adminToast(context, fr ? 'Version $id rétablie (enregistrée comme version $newId)' : 'Version $id restored (saved as version $newId)');
      await _load();
      widget.onSaved?.call();
    } catch (e) {
      if (mounted) adminToast(context, apiErrorText(context, e), error: true);
    } finally {
      if (mounted) setState(() => _saving = false);
    }
  }

  // ── Parts of the form ───────────────────────────────────────────────────

  Widget _numField(
    String path,
    String label, {
    required bool fr,
    num min = 0,
    num max = 100000,
    bool decimal = false,
    String? suffix,
    String? help,
    bool showDays = false,
    bool enabled = true,
  }) {
    final value = J.n(PointsRules.at(_draft, path));
    final outOfRange = value < min || value > max;
    final days = showDays ? _daysOf(value, fr) : null;
    final hints = [?days, ?help];
    return TextField(
      key: Key('rule-$path'),
      controller: _ctrl(path),
      enabled: enabled && !_saving,
      keyboardType: decimal ? const TextInputType.numberWithOptions(decimal: true) : TextInputType.number,
      inputFormatters: [
        decimal ? FilteringTextInputFormatter.allow(RegExp(r'[0-9.,]')) : FilteringTextInputFormatter.digitsOnly,
        LengthLimitingTextInputFormatter(7),
      ],
      style: AppTypography.bodyMedium,
      decoration: adminInputDecoration(label).copyWith(
        suffixText: suffix,
        helperText: hints.isEmpty ? null : hints.join(' · '),
        helperMaxLines: 5,
        errorText: outOfRange ? (fr ? 'De ${_plain(min)} à ${_plain(max)}' : '${_plain(min)} to ${_plain(max)}') : null,
        errorMaxLines: 2,
        enabledBorder: _changedNow.contains(path)
            ? OutlineInputBorder(
                borderRadius: BorderRadius.circular(10),
                borderSide: const BorderSide(color: AppColors.adminAccent, width: 1.5),
              )
            : null,
      ),
      onChanged: (raw) {
        final text = raw.trim().replaceAll(',', '.');
        final num parsed = decimal ? ((double.tryParse(text) ?? 0) * 10).round() / 10 : (int.tryParse(text) ?? 0);
        _set(path, parsed == parsed.roundToDouble() ? parsed.round() : parsed);
      },
    );
  }

  Widget _switchField(String path, String label, {String? help}) {
    final changed = _changedNow.contains(path);
    return Row(
      children: [
        Expanded(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(label, style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700, color: changed ? AppColors.adminAccent : AppColors.ink)),
              if (help != null)
                Padding(
                  padding: const EdgeInsets.only(top: 2),
                  child: Text(help, style: AppTypography.caption.copyWith(color: AppColors.textMuted, height: 1.4)),
                ),
            ],
          ),
        ),
        const SizedBox(width: 8),
        SizedBox(
          height: 48,
          child: Switch.adaptive(
            key: Key('rule-$path'),
            value: PointsRules.at(_draft, path) == true,
            onChanged: _saving ? null : (v) => _set(path, v),
          ),
        ),
      ],
    );
  }

  Widget _choiceField(String path, String label, List<FilterOption<String>> options, {String? help}) {
    final changed = _changedNow.contains(path);
    final current = J.s(PointsRules.at(_draft, path));
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Text(label, style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700, color: changed ? AppColors.adminAccent : AppColors.ink)),
        if (help != null)
          Padding(
            padding: const EdgeInsets.only(top: 2),
            child: Text(help, style: AppTypography.caption.copyWith(color: AppColors.textMuted, height: 1.4)),
          ),
        const SizedBox(height: 8),
        AdminFilterChips<String>(
          selected: options.any((o) => o.value == current) ? current : options.first.value,
          options: options,
          onSelected: (v) {
            if (!_saving) _set(path, v);
          },
        ),
      ],
    );
  }

  /// One group of rules: a card with a line that says what it is for.
  Widget _group({required String title, required IconData icon, required String sub, required List<Widget> children}) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 14),
      child: AdminCard(
        title: title,
        icon: icon,
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Text(sub, style: AppTypography.caption.copyWith(color: AppColors.textMuted, height: 1.4)),
            for (final child in children) ...[const SizedBox(height: 14), child],
          ],
        ),
      ),
    );
  }

  /// Amounts side by side on a tablet, under each other on a phone.
  Widget _fields(List<Widget> fields) => AdminGrid(minTileWidth: 220, maxColumns: 2, spacing: 14, children: fields);

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final draft = _draft;
    final saved = _saved;
    if (draft == null || saved == null) {
      return _loading ? const AdminLoading() : AdminError(message: _error ?? '', onRetry: _load);
    }

    _changedNow = PointsRules.changed(saved, draft);
    final changes = _changedNow.length;
    final perDay = PointsRules.pointsPerDay(draft);
    final tierName = J.s(PointsRules.at(draft, 'shop.tier')) == 'standard' ? 'Standard' : 'Premium';
    final renewalOn = PointsRules.at(draft, 'renewal.enabled') == true;
    final learningOn = PointsRules.at(draft, 'learning.enabled') == true;
    final bonuses = PointsRules.at(draft, 'bonuses');
    final levels = bonuses is List ? bonuses.length : 0;
    final rewards = _rewards;
    final daysWord = fr ? 'jours' : 'days';

    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        if (changes > 0)
          PointsNotice(
            icon: Icons.edit_outlined,
            color: AppColors.adminAccent,
            background: AppColors.adminAccentBg,
            border: AppColors.adminAccentLine,
            text: fr
                ? '$changes changement${changes > 1 ? 's' : ''} non enregistré${changes > 1 ? 's' : ''}. Les champs modifiés sont entourés de bleu.'
                : '$changes change${changes == 1 ? '' : 's'} not saved. The fields you changed have a blue outline.',
            action: AdminButton(fr ? 'Enregistrer' : 'Save', icon: Icons.save_outlined, busy: _saving, onPressed: _save),
          )
        else
          PointsNotice(
            color: AppColors.textMuted,
            background: AppColors.surfaceSoft,
            border: AppColors.border,
            text: (fr
                    ? 'Chaque enregistrement crée une nouvelle version : la plus récente s’applique en moins d’une minute, les anciennes restent dans l’historique en bas de page et peuvent être rétablies.'
                    : 'Every save creates a new version: the newest applies within a minute, older ones stay in the history below and can be restored.') +
                (perDay != null
                    ? (fr
                        ? ' Avec ces récompenses, 1 jour $tierName coûte environ ${perDay.round()} points : les indications sous les champs convertissent les points en jours.'
                        : ' With these rewards, 1 $tierName day costs about ${perDay.round()} points: the hints under the fields convert points into days.')
                    : ''),
          ),
        const SizedBox(height: 14),

        _group(
          title: fr ? 'Programme' : 'Program',
          icon: Icons.tune,
          sub: fr ? 'Activez ou coupez tout le programme, et la boutique de récompenses.' : 'Switch the whole program, and the rewards shop.',
          children: [
            _switchField(
              'enabled',
              fr ? 'Programme activé' : 'Program on',
              help: fr
                  ? 'Désactivé : plus personne ne gagne ni n’échange de points ; les soldes sont conservés. Les Conditions (article 6) promettent d’annoncer un arrêt à l’avance sur la page Mes points.'
                  : 'Off: nobody earns or exchanges points; balances are kept. The Terms (section 6) promise to announce an end in advance on the My points page.',
            ),
            _choiceField(
              'shop.mode',
              fr ? 'Boutique de récompenses' : 'Rewards shop',
              [
                FilterOption('auto', fr ? 'Automatique' : 'Automatic'),
                FilterOption('open', fr ? 'Ouverte' : 'Open'),
                FilterOption('closed', fr ? 'Fermée' : 'Closed'),
              ],
              help: fr
                  ? 'Automatique : la boutique est ouverte tant que les cours sont en mode Premium (forfaits payants).'
                  : 'Automatic opens the shop while the courses are in Premium mode (Paid plans).',
            ),
            _choiceField(
              'shop.tier',
              fr ? 'Forfait offert par les récompenses' : 'Plan given by rewards',
              const [FilterOption('premium', 'Premium'), FilterOption('standard', 'Standard')],
            ),
          ],
        ),

        _group(
          title: fr ? 'Invitations : points du parrain' : 'Invitations: points for the inviter',
          icon: Icons.person_add_alt_outlined,
          sub: fr
              ? 'À chaque étape franchie par l’ami invité. Chaque étape compte une seule fois par ami.'
              : 'Each step of the invited friend. Steps are counted once per friend.',
          children: [
            _fields([
              _numField('invite.signup', fr ? 'L’ami s’inscrit (e-mail confirmé)' : 'Friend joins (email confirmed)', fr: fr, showDays: true),
              _numField('invite.lessons', fr ? 'L’ami apprend (étape des leçons)' : 'Friend is learning (lessons step)', fr: fr, showDays: true),
              _numField('invite.module', fr ? 'L’ami réussit un premier module' : 'Friend passes a first module', fr: fr, showDays: true),
              _numField(
                'invite.welcome',
                fr ? 'Points de bienvenue pour l’ami' : 'Welcome points for the friend',
                fr: fr,
                showDays: true,
                help: fr ? 'Donnés à l’ami invité après l’étape des leçons.' : 'Given to the invited friend after the lessons step.',
              ),
              _numField(
                'inviteMonthlyCap',
                fr ? 'Plafond mensuel par parrain' : 'Monthly cap per inviter',
                fr: fr,
                max: 1000000,
                suffix: 'pts',
                help: fr
                    ? 'Au-delà, les points d’invitation du mois ne sont pas donnés (0 : pas de plafond).'
                    : 'Invitation points above this in a month are not given (0: no cap).',
              ),
            ]),
          ],
        ),

        _group(
          title: fr ? 'Ce qui fait un vrai apprenant' : 'What counts as a real learner',
          icon: Icons.verified_user_outlined,
          sub: fr ? 'L’étape des leçons exige toutes ces conditions.' : 'The lessons step needs all of these.',
          children: [
            _fields([
              _numField('qualify.lessons', fr ? 'Leçons terminées' : 'Lessons completed', fr: fr, min: 1, max: 50),
              _numField('qualify.days', fr ? 'Sur des jours différents' : 'On different days', fr: fr, min: 1, max: 30),
              _numField('qualify.minutes', fr ? 'Temps d’étude' : 'Study time', fr: fr, max: 600, suffix: 'min'),
              _numField(
                'qualify.expireDays',
                fr ? 'L’invitation expire après' : 'Invitation expires after',
                fr: fr,
                min: 14,
                max: 730,
                suffix: daysWord,
                help: fr
                    ? 'Si l’ami n’a pas atteint l’étape des leçons d’ici là, l’invitation est close.'
                    : 'A friend who never reaches the lessons step by then closes the invitation.',
              ),
            ]),
          ],
        ),

        _group(
          title: fr ? 'Premier paiement de l’ami' : 'Friend’s first payment',
          icon: Icons.workspace_premium_outlined,
          sub: fr
              ? 'Points pour le parrain, selon le forfait et la durée (attente plus longue : voir Attentes).'
              : 'Points for the inviter, by plan and period (held longer: see Holds).',
          children: [
            for (final tier in const ['standard', 'premium'])
              Column(
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  Text(tier == 'premium' ? 'Premium' : 'Standard', style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w800, color: AppColors.ink)),
                  const SizedBox(height: 8),
                  Row(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      for (final (i, period) in const ['monthly', 'quarterly', 'yearly'].indexed) ...[
                        if (i > 0) const SizedBox(width: 8),
                        Expanded(child: _numField('paid.$tier.$period', PointsText.period(period, fr), fr: fr, showDays: true)),
                      ],
                    ],
                  ),
                ],
              ),
            _switchField(
              'renewal.enabled',
              fr ? 'Points pour les renouvellements' : 'Points for renewals',
              help: fr ? 'À chaque paiement suivant de l’ami, pour chaque mois payé.' : 'Each later payment of the friend, for each month paid.',
            ),
            _fields([
              _numField('renewal.points', fr ? 'Points par mois renouvelé' : 'Points per month renewed', fr: fr, showDays: true, enabled: renewalOn),
              _numField('renewal.months', fr ? 'Pendant les premiers' : 'During the first', fr: fr, min: 1, max: 36, suffix: fr ? 'mois' : 'months', enabled: renewalOn),
              _numField(
                'premiumMultiplier',
                fr ? 'Multiplicateur pour les membres Premium' : 'Multiplier for Premium members',
                fr: fr,
                min: 1,
                max: 3,
                decimal: true,
                suffix: '×',
                help: fr
                    ? 'Les points d’invitation des personnes qui ont un forfait Premium sont multipliés par ce nombre (de 1 à 3, par exemple 1,5).'
                    : 'Invitation points of people who have a Premium plan are multiplied by this (1 to 3, for example 1.5).',
              ),
            ]),
          ],
        ),

        _group(
          title: fr ? 'Niveaux d’ambassadeur' : 'Ambassador levels',
          icon: Icons.emoji_events_outlined,
          sub: fr
              ? 'Un bonus versé une fois, quand ce nombre d’amis apprennent. Chaque niveau demande plus d’amis que le précédent.'
              : 'A bonus once, when this many friends are learning. Each level needs more friends than the one before.',
          children: [
            for (var i = 0; i < levels; i++)
              Column(
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  Text(PointsText.level(i, fr), style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w800, color: AppColors.ink)),
                  const SizedBox(height: 8),
                  Row(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Expanded(child: _numField('bonuses.$i.friends', fr ? 'Amis qui apprennent' : 'Friends learning', fr: fr, min: 1, max: 1000)),
                      const SizedBox(width: 10),
                      Expanded(child: _numField('bonuses.$i.points', 'Bonus', fr: fr, showDays: true)),
                    ],
                  ),
                ],
              ),
          ],
        ),

        _group(
          title: fr ? 'Apprentissage personnel' : 'Own learning',
          icon: Icons.menu_book_outlined,
          sub: fr
              ? 'Des points pour le travail de l’apprenant lui-même, avec un plafond mensuel.'
              : 'Points for the learner’s own study, with a monthly cap.',
          children: [
            _switchField('learning.enabled', fr ? 'Points d’apprentissage activés' : 'Learning points on'),
            _fields([
              _numField('learning.monthlyCap', fr ? 'Plafond mensuel' : 'Monthly cap', fr: fr, suffix: 'pts', enabled: learningOn),
              _numField('learning.dailyGoal', fr ? 'Objectif du jour atteint' : 'Daily goal reached', fr: fr, max: 1000, enabled: learningOn),
              _numField('learning.streak7', fr ? 'Tous les 7 jours d’affilée' : 'Every 7 days in a row', fr: fr, max: 5000, enabled: learningOn),
              _numField('learning.module', fr ? 'Test de module réussi' : 'Module test passed', fr: fr, max: 5000, enabled: learningOn),
              _numField('learning.certificate', fr ? 'Certificat obtenu' : 'Certificate earned', fr: fr, max: 10000, enabled: learningOn),
            ]),
          ],
        ),

        _group(
          title: fr ? 'Attentes, contrôles et expiration' : 'Holds, checks and expiry',
          icon: Icons.lock_outline,
          sub: fr
              ? 'Les points attendent avant de compter, le temps de repérer les remboursements et les faux comptes.'
              : 'Points wait before they count, so refunds and fake accounts can be caught.',
          children: [
            _fields([
              _numField('holdDays', fr ? 'Attente avant que les points comptent' : 'Hold before points count', fr: fr, max: 90, suffix: daysWord),
              _numField(
                'paymentHoldDays',
                fr ? 'Attente pour les points de paiement' : 'Hold for payment points',
                fr: fr,
                max: 120,
                suffix: daysWord,
                help: fr
                    ? 'Plus longue que le délai de remboursement : un paiement remboursé annule ses points avant qu’ils comptent.'
                    : 'Longer than the refund window, so a refunded payment cancels its points before they count.',
              ),
            ]),
            _switchField(
              'fraud.sameNetwork',
              fr ? 'Contrôle du même réseau' : 'Same-network check',
              help: fr
                  ? 'Retient l’invitation pour vérification quand l’ami s’est connecté depuis la même adresse internet que le parrain.'
                  : 'Hold for review when the friend signed in from the same internet address as the inviter.',
            ),
            _fields([
              _numField(
                'fraud.burstPerDay',
                fr ? 'Vérifier au-delà de' : 'Review above',
                fr: fr,
                max: 1000,
                suffix: fr ? 'inscriptions / jour' : 'sign-ups / day',
                help: fr
                    ? 'Au-delà de ce nombre d’inscriptions par jour avec un même lien, les invitations sont retenues pour vérification (0 : désactivé).'
                    : 'More sign-ups than this with one link in a day are held for review (0: off).',
              ),
              _numField(
                'expiryMonths',
                fr ? 'Les points expirent après' : 'Points expire after',
                fr: fr,
                max: 60,
                suffix: fr ? 'mois sans activité' : 'months idle',
                help: fr
                    ? 'Sans aucune activité sur le compte (0 : jamais). Les Conditions (article 6) indiquent 12 mois : mettez-les à jour si vous changez ce délai.'
                    : 'Without any activity on the account (0: never). The Terms (section 6) say 12 months: update them if you change this.',
              ),
            ]),
          ],
        ),

        _group(
          title: fr ? 'Récompenses : jours $tierName' : 'Rewards: $tierName days',
          icon: Icons.card_giftcard,
          sub: fr
              ? 'Ce que les points permettent d’obtenir (6 au maximum). Les jours commencent après le forfait en cours de la personne.'
              : 'What points can buy (up to 6). Days start after the person’s current plan.',
          children: [
            for (var i = 0; i < rewards.length; i++) _buildReward(i, rewards[i], rewards.length, fr),
            Align(
              alignment: Alignment.centerLeft,
              child: AdminButton(
                fr ? 'Ajouter une récompense' : 'Add a reward',
                key: const Key('rule-add-reward'),
                icon: Icons.add,
                primary: false,
                onPressed: rewards.length >= 6 || _saving ? null : _addReward,
              ),
            ),
            _fields([
              _numField('shop.maxDaysPerYear', fr ? 'Jours maximum par personne et par an' : 'Max days per person per year', fr: fr, max: 3650, suffix: daysWord),
            ]),
          ],
        ),

        // Save
        AdminCard(
          title: changes > 0
              ? (fr ? '$changes changement${changes > 1 ? 's' : ''} non enregistré${changes > 1 ? 's' : ''}' : '$changes change${changes == 1 ? '' : 's'} not saved')
              : (fr ? 'Règles v$_id en vigueur' : 'Rules v$_id in force'),
          icon: changes > 0 ? Icons.edit_outlined : Icons.check_circle_outline,
          accent: changes > 0 ? AppColors.adminAccent : AppColors.good,
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              TextField(
                key: const Key('rule-note'),
                controller: _noteCtrl,
                enabled: changes > 0 && !_saving,
                maxLength: 200,
                style: AppTypography.bodyMedium,
                decoration: adminInputDecoration(
                  fr ? 'Note pour l’historique' : 'Note for the history',
                  hint: fr ? 'Pourquoi ce changement' : 'Why this change',
                ),
              ),
              Wrap(
                spacing: 8,
                runSpacing: 8,
                children: [
                  AdminButton(
                    fr ? 'Enregistrer' : 'Save',
                    key: const Key('rule-save'),
                    icon: Icons.save_outlined,
                    busy: _saving,
                    onPressed: changes > 0 ? _save : null,
                  ),
                  AdminButton(
                    fr ? 'Annuler les changements' : 'Discard',
                    icon: Icons.undo,
                    primary: false,
                    onPressed: changes > 0 && !_saving ? () => _replaceDraft(saved) : null,
                  ),
                  AdminButton(
                    fr ? 'Valeurs d’origine' : 'Defaults',
                    icon: Icons.restart_alt,
                    primary: false,
                    onPressed: _defaults != null && !_saving ? _fillDefaults : null,
                  ),
                ],
              ),
            ],
          ),
        ),
        const SizedBox(height: 14),

        // Versions
        AdminCard(
          title: 'Versions',
          icon: Icons.history,
          action: Text(
            _versions.length >= 30
                ? (fr ? '30 dernières versions' : 'Last 30 versions')
                : '${_versions.length} version${_versions.length == 1 ? '' : 's'}',
            style: AppTypography.caption.copyWith(color: AppColors.textSubtle),
          ),
          padding: const EdgeInsets.fromLTRB(16, 6, 16, 12),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              for (final (i, v) in _versions.take(_versionsShown).indexed) ...[
                if (i > 0) const Divider(height: 1, color: AppColors.borderSoft),
                _buildVersion(v, fr),
              ],
              if (_versions.length > _versionsShown) ...[
                const SizedBox(height: 10),
                Center(
                  child: AdminButton(
                    fr ? 'Afficher plus (${_versions.length - _versionsShown})' : 'Show more (${_versions.length - _versionsShown})',
                    primary: false,
                    onPressed: () => setState(() => _versionsShown += _versionsPage),
                  ),
                ),
              ],
            ],
          ),
        ),
      ],
    );
  }

  Widget _buildReward(int index, Map<String, dynamic> reward, int count, bool fr) {
    final active = reward['active'] == true;
    final days = J.n(reward['days']);
    final perDay = (J.n(reward['points']) / (days < 1 ? 1 : days)).round();
    final changed = _changedNow.any((p) => p == 'shop.rewards' || p.startsWith('shop.rewards.$index'));
    return Container(
      padding: const EdgeInsets.fromLTRB(12, 4, 6, 12),
      decoration: BoxDecoration(
        color: active ? AppColors.pureWhite : AppColors.surfaceSoft,
        borderRadius: BorderRadius.circular(10),
        border: Border.all(color: changed ? AppColors.adminAccent : AppColors.border, width: changed ? 1.5 : 1),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Row(
            children: [
              Expanded(
                child: Text(
                  J.s(reward['id']),
                  style: AppTypography.caption.copyWith(color: AppColors.ink, fontWeight: FontWeight.w700, fontFamily: 'monospace'),
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                ),
              ),
              Text(
                active ? (fr ? 'Proposée' : 'On offer') : (fr ? 'Masquée' : 'Hidden'),
                style: AppTypography.caption.copyWith(color: AppColors.textMuted),
              ),
              Switch.adaptive(
                value: active,
                onChanged: _saving ? null : (v) => _set('shop.rewards.$index.active', v),
              ),
              IconButton(
                tooltip: fr ? 'Retirer cette récompense' : 'Remove this reward',
                constraints: const BoxConstraints(minWidth: 44, minHeight: 44),
                icon: Icon(Icons.delete_outline, size: 20, color: count <= 1 ? AppColors.textSubtle : AppColors.bad),
                onPressed: count <= 1 || _saving ? null : () => _removeReward(index),
              ),
            ],
          ),
          Padding(
            padding: const EdgeInsets.only(right: 6),
            child: Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Expanded(child: _numField('shop.rewards.$index.days', fr ? 'Jours' : 'Days', fr: fr, min: 1, max: 365)),
                const SizedBox(width: 10),
                Expanded(child: _numField('shop.rewards.$index.points', 'Points', fr: fr, min: 1)),
              ],
            ),
          ),
          const SizedBox(height: 6),
          Text(
            fr ? '$perDay points par jour' : '$perDay points per day',
            style: AppTypography.caption.copyWith(color: AppColors.textMuted),
          ),
        ],
      ),
    );
  }

  Widget _buildVersion(Map<String, dynamic> v, bool fr) {
    final id = J.i(v['id']);
    final inForce = id == _id;
    final by = J.s(v['by']).trim();
    final note = J.s(v['note']).trim();
    final changed = v['changed'] is List ? [for (final p in v['changed'] as List) '$p'] : const <String>[];
    final labels = <String>{for (final p in changed) PointsText.pathLabel(p, fr)}.toList();
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 10),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Row(
            children: [
              Text('v$id', style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w800, color: AppColors.ink)),
              const SizedBox(width: 8),
              if (inForce) FitPill(fr ? 'En vigueur' : 'In force', color: AppColors.good),
              const Spacer(),
              Text(AdminFmt.day(context, J.date(v['createdAt'])), style: AppTypography.caption.copyWith(color: AppColors.textMuted)),
            ],
          ),
          const SizedBox(height: 2),
          Text(
            by.isNotEmpty ? by : (fr ? 'Système (valeurs d’origine)' : 'System (defaults)'),
            style: AppTypography.caption.copyWith(color: AppColors.textMuted),
          ),
          if (note.isNotEmpty)
            Padding(
              padding: const EdgeInsets.only(top: 4),
              child: Text(note, style: AppTypography.bodySmall.copyWith(color: AppColors.text, height: 1.4)),
            ),
          const SizedBox(height: 6),
          if (labels.isEmpty)
            Text(fr ? 'Première version' : 'First version', style: AppTypography.caption.copyWith(color: AppColors.textSubtle))
          else
            Wrap(
              spacing: 6,
              runSpacing: 6,
              children: [
                for (final label in labels.take(4)) FitPill(label, color: AppColors.textMuted),
                if (labels.length > 4)
                  Tooltip(
                    message: labels.skip(4).join(', '),
                    child: FitPill('+${labels.length - 4}', color: AppColors.textMuted),
                  ),
              ],
            ),
          if (!inForce) ...[
            const SizedBox(height: 8),
            Align(
              alignment: Alignment.centerLeft,
              child: AdminButton(
                fr ? 'Rétablir' : 'Restore',
                key: Key('rule-restore-$id'),
                icon: Icons.settings_backup_restore,
                primary: false,
                onPressed: _saving ? null : () => _restore(id),
              ),
            ),
          ],
        ],
      ),
    );
  }
}
