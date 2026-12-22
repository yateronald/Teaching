import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../core/api/api_client.dart';
import '../../../core/constants/app_colors.dart';
import '../../../core/constants/app_typography.dart';
import '../../../core/localization/translations.dart';
import '../common/admin_kit.dart';
import 'offers/offers_model.dart';

/// Every series, in the settings of the trial (examSeries.ALL_SERIES on the server).
const _every = 999;

/// Configuration, "Free trial": what every new website account receives at
/// sign-up, and the emails sent before a trial, an offered access or a plan
/// ends. The same settings as the web administration, saved in two parts; the
/// server checks every value again.
class FreeTrialPanel extends ConsumerStatefulWidget {
  /// The courses are free for everyone today: the trial then adds the exam parts only.
  final bool coursesFree;
  const FreeTrialPanel({super.key, this.coursesFree = false});

  @override
  ConsumerState<FreeTrialPanel> createState() => _FreeTrialPanelState();
}

class _FreeTrialPanelState extends ConsumerState<FreeTrialPanel> {
  static const _kinds = ['trial', 'gift', 'plan'];

  Map<String, dynamic>? _data;
  String? _error;

  /// The part being saved: `trial` or `notices`.
  String? _busy;
  String? _trialProblem;
  String? _noticeProblem;

  bool _on = false;
  String _ceMode = 'none', _coMode = 'none', _eeMode = 'none', _eoMode = 'none';
  final _days = TextEditingController();
  final _ce = TextEditingController();
  final _co = TextEditingController();
  final _ee = TextEditingController();
  final _eo = TextEditingController();
  final Map<String, bool> _noticeOn = {for (final k in _kinds) k: true};
  final Map<String, TextEditingController> _noticeDays = {for (final k in _kinds) k: TextEditingController(text: '1')};

  @override
  void initState() {
    super.initState();
    _load();
  }

  @override
  void dispose() {
    for (final c in [_days, _ce, _co, _ee, _eo, ..._noticeDays.values]) {
      c.dispose();
    }
    super.dispose();
  }

  Future<void> _load() async {
    setState(() => _error = null);
    try {
      final res = await ref.read(apiClientProvider).get('/admin/learners/trial');
      if (!mounted) return;
      setState(() => _keep(J.map(res.data)));
    } catch (e) {
      if (mounted) setState(() => _error = apiErrorText(context, e));
    }
  }

  /// The server's answer into the form; after a save, the other part keeps what is being typed.
  void _keep(Map<String, dynamic> m, {String? part}) {
    _data = m;
    if (part != 'notices') {
      final c = J.map(m['config']);
      String mode(int n) => n == 0 ? 'none' : (n >= _every ? 'all' : 'some');
      String text(int n, int otherwise) => '${n == 0 || n >= _every ? otherwise : n}';
      _on = c['on'] == true;
      _days.text = '${J.i(c['days'])}';
      _ceMode = mode(J.i(c['ce']));
      _coMode = mode(J.i(c['co']));
      _eeMode = J.i(c['ee']) == 0 ? 'none' : 'some';
      _eoMode = J.i(c['eo']) == 0 ? 'none' : 'some';
      _ce.text = text(J.i(c['ce']), _start('ce'));
      _co.text = text(J.i(c['co']), _start('co'));
      _ee.text = text(J.i(c['ee']), 1);
      _eo.text = text(J.i(c['eo']), 1);
    }
    if (part != 'trial') {
      final n = J.map(m['notices']);
      for (final k in _kinds) {
        final one = J.map(n[k]);
        _noticeOn[k] = one['on'] == true;
        _noticeDays[k]!.text = '${J.i(one['days']) == 0 ? 1 : J.i(one['days'])}';
      }
    }
  }

  Map<String, dynamic> get _limits => J.map(_data?['limits']);
  bool get _ready => _data?['ready'] == true;
  int _more(String skill) => J.i(J.map(J.map(_data?['series'])[skill])['more']);
  int _start(String skill) => _more(skill) < 3 ? (_more(skill) < 1 ? 1 : _more(skill)) : 3;
  int? _number(TextEditingController c) => int.tryParse(c.text.trim());

