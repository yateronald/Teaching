import 'dart:async';
import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../../core/api/api_client.dart';
import '../../../../core/constants/app_colors.dart';
import '../../../../core/constants/app_typography.dart';
import '../../../../core/localization/translations.dart';
import '../../common/admin_kit.dart';
import 'occasion_parts.dart';
import 'offer_people.dart';
import 'offers_model.dart';
import 'voucher_panels.dart' show OfferHelp;

// ═══ Send a gift: days of a plan, reading and listening series ═══
class NewGiftPanel extends ConsumerStatefulWidget {
  /// The series there are to give, by skill: {ce: {free, more}, co: {free, more}} (empty: not available yet).
  final Map<String, dynamic> there;

  /// The occasions of the email (null: not available yet).
  final List<Map<String, dynamic>>? occasions;
  const NewGiftPanel({super.key, this.there = const {}, this.occasions});

  @override
  ConsumerState<NewGiftPanel> createState() => _NewGiftPanelState();
}

class _NewGiftPanelState extends ConsumerState<NewGiftPanel> {
  final _name = TextEditingController();
  final _message = TextEditingController();
  late final _occasion = OccasionChoice(widget.occasions);
  final _days = TextEditingController(text: '3');
  final _ce = TextEditingController(text: '5');
  final _co = TextEditingController(text: '5');
  final _ee = TextEditingController(text: '0');
  final _eo = TextEditingController(text: '0');
  String _audience = 'people';
  final List<Map<String, dynamic>> _people = [];
  String _freePlan = 'premium';
  bool _planDays = true;
  String _scope = 'both';
  // none, some (the number typed) or all
  String _ceMode = 'none';
  String _coMode = 'none';
  bool _email = true;
  Map<String, dynamic>? _preview;
  bool _previewing = false;
  String? _error;
  bool _busy = false;
  Timer? _debounce;
  int _request = 0;
  String _asked = '';

  @override
  void initState() {
    super.initState();
    for (final c in [_days, _ce, _co, _ee, _eo]) {
      c.addListener(_changed);
    }
  }

  @override
  void dispose() {
    _debounce?.cancel();
    _occasion.dispose();
    for (final c in [_name, _message, _days, _ce, _co, _ee, _eo]) {
      c.dispose();
    }
    super.dispose();
  }

  int get _dayCount => int.tryParse(_days.text.trim()) ?? 0;
  bool get _hasSeries => widget.there.isNotEmpty;
  int _more(String skill) => J.i(J.map(widget.there[skill])['more']);
  int _count(String mode, TextEditingController c) => switch (mode) {
        'all' => OfferWords.everySeries,
        'some' => int.tryParse(c.text.trim()) ?? 0,
        _ => 0,
      };
  int get _ceCount => _hasSeries ? _count(_ceMode, _ce) : 0;
  int get _coCount => _hasSeries ? _count(_coMode, _co) : 0;
  bool get _empty => _freePlan == 'none' && !_planDays && _ceCount == 0 && _coCount == 0;
  bool get _seriesOk =>
      (_ceMode != 'some' || (_ceCount >= 1 && _ceCount <= _more('ce'))) && (_coMode != 'some' || (_coCount >= 1 && _coCount <= _more('co')));
  bool get _ready => _dayCount >= 1 && _dayCount <= 90 && (_audience != 'people' || _people.isNotEmpty) && !_empty && _seriesOk;

  Map<String, dynamic> _body() => {
        'name': _name.text.trim().isEmpty ? 'Gift' : _name.text.trim(),
        'message': _message.text.trim(),
        'days': _dayCount,
        'audience': _audience,
        'people': _audience == 'people' ? [for (final p in _people) J.i(p['id'])] : <int>[],
        'free_plan': _freePlan,
        'premium_scope': _scope,
        'plan_days': _planDays,
        'ce_series': _ceCount,
        'co_series': _coCount,
        'ee_credits': int.tryParse(_ee.text.trim()) ?? 0,
        'eo_credits': int.tryParse(_eo.text.trim()) ?? 0,
        'send_email': _email,
      };

