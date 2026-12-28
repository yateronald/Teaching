import 'dart:convert';

import 'package:dio/dio.dart';
import 'package:flutter/material.dart';
import 'package:flutter_localizations/flutter_localizations.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:intl/date_symbol_data_local.dart';
import 'package:mobile/core/api/api_client.dart';
import 'package:mobile/core/auth/token_storage.dart';
import 'package:mobile/features/admin/common/admin_kit.dart';
import 'package:mobile/features/admin/online_courses/offers/offers_screen.dart';
import 'package:mobile/features/admin/online_courses/offers/welcome_voucher_panel.dart';
import 'package:mobile/features/admin/online_courses/online_parts.dart';

class _NoSession extends TokenStorage {
  @override
  Future<String?> getToken() async => null;
  @override
  Future<String?> getUserJson() async => null;
  @override
  Future<void> clearSession() async {}
}

/// Answers like backend/routes/adminOffers.js for the welcome voucher, without a network.
class _FakeWelcomeApi extends ApiClient {
  _FakeWelcomeApi() : super(customBaseUrl: 'http://test.invalid/api');

  /// Every call, in order: "GET /admin/offers/welcome"…
  final calls = <String>[];

  /// The bodies of the PUT calls, and of each POST by its path.
  final puts = <dynamic>[];
  final posts = <String, dynamic>{};

  /// The database update 056 has been run.
  bool ready = true;

  /// The summary carries `welcome` and `welcome_on` (a server before the welcome voucher does not).
  bool summaryKnows = true;

  /// The server has the welcome routes at all.
  bool hasRoutes = true;

  /// What the next PUT is refused with.
  ApiException? refusal;

  Map<String, dynamic> config = {
    'on': false,
    'percent': 20,
    'tiers': ['standard', 'premium'],
    'days': 7,
    'until': null,
    'last_day': true,
  };
  Map<String, dynamic>? stats = {'given': 18, 'running': 13, 'seen': 16, 'used': 9, 'discount_total': 1160, 'paid_total': 4640};
  String? updatedAt = '2026-12-21T12:00:00Z';
  String? updatedBy = 'Yao Maxime';

  /// What the server says of the three emails (ready after the database update 057, sent in
  /// 30 days, the daily limit); null for a server from before them, which says nothing.
  Map<String, dynamic>? emails;

  static const _switches = ['email_welcome', 'email_last_day', 'email_payment'];

  static final _plans = [
    {'code': 'premium-monthly', 'name': {'en': 'Premium — Monthly', 'fr': 'Premium — Mensuel'}, 'tier': 'premium', 'amount': 2900, 'currency': 'USD', 'recurring': false, 'active': true},
    {'code': 'premium-yearly', 'name': {'en': 'Premium — Yearly', 'fr': 'Premium — Annuel'}, 'tier': 'premium', 'amount': 19900, 'currency': 'USD', 'recurring': false, 'active': true},
    {'code': 'exam-monthly', 'name': {'en': 'Exam Simulator — Monthly', 'fr': 'Simulateur — Mensuel'}, 'tier': 'exam', 'amount': 1900, 'currency': 'USD', 'recurring': false, 'active': true},
    {'code': 'standard-auto', 'name': {'en': 'Standard — Auto', 'fr': 'Standard — Auto'}, 'tier': 'standard', 'amount': 900, 'currency': 'USD', 'recurring': true, 'active': true},
  ];

  static final _voucher = {
    'id': 1,
    'code': 'K7QP-M2XD',
    'name': 'End of year offer',
    'discount_type': 'percent',
    'percent_off': 20,
    'plan_codes': null,
    'audience': 'everyone',
    'max_uses': null,
    'ends_at': null,
    'state': 'active',
    'used': 4,
    'people': 0,
  };

  Map<String, dynamic> _welcome() => {
        'ready': ready,
        // A server that knows the emails always gives their three switches.
        'config': emails == null ? config : {for (final k in _switches) k: false, ...config},
        if (emails != null) 'emails': emails,
        'updated_at': updatedAt,
        'updated_by': updatedBy,
        'stats': stats,
        'limits': {'percent_min': 1, 'percent_max': 95, 'days': 60},
        'today': '2026-12-28',
      };

  Response<T> _ok<T>(String path, dynamic data) => Response<T>(requestOptions: RequestOptions(path: path), statusCode: 200, data: data as T);

  @override
  Future<Response<T>> get<T>(String path, {Map<String, dynamic>? queryParameters, Options? options}) async {
    calls.add('GET $path');
    switch (path) {
      case '/admin/offers/summary':
        return _ok<T>(path, {
          'active_vouchers': 1,
          'uses': 31,
          'discount_total': 1740,
          'gifted_people': 0,
          'gifts_sending': 0,
          'plans': _plans,
          'occasions': null,
          if (summaryKnows) 'welcome': ready,
          if (summaryKnows) 'welcome_on': ready && config['on'] == true,
        });
      case '/admin/offers/vouchers':
        return _ok<T>(path, {
          'vouchers': [_voucher],
        });
      case '/admin/offers/gifts':
        return _ok<T>(path, {'gifts': <dynamic>[]});
      case '/admin/offers/welcome':
        if (!hasRoutes) throw ApiException(message: 'Not found', statusCode: 404, details: {'error': 'Not found'});
        return _ok<T>(path, _welcome());
    }
    return _ok<T>(path, <String, dynamic>{});
  }