  /// What would be saved; a null value is a field left empty.
  Map<String, dynamic> _config() {
    int? series(String mode, TextEditingController c) => mode == 'none' ? 0 : (mode == 'all' ? _every : _number(c));
    int? credits(String mode, TextEditingController c) => mode == 'none' ? 0 : _number(c);
    return {
      'on': _on,
      'days': _number(_days),
      'ce': series(_ceMode, _ce),
      'co': series(_coMode, _co),
      'ee': credits(_eeMode, _ee),
      'eo': credits(_eoMode, _eo),
    };
  }

  String? _checkTrial(Map<String, dynamic> c, bool fr) {
    final maxDays = J.i(_limits['days']);
    final days = c['days'] as int?;
    if (days == null || days < 1 || days > maxDays) return fr ? 'Choisissez entre 1 et $maxDays jours.' : 'Choose between 1 and $maxDays days.';
    for (final (skill, name) in [('ce', fr ? 'Compréhension écrite' : 'Reading'), ('co', fr ? 'Compréhension orale' : 'Listening')]) {
      final n = c[skill] as int?;
      if (n == null || n < 0 || (n > _more(skill) && n != _every) || (n == 0 && (skill == 'ce' ? _ceMode : _coMode) != 'none')) {
        return fr ? '$name : choisissez entre 1 et ${_more(skill)} séries.' : '$name: choose between 1 and ${_more(skill)} series.';
      }
    }
    final maxCredits = J.i(_limits['credits']);
    for (final (skill, name) in [('ee', fr ? 'Expression écrite' : 'Writing'), ('eo', fr ? 'Expression orale' : 'Speaking')]) {
      final n = c[skill] as int?;
      if (n == null || n < 0 || n > maxCredits || (n == 0 && (skill == 'ee' ? _eeMode : _eoMode) != 'none')) {
        return fr ? '$name : choisissez entre 1 et $maxCredits crédits.' : '$name: choose between 1 and $maxCredits credits.';
      }
    }
    return null;
  }

  /// What a new account receives, in one sentence.
  String _sentence(Map<String, dynamic> c, bool fr) {
    String series(int n, String en, String french) => n == 0
        ? ''
        : n >= _every
            ? (fr ? 'toutes les séries de $french' : 'every $en series')
            : (fr ? '$n série${n > 1 ? 's' : ''} de $french en plus' : '$n more $en series');
    String credits(int n, String en, String french) =>
        n == 0 ? '' : (fr ? '$n correction${n > 1 ? 's' : ''} d’expression $french' : '$n $en correction${n == 1 ? '' : 's'}');
    final parts = [
      fr ? 'tous les cours' : 'every course',
      series(J.i(c['ce']), 'reading', 'compréhension écrite'),
      series(J.i(c['co']), 'listening', 'compréhension orale'),
      credits(J.i(c['ee']), 'writing', 'écrite'),
      credits(J.i(c['eo']), 'speaking', 'orale'),
    ].where((p) => p.isNotEmpty).toList();
    final list = parts.length < 2 ? parts.join() : '${parts.sublist(0, parts.length - 1).join(', ')} ${fr ? 'et' : 'and'} ${parts.last}';
    return '${OfferWords.days(J.i(c['days']), fr)} ${fr ? 'avec' : 'with'} $list.';
  }