  /// The gift with the words and the occasion of its email, which change nothing to what it gives.
  Map<String, dynamic> _whole() => {..._body(), ..._occasion.body};

  /// What the gift would do is asked again each time a choice that changes it moves.
  void _changed() {
    if (!mounted) return;
    final key = jsonEncode({..._body(), 'name': '', 'message': '', 'send_email': true});
    if (key == _asked) return;
    _debounce?.cancel();
    if (!_ready) {
      setState(() {
        _preview = null;
        _asked = '';
      });
      return;
    }
    _debounce = Timer(const Duration(milliseconds: 350), () => _ask(key));
  }

  Future<void> _ask(String key) async {
    final request = ++_request;
    setState(() => _previewing = true);
    try {
      final res = await ref.read(apiClientProvider).post('/admin/offers/gifts/preview', data: {..._body(), 'name': 'Preview'});
      if (!mounted || request != _request) return;
      setState(() {
        _preview = J.map(res.data);
        _asked = key;
        _previewing = false;
        _error = null;
      });
    } catch (e) {
      if (!mounted || request != _request) return;
      setState(() {
        _previewing = false;
        _preview = null;
        _error = apiErrorText(context, e);
      });
    }
  }

  void _set(VoidCallback f) {
    setState(f);
    _changed();
  }