  @override
  Future<Response<T>> put<T>(String path, {dynamic data, Map<String, dynamic>? queryParameters, Options? options}) async {
    calls.add('PUT $path');
    puts.add(data);
    final refused = refusal;
    if (refused != null) {
      refusal = null;
      throw refused;
    }
    // Six fields (the voucher alone): the switches of the emails stay as they are.
    config = {
      for (final k in _switches)
        if (config.containsKey(k)) k: config[k],
      ...Map<String, dynamic>.from(data as Map),
    };
    updatedAt = '2026-12-28T12:00:00Z';
    updatedBy = 'Olivera Diallo';
    return _ok<T>(path, _welcome());
  }

  @override
  Future<Response<T>> post<T>(String path, {dynamic data, Map<String, dynamic>? queryParameters, Options? options, ProgressCallback? onSendProgress}) async {
    calls.add('POST $path');
    posts[path] = data;
    if (path == '/admin/offers/welcome/end') {
      final ended = (stats?['running'] as int?) ?? 0;
      stats = {...?stats, 'running': 0};
      return _ok<T>(path, {..._welcome(), 'ended': ended});
    }
    return _ok<T>(path, {'ok': true});
  }
}

const _wide = Size(1200, 1600);
const _phone = Size(375, 812);

/// The offers screen, as an administrator sees it.
Future<_FakeWelcomeApi> _show(WidgetTester tester, {Size size = _wide, String lang = 'en', void Function(_FakeWelcomeApi api)? server}) async {
  tester.view.physicalSize = size;
  tester.view.devicePixelRatio = 1;
  addTearDown(tester.view.reset);
  final api = _FakeWelcomeApi();
  server?.call(api);
  await tester.pumpWidget(
    ProviderScope(
      // A new screen each time, also when one test shows it several times.
      key: UniqueKey(),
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

/// The third tab of the offers screen.
Future<void> _openTab(WidgetTester tester, {String label = 'Welcome voucher'}) async {
  await tester.scrollUntilVisible(find.text(label), 200, scrollable: find.byType(Scrollable).first);
  await tester.pumpAndSettle();
  await tester.tap(find.text(label));
  await tester.pumpAndSettle();
}

Future<_FakeWelcomeApi> _open(WidgetTester tester, {Size size = _wide, String lang = 'en', void Function(_FakeWelcomeApi api)? server}) async {
  final api = await _show(tester, size: size, lang: lang, server: server);
  await _openTab(tester, label: lang == 'fr' ? 'Bon de bienvenue' : 'Welcome voucher');
  return api;
}

Future<void> _tap(WidgetTester tester, Finder finder) async {
  await tester.ensureVisible(finder);
  await tester.pumpAndSettle();
  await tester.tap(finder);
  await tester.pumpAndSettle();
}

Future<void> _type(WidgetTester tester, String key, String text) async {
  await tester.ensureVisible(find.byKey(Key(key)));
  await tester.enterText(find.byKey(Key(key)), text);
  await tester.pumpAndSettle();
}

const _save = Key('welcome-save');
const _saveEmails = Key('welcome-emails-save');
const _mailReady = {
  'ready': true,
  'sent': {'welcome': 12, 'last_day': 1, 'payment': 0},
  'daily_cap': 100,
};

String _field(WidgetTester tester, String key) => tester.widget<TextFormField>(find.byKey(Key(key))).controller!.text;
bool _switch(WidgetTester tester, String key) => tester.widget<Switch>(find.byKey(Key(key))).value;
bool? _ticked(WidgetTester tester, String tier) => tester.widget<CheckboxListTile>(find.byKey(Key('welcome-plan-$tier'))).value;
bool _enabled(WidgetTester tester, Key key) => tester.widget<AdminButton>(find.byKey(key)).onPressed != null;
String _status(WidgetTester tester) => tester.widget<Text>(find.byKey(const Key('welcome-status'))).data!;
String _emailStatus(WidgetTester tester) => tester.widget<Text>(find.byKey(const Key('welcome-emails-status'))).data!;
Finder _onTab(String word) => find.descendant(of: find.byType(TabStrip), matching: find.text(word));
Iterable<String> _sent(_FakeWelcomeApi api, String method) => api.calls.where((c) => c.startsWith('$method '));

void main() {
  setUpAll(() async {
    await initializeDateFormatting('en');
    await initializeDateFormatting('fr');
  });

  test('words: what a new account receives, with the plans under their own names', () {
    expect(
      WelcomeWords.sentence(percent: 20, tiers: ['premium', 'standard'], days: 7, until: null, fr: false),
      '20% off a first Standard or Premium plan, to use within 7 days of the sign-up.',
    );
    expect(
      WelcomeWords.sentence(percent: 30, tiers: ['standard', 'exam', 'premium'], days: 1, until: '2027-01-31', fr: false),
      '30% off a first Standard, Exam Simulator or Premium plan, to use within 1 day of the sign-up and by 31 January 2027 at the latest.',
    );
    expect(
      WelcomeWords.sentence(percent: 20, tiers: ['exam'], days: 7, until: '2027-02-01', fr: true),
      '20 % de réduction sur une première formule Exam Simulator, à utiliser dans les 7 jours qui suivent l’inscription, et au plus tard le 1er février 2027.',
    );
    expect(
      WelcomeWords.sentence(percent: 20, tiers: ['standard', 'premium'], days: 1, until: null, fr: true),
      '20 % de réduction sur une première formule Standard ou Premium, à utiliser dans les 24 heures qui suivent l’inscription.',
    );
    expect(WelcomeWords.tiers.map(WelcomeWords.plan), ['Standard', 'Exam Simulator', 'Premium']);
    expect(WelcomeWords.day(DateTime(2027, 1, 4)), '2027-01-04');
  });

  testWidgets('the tab opens the settings with the saved values, the example prices and the four figures', (tester) async {
    final api = await _show(tester, server: (api) {
      api.config = {'on': true, 'percent': 20, 'tiers': ['standard', 'premium'], 'days': 7, 'until': '2027-01-31', 'last_day': false};
    });
    // The summary already says it is on: the tab shows it before it is opened.
    expect(_onTab('On'), findsOneWidget);
    expect(_sent(api, 'GET'), isNot(contains('GET /admin/offers/welcome')));

    await _openTab(tester);
    expect(_sent(api, 'GET'), contains('GET /admin/offers/welcome'));
    expect(find.text('Welcome voucher for new accounts'), findsOneWidget);
    expect(tester.widget<StateDot>(find.byKey(const Key('welcome-state'))).label, 'On');
    expect(_switch(tester, 'welcome-on'), isTrue);
    expect(_field(tester, 'welcome-percent'), '20');
    expect(_field(tester, 'welcome-days'), '7');
    expect([_ticked(tester, 'standard'), _ticked(tester, 'exam'), _ticked(tester, 'premium')], [true, false, true]);
    expect(find.text('Exam Simulator'), findsOneWidget);
    expect(find.text('31 Jan 2027'), findsOneWidget);
    expect(find.text('New accounts stop receiving it after 31 January 2027, and no voucher lasts beyond that day.'), findsOneWidget);
    expect(_switch(tester, 'welcome-last-day'), isFalse);

    expect(find.text('20% off a first Standard or Premium plan, to use within 7 days of the sign-up and by 31 January 2027 at the latest.'), findsOneWidget);
    // The cheapest one-time plan of each kind; the Standard plan renews by itself, so it has no example.
    expect(find.textContaining(r'For example: Premium — Monthly $29.00 → $23.20. The learner chooses'), findsOneWidget);

    expect(_status(tester), 'Last changed 21 Dec 2026 by Yao Maxime');
    expect(_enabled(tester, _save), isFalse);
    expect(find.byKey(const Key('welcome-cancel')), findsNothing);

    expect(find.text('Running now'), findsOneWidget);
    expect(find.text('13'), findsOneWidget);
    expect(find.text('Given in total'), findsOneWidget);
    expect(find.text('18'), findsOneWidget);
    expect(find.text('Used on a payment (50%)'), findsOneWidget);
    expect(find.text('9'), findsOneWidget);
    expect(find.text(r'$46.40'), findsOneWidget);
    expect(find.text(r'Paid with it · $11.60 of discount'), findsOneWidget);
    expect(find.textContaining('13 people can still use a welcome voucher.'), findsOneWidget);
    expect(_sent(api, 'PUT'), isEmpty);
    expect(tester.takeException(), isNull);
  });

  testWidgets('before the database update 056: the notice, and nothing can be saved', (tester) async {
    final api = await _open(tester, server: (api) {
      api.ready = false;
      api.stats = null;
      api.updatedAt = null;
      api.updatedBy = null;
    });
    expect(find.text('The database update for the welcome voucher (056) has not been run yet. The settings can be saved after it.'), findsOneWidget);
    expect(_onTab('Off'), findsOneWidget);
    expect(tester.widget<Switch>(find.byKey(const Key('welcome-on'))).onChanged, isNull);
    expect(_status(tester), 'Never changed');
    expect(_enabled(tester, _save), isFalse);
    // No figures from the server yet: zeros, not a crash.
    expect(find.text('Running now'), findsOneWidget);
    expect(find.text(r'$0.00'), findsOneWidget);
    expect(find.text('Vouchers already given'), findsNothing);

    await _type(tester, 'welcome-percent', '35');
    expect(_status(tester), 'Changes not saved yet');
    expect(_enabled(tester, _save), isFalse);
    await tester.tap(find.byKey(_save));
    await tester.pumpAndSettle();
    expect(_sent(api, 'PUT'), isEmpty);
    expect(tester.takeException(), isNull);
  });

  testWidgets('a value the server would refuse is stopped before any call', (tester) async {
    final api = await _open(tester);
    Future<void> refused(String message) async {
      await _tap(tester, find.byKey(_save));
      expect(_status(tester), message);
      expect(find.byType(AlertDialog), findsNothing);
      expect(_sent(api, 'PUT'), isEmpty);
    }

    // No plan chosen.
    await _tap(tester, find.byKey(const Key('welcome-plan-standard')));
    await _tap(tester, find.byKey(const Key('welcome-plan-premium')));
    expect([_ticked(tester, 'standard'), _ticked(tester, 'exam'), _ticked(tester, 'premium')], [false, false, false]);
    await refused('Choose at least one plan the voucher applies to.');
    await _tap(tester, find.byKey(const Key('welcome-plan-exam')));

    // A discount out of range, empty, or not a whole number.
    for (final percent in const ['96', '0', '', '12.5']) {
      await _type(tester, 'welcome-percent', percent);
      await refused('Choose a discount between 1 and 95 percent.');
    }
    await _type(tester, 'welcome-percent', '95');

    for (final days in const ['61', '0', '']) {
      await _type(tester, 'welcome-days', days);
      await refused('Choose between 1 and 60 days.');
    }

    // Turned on, what a new account receives says the same thing instead of a sentence.
    await _tap(tester, find.byKey(const Key('welcome-on')));
    expect(tester.widget<Text>(find.byKey(const Key('welcome-receives'))).data, 'Choose between 1 and 60 days.');
    await refused('Choose between 1 and 60 days.');
    expect(tester.takeException(), isNull);
  });

  testWidgets('turning it on asks first, then sends exactly the six fields with the right types', (tester) async {
    final api = await _open(tester);
    expect(tester.widget<StateDot>(find.byKey(const Key('welcome-state'))).label, 'Off');
    expect(tester.widget<Text>(find.byKey(const Key('welcome-receives'))).data, 'Nothing, while the welcome voucher is off.');

    await _tap(tester, find.byKey(const Key('welcome-on')));
    await _type(tester, 'welcome-percent', '25');
    await _tap(tester, find.byKey(const Key('welcome-plan-exam')));
    await _type(tester, 'welcome-days', '10');
    // The system picker opens 30 days after the server's today, and takes it as it is.
    await _tap(tester, find.byKey(const Key('welcome-until')));
    await tester.tap(find.text('OK'));
    await tester.pumpAndSettle();
    expect(find.text('27 Jan 2027'), findsOneWidget);
    await _tap(tester, find.byKey(const Key('welcome-last-day')));
    expect(_status(tester), 'Changes not saved yet');
    const sentence = '25% off a first Standard, Exam Simulator or Premium plan, to use within 10 days of the sign-up and by 27 January 2027 at the latest.';
    expect(tester.widget<Text>(find.byKey(const Key('welcome-receives'))).data, sentence);

    await _tap(tester, find.byKey(_save));
    expect(find.text('Give this voucher to every new account?'), findsOneWidget);
    expect(find.textContaining(sentence), findsNWidgets(2));
    expect(find.textContaining('and the 13 people who already have a voucher keep the one they were shown.'), findsOneWidget);
    await tester.tap(find.widgetWithText(TextButton, 'Cancel'));
    await tester.pumpAndSettle();
    expect(_sent(api, 'PUT'), isEmpty);
    expect(_status(tester), 'Changes not saved yet');

    await _tap(tester, find.byKey(_save));
    await tester.tap(find.widgetWithText(FilledButton, 'Turn on'));
    await tester.pumpAndSettle();
    expect(_sent(api, 'PUT'), ['PUT /admin/offers/welcome']);
    final body = api.puts.single as Map;
    expect(body.keys.toSet(), {'on', 'percent', 'tiers', 'days', 'until', 'last_day'});
    expect(body['on'], isA<bool>());
    expect(body['percent'], isA<int>());
    expect(body['tiers'], isA<List<String>>());
    expect(body['days'], isA<int>());
    expect(body['until'], isA<String>());
    expect(body['last_day'], isA<bool>());
    expect(jsonDecode(jsonEncode(body)), {
      'on': true,
      'percent': 25,
      'tiers': ['standard', 'exam', 'premium'],
      'days': 10,
      'until': '2027-01-27',
      'last_day': false,
    });

    // The server's answer is the new saved state, here and on the tab.
    expect(find.text('The welcome voucher is on for new accounts'), findsOneWidget);
    expect(_status(tester), 'Last changed 28 Dec 2026 by Olivera Diallo');
    expect(_enabled(tester, _save), isFalse);
    expect(tester.widget<StateDot>(find.byKey(const Key('welcome-state'))).label, 'On');
    expect(_onTab('On'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });

  testWidgets('a change while it is on, and turning it off, ask too; a change while off does not', (tester) async {
    final api = await _open(tester, server: (api) {
      api.config = {'on': true, 'percent': 20, 'tiers': ['standard', 'premium'], 'days': 7, 'until': '2027-01-31', 'last_day': true};
      api.stats = {'given': 1, 'running': 1, 'seen': 1, 'used': 0, 'discount_total': 0, 'paid_total': 0};
    });
    expect(find.text('Used on a payment'), findsOneWidget);

    await _type(tester, 'welcome-percent', '30');
    await _tap(tester, find.byKey(const Key('welcome-until-clear')));
    expect(find.text('No end date'), findsOneWidget);
    await _tap(tester, find.byKey(_save));
    expect(find.text('Save the new welcome voucher?'), findsOneWidget);
    expect(find.textContaining('and the 1 person who already has a voucher keeps the one they were shown.'), findsOneWidget);
    await tester.tap(find.widgetWithText(FilledButton, 'Save').last);
    await tester.pumpAndSettle();
    expect(api.puts.last, {'on': true, 'percent': 30, 'tiers': ['standard', 'premium'], 'days': 7, 'until': null, 'last_day': true});
    expect((api.puts.last as Map).containsKey('until'), isTrue);
    expect(find.text('Welcome voucher saved'), findsOneWidget);

    await _tap(tester, find.byKey(const Key('welcome-on')));
    await _tap(tester, find.byKey(_save));
    expect(find.text('Stop the welcome voucher for new accounts?'), findsOneWidget);
    expect(find.text('New accounts will receive no voucher. The vouchers already given can still be used until their date.'), findsOneWidget);
    await tester.tap(find.widgetWithText(FilledButton, 'Stop the voucher'));
    await tester.pumpAndSettle();
    expect(api.puts.last, {'on': false, 'percent': 30, 'tiers': ['standard', 'premium'], 'days': 7, 'until': null, 'last_day': true});
    expect(_onTab('Off'), findsOneWidget);

    // Off before and after: nothing a new account would notice, so no question.
    await _type(tester, 'welcome-days', '14');
    await _tap(tester, find.byKey(_save));
    expect(find.byType(AlertDialog), findsNothing);
    expect(api.puts.length, 3);
    expect((api.puts.last as Map)['days'], 14);
    expect(tester.takeException(), isNull);
  });

  testWidgets('Cancel puts the saved values back', (tester) async {
    final api = await _open(tester);
    await _type(tester, 'welcome-percent', '50');
    await _tap(tester, find.byKey(const Key('welcome-plan-exam')));
    await _tap(tester, find.byKey(const Key('welcome-last-day')));
    expect(_status(tester), 'Changes not saved yet');
    expect(_enabled(tester, _save), isTrue);

    await _tap(tester, find.byKey(const Key('welcome-cancel')));
    expect(_field(tester, 'welcome-percent'), '20');
    expect(_ticked(tester, 'exam'), isFalse);
    expect(_switch(tester, 'welcome-last-day'), isTrue);
    expect(_status(tester), 'Last changed 21 Dec 2026 by Yao Maxime');
    expect(find.byKey(const Key('welcome-cancel')), findsNothing);
    expect(_enabled(tester, _save), isFalse);
    expect(_sent(api, 'PUT'), isEmpty);
    expect(tester.takeException(), isNull);
  });

  testWidgets('what the server refuses is said in its own words, and the form keeps what was typed', (tester) async {
    final api = await _open(tester);
    api.refusal = ApiException(message: 'The discount must be between 1 and 95 percent.', statusCode: 400, details: {'error': 'The discount must be between 1 and 95 percent.', 'code': 'BAD_PERCENT'});
    await _type(tester, 'welcome-percent', '40');
    await _tap(tester, find.byKey(_save));
    expect(api.puts.length, 1);
    expect(_status(tester), 'The discount must be between 1 and 95 percent.');
    expect(_field(tester, 'welcome-percent'), '40');
    expect(_enabled(tester, _save), isTrue);

    // Changing something takes the refusal away.
    await _type(tester, 'welcome-percent', '41');
    expect(_status(tester), 'Changes not saved yet');

    api.refusal = ApiException(message: 'Run the welcome voucher migration first (backend/database/run-welcome-voucher-migration.js).', statusCode: 503, details: {'code': 'NOT_READY'});
    await _tap(tester, find.byKey(_save));
    expect(_status(tester), 'The database update for the welcome voucher (056) has not been run yet.');
    expect(_field(tester, 'welcome-percent'), '41');
    expect(tester.takeException(), isNull);
  });

  testWidgets('End the vouchers given: nothing to end at 0, a question first, then the end route', (tester) async {
    final api = await _open(tester, server: (api) {
      api.stats = {'given': 5, 'running': 0, 'seen': 5, 'used': 1, 'discount_total': 580, 'paid_total': 2320};
    });
    const end = Key('welcome-end');
    expect(find.text('Nobody holds a welcome voucher that can still be used.'), findsOneWidget);
    expect(_enabled(tester, end), isFalse);
    await _tap(tester, find.byKey(end));
    expect(find.byType(AlertDialog), findsNothing);
    expect(_sent(api, 'POST'), isEmpty);

    // Three people now hold one: the page is read again.
    api.stats = {'given': 8, 'running': 3, 'seen': 6, 'used': 1, 'discount_total': 580, 'paid_total': 2320};
    await tester.dragFrom(const Offset(600, 10), const Offset(0, 500));
    await tester.pumpAndSettle();
    expect(_sent(api, 'GET').where((c) => c == 'GET /admin/offers/welcome').length, 2);
    expect(find.textContaining('3 people can still use a welcome voucher.'), findsOneWidget);
    expect(_enabled(tester, end), isTrue);

    await _tap(tester, find.byKey(end));
    expect(find.text('End 3 vouchers already given?'), findsOneWidget);
    expect(find.text('These people will no longer see the offer and cannot pay with it. This cannot be undone.'), findsOneWidget);
    await tester.tap(find.widgetWithText(TextButton, 'Cancel'));
    await tester.pumpAndSettle();
    expect(_sent(api, 'POST'), isEmpty);

    await _tap(tester, find.byKey(end));
    await tester.tap(find.widgetWithText(FilledButton, 'End them'));
    await tester.pumpAndSettle();
    expect(_sent(api, 'POST'), ['POST /admin/offers/welcome/end']);
    expect(api.posts['/admin/offers/welcome/end'], <String, dynamic>{});
    expect(find.text('3 vouchers ended'), findsOneWidget);
    expect(find.text('Nobody holds a welcome voucher that can still be used.'), findsOneWidget);
    expect(_enabled(tester, end), isFalse);
    expect(_sent(api, 'PUT'), isEmpty);
    expect(tester.takeException(), isNull);
  });

  testWidgets('the emails card: three switches, off; turning one on asks first, then sends the nine fields', (tester) async {
    final api = await _open(tester, server: (api) {
      api.config = {'on': true, 'percent': 20, 'tiers': ['standard', 'premium'], 'days': 7, 'until': null, 'last_day': true};
      api.emails = _mailReady;
    });
    expect(find.text('Emails'), findsOneWidget);
    expect(find.textContaining('At most 100 leave per day, the three together.'), findsOneWidget);
    expect(find.byKey(const Key('welcome-emails-notice')), findsNothing);
    expect([_switch(tester, 'welcome-email-welcome'), _switch(tester, 'welcome-email-last_day'), _switch(tester, 'welcome-email-payment')], [false, false, false]);
    expect(find.textContaining('12 emails in the last 30 days.'), findsOneWidget);
    expect(find.textContaining('1 email in the last 30 days.'), findsOneWidget);
    expect(_emailStatus(tester), 'Last changed 21 Dec 2026 by Yao Maxime');
    expect(_enabled(tester, _saveEmails), isFalse);

    await _tap(tester, find.byKey(const Key('welcome-email-payment')));
    expect(_emailStatus(tester), 'Changes not saved yet');
    // The voucher card has nothing to save: each card has its own Save.
    expect(_status(tester), 'Last changed 21 Dec 2026 by Yao Maxime');
    expect(_enabled(tester, _save), isFalse);

    await _tap(tester, find.byKey(_saveEmails));
    expect(find.text('Turn on the “Unfinished payment” email?'), findsOneWidget);
    expect(find.textContaining('The first ones leave within ten minutes, to real people:'), findsOneWidget);
    expect(find.textContaining('• Unfinished payment: payment pages left unpaid, starting with those of the last 12 hours.'), findsOneWidget);
    await tester.tap(find.widgetWithText(TextButton, 'Cancel'));
    await tester.pumpAndSettle();
    expect(_sent(api, 'PUT'), isEmpty);

    await _tap(tester, find.byKey(const Key('welcome-email-welcome')));
    await _tap(tester, find.byKey(_saveEmails));
    expect(find.text('Turn on 2 emails?'), findsOneWidget);
    expect(find.textContaining('• Welcome voucher: new accounts from now on, and those created in the last 24 hours.'), findsOneWidget);
    await tester.tap(find.widgetWithText(FilledButton, 'Turn on'));
    await tester.pumpAndSettle();
    expect(_sent(api, 'PUT'), ['PUT /admin/offers/welcome']);
    final body = api.puts.single as Map;
    expect(body.keys.toSet(), {'on', 'percent', 'tiers', 'days', 'until', 'last_day', 'email_welcome', 'email_last_day', 'email_payment'});
    expect(jsonDecode(jsonEncode(body)), {
      'on': true,
      'percent': 20,
      'tiers': ['standard', 'premium'],
      'days': 7,
      'until': null,
      'last_day': true,
      'email_welcome': true,
      'email_last_day': false,
      'email_payment': true,
    });
    expect(find.text('Emails saved'), findsOneWidget);
    expect(_emailStatus(tester), 'Last changed 28 Dec 2026 by Olivera Diallo');
    expect(_enabled(tester, _saveEmails), isFalse);
    expect([_switch(tester, 'welcome-email-welcome'), _switch(tester, 'welcome-email-last_day'), _switch(tester, 'welcome-email-payment')], [true, false, true]);

    // Turning one off asks nothing.
    await _tap(tester, find.byKey(const Key('welcome-email-welcome')));
    await _tap(tester, find.byKey(_saveEmails));
    expect(find.byType(AlertDialog), findsNothing);
    expect(api.puts.length, 2);
    expect((api.puts.last as Map)['email_welcome'], isFalse);
    expect((api.puts.last as Map)['email_payment'], isTrue);
    expect(tester.takeException(), isNull);
  });

  testWidgets('the two cards save apart: the voucher sends its six fields and leaves the switches, and each keeps what is being changed', (tester) async {
    final api = await _open(tester, server: (api) {
      api.config = {'on': false, 'percent': 20, 'tiers': ['standard', 'premium'], 'days': 7, 'until': null, 'last_day': true, 'email_welcome': true, 'email_last_day': false, 'email_payment': false};
      api.emails = _mailReady;
    });
    expect(_switch(tester, 'welcome-email-welcome'), isTrue);
    // Something being changed in each card.
    await _type(tester, 'welcome-days', '14');
    await _tap(tester, find.byKey(const Key('welcome-email-last_day')));

    await _tap(tester, find.byKey(_save));
    expect(api.puts.single, {'on': false, 'percent': 20, 'tiers': ['standard', 'premium'], 'days': 14, 'until': null, 'last_day': true});
    expect(_status(tester), 'Last changed 28 Dec 2026 by Olivera Diallo');
    // The switch that was being changed is still changed, and still to save.
    expect(_switch(tester, 'welcome-email-last_day'), isTrue);
    expect(_emailStatus(tester), 'Changes not saved yet');

    await _type(tester, 'welcome-percent', '35');
    await _tap(tester, find.byKey(_saveEmails));
    await tester.tap(find.widgetWithText(FilledButton, 'Turn on'));
    await tester.pumpAndSettle();
    // The voucher as it is saved (14 days, 20%), not what is being typed (35%).
    expect(jsonDecode(jsonEncode(api.puts.last)), {
      'on': false, 'percent': 20, 'tiers': ['standard', 'premium'], 'days': 14, 'until': null, 'last_day': true,
      'email_welcome': true, 'email_last_day': true, 'email_payment': false,
    });
    expect(_field(tester, 'welcome-percent'), '35');
    expect(_status(tester), 'Changes not saved yet');

    // Cancel of the emails card puts its switches back, and leaves the voucher card alone.
    await _tap(tester, find.byKey(const Key('welcome-email-payment')));
    await _tap(tester, find.byKey(const Key('welcome-emails-cancel')));
    expect(_switch(tester, 'welcome-email-payment'), isFalse);
    expect(_field(tester, 'welcome-percent'), '35');
    expect(api.puts.length, 2);
    expect(tester.takeException(), isNull);
  });

  testWidgets('before the database update 057: the notice, and an email cannot be turned on', (tester) async {
    final api = await _open(tester, server: (api) {
      api.emails = {
        'ready': false,
        'sent': {'welcome': 0, 'last_day': 0, 'payment': 0},
        'daily_cap': 100,
      };
    });
    expect(find.text('The database update for the emails (057) has not been run yet. The three emails can be turned on after it.'), findsOneWidget);
    for (final kind in const ['welcome', 'last_day', 'payment']) {
      expect(tester.widget<Switch>(find.byKey(Key('welcome-email-$kind'))).onChanged, isNull, reason: kind);
    }
    expect(_enabled(tester, _saveEmails), isFalse);
    expect(find.textContaining('in the last 30 days'), findsNothing);
    // The voucher itself is saved as before.
    await _type(tester, 'welcome-percent', '30');
    await _tap(tester, find.byKey(_save));
    expect((api.puts.single as Map).keys.toSet(), {'on', 'percent', 'tiers', 'days', 'until', 'last_day'});
    expect(tester.takeException(), isNull);
  });

  testWidgets('what the server refuses for the emails is said in their card, and the switches keep what was chosen', (tester) async {
    final api = await _open(tester, server: (api) => api.emails = _mailReady);
    expect(find.byKey(const Key('welcome-emails-notice')), findsNothing);
    // The page says the emails are ready, but this server still refuses (its own check is a minute old).
    api.refusal = ApiException(message: 'Run the offer emails migration first (backend/database/run-offer-emails-migration.js).', statusCode: 503, details: {'code': 'EMAILS_NOT_READY'});
    await _tap(tester, find.byKey(const Key('welcome-email-last_day')));
    await _tap(tester, find.byKey(_saveEmails));
    await tester.tap(find.widgetWithText(FilledButton, 'Turn on'));
    await tester.pumpAndSettle();
    expect(_emailStatus(tester), 'The database update for these emails (057) has not been run yet.');
    expect(_switch(tester, 'welcome-email-last_day'), isTrue);
    expect(_enabled(tester, _saveEmails), isTrue);
    // Changing a switch takes the refusal away.
    await _tap(tester, find.byKey(const Key('welcome-email-payment')));
    expect(_emailStatus(tester), 'Changes not saved yet');
    expect(tester.takeException(), isNull);
  });

  testWidgets('a server from before the emails: no emails card, the voucher works as before', (tester) async {
    final api = await _open(tester);
    expect(find.text('Emails'), findsNothing);
    expect(find.byKey(_saveEmails), findsNothing);
    expect(find.byKey(const Key('welcome-email-welcome')), findsNothing);
    await _type(tester, 'welcome-percent', '30');
    await _tap(tester, find.byKey(_save));
    expect((api.puts.single as Map).keys.toSet(), {'on', 'percent', 'tiers', 'days', 'until', 'last_day'});
    expect(tester.takeException(), isNull);
  });

  testWidgets('a server before the welcome voucher: the offers screen works, and the tab says what is missing', (tester) async {
    final api = await _show(tester, server: (api) {
      api.summaryKnows = false;
      api.hasRoutes = false;
    });
    // The summary says nothing about it: the list is there, and the tab shows no state.
    expect(find.text('K7QP-M2XD'), findsOneWidget);
    expect(find.text('Welcome voucher'), findsOneWidget);
    expect(_onTab('On'), findsNothing);
    expect(_onTab('Off'), findsNothing);
    expect(tester.takeException(), isNull);

    await _openTab(tester);
    expect(find.text('The welcome voucher is not on this server yet. Update the server, then try again.'), findsOneWidget);
    expect(find.byKey(_save), findsNothing);
    expect(tester.takeException(), isNull);

    // Once the server is updated (its summary still silent here), the tab reads its own state.
    api.hasRoutes = true;
    await tester.tap(find.text('Try again'));
    await tester.pumpAndSettle();
    expect(find.text('Welcome voucher for new accounts'), findsOneWidget);
    expect(_onTab('Off'), findsOneWidget);

    // The other tabs are as before.
    await tester.tap(find.text('Vouchers'));
    await tester.pumpAndSettle();
    expect(find.text('K7QP-M2XD'), findsOneWidget);
    await tester.tap(find.text('Gifts'));
    await tester.pumpAndSettle();
    expect(find.text('No gift yet'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });

  testWidgets('it fits a 375 px phone, a tablet and a wide screen, in English and French', (tester) async {
    for (final size in const [_phone, Size(800, 1200), _wide]) {
      for (final lang in const ['en', 'fr']) {
        final fr = lang == 'fr';
        await _open(tester, size: size, lang: lang, server: (api) {
          api.config = {'on': true, 'percent': 20, 'tiers': ['standard', 'exam', 'premium'], 'days': 60, 'until': '2027-09-30', 'last_day': true};
          api.stats = {'given': 12840, 'running': 1260, 'seen': 11900, 'used': 3210, 'discount_total': 1861800, 'paid_total': 7447200};
          api.emails = {
            'ready': true,
            'sent': {'welcome': 12840, 'last_day': 3210, 'payment': 1260},
            'daily_cap': 100,
          };
        });
        final page = find.byType(Scrollable).first;
        expect(find.text(fr ? 'Bon de bienvenue des nouveaux comptes' : 'Welcome voucher for new accounts'), findsOneWidget, reason: '$size $lang');
        expect(tester.takeException(), isNull, reason: '$size $lang');

        // Something to save: the line and its two buttons, the longest state of the card.
        await _type(tester, 'welcome-percent', '95');
        expect(find.byKey(const Key('welcome-cancel')), findsOneWidget);
        expect(tester.takeException(), isNull, reason: '$size $lang, changed');

        // Down the whole tab, to the vouchers already given.
        for (var i = 0; i < 8; i++) {
          await tester.drag(page, const Offset(0, -260), warnIfMissed: false);
          await tester.pumpAndSettle();
          expect(tester.takeException(), isNull, reason: '$size $lang, scrolled $i');
        }
        expect(find.text(fr ? 'Mettre fin aux bons donnés' : 'End the vouchers given'), findsOneWidget);

        // The emails card, with the three switches turned on and its own question.
        expect(find.text(fr ? 'E-mails' : 'Emails'), findsOneWidget, reason: '$size $lang');
        expect(find.text(fr ? 'Paiement non terminé' : 'Unfinished payment'), findsOneWidget, reason: '$size $lang');
        for (final kind in const ['welcome', 'last_day', 'payment']) {
          await _tap(tester, find.byKey(Key('welcome-email-$kind')));
        }
        expect(find.byKey(const Key('welcome-emails-cancel')), findsOneWidget);
        expect(tester.takeException(), isNull, reason: '$size $lang, emails changed');
        await _tap(tester, find.byKey(_saveEmails));
        expect(find.text(fr ? 'Activer 3 e-mails ?' : 'Turn on 3 emails?'), findsOneWidget);
        expect(tester.takeException(), isNull, reason: '$size $lang, emails question');
        await tester.tap(find.widgetWithText(TextButton, fr ? 'Annuler' : 'Cancel'));
        await tester.pumpAndSettle();

        // The two questions fit too.
        await _tap(tester, find.byKey(_save));
        expect(find.text(fr ? 'Enregistrer le nouveau bon de bienvenue ?' : 'Save the new welcome voucher?'), findsOneWidget);
        expect(tester.takeException(), isNull, reason: '$size $lang, save question');
        await tester.tap(find.widgetWithText(TextButton, fr ? 'Annuler' : 'Cancel'));
        await tester.pumpAndSettle();
        await _tap(tester, find.byKey(const Key('welcome-end')));
        expect(find.byType(AlertDialog), findsOneWidget);
        expect(tester.takeException(), isNull, reason: '$size $lang, end question');
        await tester.tap(find.widgetWithText(TextButton, fr ? 'Annuler' : 'Cancel'));
        await tester.pumpAndSettle();
        expect(tester.takeException(), isNull, reason: '$size $lang, end');
      }
    }
  });
}