  Future<void> _saveTrial() async {
    if (_busy != null) return;
    final fr = context.isFrench;
    final config = _config();
    final problem = _checkTrial(config, fr);
    if (problem != null) {
      setState(() => _trialProblem = problem);
      return;
    }
    final wasOn = J.map(_data?['config'])['on'] == true;
    if (_on || wasOn) {
      final ok = await confirmAdmin(
        context,
        title: !_on
            ? (fr ? 'Arrêter l’essai gratuit des nouveaux comptes ?' : 'Stop the free trial for new accounts?')
            : wasOn
                ? (fr ? 'Enregistrer le nouvel essai gratuit ?' : 'Save the new free trial?')
                : (fr ? 'Offrir cet essai à chaque nouveau compte ?' : 'Give this free trial to every new account?'),
        message: !_on
            ? (fr
                ? 'Les nouveaux comptes seront des comptes gratuits. Les essais en cours continuent jusqu’à leur date.'
                : 'New accounts will be free accounts. The trials already running go on until their date.')
            : '${_sentence(config, fr)}\n\n${fr ? 'Il commence tout seul à la création du compte, et un e-mail dit ce qui est inclus et jusqu’à quand. Les comptes qui existent aujourd’hui ne changent pas.' : 'It starts by itself when the account is created, and an email says what is included and until when. Accounts that exist today do not change.'}',
        confirmLabel: !_on ? (fr ? 'Arrêter l’essai' : 'Stop the free trial') : (wasOn ? (fr ? 'Enregistrer' : 'Save') : (fr ? 'Activer' : 'Turn on')),
        danger: false,
      );
      if (!ok || !mounted) return;
    }
    setState(() {
      _busy = 'trial';
      _trialProblem = null;
    });
    try {
      final res = await ref.read(apiClientProvider).put('/admin/learners/trial', data: config);
      if (!mounted) return;
      setState(() => _keep(J.map(res.data), part: 'trial'));
      adminToast(context, _on ? (fr ? 'Essai gratuit enregistré' : 'Free trial saved') : (fr ? 'Pas d’essai gratuit pour les nouveaux comptes' : 'The free trial is off for new accounts'));
    } catch (e) {
      if (mounted) setState(() => _trialProblem = apiErrorText(context, e));
    } finally {
      if (mounted) setState(() => _busy = null);
    }
  }

  Future<void> _saveNotices() async {
    if (_busy != null) return;
    final fr = context.isFrench;
    final max = J.i(_limits['notice_days']);
    final body = <String, dynamic>{};
    for (final k in _kinds) {
      final days = _number(_noticeDays[k]!);
      if (days == null || days < 1 || days > max) {
        setState(() => _noticeProblem = '${_noticeTitle(k, fr)}${fr ? ' : choisissez entre 1 et $max jours.' : ': choose between 1 and $max days.'}');
        return;
      }
      body[k] = {'on': _noticeOn[k], 'days': days};
    }
    setState(() {
      _busy = 'notices';
      _noticeProblem = null;
    });
    try {
      final res = await ref.read(apiClientProvider).put('/admin/learners/trial/notices', data: body);
      if (!mounted) return;
      setState(() => _keep(J.map(res.data), part: 'notices'));
      adminToast(context, fr ? 'E-mails enregistrés' : 'Emails saved');
    } catch (e) {
      if (mounted) setState(() => _noticeProblem = apiErrorText(context, e));
    } finally {
      if (mounted) setState(() => _busy = null);
    }
  }

  static String _noticeTitle(String kind, bool fr) => switch (kind) {
        'trial' => fr ? 'Fin d’un essai gratuit' : 'End of a free trial',
        'gift' => fr ? 'Fin d’un accès offert' : 'End of an offered access',
        _ => fr ? 'Fin d’une formule payée' : 'End of a paid plan',
      };