  Future<void> _give() async {
    final fr = context.isFrench;
    final counts = J.map(_preview?['counts']);
    String? problem;
    if (_name.text.trim().isEmpty) {
      problem = fr ? 'Donnez un nom au cadeau : il est écrit dans l’e-mail.' : 'Give the gift a name: it is written in the email.';
    } else if (_occasion.greetingMissing) {
      problem = fr ? 'Écrivez le titre de l’e-mail pour cette occasion.' : 'Write the greeting of the occasion: it is the title of the email.';
    } else if (_dayCount < 1 || _dayCount > 90) {
      problem = fr ? 'Choisissez entre 1 et 90 jours.' : 'Choose between 1 and 90 days.';
    } else if (_audience == 'people' && _people.isEmpty) {
      problem = fr ? 'Choisissez au moins une personne.' : 'Choose at least one person.';
    } else if (_empty) {
      problem = fr ? 'Choisissez ce que le cadeau offre : une formule, des jours ou des séries.' : 'Choose what the gift gives: a plan, days, or series.';
    } else if (!_seriesOk) {
      problem = fr ? 'Écrit : 1 à ${_more('ce')} séries. Oral : 1 à ${_more('co')} séries.' : 'Reading: 1 to ${_more('ce')} series. Listening: 1 to ${_more('co')} series.';
    } else if (_preview == null || J.i(counts['granted']) + J.i(counts['extended']) == 0) {
      problem = fr ? 'Personne ne recevrait rien avec ces choix.' : 'Nobody would receive anything with these choices.';
    }
    if (problem != null) {
      setState(() => _error = problem);
      return;
    }
    final granted = J.i(counts['granted']);
    final extended = J.i(counts['extended']);
    final skipped = J.i(counts['skipped']);
    final withSeries = J.i(counts['series']);
    final withPlan = granted - J.i(counts['only_series']);
    final d = OfferWords.days(_dayCount, fr);
    final ok = await confirmAdmin(
      context,
      title: fr ? 'Envoyer ce cadeau ?' : 'Send this gift?',
      message: [
        if (_freePlan != 'none' && withPlan > 0) fr ? 'Comptes gratuits : $withPlan, $d de ${OfferWords.plan(_freePlan, fr)}.' : 'Free accounts: $withPlan, $d of ${OfferWords.plan(_freePlan, fr)}.',
        if (extended > 0) fr ? 'Formules prolongées de $d : $extended.' : 'Plans extended by $d: $extended.',
        if (withSeries > 0) fr ? 'Séries d’examen pendant $d, dès maintenant : ${OfferWords.series(_ceCount, _coCount, fr)} ($withSeries).' : 'Exam series for $d, starting now: ${OfferWords.series(_ceCount, _coCount, fr)} ($withSeries).',
        if (skipped > 0) fr ? '$skipped personne(s) laissée(s) de côté.' : '$skipped person(s) left out.',
        _email ? (fr ? 'Chaque personne reçoit un e-mail.' : 'Each person receives an email.') : (fr ? 'Personne n’est prévenu par e-mail.' : 'Nobody is emailed.'),
      ].join('\n'),
      confirmLabel: fr ? 'Envoyer le cadeau' : 'Send the gift',
      danger: false,
    );
    if (!ok || !mounted) return;
    setState(() {
      _busy = true;
      _error = null;
    });
    try {
      final res = await ref.read(apiClientProvider).post('/admin/offers/gifts', data: _whole());
      if (!mounted) return;
      Navigator.of(context).pop(J.map(res.data));
    } catch (e) {
      if (!mounted) return;
      setState(() {
        _busy = false;
        _error = apiErrorText(context, e);
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final counts = J.map(_preview?['counts']);
    final byPlan = J.map(counts['by_plan']);
    final skippedBy = J.map(counts['skipped_by']);
    final lines = J.list(_preview?['people']);
    return AdminPanel(
      title: fr ? 'Envoyer un cadeau' : 'Send a gift',
      subtitle: fr ? 'Un accès gratuit, des jours en plus ou des séries d’examen. Rien n’est facturé.' : 'Free access, more days on a plan, or exam series. Nothing is charged.',
      actions: [
        AdminButton(fr ? 'Annuler' : 'Cancel', primary: false, onPressed: () => Navigator.of(context).maybePop()),
        AdminButton(fr ? 'Envoyer' : 'Send the gift', key: const Key('gift-send'), busy: _busy, onPressed: _give),
      ],
      problem: _error == null ? null : Text(_error!, key: const Key('gift-error'), style: AppTypography.bodySmall.copyWith(color: AppColors.bad, fontWeight: FontWeight.w600)),
      children: [
        PanelSection(fr ? 'Le cadeau' : 'The gift'),
        OccasionField(choice: _occasion, onChanged: () => setState(() => _occasion.suggest(_name, 'gift'))),
        AdminField(key: const Key('gift-name'), label: _occasion.key == null ? (fr ? 'Nom (titre de l’e-mail)' : 'Name (title of the email)') : (fr ? 'Nom (écrit dans l’e-mail)' : 'Name (written in the email)'), controller: _name, hint: fr ? 'Un cadeau pour les fêtes' : 'A gift for the holidays'),
        AdminField(label: fr ? 'Message (facultatif)' : 'Message (optional)', controller: _message, maxLines: 3),
        AdminField(key: const Key('gift-days'), label: fr ? 'Jours (1 à 90)' : 'Days (1 to 90)', controller: _days, keyboardType: TextInputType.number),
        PanelSection(fr ? 'Qui le reçoit' : 'Who receives it'),
        AdminSelect<String>(
          label: fr ? 'Pour' : 'For',
          value: _audience,
          options: [for (final a in const ['people', 'free', 'paid', 'everyone']) FilterOption(a, OfferWords.audience(a, fr))],
          onChanged: (v) => _set(() => _audience = v ?? 'people'),
        ),
        if (_audience == 'people') ...[
          OfferPeoplePicker(chosen: {for (final p in _people) J.i(p['id'])}, onPick: (p) => _set(() => _people.add(p))),
          for (final p in _people)
            OfferPersonLine(
              name: J.s(p['name']),
              line: offerPlanLine(context, p),
              trailing: IconButton(
                tooltip: fr ? 'Retirer' : 'Remove',
                icon: const Icon(Icons.close, size: 18, color: AppColors.textMuted),
                onPressed: () => _set(() => _people.remove(p)),
              ),
            ),
        ] else
          OfferHelp(fr
              ? 'Les apprenants du site seulement. Les étudiants de l’école reçoivent des jours par leur nom ; les comptes d’entreprise sont gérés par leur entreprise.'
              : 'Website learners only. School students are given days by name; company accounts are managed by their company.'),
        PanelSection(fr ? 'Ce que chacun reçoit' : 'What each person receives'),
        AdminSelect<String>(
          label: fr ? 'Un compte gratuit reçoit' : 'A free account gets',
          value: _freePlan,
          options: [
            FilterOption('premium', fr ? 'Premium : tous les cours et le Simulateur d’examen' : 'Premium: every course and the Exam Simulator'),
            FilterOption('standard', fr ? 'Standard : tous les cours, sans l’examen' : 'Standard: every course, no exam'),
            FilterOption('exam', fr ? 'Simulateur d’examen seulement' : 'Exam Simulator only'),
            if (_hasSeries) FilterOption('none', fr ? 'Aucune formule : les séries seulement' : 'No plan: only the series below'),
          ],
          onChanged: (v) => _set(() => _freePlan = v ?? 'premium'),
        ),
        if (_hasSeries)
          AdminSelect<String>(
            label: fr ? 'Une personne qui a déjà une formule reçoit' : 'A person who already has a plan gets',
            value: _planDays ? 'days' : 'series',
            options: [
              FilterOption('days', fr ? 'Des jours en plus sur sa formule' : 'More days on their plan'),
              FilterOption('series', fr ? 'Les séries seulement (titulaires Standard)' : 'Only the series below (for Standard)'),
            ],
            onChanged: (v) => _set(() => _planDays = v != 'series'),
          ),
        if (_planDays) ...[
          AdminSelect<String>(
            label: fr ? 'Un titulaire Premium reçoit les jours sur' : 'A Premium holder gets the days on',
            value: _scope,
            options: [for (final s in const ['both', 'courses', 'exam']) FilterOption(s, OfferWords.scope(s, fr))],
            onChanged: (v) => _set(() => _scope = v ?? 'both'),
          ),
          OfferHelp(fr
              ? 'Un titulaire Standard reçoit les jours sur les cours, un titulaire du Simulateur sur l’examen. Les jours commencent à la fin de la formule en cours : rien n’est perdu. Une formule sans date de fin reste telle quelle.'
              : 'A Standard holder gets the days on the courses, an Exam Simulator holder on the exam. The days start when the current plan ends, so nothing is lost. A plan with no end date is left as it is.'),
        ],
        PanelSection(fr ? 'Examen : séries et corrections' : 'Exam: series and corrections'),
        if (_hasSeries) ...[
          _seriesPick(fr ? 'Compréhension écrite (CE)' : 'Reading (CE)', 'ce', _ceMode, _ce, (v) => _ceMode = v, fr),
          _seriesPick(fr ? 'Compréhension orale (CO)' : 'Listening (CO)', 'co', _coMode, _co, (v) => _coMode = v, fr),
          OfferHelp(fr
              ? 'Pour les comptes gratuits sans le Simulateur d’examen et pour les titulaires Standard. Elles s’ouvrent aujourd’hui, après les séries gratuites, pour les jours du cadeau, avec 3 essais chacune. Les titulaires Premium et Simulateur ont déjà toutes les séries.'
              : 'For free accounts without the Exam Simulator and for Standard holders. They open today, after the free series, for the days of the gift, with 3 attempts each. Exam Simulator and Premium holders already have every series.'),
          const SizedBox(height: 10),
        ],
        Row(
          children: [
            Expanded(child: AdminField(label: fr ? 'Corrections IA écrit' : 'Extra writing corrections', controller: _ee, keyboardType: TextInputType.number)),
            const SizedBox(width: 10),
            Expanded(child: AdminField(label: fr ? 'Corrections IA oral' : 'Extra speaking corrections', controller: _eo, keyboardType: TextInputType.number)),
          ],
        ),
        OfferHelp(fr
            ? 'Ajoutées seulement quand le Simulateur d’examen fait partie de ce que la personne reçoit (0 à 50 de chaque). À 0, l’e-mail dit que l’écrit et l’oral ne sont pas inclus.'
            : 'Added only when the Exam Simulator is part of what the person receives (0 to 50 of each). At 0, the email says that writing and speaking are not included.'),
        SwitchListTile(
          contentPadding: EdgeInsets.zero,
          activeThumbColor: AppColors.adminAccent,
          value: _email,
          title: Text(fr ? 'Envoyer à chacun un e-mail qui dit ce qui est inclus et ce qui ne l’est pas' : 'Email each person what is included and what is not', style: AppTypography.bodySmall.copyWith(color: AppColors.ink)),
          onChanged: (v) => setState(() => _email = v),
        ),
        if (_email) EmailPreviewLink(choice: _occasion, body: () => {..._whole(), 'kind': 'gift'}),
        PanelSection(fr ? 'Avant d’envoyer' : 'Before you send', trailing: _previewing ? Text(fr ? 'Mise à jour…' : 'Updating…', style: AppTypography.caption.copyWith(color: AppColors.textMuted)) : null),
        if (!_ready)
          Text(
            _empty || !_seriesOk
                ? (fr ? 'Choisissez une formule, des jours ou un nombre de séries.' : 'Choose a plan, days or a number of series.')
                : _audience == 'people'
                ? (fr ? 'Choisissez les personnes pour voir ce que chacune reçoit.' : 'Choose the people to see what each one receives.')
                : (fr ? 'Choisissez le nombre de jours.' : 'Choose the number of days.'),
            style: AppTypography.bodySmall.copyWith(color: AppColors.textMuted),
          )
        else if (_preview == null)
          const LinearProgressIndicator(minHeight: 2, color: AppColors.adminAccent, backgroundColor: AppColors.borderSoft)
        else ...[
          OfferFact(fr ? 'Comptes gratuits' : 'Free accounts', '${J.i(byPlan['free'])}'),
          if (J.i(byPlan['trial']) > 0) OfferFact(fr ? 'En essai gratuit' : 'On a free trial', '${J.i(byPlan['trial'])}'),
          OfferFact('Standard', '${J.i(byPlan['standard'])}'),
          OfferFact(fr ? 'Simulateur d’examen' : 'Exam Simulator', '${J.i(byPlan['exam'])}'),
          OfferFact('Premium', '${J.i(byPlan['premium'])}'),
          OfferFact(fr ? 'Reçoivent le cadeau' : 'Receive the gift', '${J.i(counts['granted']) + J.i(counts['extended'])}', valueColor: AppColors.good),
          if (J.i(counts['series']) > 0) OfferFact(fr ? 'Dont avec des séries d’examen' : 'Of these, with exam series', '${J.i(counts['series'])}'),
          if (J.i(counts['skipped']) > 0) ...[
            OfferFact(fr ? 'Laissés de côté' : 'Left out', '${J.i(counts['skipped'])}', valueColor: AppColors.textMuted),
            OfferHelp([for (final e in skippedBy.entries) '${OfferWords.skip(e.key, fr)} : ${J.i(e.value)}'].join(' · ')),
          ],
          if (_audience == 'people')
            for (final p in lines)
              OfferPersonLine(
                name: J.s(p['name']),
                muted: J.s(p['outcome']) == 'skipped',
                line: OfferWords.received(context, p, _dayCount, fr, planEnd: p['until']),
              ),
        ],
      ],
    );
  }

  /// None, a number of series, or every one of them.
  Widget _seriesPick(String label, String skill, String mode, TextEditingController c, ValueChanged<String> pick, bool fr) {
    final more = _more(skill);
    return Row(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Expanded(
          flex: 3,
          child: AdminSelect<String>(
            key: Key('gift-$skill'),
            label: label,
            value: mode,
            options: [
              FilterOption('none', more == 0 ? (fr ? 'Aucune à offrir' : 'None to give yet') : (fr ? 'Aucune' : 'None')),
              if (more > 0) FilterOption('some', fr ? 'Un nombre' : 'A number'),
              if (more > 0) FilterOption('all', fr ? 'Toutes' : 'Every series'),
            ],
            onChanged: (v) => _set(() => pick(v ?? 'none')),
          ),
        ),
        if (mode == 'some') ...[
          const SizedBox(width: 10),
          Expanded(flex: 2, child: AdminField(key: Key('gift-$skill-count'), label: fr ? 'Séries (1 à $more)' : 'Series (1 to $more)', controller: c, keyboardType: TextInputType.number)),
        ],
      ],
    );
  }
}

// ═══ One gift ═══
class GiftPanel extends ConsumerStatefulWidget {
  final int id;
  final List<Map<String, dynamic>>? occasions;
  const GiftPanel({super.key, required this.id, this.occasions});

  @override
  ConsumerState<GiftPanel> createState() => _GiftPanelState();
}

class _GiftPanelState extends ConsumerState<GiftPanel> {
  Map<String, dynamic>? _g;
  String? _error;
  Timer? _timer;
  int? _closing;

  @override
  void initState() {
    super.initState();
    _load();
  }

  @override
  void dispose() {
    _timer?.cancel();
    super.dispose();
  }

  Future<void> _load() async {
    _timer?.cancel();
    try {
      final res = await ref.read(apiClientProvider).get('/admin/offers/gifts/${widget.id}');
      if (!mounted) return;
      final g = J.map(res.data);
      setState(() {
        _g = g;
        _error = null;
      });
      // Still being handed out: the list follows it.
      if (J.s(g['status']) == 'sending') _timer = Timer(const Duration(seconds: 3), _load);
    } catch (e) {
      if (!mounted) return;
      setState(() => _error = apiErrorText(context, e));
    }
  }

  /// Ends, now, the series this gift opened for one person.
  Future<void> _closeSeries(Map<String, dynamic> p) async {
    final fr = context.isFrench;
    final ok = await confirmAdmin(
      context,
      title: fr ? 'Fermer les séries de ${J.s(p['name'])} ?' : 'Close ${J.s(p['name'])}’s series now?',
      message: fr ? 'Ses résultats restent enregistrés. La personne n’est pas prévenue par e-mail.' : 'Their results stay saved. They are not emailed.',
      confirmLabel: fr ? 'Fermer les séries' : 'Close the series',
    );
    if (!ok || !mounted) return;
    setState(() => _closing = J.i(p['id']));
    try {
      final res = await ref.read(apiClientProvider).post('/admin/offers/gifts/${widget.id}/people/${J.i(p['id'])}/end-series', data: const <String, dynamic>{});
      if (!mounted) return;
      setState(() => _g = J.map(res.data));
      adminToast(context, fr ? 'Séries fermées' : 'Series closed');
    } catch (e) {
      if (mounted) adminToast(context, apiErrorText(context, e), error: true);
    } finally {
      if (mounted) setState(() => _closing = null);
    }
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final g = _g;
    if (g == null) {
      return AdminPanel(
        title: fr ? 'Cadeau' : 'Gift',
        children: [_error == null ? const AdminLoading() : AdminError(message: _error!, onRetry: _load)],
      );
    }
    final days = J.i(g['days']);
    final people = J.list(g['people']);
    return AdminPanel(
      title: J.s(g['name']),
      subtitle: '${OfferWords.days(days, fr)} · ${OfferWords.audience(J.s(g['audience']), fr)} · ${AdminFmt.day(context, J.date(g['created_at']))}',
      children: [
        PanelSection(fr ? 'Résultat' : 'Result'),
        OfferFact(
          fr ? 'État' : 'Status',
          J.s(g['status']) == 'sending'
              ? (fr ? 'En cours (${J.i(g['pending'])} restants)' : 'Being given (${J.i(g['pending'])} left)')
              : (fr ? 'Terminé le ${AdminFmt.day(context, J.date(g['finished_at']))}' : 'Done ${AdminFmt.day(context, J.date(g['finished_at']))}'),
        ),
        OfferFact(fr ? 'Nouveaux accès ouverts' : 'New access opened', '${J.i(g['granted'])}'),
        OfferFact(fr ? 'Formules prolongées' : 'Plans extended', '${J.i(g['extended'])}'),
        OfferFact(fr ? 'Laissés de côté' : 'Left out', '${J.i(g['skipped'])}'),
        OfferFact(fr ? 'E-mails' : 'Emails', g['send_email'] == true ? (fr ? '${J.i(g['emailed'])} envoyés' : '${J.i(g['emailed'])} sent') : (fr ? 'Désactivés' : 'Off')),
        if (OccasionWords.of(g, widget.occasions, fr).isNotEmpty) OfferFact('Occasion', OccasionWords.of(g, widget.occasions, fr)),
        OfferFact(fr ? 'Les comptes gratuits ont reçu' : 'Free accounts got', OfferWords.plan(J.s(g['free_plan']), fr)),
        OfferFact(fr ? 'Les titulaires Premium ont reçu' : 'Premium holders got', g['plan_days'] == false ? (fr ? 'Aucun jour en plus' : 'No extra days') : OfferWords.scope(J.s(g['premium_scope']), fr)),
        if (J.i(g['ce_series']) > 0 || J.i(g['co_series']) > 0)
          OfferFact(fr ? 'Séries d’examen' : 'Exam series', OfferWords.capital(OfferWords.series(J.i(g['ce_series']), J.i(g['co_series']), fr))),
        if (J.i(g['ee_credits']) > 0 || J.i(g['eo_credits']) > 0)
          OfferFact(fr ? 'Corrections IA en plus' : 'Extra AI corrections', fr ? '${J.i(g['ee_credits'])} écrit · ${J.i(g['eo_credits'])} oral' : '${J.i(g['ee_credits'])} writing · ${J.i(g['eo_credits'])} speaking'),
        if (J.s(g['message']).isNotEmpty) ...[
          PanelSection(fr ? 'Message' : 'Message'),
          Text(J.s(g['message']), style: AppTypography.bodySmall.copyWith(color: AppColors.text, height: 1.45)),
        ],
        PanelSection(fr ? 'Personnes (${J.i(g['people_count'])})' : 'People (${J.i(g['people_count'])})'),
        for (final p in people)
          OfferPersonLine(
            name: J.s(p['name']),
            muted: J.s(p['outcome']) == 'skipped',
            line: [
              OfferWords.received(context, p, days, fr, planEnd: p['ends_after']),
              if (J.map(p['series'])['ended_at'] != null) fr ? 'Séries fermées le ${AdminFmt.day(context, J.date(J.map(p['series'])['ended_at']))}' : 'Series closed ${AdminFmt.day(context, J.date(J.map(p['series'])['ended_at']))}',
              if (p['emailed_at'] != null) fr ? 'Prévenu par e-mail' : 'Emailed',
            ].join('\n'),
            trailing: J.map(p['series'])['open'] == true
                ? TextButton(
                    onPressed: _closing == null ? () => _closeSeries(p) : null,
                    child: Text(fr ? 'Fermer' : 'Close', style: AppTypography.bodySmall.copyWith(color: AppColors.adminAccent, fontWeight: FontWeight.w700)),
                  )
                : null,
          ),
      ],
    );
  }
}
