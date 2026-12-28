import 'package:dio/dio.dart';
import 'package:flutter/material.dart';
import 'package:flutter_localizations/flutter_localizations.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:intl/date_symbol_data_local.dart';
import 'package:mobile/core/api/api_client.dart';
import 'package:mobile/core/auth/token_storage.dart';
import 'package:mobile/features/admin/common/admin_kit.dart';
import 'package:mobile/features/admin/online_courses/offers/offers_model.dart';
import 'package:mobile/features/admin/online_courses/offers/offers_screen.dart';

class _NoSession extends TokenStorage {
  @override
  Future<String?> getToken() async => null;
  @override
  Future<String?> getUserJson() async => null;
  @override
  Future<void> clearSession() async {}
}

/// The list a side panel scrolls (its rows are built as they come into view).
Finder _panelList() => find.descendant(of: find.byType(AdminPanel), matching: find.byType(Scrollable)).first;

/// Answers like backend/routes/adminOffers.js, without a network.
class _FakeOffersApi extends ApiClient {
  _FakeOffersApi() : super(customBaseUrl: 'http://test.invalid/api');

  final sent = <String, dynamic>{};
  final patched = <String, dynamic>{};
  bool withSeries = true;
  bool withOccasions = true;
  // Voucher groups (database update 059), and how many learners the stand-in counts in any group.
  bool withGroups = true;
  int groupTotal = 3;
  // Welcome vouchers still running: among all learners (the summary), and among the members of any group.
  int welcomeRunning = 0;
  int groupWelcome = 0;
  // Who the stand-in says was left out when a voucher is made.
  Map<String, dynamic>? leftOut;
  // The people of voucher 1: one who paid, one who unsubscribed, then as many more as a test asks for.
  int peopleExtra = 0;
  // What the panel asked the people list for, in order.
  final peopleAsked = <Map<String, dynamic>>[];

  List<Map<String, dynamic>> get _voucherPeople => [
        {'id': 11, 'name': 'Olivera Diallo', 'email': 'olivera@example.com', 'role': 'learner', 'added_at': '2026-12-01T00:00:00Z', 'emailed_at': '2026-12-01T00:01:00Z', 'used': 1},
        // Came in through a group and unsubscribed from our emails: on the list, not written to.
        {'id': 12, 'name': 'Kemi Lawson', 'email': 'kemi@example.com', 'role': 'learner', 'added_at': '2026-12-01T00:00:00Z', 'emailed_at': null, 'used': 0, 'by_group': true, 'no_email': true, 'no_email_why': 'unsubscribed'},
        for (var i = 1; i <= peopleExtra; i++)
          {'id': 100 + i, 'name': 'Person ${i.toString().padLeft(2, '0')}', 'email': 'person$i@example.com', 'role': 'learner', 'added_at': '2026-12-01T00:00:00Z', 'emailed_at': '2026-12-02T00:00:00Z', 'used': 0, 'by_group': true},
      ];

  /// The people of voucher 1, a page at a time, as the server answers (filter, search, pages).
  Map<String, dynamic> _peoplePage(Map<String, dynamic> ask) {
    bool keep(Map<String, dynamic> p) => switch (ask['status']) {
          'emailed' => p['emailed_at'] != null,
          'no_email' => p['emailed_at'] == null && p['no_email'] == true,
          'waiting' => p['emailed_at'] == null && p['no_email'] != true,
          'used' => (p['used'] as int) > 0,
          _ => true,
        };
    final all = _voucherPeople;
    final q = '${ask['q'] ?? ''}'.toLowerCase();
    final found = all.where(keep).where((p) => q.isEmpty || '${p['name']} ${p['email']}'.toLowerCase().contains(q)).toList();
    final size = (ask['size'] as int?) ?? 10;
    final page = (ask['page'] as int?) ?? 1;
    return {
      'counts': {'all': all.length, 'emailed': all.length - 1, 'no_email': 1, 'waiting': 0, 'used': 1},
      'filter': ask['status'] ?? 'all',
      'q': q,
      'total': found.length,
      'page': page,
      'size': size,
      'people': found.skip((page - 1) * size).take(size).toList(),
    };
  }

  static final _occasions = [
    {'key': 'christmas', 'name': 'Christmas', 'date': '2026-12-25', 'around': false, 'custom': false, 'greeting': 'Merry Christmas', 'picture': 'christmas'},
    {'key': 'new_year', 'name': 'New Year', 'date': '2027-01-01', 'around': false, 'custom': false, 'greeting': 'Happy New Year', 'picture': 'new-year'},
    {'key': 'eid_al_fitr', 'name': 'Eid al-Fitr', 'date': '2027-03-09', 'around': true, 'custom': false, 'greeting': 'Eid Mubarak', 'picture': 'eid'},
    {'key': 'custom', 'name': 'Another occasion', 'date': null, 'around': false, 'custom': true, 'greeting': null, 'picture': 'celebration'},
  ];

  static final _plans = [
    {'code': 'premium-monthly', 'name': {'en': 'Premium — Monthly', 'fr': 'Premium — Mensuel'}, 'tier': 'premium', 'amount': 2900, 'currency': 'USD', 'recurring': false, 'active': true},
    {'code': 'exam-monthly', 'name': {'en': 'Exam Simulator — Monthly', 'fr': 'Simulateur — Mensuel'}, 'tier': 'exam', 'amount': 1900, 'currency': 'USD', 'recurring': false, 'active': true},
    {'code': 'premium-auto', 'name': {'en': 'Premium — Auto', 'fr': 'Premium — Auto'}, 'tier': 'premium', 'amount': 2500, 'currency': 'USD', 'recurring': true, 'active': true},
  ];

