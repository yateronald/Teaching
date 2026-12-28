import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:intl/intl.dart';
import '../../../../core/api/api_client.dart';
import '../../../../core/constants/app_colors.dart';
import '../../../../core/constants/app_typography.dart';
import '../../../../core/localization/translations.dart';
import '../../common/admin_kit.dart';
import '../online_parts.dart';
import 'offers_model.dart';

/// The words of the welcome voucher: its plans, and what a new account receives.
class WelcomeWords {
  WelcomeWords._();

  /// The kinds of plan a welcome voucher can be used on, in the order they are shown and sent.
  static const tiers = ['standard', 'exam', 'premium'];

  /// The plans keep their own names in every language, as on the website.
  static String plan(String tier) => switch (tier) {
        'standard' => 'Standard',
        'exam' => 'Exam Simulator',
        'premium' => 'Premium',
        _ => tier,
      };

  /// A day as the server writes it (2027-01-04).
  static String day(DateTime d) => '${d.year.toString().padLeft(4, '0')}-${d.month.toString().padLeft(2, '0')}-${d.day.toString().padLeft(2, '0')}';

  /// "4 January 2027", « 1er janvier 2027 ».
  static String longDay(String day, bool fr) {
    final d = DateTime.tryParse(day);
    if (d == null) return day;
    if (fr && d.day == 1) return '1er ${DateFormat('MMMM yyyy', 'fr_FR').format(d)}';
    return DateFormat('d MMMM yyyy', fr ? 'fr_FR' : 'en_US').format(d);
  }

  /// What a new account receives, in one sentence.
  static String sentence({required int percent, required List<String> tiers, required int days, required String? until, required bool fr}) {
    final names = [
      for (final t in WelcomeWords.tiers)
        if (tiers.contains(t)) plan(t),
    ];
    final plans = names.length < 2 ? names.join() : '${names.sublist(0, names.length - 1).join(', ')} ${fr ? 'ou' : 'or'} ${names.last}';
    if (fr) {
      final within = days == 1 ? 'dans les 24 heures qui suivent l’inscription' : 'dans les $days jours qui suivent l’inscription';
      return '$percent % de réduction sur une première formule $plans, à utiliser $within${until == null ? '' : ', et au plus tard le ${longDay(until, true)}'}.';
    }
    return '$percent% off a first $plans plan, to use within ${OfferWords.days(days, false)} of the sign-up${until == null ? '' : ' and by ${longDay(until, false)} at the latest'}.';
  }
}

/// One of the three emails that go with the welcome voucher (backend/services/learnOfferEmails.js):
/// the name of its switch for the server, and its words here.
class WelcomeEmail {
  /// The field of the settings: email_welcome, email_last_day, email_payment.
  final String field;

  /// Its name in the figures the server gives, and in the keys of this screen.
  final String kind;
  final String titleEn, titleFr, textEn, textFr, startsEn, startsFr;

  const WelcomeEmail({
    required this.field,
    required this.kind,
    required this.titleEn,
    required this.titleFr,
    required this.textEn,
    required this.textFr,
    required this.startsEn,
    required this.startsFr,
  });

  String title(bool fr) => fr ? titleFr : titleEn;
  String text(bool fr) => fr ? textFr : textEn;

  /// Who receives the first ones once it is turned on.
  String starts(bool fr) => fr ? startsFr : startsEn;

  static const all = [
    WelcomeEmail(
      field: 'email_welcome',
      kind: 'welcome',
      titleEn: 'Welcome voucher',
      titleFr: 'Bon de bienvenue',
      textEn: 'At sign-up, with the voucher: the discount, the plans, the end date and a button to the Subscription page.',
      textFr: 'À l’inscription, avec le bon : la réduction, les formules, la date de fin et un bouton vers la page Abonnement.',
      startsEn: 'new accounts from now on, and those created in the last 24 hours',
      startsFr: 'les nouveaux comptes dès maintenant, et ceux créés ces dernières 24 heures',
    ),
    WelcomeEmail(
      field: 'email_last_day',
      kind: 'last_day',
      titleEn: 'Voucher ends tomorrow',
      titleFr: 'Le bon se termine demain',
      textEn: 'About one day before the end, to those who have not used it. Not sent for a voucher of one day.',
      textFr: 'Environ un jour avant la fin, à ceux qui ne l’ont pas utilisé. Pas d’envoi pour un bon d’un seul jour.',
      startsEn: 'vouchers that end within a day, from now on',
      startsFr: 'les bons qui se terminent dans les 24 heures, dès maintenant',
    ),
    WelcomeEmail(
      field: 'email_payment',
      kind: 'payment',
      titleEn: 'Unfinished payment',
      titleFr: 'Paiement non terminé',
      textEn: 'One hour after a payment page was opened and not paid, with a button back to the same plan. At most one per person in 7 days.',
      textFr: 'Une heure après l’ouverture d’une page de paiement restée sans paiement, avec un bouton pour reprendre la même formule. Un seul e-mail par personne en 7 jours.',
      startsEn: 'payment pages left unpaid, starting with those of the last 12 hours',
      startsFr: 'les pages de paiement restées sans paiement, en commençant par celles des 12 dernières heures',
    ),
  ];
}