  static String _noticeText(String kind, bool fr) => switch (kind) {
        'trial' => fr ? 'Invite la personne à choisir une formule.' : 'Invites the person to choose a plan.',
        'gift' => fr
            ? 'Jours ou séries d’examen offerts par l’équipe, et jours échangés contre des points.'
            : 'Days or exam series given by the team, and days exchanged for points.',
        _ => fr
            ? 'Invite la personne à la prolonger. Les nouveaux jours s’ajoutent après les jours en cours.'
            : 'Invites the person to extend it. The new days are added after the current ones.',
      };

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final data = _data;
    return AdminPanel(
      title: fr ? 'Essai gratuit' : 'Free trial',
      subtitle: fr ? 'Ce que reçoit un nouveau compte, et les e-mails avant la fin' : 'What a new account receives, and the emails before the end',
      children: data == null
          ? [
              const SizedBox(height: 40),
              if (_error != null) AdminError(message: _error!, onRetry: _load) else const AdminLoading(),
            ]
          : [
              if (!_ready)
                Padding(
                  padding: const EdgeInsets.only(top: 10),
                  child: Text(
                    fr
                        ? 'La mise à jour 054 de la base de données n’a pas encore été faite. Les réglages pourront être enregistrés après.'
                        : 'The database update for the free trial (054) has not been run yet. The settings can be saved after it.',
                    style: AppTypography.bodySmall.copyWith(color: AppColors.bad, height: 1.45),
                  ),
                ),
              ..._trialPart(data, fr),
              ..._noticePart(data, fr),
            ],
    );
  }

  List<Widget> _trialPart(Map<String, dynamic> data, bool fr) {
    final muted = AppTypography.caption.copyWith(color: AppColors.textMuted, height: 1.45);
    final stats = J.map(data['stats']);
    final config = _config();
    final problem = _checkTrial(config, fr);
    final maxDays = J.i(_limits['days']);
    return [
      PanelSection(fr ? 'Nouveaux comptes' : 'New accounts'),
      AdminCard(
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            _switchRow(
              key: const Key('trial-on'),
              title: fr ? 'Offrir un essai gratuit à l’inscription' : 'Give a free trial at sign-up',
              text: _on
                  ? (fr ? 'Chaque nouveau compte le reçoit, avec un e-mail. Sans carte, et rien à payer à la fin.' : 'Every new account receives it, with an email. No card, and nothing to pay at the end.')
                  : (fr ? 'Les nouveaux comptes sont des comptes gratuits, comme aujourd’hui.' : 'New accounts are free accounts, as today.'),
              value: _on,
              onChanged: (v) => setState(() {
                _on = v;
                _trialProblem = null;
              }),
            ),
            const SizedBox(height: 14),
            _field('trial-days', fr ? 'Durée en jours (1 à $maxDays)' : 'Length in days (1 to $maxDays)', _days),
            Text(
              widget.coursesFree
                  ? (fr ? 'Les cours sont gratuits pour tous aujourd’hui : l’essai ajoute seulement les parties de l’examen.' : 'The courses are free for everyone today, so the trial adds the exam parts only.')
                  : (fr ? 'Tous les cours de A1 à C2 font toujours partie de l’essai.' : 'Every course from A1 to C2 is always part of the trial.'),
              style: muted,
            ),
            const SizedBox(height: 14),
            _pick('ce', fr ? 'Compréhension écrite (CE)' : 'Reading (CE)', _ceMode, _ce, (v) => _ceMode = v, fr),
            _pick('co', fr ? 'Compréhension orale (CO)' : 'Listening (CO)', _coMode, _co, (v) => _coMode = v, fr),
            _pick('ee', fr ? 'Expression écrite (EE)' : 'Writing (EE)', _eeMode, _ee, (v) => _eeMode = v, fr),
            _pick('eo', fr ? 'Expression orale (EO)' : 'Speaking (EO)', _eoMode, _eo, (v) => _eoMode = v, fr),
            Text(
              fr
                  ? 'Les séries s’ajoutent aux séries gratuites, avec ${J.i(_limits['attempts'])} essais chacune. Un crédit corrige un test par l’IA.'
                  : 'Series come after the free ones, with ${J.i(_limits['attempts'])} attempts each. One credit is one test corrected by the AI.',
              style: muted,
            ),
            const Padding(padding: EdgeInsets.symmetric(vertical: 14), child: Divider(height: 1, color: AppColors.borderSoft)),
            Text(fr ? 'Ce que reçoit un nouveau compte' : 'What a new account receives', style: AppTypography.bodySmall.copyWith(color: AppColors.ink, fontWeight: FontWeight.w700)),
            const SizedBox(height: 2),
            Text(
              !_on
                  ? (fr ? 'Rien de plus qu’un compte gratuit, tant que l’essai est coupé.' : 'Nothing more than a free account, while the trial is off.')
                  : problem ?? _sentence(config, fr),
              style: AppTypography.bodySmall.copyWith(color: AppColors.text, height: 1.45),
            ),
            const SizedBox(height: 6),
            Text(
              fr
                  ? 'Un seul essai par personne : la même adresse e-mail ou le même numéro WhatsApp n’en reçoit jamais un deuxième. Les crédits IA restants sont repris à la fin, sauf avec une formule qui comprend le Simulateur d’examen.'
                  : 'One trial per person: the same email inbox or WhatsApp number never receives a second one. AI credits left at the end are taken back, unless the person holds a plan with the Exam Simulator.',
              style: muted,
            ),
            _saveLine(
              keyName: 'trial-save',
              problem: _trialProblem,
              changed: _changed(data['updated_at'], data['updated_by'], fr),
              busy: _busy == 'trial',
              onSave: _saveTrial,
              fr: fr,
            ),
          ],
        ),
      ),
      const SizedBox(height: 12),
      AdminCard(
        child: AdminGrid(
          minTileWidth: 130,
          maxColumns: 4,
          spacing: 12,
          children: [
            _figure(J.i(stats['running']), fr ? 'En cours' : 'Running now'),
            _figure(J.i(stats['given']), fr ? 'Offerts en tout' : 'Given in total'),
            _figure(J.i(stats['customers']), fr ? 'Ont acheté ensuite' : 'Bought a plan afterwards'),
            _figure(J.i(stats['refused_30d']), fr ? 'Essais refusés, 30 jours' : 'Trials refused, 30 days'),
          ],
        ),
      ),
    ];
  }

  List<Widget> _noticePart(Map<String, dynamic> data, bool fr) {
    final sent = J.map(data['notices_sent_30d']);
    final max = J.i(_limits['notice_days']);
    return [
      PanelSection(fr ? 'E-mails avant la fin' : 'Emails before the end'),
      AdminCard(
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Text(
              fr
                  ? 'Un e-mail par personne et par date de fin, avec un bouton vers les formules. Personne ne le reçoit quand la formule se renouvelle seule ou qu’un autre accès prend la suite.'
                  : 'One email per person and per end date, with a button to the plans. Nobody is written to when a plan renews by itself or when another access takes over.',
              style: AppTypography.caption.copyWith(color: AppColors.textMuted, height: 1.45),
            ),
            for (final k in _kinds) ...[
              const Padding(padding: EdgeInsets.symmetric(vertical: 12), child: Divider(height: 1, color: AppColors.borderSoft)),
              _switchRow(
                key: Key('notice-$k-on'),
                title: _noticeTitle(k, fr),
                text: [
                  _noticeText(k, fr),
                  if (J.i(sent[k]) > 0) fr ? '${J.i(sent[k])} envoyé(s) en 30 jours.' : '${J.i(sent[k])} sent in 30 days.',
                ].join(' '),
                value: _noticeOn[k]!,
                onChanged: (v) => setState(() {
                  _noticeOn[k] = v;
                  _noticeProblem = null;
                }),
              ),
              if (_noticeOn[k]!) ...[
                const SizedBox(height: 12),
                _field('notice-$k-days', fr ? 'Jours avant la fin (1 à $max)' : 'Days before the end (1 to $max)', _noticeDays[k]!, last: true),
              ],
            ],
            _saveLine(
              keyName: 'notices-save',
              problem: _noticeProblem,
              changed: _changed(data['notices_updated_at'], data['notices_updated_by'], fr),
              busy: _busy == 'notices',
              onSave: _saveNotices,
              fr: fr,
            ),
          ],
        ),
      ),
    ];
  }

  String _changed(dynamic at, dynamic by, bool fr) {
    final day = J.date(at);
    if (day == null) return fr ? 'Jamais modifié' : 'Never changed';
    final who = J.s(by).isEmpty ? '' : (fr ? ' par ${J.s(by)}' : ' by ${J.s(by)}');
    return fr ? 'Modifié le ${AdminFmt.day(context, day)}$who' : 'Changed ${AdminFmt.day(context, day)}$who';
  }

  /// A number to type. It keeps room under it for the next field, unless it is the last of its group.
  Widget _field(String key, String label, TextEditingController c, {bool last = false}) => Padding(
        padding: EdgeInsets.only(bottom: last ? 0 : 14),
        child: TextFormField(
          key: Key(key),
          controller: c,
          keyboardType: TextInputType.number,
          style: AppTypography.bodyMedium,
          // As tall as the lists beside it (their arrow makes them 4 taller).
          decoration: adminInputDecoration(label).copyWith(contentPadding: const EdgeInsets.symmetric(horizontal: 14, vertical: 16)),
          onChanged: (_) => setState(() {
            _trialProblem = null;
            _noticeProblem = null;
          }),
        ),
      );

  /// A part of the exam: not included, a number, or (reading and listening) every series.
  Widget _pick(String skill, String label, String mode, TextEditingController c, ValueChanged<String> pick, bool fr) {
    final series = skill == 'ce' || skill == 'co';
    final more = series ? _more(skill) : J.i(_limits['credits']);
    return Row(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Expanded(
          flex: 3,
          child: AdminSelect<String>(
            key: Key('trial-$skill'),
            label: label,
            value: mode,
            options: [
              FilterOption('none', fr ? 'Non inclus' : 'Not included'),
              if (more > 0 || mode == 'some') FilterOption('some', series ? (fr ? 'Un nombre' : 'A number') : (fr ? 'Avec crédits IA' : 'With AI credits')),
              if (series && (more > 0 || mode == 'all')) FilterOption('all', fr ? 'Toutes' : 'Every series'),
            ],
            onChanged: (v) => setState(() {
              pick(v ?? 'none');
              _trialProblem = null;
            }),
          ),
        ),
        if (mode == 'some') ...[
          const SizedBox(width: 10),
          Expanded(
            flex: 2,
            child: _field('trial-$skill-count', series ? (fr ? 'Séries (1 à $more)' : 'Series (1 to $more)') : (fr ? 'Crédits (1 à $more)' : 'Credits (1 to $more)'), c),
          ),
        ],
      ],
    );
  }

  Widget _switchRow({required Key key, required String title, required String text, required bool value, required ValueChanged<bool> onChanged}) => Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(title, style: AppTypography.bodyMedium.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink)),
                const SizedBox(height: 2),
                Text(text, style: AppTypography.caption.copyWith(color: AppColors.textMuted, height: 1.4)),
              ],
            ),
          ),
          const SizedBox(width: 10),
          Switch.adaptive(key: key, value: value, onChanged: _ready ? onChanged : null, activeTrackColor: AppColors.adminAccent),
        ],
      );

  Widget _saveLine({required String keyName, required String? problem, required String changed, required bool busy, required VoidCallback onSave, required bool fr}) => Padding(
        padding: const EdgeInsets.only(top: 14),
        child: Row(
          children: [
            Expanded(
              child: Text(
                problem ?? changed,
                style: AppTypography.caption.copyWith(color: problem == null ? AppColors.textMuted : AppColors.bad, height: 1.4),
              ),
            ),
            const SizedBox(width: 10),
            AdminButton(fr ? 'Enregistrer' : 'Save', key: Key(keyName), busy: busy, onPressed: _ready && _busy == null ? onSave : null),
          ],
        ),
      );

  Widget _figure(int value, String label) => Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            AdminFmt.number(context, value),
            style: AppTypography.titleMedium.copyWith(fontWeight: FontWeight.w800, color: AppColors.ink, fontFeatures: const [FontFeature.tabularFigures()]),
          ),
          Text(label, style: AppTypography.caption.copyWith(color: AppColors.textMuted)),
        ],
      );
}
