import 'dart:async';
import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../../core/api/api_client.dart';
import '../../../../core/constants/app_colors.dart';
import '../../../../core/constants/app_typography.dart';
import '../../../../core/localization/translations.dart';
import '../../common/admin_kit.dart';
import 'offer_people.dart';
import 'offers_model.dart';
import 'voucher_panels.dart' show OfferHelp;

// ═══ Give days ═══
class NewGiftPanel extends ConsumerStatefulWidget {
  const NewGiftPanel({super.key});

  @override
  ConsumerState<NewGiftPanel> createState() => _NewGiftPanelState();
}

class _NewGiftPanelState extends ConsumerState<NewGiftPanel> {
  final _name = TextEditingController();
  final _message = TextEditingController();
  final _days = TextEditingController(text: '3');
  final _ee = TextEditingController(text: '0');
  final _eo = TextEditingController(text: '0');
  String _audience = 'people';
  final List<Map<String, dynamic>> _people = [];
  String _freePlan = 'premium';
  String _scope = 'both';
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
    for (final c in [_days, _ee, _eo]) {
      c.addListener(_changed);
    }
  }

  @override
  void dispose() {
    _debounce?.cancel();
    for (final c in [_name, _message, _days, _ee, _eo]) {
      c.dispose();
    }
    super.dispose();
  }

  int get _dayCount => int.tryParse(_days.text.trim()) ?? 0;
  bool get _ready => _dayCount >= 1 && _dayCount <= 90 && (_audience != 'people' || _people.isNotEmpty);

  Map<String, dynamic> _body() => {
        'name': _name.text.trim().isEmpty ? 'Gift' : _name.text.trim(),
        'message': _message.text.trim(),
        'days': _dayCount,
        'audience': _audience,
        'people': _audience == 'people' ? [for (final p in _people) J.i(p['id'])] : <int>[],
        'free_plan': _freePlan,
        'premium_scope': _scope,
        'ee_credits': int.tryParse(_ee.text.trim()) ?? 0,
        'eo_credits': int.tryParse(_eo.text.trim()) ?? 0,
        'send_email': _email,
      };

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
      problem = fr ? 'Donnez un nom au cadeau : il sert de titre à l’e-mail.' : 'Give the gift a name: it is the title of the email.';
    } else if (_dayCount < 1 || _dayCount > 90) {
      problem = fr ? 'Choisissez entre 1 et 90 jours.' : 'Choose between 1 and 90 days.';
    } else if (_audience == 'people' && _people.isEmpty) {
      problem = fr ? 'Choisissez au moins une personne.' : 'Choose at least one person.';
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
    final ok = await confirmAdmin(
      context,
      title: fr ? 'Offrir $_dayCount jours ?' : 'Give $_dayCount days?',
      message: [
        if (granted > 0) fr ? '$granted compte(s) gratuit(s) reçoivent $_dayCount jours de ${OfferWords.plan(_freePlan, fr)}.' : '$granted free account(s) receive $_dayCount days of ${OfferWords.plan(_freePlan, fr)}.',
        if (extended > 0) fr ? '$extended formule(s) prolongée(s) de $_dayCount jours.' : '$extended plan(s) extended by $_dayCount days.',
        if (skipped > 0) fr ? '$skipped personne(s) laissée(s) de côté.' : '$skipped person(s) left out.',
        _email ? (fr ? 'Chaque personne reçoit un e-mail.' : 'Each person receives an email.') : (fr ? 'Personne n’est prévenu par e-mail.' : 'Nobody is emailed.'),
      ].join('\n'),
      confirmLabel: fr ? 'Offrir les jours' : 'Give the days',
      danger: false,
    );
    if (!ok || !mounted) return;
    setState(() {
      _busy = true;
      _error = null;
    });
    try {
      final res = await ref.read(apiClientProvider).post('/admin/offers/gifts', data: _body());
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
      title: fr ? 'Offrir des jours' : 'Give days',
      subtitle: fr ? 'Un accès gratuit pour les comptes gratuits, des jours en plus pour ceux qui ont une formule.' : 'Free access for free accounts, more days for those with a plan. Nothing is charged.',
      actions: [
        AdminButton(fr ? 'Annuler' : 'Cancel', primary: false, onPressed: () => Navigator.of(context).maybePop()),
        AdminButton(fr ? 'Offrir' : 'Give the days', busy: _busy, onPressed: _give),
      ],
      children: [
        if (_error != null)
          Padding(
            padding: const EdgeInsets.only(top: 10),
            child: Text(_error!, key: const Key('gift-error'), style: AppTypography.bodySmall.copyWith(color: AppColors.bad, fontWeight: FontWeight.w600)),
          ),
        PanelSection(fr ? 'Le cadeau' : 'The gift'),
        AdminField(key: const Key('gift-name'), label: fr ? 'Nom (titre de l’e-mail)' : 'Name (title of the email)', controller: _name, hint: fr ? 'Un cadeau pour les fêtes' : 'A gift for the holidays'),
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
            FilterOption('standard', fr ? 'Standard : tous les cours' : 'Standard: every course'),
            FilterOption('exam', fr ? 'Simulateur d’examen seulement' : 'Exam Simulator only'),
          ],
          onChanged: (v) => _set(() => _freePlan = v ?? 'premium'),
        ),
        AdminSelect<String>(
          label: fr ? 'Un titulaire Premium reçoit les jours sur' : 'A Premium holder gets the days on',
          value: _scope,
          options: [for (final s in const ['both', 'courses', 'exam']) FilterOption(s, OfferWords.scope(s, fr))],
          onChanged: (v) => _set(() => _scope = v ?? 'both'),
        ),
        OfferHelp(fr
            ? 'Un titulaire Standard reçoit les jours sur Standard, un titulaire du Simulateur sur l’examen. Les jours commencent à la fin de la formule en cours : rien n’est perdu. Une formule sans date de fin reste telle quelle.'
            : 'A Standard holder gets the days on Standard, an Exam Simulator holder on the exam. The days start when the current plan ends, so nothing is lost. A plan with no end date is left as it is.'),
        Row(
          children: [
            Expanded(child: AdminField(label: fr ? 'Corrections IA écrit' : 'Extra writing corrections', controller: _ee, keyboardType: TextInputType.number)),
            const SizedBox(width: 10),
            Expanded(child: AdminField(label: fr ? 'Corrections IA oral' : 'Extra speaking corrections', controller: _eo, keyboardType: TextInputType.number)),
          ],
        ),
        OfferHelp(fr ? 'Ajoutées seulement quand l’examen fait partie du cadeau (0 à 50 de chaque).' : 'Added only when the exam is part of the gift (0 to 50 of each).'),
        SwitchListTile(
          contentPadding: EdgeInsets.zero,
          activeThumbColor: AppColors.adminAccent,
          value: _email,
          title: Text(fr ? 'Envoyer à chacun un e-mail qui dit ce qu’il reçoit' : 'Email each person what they received', style: AppTypography.bodySmall.copyWith(color: AppColors.ink)),
          onChanged: (v) => setState(() => _email = v),
        ),
        PanelSection(fr ? 'Avant d’envoyer' : 'Before you send', trailing: _previewing ? Text(fr ? 'Mise à jour…' : 'Updating…', style: AppTypography.caption.copyWith(color: AppColors.textMuted)) : null),
        if (!_ready)
          Text(
            _audience == 'people' ? (fr ? 'Choisissez les personnes pour voir ce que chacune reçoit.' : 'Choose the people to see what each one receives.') : (fr ? 'Choisissez le nombre de jours.' : 'Choose the number of days.'),
            style: AppTypography.bodySmall.copyWith(color: AppColors.textMuted),
          )
        else if (_preview == null)
          const LinearProgressIndicator(minHeight: 2, color: AppColors.adminAccent, backgroundColor: AppColors.borderSoft)
        else ...[
          OfferFact(fr ? 'Comptes gratuits' : 'Free accounts', '${J.i(byPlan['free'])}'),
          OfferFact('Standard', '${J.i(byPlan['standard'])}'),
          OfferFact(fr ? 'Simulateur d’examen' : 'Exam Simulator', '${J.i(byPlan['exam'])}'),
          OfferFact('Premium', '${J.i(byPlan['premium'])}'),
          OfferFact(fr ? 'Reçoivent le cadeau' : 'Receive the gift', '${J.i(counts['granted']) + J.i(counts['extended'])}', valueColor: AppColors.good),
          if (J.i(counts['skipped']) > 0) ...[
            OfferFact(fr ? 'Laissés de côté' : 'Left out', '${J.i(counts['skipped'])}', valueColor: AppColors.textMuted),
            OfferHelp([for (final e in skippedBy.entries) '${OfferWords.skip(e.key, fr)} : ${J.i(e.value)}'].join(' · ')),
          ],
          if (_audience == 'people')
            for (final p in lines)
              OfferPersonLine(
                name: J.s(p['name']),
                muted: J.s(p['outcome']) == 'skipped',
                line: '${OfferWords.outcome(p, _dayCount, fr)}${p['until'] != null ? ' · ${fr ? 'jusqu’au' : 'until'} ${AdminFmt.day(context, J.date(p['until']))}' : ''}',
              ),
        ],
      ],
    );
  }
}