/// Special offers → Welcome voucher: the discount every new website account
/// receives by itself at sign-up (a window, then a line at the top of the
/// learner's pages until it ends, and a reminder on the last day). The same
/// settings as the web administration; the server checks every value again
/// (backend/services/learnWelcome.js) and works out every price. A second card
/// turns on the three emails that go with it, each with its own switch; it is
/// not shown with a server from before them.
class WelcomeVoucherPanel extends ConsumerStatefulWidget {
  /// The price list (offers summary): an example of the prices a new account will see.
  final List<Map<String, dynamic>> plans;

  /// Changes when the page is refreshed: the settings and figures are read again.
  final int refresh;

  /// The saved on/off state, once read and after each save: the page shows it on its tab.
  final ValueChanged<bool>? onChanged;

  const WelcomeVoucherPanel({super.key, this.plans = const [], this.refresh = 0, this.onChanged});

  @override
  ConsumerState<WelcomeVoucherPanel> createState() => _WelcomeVoucherPanelState();
}

class _WelcomeVoucherPanelState extends ConsumerState<WelcomeVoucherPanel> {
  Map<String, dynamic>? _data;
  String? _error;

  /// What is being sent: `save`, `emails` or `end`.
  String? _busy;
  String? _problem;

  /// What stopped the save of the emails card.
  String? _emailProblem;

  /// The three email switches as they are on this screen, by their field.
  final Map<String, bool> _emails = {};

  bool _on = false;
  bool _lastDay = true;

  /// The last day of the whole offer (2027-01-04), or null for no end date.
  String? _until;
  final Set<String> _tiers = {};
  final _percent = TextEditingController();
  final _days = TextEditingController();

  @override
  void initState() {
    super.initState();
    _load();
  }

  @override
  void didUpdateWidget(WelcomeVoucherPanel old) {
    super.didUpdateWidget(old);
    if (old.refresh != widget.refresh) _load();
  }

  @override
  void dispose() {
    _percent.dispose();
    _days.dispose();
    super.dispose();
  }

  Future<void> _load() async {
    if (_error != null) setState(() => _error = null);
    try {
      final res = await ref.read(apiClientProvider).get('/admin/offers/welcome');
      if (!mounted) return;
      // Read again while something is being changed: the figures follow, the form stays.
      final first = _data == null;
      final form = first || !_dirty, emails = first || !_emailsDirty;
      setState(() => _keep(J.map(res.data), form: form, emails: emails));
      widget.onChanged?.call(_saved['on'] == true);
    } catch (e) {
      if (!mounted) return;
      if (_data == null) {
        setState(() => _error = _errorText(e));
      } else {
        adminToast(context, _errorText(e), error: true);
      }
    }
  }

  /// The server's answer into the form, and into the email switches. Each card has its own
  /// Save: what is being changed in the other one is left as it is.
  void _keep(Map<String, dynamic> m, {bool form = true, bool emails = true}) {
    _data = m;
    if (emails) {
      _emails
        ..clear()
        ..addAll(_savedEmails);
    }
    if (!form) return;
    final c = _saved;
    _on = c['on'] == true;
    _percent.text = '${c['percent']}';
    _days.text = '${c['days']}';
    _tiers
      ..clear()
      ..addAll((c['tiers'] as List).cast<String>());
    _until = c['until'] as String?;
    _lastDay = c['last_day'] == true;
  }

  /// The settings as they are saved, in the shape they are sent.
  Map<String, dynamic> get _saved {
    final c = J.map(_data?['config']);
    final tiers = c['tiers'] is List ? (c['tiers'] as List).map((t) => '$t').toList() : const <String>[];
    final until = J.s(c['until']);
    return {
      'on': c['on'] == true,
      'percent': J.i(c['percent']),
      'tiers': [
        for (final t in WelcomeWords.tiers)
          if (tiers.contains(t)) t,
      ],
      'days': J.i(c['days']),
      'until': until.isEmpty ? null : (until.length > 10 ? until.substring(0, 10) : until),
      'last_day': c['last_day'] == true,
    };
  }

  /// The three email switches as they are saved, in the shape they are sent.
  Map<String, bool> get _savedEmails {
    final c = J.map(_data?['config']);
    return {for (final e in WelcomeEmail.all) e.field: c[e.field] == true};
  }

  bool get _emailsDirty {
    final saved = _savedEmails;
    return WelcomeEmail.all.any((e) => (_emails[e.field] ?? false) != saved[e.field]);
  }

  /// What the server says of the emails; null with a server from before them.
  Map<String, dynamic>? get _mail => _data?['emails'] is Map ? J.map(_data?['emails']) : null;

  /// The database update 057 has been run: the emails can be turned on.
  bool get _mailReady => _mail?['ready'] == true;

  /// What would be saved; a null number is a field left empty, or not a whole number.
  Map<String, dynamic> _draft() => {
        'on': _on,
        'percent': int.tryParse(_percent.text.trim()),
        'tiers': [
          for (final t in WelcomeWords.tiers)
            if (_tiers.contains(t)) t,
        ],
        'days': int.tryParse(_days.text.trim()),
        'until': _until,
        'last_day': _lastDay,
      };