  static Map<String, dynamic> _voucher(int id, String code, String state, {String audience = 'everyone'}) => {
        'id': id,
        'code': code,
        'name': 'End of year offer',
        'message': 'Enjoy!',
        'discount_type': 'percent',
        'percent_off': 20,
        'amount_off': null,
        'plan_codes': ['premium-monthly'],
        'audience': audience,
        'max_uses': 50,
        'per_person': 1,
        'starts_at': '2026-12-01T00:00:00Z',
        'ends_at': '2027-01-10T23:59:00Z',
        'status': state == 'paused' ? 'paused' : 'active',
        'state': state,
        'created_at': '2026-12-01T00:00:00Z',
        'created_by_name': 'Yao Maxime',
        'used': 3,
        'held': 0,
        'people': audience == 'people' ? 1 : 0,
        'emailed': audience == 'people' ? 1 : 0,
        'discount_total': 1740,
        'over_limit': 0,
        'polar': {'state': 'ready', 'error': null, 'synced_at': '2026-12-01T00:00:00Z'},
      };

  static final _gift = {
    'id': 4,
    'name': 'A gift for the holidays',
    'message': '',
    'occasion': 'christmas',
    'occasion_greeting': null,
    'days': 3,
    'audience': 'free',
    'free_plan': 'premium',
    'premium_scope': 'both',
    'plan_days': true,
    'ce_series': 5,
    'co_series': 999,
    'ee_credits': 2,
    'eo_credits': 2,
    'send_email': true,
    'status': 'done',
    'people_count': 12,
    'granted': 10,
    'extended': 0,
    'skipped': 2,
    'pending': 0,
    'emailed': 10,
    'created_at': '2026-12-15T09:00:00Z',
    'finished_at': '2026-12-15T09:01:00Z',
    'created_by_name': 'Yao Maxime',
  };

  Response<T> _ok<T>(String path, dynamic data) => Response<T>(requestOptions: RequestOptions(path: path), statusCode: 200, data: data as T);

  @override
  Future<Response<T>> get<T>(String path, {Map<String, dynamic>? queryParameters, Options? options}) async {
    if (path == '/admin/offers/vouchers/1/people') {
      peopleAsked.add(queryParameters ?? const {});
      return _ok<T>(path, _peoplePage(queryParameters ?? const {}));
    }
    switch (path) {
      case '/admin/offers/summary':
        return _ok<T>(path, {'active_vouchers': 1, 'uses': 3, 'discount_total': 1740, 'gifted_people': 10, 'gifts_sending': 0, 'polar': {'mode': 'test'}, 'plans': _plans, if (withGroups) 'groups': true, if (welcomeRunning > 0) 'welcome_running': welcomeRunning, if (withOccasions) 'occasions': _occasions else 'occasions': null, if (withSeries) 'series': {'ce': {'free': 2, 'more': 38}, 'co': {'free': 2, 'more': 0}}});
      case '/admin/offers/vouchers':
        return _ok<T>(path, {
          'vouchers': [_voucher(1, 'K7QP-M2XD', 'active', audience: 'people'), _voucher(2, 'SUMMER25', 'ended')],
        });
      case '/admin/offers/gifts':
        return _ok<T>(path, {'gifts': [_gift]});
      case '/admin/offers/vouchers/1':
        return _ok<T>(path, {
          ..._voucher(1, 'K7QP-M2XD', 'active', audience: 'people'),
          'people': _voucherPeople.length,
          'emailed': _voucherPeople.length - 1,
          'no_email': 1,
          'recipients': _voucherPeople,
          'uses': [
            {'id': 1, 'user_id': 11, 'name': 'Olivera Diallo', 'email': 'olivera@example.com', 'offer': 'premium-monthly', 'provider': 'polar', 'amount_before': 2900, 'discount': 580, 'amount_after': 2320, 'status': 'used', 'over_limit': false, 'created_at': '2026-12-02T00:00:00Z', 'used_at': '2026-12-02T00:05:00Z'},
          ],
        });
      case '/admin/offers/gifts/4':
        return _ok<T>(path, {
          ..._gift,
          'people': [
            {'id': 11, 'name': 'Olivera Diallo', 'email': 'olivera@example.com', 'outcome': 'granted', 'tiers': ['premium'], 'ends_before': null, 'ends_after': '2026-12-18T09:00:00Z', 'ee_credits': 2, 'eo_credits': 2, 'reason': null, 'handled_at': '2026-12-15T09:00:30Z', 'emailed_at': '2026-12-15T09:00:31Z'},
            {'id': 12, 'name': 'Tahera Bashar', 'email': 'tahera@example.com', 'outcome': 'skipped', 'tiers': [], 'ends_before': null, 'ends_after': null, 'ee_credits': 0, 'eo_credits': 0, 'reason': 'company', 'handled_at': null, 'emailed_at': null},
            {'id': 13, 'name': 'Kofi Mensah', 'email': 'kofi@example.com', 'outcome': 'extended', 'tiers': ['standard'], 'ends_before': null, 'ends_after': '2027-02-03T09:00:00Z', 'ee_credits': 0, 'eo_credits': 0, 'reason': null, 'handled_at': '2026-12-15T09:00:30Z', 'emailed_at': null, 'series': {'ce': 5, 'co': 999, 'until': '2026-12-18T09:00:00Z', 'open': true, 'ended_at': null}},
          ],
        });
    }
    return _ok<T>(path, <String, dynamic>{});
  }