// ═══ One gift ═══
class GiftPanel extends ConsumerStatefulWidget {
  final int id;
  const GiftPanel({super.key, required this.id});

  @override
  ConsumerState<GiftPanel> createState() => _GiftPanelState();
}

class _GiftPanelState extends ConsumerState<GiftPanel> {
  Map<String, dynamic>? _g;
  String? _error;
  Timer? _timer;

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

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final g = _g;
    if (g == null) {
      return AdminPanel(
        title: fr ? 'Jours offerts' : 'Days offered',
        children: [_error == null ? const AdminLoading() : AdminError(message: _error!, onRetry: _load)],
      );
    }
    final days = J.i(g['days']);
    final people = J.list(g['people']);
    return AdminPanel(
      title: J.s(g['name']),
      subtitle: '${fr ? '$days jours' : '$days days'} · ${OfferWords.audience(J.s(g['audience']), fr)} · ${AdminFmt.day(context, J.date(g['created_at']))}',
      children: [
        PanelSection(fr ? 'Résultat' : 'Result'),
        OfferFact(
          fr ? 'État' : 'Status',
          J.s(g['status']) == 'sending'
              ? (fr ? 'En cours (${J.i(g['pending'])} restants)' : 'Being given (${J.i(g['pending'])} left)')
              : (fr ? 'Terminé le ${AdminFmt.day(context, J.date(g['finished_at']))}' : 'Done ${AdminFmt.day(context, J.date(g['finished_at']))}'),
        ),
        OfferFact(fr ? 'Accès gratuit donné' : 'Free access given', '${J.i(g['granted'])}'),
        OfferFact(fr ? 'Formules prolongées' : 'Plans extended', '${J.i(g['extended'])}'),
        OfferFact(fr ? 'Laissés de côté' : 'Left out', '${J.i(g['skipped'])}'),
        OfferFact(fr ? 'E-mails' : 'Emails', g['send_email'] == true ? (fr ? '${J.i(g['emailed'])} envoyés' : '${J.i(g['emailed'])} sent') : (fr ? 'Désactivés' : 'Off')),
        OfferFact(fr ? 'Les comptes gratuits ont reçu' : 'Free accounts got', OfferWords.plan(J.s(g['free_plan']), fr)),
        OfferFact(fr ? 'Les titulaires Premium ont reçu' : 'Premium holders got', OfferWords.scope(J.s(g['premium_scope']), fr)),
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
            line: '${OfferWords.outcome(p, days, fr)}'
                '${p['ends_after'] != null ? ' · ${fr ? 'jusqu’au' : 'until'} ${AdminFmt.day(context, J.date(p['ends_after']))}' : ''}'
                '${p['emailed_at'] != null ? ' · ${fr ? 'prévenu' : 'emailed'}' : ''}',
          ),
      ],
    );
  }
}