  bool get _dirty {
    final a = _draft(), b = _saved;
    return a.keys.any((k) => k == 'tiers' ? (a[k] as List).join(',') != (b[k] as List).join(',') : a[k] != b[k]);
  }

  bool get _ready => _data?['ready'] == true;
  Map<String, dynamic> get _stats => J.map(_data?['stats']);

  int _limit(String name, int otherwise) {
    final v = J.i(J.map(_data?['limits'])[name]);
    return v > 0 ? v : otherwise;
  }

  /// Today for the server: the days of the offer are counted there.
  DateTime get _today {
    final now = DateTime.now();
    return DateTime.tryParse(J.s(_data?['today'])) ?? DateTime(now.year, now.month, now.day);
  }

  /// The furthest last day an offer can have: one year ahead.
  DateTime get _furthest {
    final t = _today;
    return DateTime(t.year + 1, t.month, t.month == 2 && t.day == 29 ? 28 : t.day);
  }

  String? _check(Map<String, dynamic> d, bool fr) {
    final min = _limit('percent_min', 1), max = _limit('percent_max', 95), maxDays = _limit('days', 60);
    final percent = d['percent'] as int?;
    if (percent == null || percent < min || percent > max) {
      return fr ? 'Choisissez une réduction entre $min et $max %.' : 'Choose a discount between $min and $max percent.';
    }
    if ((d['tiers'] as List).isEmpty) return fr ? 'Choisissez au moins une formule pour ce bon.' : 'Choose at least one plan the voucher applies to.';
    final days = d['days'] as int?;
    if (days == null || days < 1 || days > maxDays) return fr ? 'Choisissez entre 1 et $maxDays jours.' : 'Choose between 1 and $maxDays days.';
    final until = d['until'] as String?;
    if (until != null) {
      if (d['on'] == true && until.compareTo(WelcomeWords.day(_today)) < 0) {
        return fr
            ? 'Le dernier jour de l’offre est déjà passé : choisissez un autre jour, ou aucune date de fin.'
            : 'The last day of the offer is already past: choose another day, or no end date.';
      }
      if (until.compareTo(WelcomeWords.day(_furthest)) > 0) {
        return fr ? 'Le dernier jour de l’offre doit être dans un an au plus tard.' : 'The last day of the offer can be at most one year ahead.';
      }
    }
    return null;
  }

  String _sentence(Map<String, dynamic> d, bool fr) => WelcomeWords.sentence(
        percent: d['percent'] as int,
        tiers: (d['tiers'] as List).cast<String>(),
        days: d['days'] as int,
        until: d['until'] as String?,
        fr: fr,
      );

  /// The cheapest one-time plan of each chosen kind: what the learner's window will show, with real prices.
  List<String> _examples(Map<String, dynamic> d, bool fr) {
    final percent = d['percent'] as int;
    final sellable = OfferWords.sellable(widget.plans);
    final out = <String>[];
    for (final t in (d['tiers'] as List).cast<String>()) {
      final ofKind = sellable.where((p) => J.s(p['tier']) == t).toList()..sort((a, b) => J.n(a['amount']).compareTo(J.n(b['amount'])));
      if (ofKind.isEmpty) continue;
      final amount = J.n(ofKind.first['amount']);
      out.add('${OfferWords.planName(ofKind.first, fr)} ${OfferWords.money(amount)} → ${OfferWords.money(amount - (amount * percent / 100).round())}');
    }
    return out;
  }

  /// The server's own words when it refuses; before its update, what is missing.
  String _errorText(Object e) {
    final fr = context.isFrench;
    if (OfferWords.code(e) == 'NOT_READY') {
      return fr ? 'La mise à jour 056 de la base de données n’a pas encore été faite.' : 'The database update for the welcome voucher (056) has not been run yet.';
    }
    if (OfferWords.code(e) == 'EMAILS_NOT_READY') {
      return fr ? 'La mise à jour 057 de la base de données n’a pas encore été faite.' : 'The database update for these emails (057) has not been run yet.';
    }
    if (e is ApiException && e.statusCode == 404) {
      return fr
          ? 'Le bon de bienvenue n’est pas encore disponible sur ce serveur. Mettez le serveur à jour, puis réessayez.'
          : 'The welcome voucher is not on this server yet. Update the server, then try again.';
    }
    return apiErrorText(context, e);
  }