  @override
  Future<Response<T>> post<T>(String path, {dynamic data, Map<String, dynamic>? queryParameters, Options? options, ProgressCallback? onSendProgress}) async {
    sent[path] = data;
    if (path == '/admin/offers/vouchers') return _ok<T>(path, {..._voucher(9, 'NEWYEAR25', 'active'), 'recipients': [], 'uses': [], if (leftOut != null) 'left_out': leftOut});
    if (path == '/admin/offers/groups/preview') {
      // The members whose welcome voucher is still running are left out, unless asked otherwise.
      final skip = (data as Map)['skip_welcome'] != false;
      final receive = skip ? groupTotal - groupWelcome : groupTotal;
      return _ok<T>(path, {
        'group': data['group'],
        'total': groupTotal,
        'over_limit': false,
        'limit': 5000,
        'by_plan': {'free': groupTotal == 0 ? 0 : groupTotal - 1, 'trial': groupTotal == 0 ? 0 : 1, 'standard': 0, 'exam': 0, 'premium': 0},
        'welcome': groupWelcome,
        'skip_welcome': skip,
        'receive': receive,
        'emailable': receive == 0 ? 0 : receive - 1,
        'names': receive == 0 ? <String>[] : ['Olivera Diallo', 'Tahera Bashar', 'Kofi Mensah'],
      });
    }
    if (path == '/admin/offers/gifts/preview') {
      return _ok<T>(path, {
        'counts': {'total': 3, 'granted': 2, 'extended': 0, 'skipped': 1, 'series': 2, 'only_series': 2, 'by_plan': {'free': 2, 'standard': 0, 'exam': 0, 'premium': 1}, 'skipped_by': {'has_series': 1}},
        'people': <dynamic>[],
      });
    }
    if (path == '/admin/offers/email-preview') {
      return _ok<T>(path, {
        'emails': [
          for (final k in const ['free', 'premium']) {'key': k, 'subject': 'Happy New Year: 3 days, on us ($k)', 'html': '<p>x</p>', 'text': 'Hi Marie,\n\nHappy New Year!'},
        ],
      });
    }
    if (path.endsWith('/end-series')) return _ok<T>(path, {..._gift, 'people': <dynamic>[]});
    return _ok<T>(path, {'ok': true});
  }

  @override
  Future<Response<T>> patch<T>(String path, {dynamic data, Map<String, dynamic>? queryParameters, Options? options}) async {
    patched[path] = data;
    return _ok<T>(path, {..._voucher(1, 'K7QP-M2XD', 'paused', audience: 'people'), 'recipients': [], 'uses': []});
  }
}

Future<_FakeOffersApi> _show(WidgetTester tester, {Size size = const Size(360, 780), String lang = 'en', bool withSeries = true, bool withOccasions = true, bool withGroups = true, int welcomeRunning = 0, int groupTotal = 3, int groupWelcome = 0, int peopleExtra = 0}) async {
  tester.view.physicalSize = size;
  tester.view.devicePixelRatio = 1;
  addTearDown(tester.view.reset);
  final api = _FakeOffersApi()
    ..withSeries = withSeries
    ..withOccasions = withOccasions
    ..withGroups = withGroups
    ..welcomeRunning = welcomeRunning
    ..groupTotal = groupTotal
    ..groupWelcome = groupWelcome
    ..peopleExtra = peopleExtra;
  await tester.pumpWidget(
    ProviderScope(
      overrides: [
        apiClientProvider.overrideWithValue(api),
        tokenStorageProvider.overrideWithValue(_NoSession()),
      ],
      child: MaterialApp(
        locale: Locale(lang),
        supportedLocales: const [Locale('en'), Locale('fr')],
        localizationsDelegates: const [
          GlobalMaterialLocalizations.delegate,
          GlobalWidgetsLocalizations.delegate,
          GlobalCupertinoLocalizations.delegate,
        ],
        home: const Scaffold(body: SpecialOffersScreen()),
      ),
    ),
  );
  await tester.pumpAndSettle();
  return api;
}