  Future<void> _save() async {
    if (_busy != null) return;
    final fr = context.isFrench;
    final draft = _draft();
    final problem = _check(draft, fr);
    if (problem != null) {
      setState(() => _problem = problem);
      return;
    }
    final wasOn = _saved['on'] == true;
    final turningOn = _on && !wasOn;
    if (_on || wasOn) {
      final running = J.i(_stats['running']);
      final kept = running == 0
          ? ''
          : fr
              ? (running == 1 ? ', et la personne qui a déjà un bon garde celui qu’elle a vu' : ', et les $running personnes qui ont déjà un bon gardent celui qu’elles ont vu')
              : (running == 1 ? ', and the 1 person who already has a voucher keeps the one they were shown' : ', and the $running people who already have a voucher keep the one they were shown');
      final ok = await confirmAdmin(
        context,
        title: !_on
            ? (fr ? 'Arrêter le bon de bienvenue des nouveaux comptes ?' : 'Stop the welcome voucher for new accounts?')
            : turningOn
                ? (fr ? 'Donner ce bon à chaque nouveau compte ?' : 'Give this voucher to every new account?')
                : (fr ? 'Enregistrer le nouveau bon de bienvenue ?' : 'Save the new welcome voucher?'),
        message: !_on
            ? (fr
                ? 'Les nouveaux comptes ne recevront pas de bon. Les bons déjà donnés restent utilisables jusqu’à leur date.'
                : 'New accounts will receive no voucher. The vouchers already given can still be used until their date.')
            : '${_sentence(draft, fr)}\n\n${fr ? 'Chaque nouveau compte le reçoit dès sa création : il s’affiche dans une fenêtre, puis en haut des pages de l’apprenant jusqu’à la fin. Les comptes qui existent aujourd’hui ne reçoivent rien$kept.' : 'It is given by itself when the account is created, and shown in a window, then at the top of the learner’s pages until it ends. Accounts that exist today receive nothing$kept.'}',
        confirmLabel: !_on ? (fr ? 'Arrêter le bon' : 'Stop the voucher') : (turningOn ? (fr ? 'Activer' : 'Turn on') : (fr ? 'Enregistrer' : 'Save')),
        danger: false,
      );
      if (!ok || !mounted) return;
    }
    setState(() {
      _busy = 'save';
      _problem = null;
    });
    try {
      // The six fields of the voucher alone: the server leaves the email switches as they are.
      final res = await ref.read(apiClientProvider).put('/admin/offers/welcome', data: draft);
      if (!mounted) return;
      final emails = !_emailsDirty;
      setState(() => _keep(J.map(res.data), emails: emails));
      widget.onChanged?.call(_saved['on'] == true);
      adminToast(
        context,
        _on
            ? (turningOn
                ? (fr ? 'Le bon de bienvenue est activé pour les nouveaux comptes' : 'The welcome voucher is on for new accounts')
                : (fr ? 'Bon de bienvenue enregistré' : 'Welcome voucher saved'))
            : (fr ? 'Pas de bon de bienvenue pour les nouveaux comptes' : 'The welcome voucher is off for new accounts'),
      );
    } catch (e) {
      if (mounted) setState(() => _problem = _errorText(e));
    } finally {
      if (mounted) setState(() => _busy = null);
    }
  }

  void _cancel() => setState(() {
        _keep(_data!, emails: false);
        _problem = null;
      });

  void _cancelEmails() => setState(() {
        _keep(_data!, form: false);
        _emailProblem = null;
      });

  /// Saves the three email switches, with the voucher as it is saved. Turning one on asks
  /// first: real people receive the first ones within minutes.
  Future<void> _saveEmails() async {
    if (_busy != null) return;
    final fr = context.isFrench;
    final saved = _savedEmails;
    final turnedOn = [
      for (final e in WelcomeEmail.all)
        if (_emails[e.field] == true && saved[e.field] != true) e,
    ];
    if (turnedOn.isNotEmpty) {
      final lines = [for (final e in turnedOn) '• ${e.title(fr)}${fr ? ' : ' : ': '}${e.starts(fr)}.'].join('\n');
      final ok = await confirmAdmin(
        context,
        title: turnedOn.length == 1
            ? (fr ? 'Activer l’e-mail « ${turnedOn.first.title(true)} » ?' : 'Turn on the “${turnedOn.first.title(false)}” email?')
            : (fr ? 'Activer ${turnedOn.length} e-mails ?' : 'Turn on ${turnedOn.length} emails?'),
        message: fr
            ? 'Les premiers partent dans les dix minutes, vers de vraies personnes :\n$lines\n\nChaque personne reçoit chaque e-mail une seule fois. Une personne qui a payé n’en reçoit aucun.'
            : 'The first ones leave within ten minutes, to real people:\n$lines\n\nEach person receives each email once. Nobody who has paid receives them.',
        confirmLabel: fr ? 'Activer' : 'Turn on',
        danger: false,
      );
      if (!ok || !mounted) return;
    }
    setState(() {
      _busy = 'emails';
      _emailProblem = null;
    });
    try {
      final body = <String, dynamic>{..._saved, for (final e in WelcomeEmail.all) e.field: _emails[e.field] == true};
      final res = await ref.read(apiClientProvider).put('/admin/offers/welcome', data: body);
      if (!mounted) return;
      final form = !_dirty;
      setState(() => _keep(J.map(res.data), form: form));
      widget.onChanged?.call(_saved['on'] == true);
      adminToast(context, fr ? 'E-mails enregistrés' : 'Emails saved');
    } catch (e) {
      if (mounted) setState(() => _emailProblem = _errorText(e));
    } finally {
      if (mounted) setState(() => _busy = null);
    }
  }