void main() {
  setUpAll(() async {
    await initializeDateFormatting('en');
    await initializeDateFormatting('fr');
  });

  test('words: money in dollars, discounts, plans', () {
    expect(OfferWords.money(1740), r'$17.40');
    expect(OfferWords.discount({'discount_type': 'percent', 'percent_off': 20}, false), '20% off');
    expect(OfferWords.discount({'discount_type': 'fixed', 'amount_off': 500}, false), r'$5.00 off');
    expect(cleanOfferCode('k7qp m2xd!'), 'K7QPM2XD');
    expect(OfferWords.sellable(_FakeOffersApi._plans).length, 2);
    expect(OfferWords.series(5, 999, false), '5 reading series and every listening series');
    expect(OfferWords.series(1, 0, true), '1 série de compréhension écrite');
    expect(OfferWords.series(0, 0, true), '');
    expect(OfferWords.noEmail('unsubscribed', false), 'Not emailed: unsubscribed');
    expect(OfferWords.noEmail('bounced', false), 'Not emailed: address bounced');
    expect(OfferWords.noEmail('stopped', true), 'Pas d’e-mail : rappels désactivés');
    expect(OfferWords.noEmail('unconfirmed', true), 'Pas d’e-mail : adresse non confirmée');
    // A reason this version of the app does not know, or none at all (an older server).
    expect(OfferWords.noEmail('', false), 'Not emailed: stopped these emails');
    expect(OfferWords.noEmail('something-new', true), 'Pas d’e-mail : a arrêté ces e-mails');
  });

  testWidgets('the list fits a small phone and a tablet, in English and French', (tester) async {
    for (final size in const [Size(360, 780), Size(1200, 900)]) {
      for (final lang in const ['en', 'fr']) {
        await _show(tester, size: size, lang: lang);
        await tester.scrollUntilVisible(find.text('K7QP-M2XD'), 250, scrollable: find.byType(Scrollable).first);
        expect(find.text('K7QP-M2XD'), findsOneWidget);
        // Only the active vouchers by default: the ended one waits behind its filter.
        expect(find.text('SUMMER25'), findsNothing);
        expect(tester.takeException(), isNull);
      }
    }
  });

  testWidgets('a voucher opens with its people and payments, and can be paused', (tester) async {
    final api = await _show(tester, size: const Size(1200, 900));
    await tester.tap(find.text('K7QP-M2XD'));
    await tester.pumpAndSettle();
    expect(find.text('Paid with this code'), findsOneWidget);
    expect(find.text('Olivera Diallo'), findsWidgets);
    expect(find.text(r'$17.40'), findsWidgets);
    // A short list is shown at once. The address is on file; the line says why the email is not sent to it.
    await tester.scrollUntilVisible(find.text('2 of 2'), 200, scrollable: _panelList());
    expect(find.text('PEOPLE (2)'), findsOneWidget);
    expect(find.text('Hide the list'), findsOneWidget);
    expect(find.text('Kemi Lawson'), findsOneWidget);
    expect(find.text('kemi@example.com'), findsOneWidget);
    expect(find.text('Not emailed: unsubscribed'), findsOneWidget);
    expect(find.text('Gets no email'), findsNothing);
    expect(find.textContaining('Used 1×'), findsOneWidget);
    expect(find.text('2 of 2'), findsOneWidget);
    expect(find.byKey(const Key('people-more')), findsNothing);
    await tester.tap(find.text('Pause'));
    await tester.pumpAndSettle();
    expect(api.patched['/admin/offers/vouchers/1'], {'status': 'paused'});
    expect(tester.takeException(), isNull);
  });

  testWidgets('a new voucher is checked, confirmed, then sent with the server’s fields', (tester) async {
    final api = await _show(tester, size: const Size(1200, 900));
    await tester.tap(find.byKey(const Key('offers-new-voucher')));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Create voucher').last);
    await tester.pumpAndSettle();
    expect(find.text('Give the offer a name.'), findsOneWidget);
    expect(api.sent.containsKey('/admin/offers/vouchers'), isFalse);

    await tester.enterText(find.byKey(const Key('voucher-name')), 'New year');
    await tester.tap(find.text('Create voucher').last);
    await tester.pumpAndSettle();
    expect(find.text('Create this voucher?'), findsOneWidget);
    await tester.tap(find.widgetWithText(FilledButton, 'Create voucher').last);
    await tester.pumpAndSettle();
    final body = api.sent['/admin/offers/vouchers'] as Map;
    expect(body['name'], 'New year');
    expect(body['discount_type'], 'percent');
    expect(body['percent_off'], 20);
    expect(body['audience'], 'everyone');
    expect(body['plan_codes'], isNull);
    expect(body['per_person'], 1);
    expect(tester.takeException(), isNull);
  });

  testWidgets('gifts: the list, one gift person by person, and its series closed for one person', (tester) async {
    final api = await _show(tester, size: const Size(360, 780));
    await tester.scrollUntilVisible(find.text('Gifts'), 200, scrollable: find.byType(Scrollable).first);
    await tester.tap(find.text('Gifts'));
    await tester.pumpAndSettle();
    await tester.scrollUntilVisible(find.text('A gift for the holidays'), 200, scrollable: find.byType(Scrollable).first);
    await tester.tap(find.text('A gift for the holidays'));
    await tester.pumpAndSettle();
    expect(find.text('New access opened'), findsOneWidget);
    expect(find.text('5 reading series and every listening series'), findsOneWidget);
    // The people come below the figures, in the panel's own list.
    await tester.scrollUntilVisible(find.textContaining('Managed by a company'), 200, scrollable: find.byType(Scrollable).last);
    expect(find.textContaining('Managed by a company'), findsOneWidget);
    await tester.scrollUntilVisible(find.text('Kofi Mensah'), 200, scrollable: find.byType(Scrollable).last);
    await tester.pumpAndSettle();
    expect(find.textContaining('+3 days on the courses, until'), findsOneWidget);
    expect(find.textContaining('5 reading series and every listening series, until'), findsOneWidget);
    await tester.tap(find.widgetWithText(TextButton, 'Close'));
    await tester.pumpAndSettle();
    await tester.tap(find.widgetWithText(FilledButton, 'Close the series'));
    await tester.pumpAndSettle();
    expect(api.sent.containsKey('/admin/offers/gifts/4/people/13/end-series'), isTrue);
    expect(tester.takeException(), isNull);
  });

  testWidgets('a gift of series only is sent with the server’s fields, and a number too high is stopped', (tester) async {
    final api = await _show(tester, size: const Size(1200, 1400));
    await tester.tap(find.byKey(const Key('offers-give-days')));
    await tester.pumpAndSettle();
    Future<void> choose(String field, String option) async {
      await tester.ensureVisible(find.text(field));
      await tester.pumpAndSettle();
      await tester.tap(find.text(field), warnIfMissed: false);
      await tester.pumpAndSettle();
      await tester.tap(find.text(option).last);
      await tester.pumpAndSettle();
    }

    await tester.enterText(find.byKey(const Key('gift-name')), 'Reading week');
    await choose('For', 'Every free learner');
    await choose('A free account gets', 'No plan: only the series below');
    await choose('A person who already has a plan gets', 'Only the series below (for Standard)');
    // Nothing chosen yet: nothing to send.
    await tester.tap(find.byKey(const Key('gift-send')));
    await tester.pumpAndSettle();
    expect(find.text('Choose what the gift gives: a plan, days, or series.'), findsOneWidget);

    await choose('Reading (CE)', 'A number');
    await tester.enterText(find.byKey(const Key('gift-ce-count')), '39');
    await tester.pumpAndSettle(const Duration(milliseconds: 500));
    await tester.tap(find.byKey(const Key('gift-send')));
    await tester.pumpAndSettle();
    expect(find.textContaining('Reading: 1 to 38 series'), findsOneWidget);
    expect(api.sent.containsKey('/admin/offers/gifts'), isFalse);

    await tester.enterText(find.byKey(const Key('gift-ce-count')), '6');
    await tester.pumpAndSettle(const Duration(milliseconds: 500));
    await tester.tap(find.byKey(const Key('gift-send')));
    await tester.pumpAndSettle();
    expect(find.textContaining('6 reading series (2)'), findsOneWidget);
    await tester.tap(find.widgetWithText(FilledButton, 'Send the gift').last);
    await tester.pumpAndSettle();
    final body = api.sent['/admin/offers/gifts'] as Map;
    expect(body['free_plan'], 'none');
    expect(body['plan_days'], false);
    expect(body['ce_series'], 6);
    expect(body['co_series'], 0);
    expect(tester.takeException(), isNull);
  });

  Future<void> choose(WidgetTester tester, String field, String option) async {
    await tester.ensureVisible(find.text(field).last);
    await tester.pumpAndSettle();
    await tester.tap(find.text(field).last, warnIfMissed: false);
    await tester.pumpAndSettle();
    await tester.tap(find.textContaining(option).last);
    await tester.pumpAndSettle();
  }

  testWidgets('a gift for the New Year: the name follows, the email is shown, and the occasion is sent', (tester) async {
    final api = await _show(tester, size: const Size(1200, 1400));
    await tester.tap(find.byKey(const Key('offers-give-days')));
    await tester.pumpAndSettle();
    String name() => tester.widget<TextFormField>(find.descendant(of: find.byKey(const Key('gift-name')), matching: find.byType(TextFormField))).controller!.text;

    await choose(tester, 'Occasion', 'Christmas');
    expect(name(), 'Christmas gift');
    expect(find.text('Merry Christmas'), findsOneWidget);
    await choose(tester, 'Occasion', 'New Year');
    expect(name(), 'New Year gift');
    // A name written by the admin is kept.
    await tester.enterText(find.byKey(const Key('gift-name')), 'For our learners');
    await choose(tester, 'Occasion', 'Eid al-Fitr · around 9 Mar 2027');
    expect(name(), 'For our learners');
    expect(find.text('Eid Mubarak'), findsOneWidget);

    await choose(tester, 'For', 'Every free learner');
    await tester.pumpAndSettle(const Duration(milliseconds: 500));
    // The occasion changes nothing to what the gift gives: it is left out of that question.
    expect((api.sent['/admin/offers/gifts/preview'] as Map).containsKey('occasion'), isFalse);

    await tester.ensureVisible(find.byKey(const Key('offer-see-email')));
    await tester.pumpAndSettle();
    await tester.tap(find.byKey(const Key('offer-see-email')));
    await tester.pumpAndSettle();
    final asked = api.sent['/admin/offers/email-preview'] as Map;
    expect([asked['kind'], asked['occasion']], ['gift', 'eid_al_fitr']);
    expect(find.text('Happy New Year: 3 days, on us (free)'), findsOneWidget);
    await choose(tester, 'For somebody with', 'Premium');
    expect(find.text('Happy New Year: 3 days, on us (premium)'), findsOneWidget);
    await tester.tap(find.byTooltip('Close').last);
    await tester.pumpAndSettle();

    // Another occasion needs its own greeting.
    await tester.drag(find.byType(ListView).last, const Offset(0, 3000));
    await tester.pumpAndSettle();
    await choose(tester, 'Occasion', 'Another occasion');
    await tester.tap(find.byKey(const Key('gift-send')));
    await tester.pumpAndSettle();
    expect(find.text('Write the greeting of the occasion: it is the title of the email.'), findsOneWidget);
    await tester.enterText(find.byKey(const Key('offer-greeting')), 'Happy World Teachers’ Day');
    await tester.pumpAndSettle();
    await tester.tap(find.byKey(const Key('gift-send')));
    await tester.pumpAndSettle();
    await tester.tap(find.widgetWithText(FilledButton, 'Send the gift').last);
    await tester.pumpAndSettle();
    final body = api.sent['/admin/offers/gifts'] as Map;
    expect([body['occasion'], body['occasion_greeting'], body['name']], ['custom', 'Happy World Teachers’ Day', 'For our learners']);
    expect(tester.takeException(), isNull);
  });

  testWidgets('a voucher keeps the standard email unless an occasion is chosen, and it can be changed later', (tester) async {
    final api = await _show(tester, size: const Size(1200, 1400));
    await tester.tap(find.byKey(const Key('offers-new-voucher')));
    await tester.pumpAndSettle();
    expect(find.text('Standard email'), findsOneWidget);
    await choose(tester, 'Occasion', 'New Year');
    await choose(tester, 'Occasion', 'Standard email');
    await tester.enterText(find.byKey(const Key('voucher-name')), 'Plain offer');
    await tester.tap(find.text('Create voucher').last);
    await tester.pumpAndSettle();
    await tester.tap(find.widgetWithText(FilledButton, 'Create voucher').last);
    await tester.pumpAndSettle();
    final body = api.sent['/admin/offers/vouchers'] as Map;
    expect(body.containsKey('occasion'), isTrue);
    expect([body['occasion'], body['occasion_greeting']], [null, null]);

    await tester.tap(find.byTooltip('Close').last, warnIfMissed: false);
    await tester.pumpAndSettle();
    await tester.tap(find.text('K7QP-M2XD').first);
    await tester.pumpAndSettle();
    await tester.tap(find.text('Edit'));
    await tester.pumpAndSettle();
    await choose(tester, 'Occasion', 'Christmas');
    await tester.ensureVisible(find.text('Save changes'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Save changes'));
    await tester.pumpAndSettle();
    expect((api.patched['/admin/offers/vouchers/1'] as Map)['occasion'], 'christmas');
    expect(tester.takeException(), isNull);
  });

  testWidgets('before the database update 055, only the standard email', (tester) async {
    final api = await _show(tester, size: const Size(1200, 1400), withOccasions: false);
    await tester.tap(find.byKey(const Key('offers-new-voucher')));
    await tester.pumpAndSettle();
    expect(find.text('Occasion'), findsNothing);
    await tester.enterText(find.byKey(const Key('voucher-name')), 'Plain offer');
    await tester.tap(find.text('Create voucher').last);
    await tester.pumpAndSettle();
    await tester.tap(find.widgetWithText(FilledButton, 'Create voucher').last);
    await tester.pumpAndSettle();
    expect((api.sent['/admin/offers/vouchers'] as Map).containsKey('occasion'), isFalse);
    expect(tester.takeException(), isNull);
  });

  /// Lets the form's short wait pass, so the group is counted.
  Future<void> counted(WidgetTester tester) async {
    await tester.pump(const Duration(milliseconds: 400));
    await tester.pumpAndSettle();
  }

  testWidgets('a voucher for a group of learners: counted, confirmed with its number, and only its description is sent', (tester) async {
    final api = await _show(tester, size: const Size(1200, 1800));
    await tester.tap(find.byKey(const Key('offers-new-voucher')));
    await tester.pumpAndSettle();
    await tester.enterText(find.byKey(const Key('voucher-name')), 'Come back');
    await choose(tester, 'For', 'A group of learners');
    await counted(tester);
    // The group the form opens with: the free plan, any sign-up date, any visit.
    Map group() => (api.sent['/admin/offers/groups/preview'] as Map)['group'] as Map;
    expect(group()['plans'], ['free']);
    expect([group()['signed_from'], group()['signed_to'], group()['seen'], group()['seen_days']], [null, null, 'any', null]);
    expect(find.text('In this group today'), findsOneWidget);
    expect(find.textContaining('2 of them can be emailed'), findsOneWidget);

    await tester.ensureVisible(find.byKey(const Key('group-plan-trial')));
    await tester.pumpAndSettle();
    await tester.tap(find.byKey(const Key('group-plan-trial')));
    await counted(tester);
    expect(group()['plans'], ['free', 'trial']);
    await choose(tester, 'Visits to the website', 'Active: came in the last days');
    await counted(tester);
    expect([group()['seen'], group()['seen_days']], ['active', 30]);
    await tester.ensureVisible(find.text('Last 30 days'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Last 30 days'));
    await counted(tester);
    expect(group()['signed_from'], isNotNull);
    expect(group()['signed_to'], isNull);

    await tester.tap(find.text('Create voucher').last);
    await tester.pumpAndSettle();
    expect(find.text('Create this voucher?'), findsOneWidget);
    expect(find.textContaining('the 3 learners of this group'), findsOneWidget);
    expect(find.textContaining('someone who joins it later is not added'), findsOneWidget);
    expect(find.textContaining('2 of them receive the code by email now.'), findsOneWidget);
    await tester.tap(find.widgetWithText(FilledButton, 'Create voucher').last);
    await tester.pumpAndSettle();
    final body = api.sent['/admin/offers/vouchers'] as Map;
    expect(body['audience'], 'group');
    // No list of people leaves the phone: the server finds them from the description.
    expect(body['people'], isEmpty);
    final sent = body['group'] as Map;
    expect(sent['plans'], ['free', 'trial']);
    expect([sent['seen'], sent['seen_days']], ['active', 30]);
    expect(sent['signed_from'], isNotNull);
    expect(tester.takeException(), isNull);
  });

  testWidgets('a group with nobody in it, or with no kind of account, is stopped before anything is sent', (tester) async {
    final api = await _show(tester, size: const Size(1200, 1800));
    api.groupTotal = 0;
    await tester.tap(find.byKey(const Key('offers-new-voucher')));
    await tester.pumpAndSettle();
    await tester.enterText(find.byKey(const Key('voucher-name')), 'Come back');
    await choose(tester, 'For', 'A group of learners');
    await counted(tester);
    await tester.tap(find.text('Create voucher').last);
    await tester.pumpAndSettle();
    expect(find.text('Nobody is in this group right now.'), findsOneWidget);

    await tester.ensureVisible(find.byKey(const Key('group-plan-free')));
    await tester.pumpAndSettle();
    await tester.tap(find.byKey(const Key('group-plan-free')));
    await counted(tester);
    expect(find.text('Choose at least one kind of account.'), findsOneWidget);
    await tester.tap(find.text('Create voucher').last);
    await tester.pumpAndSettle();
    expect(find.text('Choose at least one kind of account for the group.'), findsOneWidget);
    expect(api.sent.containsKey('/admin/offers/vouchers'), isFalse);
    expect(tester.takeException(), isNull);
  });

  testWidgets('a group leaves out the members whose welcome voucher is still running, unless the team says otherwise', (tester) async {
    final api = await _show(tester, size: const Size(1200, 1800), welcomeRunning: 4, groupTotal: 5, groupWelcome: 2)
      ..leftOut = {'count': 2, 'names': ['Maya D.', 'Li W.']};
    await tester.tap(find.byKey(const Key('offers-new-voucher')));
    await tester.pumpAndSettle();
    await tester.enterText(find.byKey(const Key('voucher-name')), 'Come back');
    await choose(tester, 'For', 'A group of learners');
    await counted(tester);
    Map asked() => api.sent['/admin/offers/groups/preview'] as Map;
    expect(asked()['skip_welcome'], isTrue);
    expect(find.text('2 of them still have a welcome voucher running and are left out: 3 learners receive this voucher.'), findsOneWidget);
    // Written to 2 of the 3 who receive it, not of the 5 in the group.
    expect(find.textContaining('2 of them can be emailed'), findsOneWidget);

    await tester.tap(find.text('Create voucher').last);
    await tester.pumpAndSettle();
    expect(find.textContaining('3 learners of this group'), findsOneWidget);
    expect(find.textContaining('2 members still have a welcome voucher running and are left out.'), findsOneWidget);
    expect(find.textContaining('They also see the offer at the top of their pages'), findsOneWidget);
    await tester.tap(find.widgetWithText(FilledButton, 'Create voucher').last);
    await tester.pumpAndSettle();
    expect((api.sent['/admin/offers/vouchers'] as Map)['skip_welcome'], isTrue);
    // Said once, after the creation: who was left out.
    expect(find.textContaining('2 people left out, welcome voucher still running: Maya D., Li W.'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });

  testWidgets('the team can give a group voucher to the holders of a welcome voucher as well', (tester) async {
    final api = await _show(tester, size: const Size(1200, 1800), welcomeRunning: 4, groupTotal: 5, groupWelcome: 2);
    await tester.tap(find.byKey(const Key('offers-new-voucher')));
    await tester.pumpAndSettle();
    await tester.enterText(find.byKey(const Key('voucher-name')), 'Come back');
    await choose(tester, 'For', 'A group of learners');
    await counted(tester);
    await tester.ensureVisible(find.byKey(const Key('skip-welcome')));
    await tester.pumpAndSettle();
    await tester.tap(find.byKey(const Key('skip-welcome')));
    await counted(tester);
    expect((api.sent['/admin/offers/groups/preview'] as Map)['skip_welcome'], isFalse);
    expect(find.text('2 of them still have a welcome voucher running and receive this one as well.'), findsOneWidget);
    await tester.tap(find.text('Create voucher').last);
    await tester.pumpAndSettle();
    expect(find.textContaining('the 5 learners of this group'), findsOneWidget);
    await tester.tap(find.widgetWithText(FilledButton, 'Create voucher').last);
    await tester.pumpAndSettle();
    expect((api.sent['/admin/offers/vouchers'] as Map)['skip_welcome'], isFalse);
    expect(tester.takeException(), isNull);
  });

  testWidgets('a group where everybody still has a welcome voucher is stopped before anything is sent', (tester) async {
    final api = await _show(tester, size: const Size(1200, 1800), welcomeRunning: 2, groupTotal: 2, groupWelcome: 2);
    await tester.tap(find.byKey(const Key('offers-new-voucher')));
    await tester.pumpAndSettle();
    await tester.enterText(find.byKey(const Key('voucher-name')), 'Come back');
    await choose(tester, 'For', 'A group of learners');
    await counted(tester);
    await tester.tap(find.text('Create voucher').last);
    await tester.pumpAndSettle();
    expect(find.text('Everyone in this group still has their welcome voucher, so nobody would receive this one.'), findsOneWidget);
    expect(api.sent.containsKey('/admin/offers/vouchers'), isFalse);
    expect(tester.takeException(), isNull);
  });

  testWidgets('with no welcome voucher running anywhere, there is nothing to choose and the rule is still sent', (tester) async {
    final quiet = await _show(tester, size: const Size(1200, 1800));
    await tester.tap(find.byKey(const Key('offers-new-voucher')));
    await tester.pumpAndSettle();
    await tester.enterText(find.byKey(const Key('voucher-name')), 'Come back');
    await choose(tester, 'For', 'A group of learners');
    await counted(tester);
    expect(find.byKey(const Key('skip-welcome')), findsNothing);
    expect(find.byKey(const Key('group-welcome')), findsNothing);
    await tester.tap(find.text('Create voucher').last);
    await tester.pumpAndSettle();
    await tester.tap(find.widgetWithText(FilledButton, 'Create voucher').last);
    await tester.pumpAndSettle();
    expect((quiet.sent['/admin/offers/vouchers'] as Map)['skip_welcome'], isTrue);
    expect(tester.takeException(), isNull);
  });

  test('words: who was left out, in English and French', () {
    expect(OfferWords.leftOut(null, false), '');
    expect(OfferWords.leftOut({'count': 0, 'names': []}, false), '');
    expect(OfferWords.leftOut({'count': 1, 'names': ['Maya D.']}, false), '1 person left out, welcome voucher still running: Maya D..');
    expect(OfferWords.leftOut({'count': 8, 'names': ['Maya D.', 'Li W.']}, false), '8 people left out, welcome voucher still running: Maya D., Li W. and 6 others.');
    expect(OfferWords.leftOut({'count': 3, 'names': ['Maya D.', 'Li W.']}, true), '3 personnes exclues, bon de bienvenue encore valable : Maya D., Li W. et 1 autre.');
  });

  testWidgets('a long list of people is folded: a figure opens it on the people it counts, with a search and ten at a time', (tester) async {
    final api = await _show(tester, size: const Size(360, 780), lang: 'fr', peopleExtra: 23);
    await tester.scrollUntilVisible(find.text('K7QP-M2XD'), 250, scrollable: find.byType(Scrollable).first);
    await tester.tap(find.text('K7QP-M2XD'));
    await tester.pumpAndSettle();
    Future<void> reach(Finder f, {bool up = false}) async {
      await tester.scrollUntilVisible(f, up ? -200 : 200, scrollable: _panelList());
      await tester.pumpAndSettle();
    }

    // 25 people: the figures, and the list waits behind its button.
    await reach(find.byKey(const Key('people-fold')));
    expect(find.text('PERSONNES (25)'), findsOneWidget);
    expect(find.text('Afficher la liste'), findsOneWidget);
    expect(find.text('Sur la liste'), findsOneWidget);
    expect(find.text('E-mail envoyé'), findsOneWidget);
    expect(find.text('Pas d’e-mail'), findsOneWidget);
    expect(find.text('E-mail en attente'), findsOneWidget);
    expect(find.text('Code utilisé'), findsOneWidget);
    expect(find.text('Kemi Lawson'), findsNothing);
    expect(find.byKey(const Key('people-search')), findsNothing);
    expect(tester.takeException(), isNull);

    // A figure opens the list on the people it counts.
    await tester.tap(find.byKey(const Key('people-fig-no_email')));
    await tester.pumpAndSettle();
    expect(api.peopleAsked.last['status'], 'no_email');
    expect(find.text('Masquer la liste'), findsOneWidget);
    expect(find.text('Kemi Lawson'), findsOneWidget);
    expect(find.text('Pas d’e-mail : désabonné'), findsOneWidget);
    expect(find.text('Person 01'), findsNothing);
    expect(find.text('1 sur 1'), findsOneWidget);

    // Everyone: ten at a time.
    await reach(find.byKey(const Key('people-fig-all')), up: true);
    await tester.tap(find.byKey(const Key('people-fig-all')));
    await tester.pumpAndSettle();
    expect(api.peopleAsked.last['status'], 'all');
    await reach(find.byKey(const Key('people-more')));
    expect(find.text('10 sur 25'), findsOneWidget);
    expect(find.text('Afficher 10 de plus'), findsOneWidget);
    await tester.tap(find.byKey(const Key('people-more')));
    await tester.pumpAndSettle();
    expect(api.peopleAsked.last['page'], 2);
    await reach(find.byKey(const Key('people-more')));
    expect(find.text('20 sur 25'), findsOneWidget);
    expect(find.text('Afficher 5 de plus'), findsOneWidget);
    await tester.tap(find.byKey(const Key('people-more')));
    await tester.pumpAndSettle();
    expect(find.text('25 sur 25'), findsOneWidget);
    expect(find.byKey(const Key('people-more')), findsNothing);
    expect(tester.takeException(), isNull);

    // The search is done by the server, from the first page again.
    await reach(find.byKey(const Key('people-search')), up: true);
    await tester.enterText(find.byKey(const Key('people-search')), 'Kemi');
    await tester.pump(const Duration(milliseconds: 350));
    await tester.pumpAndSettle();
    expect(api.peopleAsked.last['q'], 'Kemi');
    expect(api.peopleAsked.last['page'], 1);
    expect(find.text('Kemi Lawson'), findsOneWidget);
    expect(find.text('Person 01'), findsNothing);
    await tester.enterText(find.byKey(const Key('people-search')), 'zzz');
    await tester.pump(const Duration(milliseconds: 350));
    await tester.pumpAndSettle();
    expect(find.text('Personne ne correspond à « zzz ».'), findsOneWidget);

    // Folded again.
    await reach(find.byKey(const Key('people-fold')), up: true);
    await tester.tap(find.byKey(const Key('people-fold')));
    await tester.pumpAndSettle();
    expect(find.text('Afficher la liste'), findsOneWidget);
    expect(find.byKey(const Key('people-search')), findsNothing);
    expect(tester.takeException(), isNull);
  });

  testWidgets('before the database update 059, a voucher has no group choice', (tester) async {
    await _show(tester, size: const Size(1200, 1400), withGroups: false);
    await tester.tap(find.byKey(const Key('offers-new-voucher')));
    await tester.pumpAndSettle();
    await tester.ensureVisible(find.text('For').last);
    await tester.pumpAndSettle();
    await tester.tap(find.text('For').last, warnIfMissed: false);
    await tester.pumpAndSettle();
    expect(find.text('Chosen people only'), findsWidgets);
    expect(find.text('A group of learners'), findsNothing);
    expect(tester.takeException(), isNull);
  });

  testWidgets('the group form fits a small phone in French', (tester) async {
    await _show(tester, size: const Size(360, 780), lang: 'fr');
    await tester.tap(find.byKey(const Key('offers-new-voucher')));
    await tester.pumpAndSettle();
    // The form is long on a phone: its fields are built as they come on screen.
    final form = find.descendant(of: find.byType(ListView).last, matching: find.byType(Scrollable)).first;
    await tester.scrollUntilVisible(find.text('Pour'), 200, scrollable: form);
    await choose(tester, 'Pour', 'Un groupe d’apprenants');
    await counted(tester);
    await tester.scrollUntilVisible(find.text('Visites sur le site'), 200, scrollable: form);
    await choose(tester, 'Visites sur le site', 'Absents');
    await counted(tester);
    expect(tester.takeException(), isNull);
    await tester.scrollUntilVisible(find.text('Dans ce groupe aujourd’hui'), 200, scrollable: form);
    expect(find.text('Formule gratuite'), findsWidgets);
    for (var i = 0; i < 6; i++) {
      await tester.drag(find.byType(ListView).last, const Offset(0, -300), warnIfMissed: false);
      await tester.pumpAndSettle();
      expect(tester.takeException(), isNull);
    }
  });

  testWidgets('before the database update 053, the form gives days only', (tester) async {
    await _show(tester, size: const Size(1200, 1400), withSeries: false);
    await tester.tap(find.byKey(const Key('offers-give-days')));
    await tester.pumpAndSettle();
    expect(find.text('Reading (CE)'), findsNothing);
    expect(find.text('A person who already has a plan gets'), findsNothing);
    expect(tester.takeException(), isNull);
  });

  testWidgets('the panels fit a small phone in French: one voucher, new voucher, give days', (tester) async {
    await _show(tester, size: const Size(360, 780), lang: 'fr');
    await tester.scrollUntilVisible(find.text('K7QP-M2XD'), 250, scrollable: find.byType(Scrollable).first);
    await tester.tap(find.text('K7QP-M2XD'));
    await tester.pumpAndSettle();
    expect(find.text('Payés avec ce code'), findsOneWidget);
    await tester.scrollUntilVisible(find.textContaining('au lieu de'), 250, scrollable: _panelList());
    expect(tester.takeException(), isNull);
    await tester.tap(find.byTooltip('Fermer'));
    await tester.pumpAndSettle();

    await tester.scrollUntilVisible(find.byKey(const Key('offers-new-voucher')), -250, scrollable: find.byType(Scrollable).first);
    await tester.tap(find.byKey(const Key('offers-new-voucher')));
    await tester.pumpAndSettle();
    expect(find.text('Nouveau bon de réduction'), findsOneWidget);
    expect(tester.takeException(), isNull);
    await tester.tap(find.text('Annuler').last);
    await tester.pumpAndSettle();

    await tester.tap(find.byKey(const Key('offers-give-days')));
    await tester.pumpAndSettle();
    expect(find.text('Envoyer un cadeau'), findsWidgets);
    expect(tester.takeException(), isNull);
    // Down the whole form: the series and the corrections fit too.
    for (var i = 0; i < 8; i++) {
      await tester.drag(find.byType(ListView).last, const Offset(0, -300), warnIfMissed: false);
      await tester.pumpAndSettle();
      expect(tester.takeException(), isNull);
    }
  });
}