  Future<void> _endGiven() async {
    if (_busy != null) return;
    final fr = context.isFrench;
    final running = J.i(_stats['running']);
    final stillOn = _saved['on'] == true;
    final ok = await confirmAdmin(
      context,
      title: fr
          ? 'Mettre fin à ${OfferWords.count(running, 'bon déjà donné', 'bons déjà donnés')} ?'
          : 'End ${OfferWords.count(running, 'voucher', 'vouchers')} already given?',
      message: fr
          ? '${running == 1 ? 'Cette personne ne verra plus l’offre et ne pourra plus payer avec.' : 'Ces personnes ne verront plus l’offre et ne pourront plus payer avec.'} Cette action est définitive.${stillOn ? ' Les prochains nouveaux comptes recevront quand même un bon, car l’offre est activée.' : ''}'
          : '${running == 1 ? 'This person' : 'These people'} will no longer see the offer and cannot pay with it. This cannot be undone.${stillOn ? ' The next new accounts still receive a voucher, because the offer is on.' : ''}',
      confirmLabel: fr ? 'Y mettre fin' : 'End them',
    );
    if (!ok || !mounted) return;
    setState(() => _busy = 'end');
    try {
      final res = await ref.read(apiClientProvider).post('/admin/offers/welcome/end', data: <String, dynamic>{});
      if (!mounted) return;
      final answer = J.map(res.data);
      // Settings being changed stay as they are: only the figures follow.
      final form = !_dirty, emails = !_emailsDirty;
      setState(() => _keep(answer, form: form, emails: emails));
      widget.onChanged?.call(_saved['on'] == true);
      final ended = J.i(answer['ended']);
      adminToast(context, fr ? OfferWords.count(ended, 'bon terminé', 'bons terminés') : '${OfferWords.count(ended, 'voucher', 'vouchers')} ended');
    } catch (e) {
      if (mounted) adminToast(context, _errorText(e), error: true);
    } finally {
      if (mounted) setState(() => _busy = null);
    }
  }

  Future<void> _pickUntil() async {
    final first = _today, last = _furthest;
    var start = (_until == null ? null : DateTime.tryParse(_until!)) ?? DateTime(first.year, first.month, first.day + 30);
    if (start.isBefore(first)) start = first;
    if (start.isAfter(last)) start = last;
    final picked = await showDatePicker(context: context, initialDate: start, firstDate: first, lastDate: last);
    if (picked == null || !mounted) return;
    setState(() {
      _until = WelcomeWords.day(picked);
      _problem = null;
    });
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final data = _data;
    if (data == null) {
      return Padding(
        padding: const EdgeInsets.only(top: 24),
        child: _error != null ? AdminError(message: _error!, onRetry: _load) : const AdminLoading(),
      );
    }
    return LayoutBuilder(
      builder: (context, c) {
        // A tablet has room for the figures beside the settings.
        final wide = c.maxWidth >= 860;
        // The emails card comes under the settings, where the server knows these emails.
        final settings = _mail == null
            ? _settingsCard(fr)
            : Column(
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [_settingsCard(fr), const SizedBox(height: 12), _emailsCard(fr)],
              );
        final side = [
          _figuresCard(fr, columns: wide ? 2 : 4),
          if (_ready) ...[const SizedBox(height: 12), _givenCard(fr)],
        ];
        return Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            if (!_ready)
              Padding(
                padding: const EdgeInsets.only(bottom: 12),
                child: Text(
                  fr
                      ? 'La mise à jour 056 de la base de données n’a pas encore été faite. Les réglages pourront être enregistrés après.'
                      : 'The database update for the welcome voucher (056) has not been run yet. The settings can be saved after it.',
                  style: AppTypography.bodySmall.copyWith(color: AppColors.bad, height: 1.45),
                ),
              ),
            if (wide)
              Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Expanded(flex: 3, child: settings),
                  const SizedBox(width: 16),
                  Expanded(flex: 2, child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: side)),
                ],
              )
            else ...[
              settings,
              const SizedBox(height: 12),
              ...side,
            ],
          ],
        );
      },
    );
  }

  Widget _settingsCard(bool fr) {
    final muted = AppTypography.caption.copyWith(color: AppColors.textMuted, height: 1.45);
    final strong = AppTypography.bodySmall.copyWith(color: AppColors.ink, fontWeight: FontWeight.w700);
    final draft = _draft();
    final problem = _check(draft, fr);
    final savedOn = _saved['on'] == true;
    final examples = _on && problem == null ? _examples(draft, fr) : const <String>[];
    final min = _limit('percent_min', 1), max = _limit('percent_max', 95), maxDays = _limit('days', 60);
    return AdminCard(
      // The boxes to tick and the date show their touch on the card.
      child: Material(
        type: MaterialType.transparency,
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Expanded(
                  child: Text(
                    fr ? 'Bon de bienvenue des nouveaux comptes' : 'Welcome voucher for new accounts',
                    style: AppTypography.titleSmall.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink),
                  ),
                ),
                const SizedBox(width: 10),
                Padding(
                  padding: const EdgeInsets.only(top: 2),
                  child: StateDot(savedOn ? (fr ? 'Activé' : 'On') : (fr ? 'Désactivé' : 'Off'), key: const Key('welcome-state'), color: savedOn ? AppColors.good : AppColors.textSubtle),
                ),
              ],
            ),
            const SizedBox(height: 4),
            Text(
              fr
                  ? 'Une réduction sur une première formule, donnée automatiquement à l’inscription (par e-mail ou avec Google). L’apprenant la voit dans une fenêtre, puis en haut de ses pages jusqu’à la fin.'
                  : 'A discount on a first plan, given by itself at sign-up (by email or with Google). The learner sees it in a window, then at the top of their pages until it ends.',
              style: muted,
            ),
            const Padding(padding: EdgeInsets.symmetric(vertical: 14), child: Divider(height: 1, color: AppColors.borderSoft)),
            _switchRow(
              key: const Key('welcome-on'),
              title: fr ? 'Donner un bon de bienvenue à l’inscription' : 'Give a welcome voucher at sign-up',
              text: _on ? (fr ? 'Chaque nouveau compte le reçoit.' : 'Every new account receives it.') : (fr ? 'Les nouveaux comptes ne reçoivent pas de bon.' : 'New accounts receive no voucher.'),
              value: _on,
              onChanged: _ready ? (v) => _set(() => _on = v) : null,
            ),
            const SizedBox(height: 14),
            _field('welcome-percent', fr ? 'Réduction en % ($min à $max)' : 'Discount in % ($min to $max)', _percent),
            _hint(fr ? 'Retirée du prix de la formule, pour un seul paiement.' : 'Taken off the plan’s price, on one payment.', muted),
            Text(fr ? 'Formules' : 'Plans', style: strong),
            for (final t in WelcomeWords.tiers)
              CheckboxListTile(
                key: Key('welcome-plan-$t'),
                dense: true,
                contentPadding: EdgeInsets.zero,
                controlAffinity: ListTileControlAffinity.leading,
                activeColor: AppColors.adminAccent,
                value: _tiers.contains(t),
                title: Text(WelcomeWords.plan(t), style: AppTypography.bodySmall.copyWith(color: AppColors.ink)),
                onChanged: (on) => _set(() => on == true ? _tiers.add(t) : _tiers.remove(t)),
              ),
            _hint(
              fr
                  ? 'Les formules pour lesquelles le bon peut servir. Une formule qui se renouvelle seule n’accepte pas de bon.'
                  : 'The plans the voucher can be used on. A plan that renews by itself takes no voucher.',
              muted,
            ),
            _field('welcome-days', fr ? 'Valable pendant (1 à $maxDays jours)' : 'Valid for (1 to $maxDays days)', _days),
            _hint(fr ? 'Comptés à partir de l’heure de l’inscription.' : 'Counted from the hour of the sign-up.', muted),
            _untilField(fr),
            _hint(
              _until == null
                  ? (fr ? 'Sans fin : chaque nouveau compte le reçoit tant que vous ne le désactivez pas.' : 'No end: every new account receives it until you turn it off.')
                  : (fr
                      ? 'Après le ${WelcomeWords.longDay(_until!, true)}, les nouveaux comptes ne le reçoivent plus, et aucun bon ne dure au-delà de ce jour.'
                      : 'New accounts stop receiving it after ${WelcomeWords.longDay(_until!, false)}, and no voucher lasts beyond that day.'),
              muted,
            ),
            _switchRow(
              key: const Key('welcome-last-day'),
              title: fr ? 'Rappel le dernier jour' : 'Reminder on the last day',
              text: _lastDay
                  ? (fr ? 'Une deuxième fenêtre quand il reste un jour, pour ceux qui ne l’ont pas utilisé.' : 'A second window when one day is left, for those who have not used it.')
                  : (fr ? 'Pas de deuxième fenêtre : la ligne en haut de leurs pages reste jusqu’à la fin.' : 'No second window: the line at the top of their pages stays until the end.'),
              value: _lastDay,
              onChanged: (v) => _set(() => _lastDay = v),
            ),
            const Padding(padding: EdgeInsets.symmetric(vertical: 14), child: Divider(height: 1, color: AppColors.borderSoft)),
            Text(fr ? 'Ce que reçoit un nouveau compte' : 'What a new account receives', style: strong),
            const SizedBox(height: 2),
            Text(
              !_on ? (fr ? 'Rien, tant que le bon de bienvenue est désactivé.' : 'Nothing, while the welcome voucher is off.') : problem ?? _sentence(draft, fr),
              key: const Key('welcome-receives'),
              style: AppTypography.bodySmall.copyWith(color: AppColors.text, height: 1.45),
            ),
            if (examples.isNotEmpty) ...[
              const SizedBox(height: 6),
              Text(
                fr
                    ? 'Par exemple : ${examples.join(' · ')}. L’apprenant choisit la formule et sa durée, et voit le prix avant et après.'
                    : 'For example: ${examples.join(' · ')}. The learner chooses the plan and its duration, and sees the price before and after.',
                style: muted,
              ),
            ],
            const SizedBox(height: 6),
            Text(
              fr
                  ? 'Un seul bon par personne, utilisable une fois : la même adresse e-mail n’en reçoit jamais un deuxième, et personne d’autre ne peut l’utiliser. Les comptes qui existent aujourd’hui ne reçoivent rien.'
                  : 'One voucher per person, used once: the same email inbox never receives a second one, and nobody else can use it. Accounts that exist today receive nothing.',
              style: muted,
            ),
            _saveLine(fr, part: 'welcome', problem: _problem, dirty: _dirty, canSave: _ready, busy: _busy == 'save', onSave: _save, onCancel: _cancel),
          ],
        ),
      ),
    );
  }

  /// The three emails that go with the voucher: one switch each, and their own Save.
  Widget _emailsCard(bool fr) {
    final muted = AppTypography.caption.copyWith(color: AppColors.textMuted, height: 1.45);
    final mail = _mail ?? const <String, dynamic>{};
    final sent = J.map(mail['sent']);
    final cap = J.i(mail['daily_cap']);
    final limit = cap > 0
        ? (fr ? ' Au maximum ${AdminFmt.number(context, cap)} e-mails par jour, les trois confondus.' : ' At most ${AdminFmt.number(context, cap)} leave per day, the three together.')
        : '';
    return AdminCard(
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Text(fr ? 'E-mails' : 'Emails', style: AppTypography.titleSmall.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink)),
          const SizedBox(height: 4),
          Text(
            fr
                ? 'Envoyés automatiquement, en anglais, une seule fois par personne, avec un bouton vers la page Abonnement. Ils ne sont jamais envoyés à une personne qui a payé, qui s’est désabonnée ou qui a désactivé les e-mails d’apprentissage.$limit'
                : 'Sent by themselves, in English, once per person, with a button to the Subscription page. Nobody who has paid receives them, nor a learner who unsubscribed or turned the learning emails off.$limit',
            style: muted,
          ),
          if (_ready && !_mailReady) ...[
            const SizedBox(height: 8),
            Text(
              fr
                  ? 'La mise à jour 057 de la base de données n’a pas encore été faite. Les trois e-mails pourront être activés après.'
                  : 'The database update for the emails (057) has not been run yet. The three emails can be turned on after it.',
              key: const Key('welcome-emails-notice'),
              style: AppTypography.bodySmall.copyWith(color: AppColors.bad, height: 1.45),
            ),
          ],
          const Padding(padding: EdgeInsets.symmetric(vertical: 14), child: Divider(height: 1, color: AppColors.borderSoft)),
          for (final (i, e) in WelcomeEmail.all.indexed) ...[
            if (i > 0) const SizedBox(height: 14),
            _switchRow(
              key: Key('welcome-email-${e.kind}'),
              title: e.title(fr),
              text: '${e.text(fr)}${J.i(sent[e.kind]) > 0 ? (fr ? ' ${OfferWords.count(J.i(sent[e.kind]), 'e-mail', 'e-mails')} ces 30 derniers jours.' : ' ${OfferWords.count(J.i(sent[e.kind]), 'email', 'emails')} in the last 30 days.') : ''}',
              value: _emails[e.field] == true,
              // Before its update an email can only be turned off.
              onChanged: _ready && (_mailReady || _emails[e.field] == true)
                  ? (v) => setState(() {
                        _emails[e.field] = v;
                        _emailProblem = null;
                      })
                  : null,
            ),
          ],
          _saveLine(fr, part: 'welcome-emails', problem: _emailProblem, dirty: _emailsDirty, canSave: _ready && _mailReady, busy: _busy == 'emails', onSave: _saveEmails, onCancel: _cancelEmails),
        ],
      ),
    );
  }

  Widget _figuresCard(bool fr, {required int columns}) {
    final s = _stats;
    final given = J.i(s['given']), used = J.i(s['used']);
    final share = given > 0 && used > 0 ? ' (${(used / given * 100).round()}${fr ? ' %' : '%'})' : '';
    final discount = OfferWords.money(J.n(s['discount_total']));
    return AdminCard(
      child: AdminGrid(
        minTileWidth: 130,
        maxColumns: columns,
        spacing: 12,
        children: [
          _figure(AdminFmt.number(context, J.i(s['running'])), fr ? 'En cours' : 'Running now'),
          _figure(AdminFmt.number(context, given), fr ? 'Donnés au total' : 'Given in total'),
          _figure(AdminFmt.number(context, used), '${fr ? 'Utilisés pour un paiement' : 'Used on a payment'}$share'),
          _figure(OfferWords.money(J.n(s['paid_total'])), fr ? 'Payé avec ces bons · $discount de réduction' : 'Paid with it · $discount of discount'),
        ],
      ),
    );
  }

  /// The vouchers people already hold: the settings no longer change them, they can only be ended.
  Widget _givenCard(bool fr) {
    final running = J.i(_stats['running']);
    return AdminCard(
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(fr ? 'Bons déjà donnés' : 'Vouchers already given', style: AppTypography.bodyMedium.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink)),
          const SizedBox(height: 2),
          Text(
            running > 0
                ? (fr
                    ? '${OfferWords.count(running, 'personne peut', 'personnes peuvent')} encore utiliser un bon de bienvenue. Modifier les réglages ne change pas le leur. N’y mettez fin que s’ils ont été donnés par erreur.'
                    : '${OfferWords.count(running, 'person can', 'people can')} still use a welcome voucher. Changing the settings does not change theirs. End them only if they were given by mistake.')
                : (fr ? 'Personne n’a de bon de bienvenue encore utilisable.' : 'Nobody holds a welcome voucher that can still be used.'),
            style: AppTypography.caption.copyWith(color: AppColors.textMuted, height: 1.4),
          ),
          const SizedBox(height: 12),
          AdminButton(
            fr ? 'Mettre fin aux bons donnés' : 'End the vouchers given',
            key: const Key('welcome-end'),
            primary: false,
            danger: true,
            busy: _busy == 'end',
            onPressed: running > 0 && _busy == null ? _endGiven : null,
          ),
        ],
      ),
    );
  }

  /// A change in the form: what the server refused no longer applies.
  void _set(VoidCallback change) => setState(() {
        change();
        _problem = null;
      });

  String _changed(bool fr) {
    final day = J.date(_data?['updated_at']);
    if (day == null) return fr ? 'Jamais modifié' : 'Never changed';
    final who = J.s(_data?['updated_by']);
    return fr
        ? 'Dernière modification le ${AdminFmt.day(context, day)}${who.isEmpty ? '' : ' par $who'}'
        : 'Last changed ${AdminFmt.day(context, day)}${who.isEmpty ? '' : ' by $who'}';
  }

  /// A whole number to type.
  Widget _field(String key, String label, TextEditingController c) => TextFormField(
        key: Key(key),
        controller: c,
        keyboardType: TextInputType.number,
        style: AppTypography.bodyMedium,
        decoration: adminInputDecoration(label),
        onChanged: (_) => _set(() {}),
      );

  /// The few words under a field, and the room before the next one.
  Widget _hint(String text, TextStyle style) => Padding(
        padding: const EdgeInsets.only(top: 6, bottom: 14),
        child: Text(text, style: style),
      );

  /// The last day of the whole offer, chosen with the system picker, or none.
  Widget _untilField(bool fr) => InkWell(
        key: const Key('welcome-until'),
        borderRadius: BorderRadius.circular(10),
        onTap: _pickUntil,
        child: InputDecorator(
          decoration: adminInputDecoration(fr ? 'Dernier jour de l’offre' : 'Last day of the offer').copyWith(
            suffixIcon: _until == null
                ? const Icon(Icons.event_outlined, color: AppColors.textMuted)
                : IconButton(
                    key: const Key('welcome-until-clear'),
                    tooltip: fr ? 'Retirer la date' : 'Remove the date',
                    icon: const Icon(Icons.close, size: 18, color: AppColors.textMuted),
                    onPressed: () => _set(() => _until = null),
                  ),
          ),
          child: Text(
            _until == null ? (fr ? 'Sans date de fin' : 'No end date') : AdminFmt.day(context, DateTime.tryParse(_until!)),
            style: AppTypography.bodyMedium.copyWith(color: _until == null ? AppColors.textMuted : AppColors.ink),
          ),
        ),
      );

  Widget _switchRow({required Key key, required String title, required String text, required bool value, required ValueChanged<bool>? onChanged}) => Row(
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
          Switch.adaptive(key: key, value: value, onChanged: onChanged, activeTrackColor: AppColors.adminAccent),
        ],
      );

  /// What stops the save, or whether something waits to be saved; then Cancel and Save.
  /// One line for each card: `part` starts its keys (welcome-save, welcome-emails-save…).
  Widget _saveLine(
    bool fr, {
    required String part,
    required String? problem,
    required bool dirty,
    required bool canSave,
    required bool busy,
    required VoidCallback onSave,
    required VoidCallback onCancel,
  }) {
    final text = Text(
      problem ?? (dirty ? (fr ? 'Modifications non enregistrées' : 'Changes not saved yet') : _changed(fr)),
      key: Key('$part-status'),
      style: AppTypography.caption.copyWith(color: problem == null ? AppColors.textMuted : AppColors.bad, height: 1.4),
    );
    final buttons = Row(
      mainAxisSize: MainAxisSize.min,
      children: [
        if (dirty) ...[
          AdminButton(fr ? 'Annuler' : 'Cancel', key: Key('$part-cancel'), primary: false, onPressed: _busy == null ? onCancel : null),
          const SizedBox(width: 10),
        ],
        AdminButton(fr ? 'Enregistrer' : 'Save', key: Key('$part-save'), busy: busy, onPressed: canSave && dirty && _busy == null ? onSave : null),
      ],
    );
    return Padding(
      padding: const EdgeInsets.only(top: 14),
      child: LayoutBuilder(
        // On a phone the two buttons go under the line, which then keeps the whole width.
        builder: (context, c) => c.maxWidth < 420
            ? Column(
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [text, const SizedBox(height: 10), Align(alignment: Alignment.centerRight, child: buttons)],
              )
            : Row(children: [Expanded(child: text), const SizedBox(width: 10), buttons]),
      ),
    );
  }

  Widget _figure(String value, String label) => Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            value,
            style: AppTypography.titleMedium.copyWith(fontWeight: FontWeight.w800, color: AppColors.ink, fontFeatures: const [FontFeature.tabularFigures()]),
          ),
          Text(label, style: AppTypography.caption.copyWith(color: AppColors.textMuted)),
        ],
      );
}
