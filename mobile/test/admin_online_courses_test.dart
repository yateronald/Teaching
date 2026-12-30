import 'package:dio/dio.dart';
import 'package:flutter/material.dart';
import 'package:flutter_localizations/flutter_localizations.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:intl/date_symbol_data_local.dart';
import 'package:mobile/core/api/api_client.dart';
import 'package:mobile/core/auth/token_storage.dart';
import 'package:mobile/features/admin/common/admin_nav.dart';
import 'package:mobile/features/admin/demo_requests/demo_detail_panel.dart';
import 'package:mobile/features/admin/online_courses/free_trial_panel.dart';
import 'package:mobile/features/admin/online_courses/books_screen.dart';
import 'package:mobile/features/admin/online_courses/online_config_screen.dart';
import 'package:mobile/features/admin/online_courses/online_certificates_tab.dart';
import 'package:mobile/features/admin/online_courses/online_points_tab.dart';
import 'package:mobile/features/admin/online_courses/online_courses_model.dart';
import 'package:mobile/features/admin/online_courses/online_courses_screen.dart';

class _NoSession extends TokenStorage {
  @override
  Future<String?> getToken() async => null;
  @override
  Future<String?> getUserJson() async => null;
  @override
  Future<void> clearSession() async {}
}

class _FakeOnlineApi extends ApiClient {
  _FakeOnlineApi() : super(customBaseUrl: 'http://test.invalid/api');

  final sent = <String, dynamic>{};
  final queries = <String, Map<String, dynamic>?>{};

  String _mode = 'free';

  static final Map<String, dynamic> _catalog = {
    'configured': true,
    'currency': 'USD',
    'discounts': {'quarterly': 10, 'yearly': 20},
    'premium_ai_credits': 30,
    'tiers': {
      'free': {'active': true},
      'standard': {
        'active': true,
        'periods': {
          'monthly': {'code': 'standard-monthly', 'amount': 999, 'currency': 'USD', 'days': 30, 'discount_pct': 0, 'recurring': false, 'active': true},
          'quarterly': {'code': 'standard-quarterly', 'amount': 2697, 'currency': 'USD', 'days': 90, 'discount_pct': 10, 'recurring': false, 'active': true},
          'yearly': {'code': 'standard-yearly', 'amount': 9590, 'currency': 'USD', 'days': 365, 'discount_pct': 20, 'recurring': false, 'active': true},
        },
      },
      'premium': {
        'active': true,
        'periods': {
          'monthly': {'code': 'premium-monthly', 'amount': 1499, 'currency': 'USD', 'days': 30, 'discount_pct': 0, 'recurring': false, 'active': true},
          'quarterly': {'code': 'premium-quarterly', 'amount': 4047, 'currency': 'USD', 'days': 90, 'discount_pct': 10, 'recurring': false, 'active': true},
          'yearly': {'code': 'premium-yearly', 'amount': 14390, 'currency': 'USD', 'days': 365, 'discount_pct': 20, 'recurring': false, 'active': true},
        },
      },
    },
  };

  Map<String, dynamic> _billing() => {
        'mode': 'test',
        'learn_mode': _mode,
        'callback_url': 'https://api.learnfrenchwithnatives.com/api/learn/billing/callback',
        'webhook_url': 'https://api.learnfrenchwithnatives.com/api/learn/billing/webhook/paystack',
        'currencies': ['USD', 'EUR', 'CAD', 'XOF'],
        'merchant_currencies': ['XOF'],
        'fx_usd_xof': {'rate': 605.0, 'source': 'live'},
        'catalog': _catalog,
        'offers': [
          {
            'id': 1,
            'code': 'premium-monthly',
            'name_en': 'Premium — Monthly',
            'name_fr': 'Premium — Mensuel',
            'plan_tier': 'premium',
            'billing_period': 'monthly',
            'discount_pct': 0,
            'days': 30,
            'amount': 1499,
            'currency': 'USD',
            'recurring': false,
            'active': true,
            'sort': 1,
          },
        ],
        'stats': {'paid': 12, 'review': 1, 'subscriptions': 4, 'problems': 0},
      };

  static final Map<String, dynamic> _trial = {
    'ready': true,
    'config': {'on': false, 'days': 7, 'ce': 0, 'co': 0, 'ee': 0, 'eo': 0},
    'updated_at': null,
    'updated_by': null,
    'notices': {
      'trial': {'on': true, 'days': 1},
      'gift': {'on': true, 'days': 1},
      'plan': {'on': true, 'days': 1},
    },
    'notices_updated_at': null,
    'notices_updated_by': null,
    'stats': {'given': 12, 'running': 5, 'customers': 2, 'refused_30d': 1},
    'notices_sent_30d': {'trial': 3, 'gift': 0, 'plan': 0},
    'limits': {'days': 90, 'credits': 50, 'notice_days': 30, 'all_series': 999, 'attempts': 3},
    'series': {
      'ce': {'free': 2, 'more': 38},
      'co': {'free': 2, 'more': 38},
    },
  };

  static final Map<String, dynamic> _routes = {
    '/admin/learners': {
      'rows': [
        {
          'id': 11,
          'first_name': 'Olivera',
          'last_name': 'Diallo',
          'email': 'olivera@example.com',
          'role': 'learner',
          'is_active': true,
          'created_at': '2026-11-23T10:00:00Z',
          'signup_source': 'email',
          'email_verified': true,
          'learn_access': 'free',
          'country': 'Canada',
          'whatsapp': '+15145550199',
          'french_level': 'A2',
          'google_linked': false,
          'organization_id': null,
          'organization': null,
          'organization_access': null,
          'premium': false,
          'premium_tier': null,
          'premium_until': null,
          'premium_via_company': false,
          'request_id': 77,
          'requested_at': '2026-11-23T12:00:00Z',
          'request_message': 'Ready for TEF prep!',
          'last_seen_at': '2026-11-24T10:00:00Z',
        },
        {
          'id': 12,
          'first_name': 'Tahera',
          'last_name': 'Bashar',
          'email': 'tahera@example.com',
          'role': 'student',
          'is_active': true,
          'created_at': '2026-11-16T10:00:00Z',
          'signup_source': 'portal',
          'email_verified': true,
          'learn_access': 'free',
          'country': 'France',
          'whatsapp': null,
          'french_level': 'B2',
          'google_linked': false,
          'organization_id': null,
          'organization': null,
          'organization_access': null,
          'premium': true,
          'premium_tier': 'standard',
          'premium_until': '2027-02-16T23:59:59Z',
          'premium_via_company': false,
          'request_id': null,
          'last_seen_at': null,
        },
        {
          'id': 13,
          'first_name': 'Awa',
          'last_name': 'Traore',
          'email': 'awa@example.com',
          'role': 'learner',
          'is_active': true,
          'created_at': '2026-12-20T10:00:00Z',
          'signup_source': 'email',
          'email_verified': true,
          'learn_access': 'free',
          'premium': false,
          'trial_until': '2099-12-27T10:00:00Z',
          'request_id': null,
          'last_seen_at': null,
        },
      ],
      'total': 3,
      'page': 1,
      'limit': 25,
      'stats': {
        'learners': 6,
        'total_people': 9,
        'portal_people': 3,
        'new_week': 6,
        'premium_people': 4,
        'standard_people': 1,
        'premium_tier_people': 3,
        'active_7d': 5,
        'open_requests': 1,
      },
    },
    '/admin/learners/11': {
      'user': {
        'id': 11,
        'first_name': 'Olivera',
        'last_name': 'Diallo',
        'email': 'olivera@example.com',
        'role': 'learner',
        'is_active': true,
        'created_at': '2026-11-23T10:00:00Z',
        'signup_source': 'email',
        'email_verified': true,
        'google_linked': false,
        'country': 'Canada',
        'whatsapp': '+15145550199',
        'french_level': 'A2',
        'lang': 'en',
        'marketing_opt_in': true,
        'learn_access': 'free',
        'organization': null,
      },
      'access': {'level': 'free', 'plan': 'free', 'website': true, 'premium': null},
      'licenses': [
        {
          'id': 90,
          'tier': 'premium',
          'source': 'manual',
          'starts_at': '2026-11-24T00:00:00Z',
          'ends_at': null,
          'reason': 'Gift week',
          'created_at': '2026-11-24T00:00:00Z',
          'via_company': false,
          'active': true,
          'created_by_name': 'Yao Maxime',
        },
      ],
      'history': [
        {
          'action': 'premium_requested',
          'detail': {'message': 'Ready for TEF prep!'},
          'created_at': '2026-11-23T12:00:00Z',
          'actor_name': 'Olivera Diallo',
        },
      ],
      'requests': [
        {'id': 77, 'message': 'Ready for TEF prep!', 'status': 'open', 'created_at': '2026-11-23T12:00:00Z'},
      ],
      'devices': 1,
      'lessons_opened_30d': 14,
    },
    '/admin/learners/13': {
      'user': {
        'id': 13,
        'first_name': 'Awa',
        'last_name': 'Traore',
        'email': 'awa@example.com',
        'role': 'learner',
        'is_active': true,
        'created_at': '2026-12-20T10:00:00Z',
        'signup_source': 'email',
        'email_verified': true,
        'learn_access': 'free',
      },
      'access': {
        'level': 'premium',
        'plan': 'trial',
        'website': true,
        'premium': null,
        'trial': {'state': 'running', 'days': 7, 'starts_at': '2026-12-20T10:00:00Z', 'until': '2099-12-27T10:00:00Z', 'ce': 3, 'co': 999, 'ee': 2, 'eo': 0},
      },
      'licenses': [],
      'history': [],
      'requests': [],
      'devices': 1,
      'lessons_opened_30d': 2,
    },
    '/admin/learners/trial': _trial,
    '/admin/learners/organizations': {
      'rows': [
        {
          'id': 4,
          'name': 'SGTL Formation',
          'status': 'active',
          'learn_access': 'free',
          'accounts': 5,
          'premium': true,
          'premium_tier': 'premium',
          'premium_until': '2027-06-30T23:59:59Z',
        },
      ],
    },
    '/admin/learners/billing/payments': {
      'rows': [
        {
          'id': 301,
          'reference': 'pay_ref_review_001',
          'amount': 900000,
          'currency': 'XOF',
          'display_amount': 1499,
          'display_currency': 'USD',
          'invoice_number': 'INV-2026-0042',
          'days': 30,
          'status': 'review',
          'status_detail': 'Waiting confirmation',
          'created_at': '2026-11-24T09:00:00Z',
          'paid_at': null,
          'renewal': false,
          'first_name': 'Olivera',
          'last_name': 'Diallo',
          'email': 'olivera@example.com',
          'offer': 'Premium — Monthly',
          'premium_until': null,
        },
        // A payment Polar took (our receipt) and one Paystack took (our invoice).
        {
          'id': 302,
          'reference': 'lfwn-polar-paid-0001',
          'provider': 'polar',
          'amount': 2880,
          'currency': 'USD',
          'display_amount': 2880,
          'display_currency': 'USD',
          'invoice_number': 'LFWN-2026-00302',
          'days': 90,
          'status': 'success',
          'status_detail': null,
          'created_at': '2026-12-28T09:00:00Z',
          'paid_at': '2026-12-28T09:01:00Z',
          'renewal': false,
          'first_name': 'Polly',
          'last_name': 'Test',
          'email': 'polly@example.com',
          'offer': 'Standard — 3 Months',
          'premium_until': '2027-03-28T09:01:00Z',
        },
        {
          'id': 303,
          'reference': 'pay_ref_paid_003',
          'provider': 'paystack',
          'amount': 900000,
          'currency': 'XOF',
          'display_amount': 1499,
          'display_currency': 'USD',
          'invoice_number': 'LFWN-2026-00303',
          'days': 30,
          'status': 'success',
          'status_detail': null,
          'created_at': '2026-12-20T09:00:00Z',
          'paid_at': '2026-12-20T09:01:00Z',
          'renewal': false,
          'first_name': 'Ana',
          'last_name': 'Test',
          'email': 'ana@example.com',
          'offer': 'Premium — Monthly',
          'premium_until': '2027-01-20T09:01:00Z',
        },
      ],
      'total': 3,
      'page': 1,
      'limit': 25,
      'summary': {
        'all': 1,
        'success': 0,
        'review': 1,
        'failed': 0,
        'refunded': 0,
        'initialized': 0,
        'revenue': [
          {'currency': 'USD', 'amount': 14990},
        ],
      },
    },
  };

  /// The usual number of free chapters, and the books that have their own.
  int _usualFree = 1;
  final Map<String, int> _ownFree = {};

  Map<String, dynamic> _books() {
    Map<String, dynamic> book(String id, String title, int exercises, List<String> names) => {
          'id': id,
          'title': title,
          'exercises': exercises,
          'chapters': [
            for (final (i, name) in names.indexed) {'id': '$id$i', 'mark': '${i + 1}', 'name': name},
          ],
          'own': _ownFree[id],
          'free': _ownFree[id] ?? _usualFree,
          'updated_at': _ownFree.containsKey(id) ? '2026-12-30T10:00:00Z' : null,
          'updated_by': _ownFree.containsKey(id) ? 'Yao Maxime' : null,
        };
    return {
      'mode': _mode,
      'max': 99,
      'usual': {'free': _usualFree, 'updated_at': null, 'updated_by': null},
      'books': [
        book('un-temps-pour-tout', 'Un temps pour tout', 46, ['Le présent', 'Le passé récent', 'Le passé composé', 'L’imparfait', 'Le plus-que-parfait']),
        book('tcf-canada-ecrit', 'TCF Canada, Expression écrite', 97, ['The test at a glance', 'The method', 'Twelve messages']),
      ],
    };
  }

  Response<T> _ok<T>(String path, dynamic data) => Response<T>(requestOptions: RequestOptions(path: path), statusCode: 200, data: data as T);

  @override
  Future<Response<T>> get<T>(String path, {Map<String, dynamic>? queryParameters, Options? options}) async {
    final bare = path.split('?').first;
    queries[bare] = queryParameters;
    if (bare == '/admin/learners/mode') {
      return _ok<T>(path, {'mode': _mode, 'updated_at': '2026-11-24T12:00:00Z', 'updated_by': 'Yao Maxime'});
    }
    if (bare == '/admin/learners/billing') {
      return _ok<T>(path, _billing());
    }
    if (bare == '/admin/learners/books') return _ok<T>(path, _books());
    return _ok<T>(path, _routes[bare] ?? <String, dynamic>{});
  }

  @override
  Future<Response<T>> post<T>(String path, {dynamic data, Map<String, dynamic>? queryParameters, Options? options, ProgressCallback? onSendProgress}) async {
    sent[path] = data;
    if (path.endsWith('/recheck')) return _ok<T>(path, {'ok': true, 'outcome': 'success'});
    return _ok<T>(path, {'ok': true});
  }

  @override
  Future<Response<T>> put<T>(String path, {dynamic data, Map<String, dynamic>? queryParameters, Options? options}) async {
    sent[path] = data;
    if (path == '/admin/learners/mode' && data is Map) {
      _mode = '${data['mode']}';
      return _ok<T>(path, {'mode': _mode, 'updated_at': '2026-11-24T12:30:00Z', 'updated_by': 'Yao Maxime'});
    }
    if (path.startsWith('/admin/learners/books') && data is Map) {
      final free = data['free'] as int?;
      final id = path.substring('/admin/learners/books'.length).replaceFirst('/', '');
      if (id.isEmpty) {
        _usualFree = free!;
      } else if (free == null) {
        _ownFree.remove(id);
      } else {
        _ownFree[id] = free;
      }
      return _ok<T>(path, _books());
    }
    if (path == '/admin/learners/trial' && data is Map) {
      return _ok<T>(path, {..._trial, 'config': data, 'updated_at': '2026-12-21T10:00:00Z', 'updated_by': 'Yao Maxime'});
    }
    if (path == '/admin/learners/trial/notices' && data is Map) {
      return _ok<T>(path, {..._trial, 'notices': data, 'notices_updated_at': '2026-12-21T10:00:00Z', 'notices_updated_by': 'Yao Maxime'});
    }
    if (path == '/admin/learners/billing/plans') {
      return _ok<T>(path, {'ok': true, 'catalog': _catalog, 'offers': _billing()['offers']});
    }
    return _ok<T>(path, {'ok': true});
  }
}

Future<_FakeOnlineApi> _show(WidgetTester tester, Widget screen, {Size size = const Size(360, 780), String lang = 'en'}) async {
  tester.view.physicalSize = size;
  tester.view.devicePixelRatio = 1;
  addTearDown(tester.view.reset);
  final api = _FakeOnlineApi();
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
        home: Scaffold(body: screen),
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

  testWidgets('Online courses fits 360px phone and 1200px tablet in EN & FR without overflow', (tester) async {
    for (final lang in ['en', 'fr']) {
      for (final size in [const Size(360, 780), const Size(1200, 900)]) {
        await _show(tester, const OnlineCoursesScreen(), size: size, lang: lang);
        // The page title sits in the shell's app bar on phones, so it is not
        // asserted here: the learner card is what must fit.
        await tester.scrollUntilVisible(find.text('Olivera Diallo'), 250, scrollable: find.byType(Scrollable).first);
        expect(find.text('Olivera Diallo'), findsOneWidget);
        expect(find.text('+15145550199'), findsOneWidget);
        expect(tester.takeException(), isNull);
      }
    }
  });

  testWidgets('Website mode switcher asks for confirmation before PUT /admin/learners/mode', (tester) async {
    final api = await _show(tester, const OnlineCoursesScreen(), size: const Size(1200, 900));
    // The switch lives in the Configuration panel.
    await tester.tap(find.textContaining('Configure').first);
    await tester.pumpAndSettle();
    await tester.tap(find.text('Paid plans').last);
    await tester.pumpAndSettle();
    expect(find.text('Turn on paid plans?'), findsOneWidget);
    await tester.tap(find.text('Cancel'));
    await tester.pumpAndSettle();
    expect(api.sent['/admin/learners/mode'], isNull);

    await tester.tap(find.text('Paid plans').last);
    await tester.pumpAndSettle();
    await tester.tap(find.text('Turn on paid plans'));
    await tester.pumpAndSettle();
    expect(api.sent['/admin/learners/mode'], {'mode': 'premium'});
    expect(tester.takeException(), isNull);
  });

  for (final size in [const Size(360, 780), const Size(1200, 900)]) {
    for (final lang in ['en', 'fr']) {
      testWidgets('Books: each book is given its own setting, or follows the usual one ($lang, ${size.width.round()})', (tester) async {
        final fr = lang == 'fr';
        final api = await _show(tester, const OnlineBooksScreen(), size: size, lang: lang);
        final usual = fr ? 'Habituel (premier chapitre gratuit)' : 'Usual setting (first chapter free)';
        final one = fr ? 'Premier chapitre gratuit' : 'First chapter free';
        final two = fr ? '2 premiers chapitres gratuits' : 'First 2 chapters free';
        final whole = fr ? 'Livre entier gratuit' : 'Whole book free';
        final save = fr ? 'Enregistrer' : 'Save';

        Future<void> press(Finder f) async {
          await tester.ensureVisible(f);
          await tester.pumpAndSettle();
          await tester.tap(f);
          await tester.pumpAndSettle();
        }

        Future<void> choose(Finder list, String option) async {
          await press(list);
          await press(find.text(option).last);
        }

        final scroll = find.byType(Scrollable).first;
        await tester.scrollUntilVisible(find.text(fr ? 'Gratuit : Le présent. 4 chapitres avec un forfait.' : 'Free: Le présent. 4 chapters with a plan.'), 120, scrollable: scroll);

        // The first book, whole: shown at once, sent only with Save.
        await choose(find.text(usual).first, whole);
        expect(find.text(fr ? 'Les 5 chapitres sont ouverts à tous les comptes, sans forfait.' : 'Every account can read all 5 chapters, without a plan.'), findsOneWidget);
        expect(api.sent.keys.where((k) => k.startsWith('/admin/learners/books')), isEmpty);
        await press(find.text(fr ? 'Annuler' : 'Cancel'));
        expect(find.text(save), findsNothing);
        expect(find.text(whole), findsNothing);

        await choose(find.text(usual).first, whole);
        await press(find.text(save));
        expect(api.sent['/admin/learners/books/un-temps-pour-tout'], {'free': 99});
        expect(find.text(save), findsNothing);
        expect(find.textContaining('Yao Maxime'), findsOneWidget);

        // The other one still follows the usual setting, which changes for it alone.
        await tester.pump(const Duration(seconds: 6));
        await tester.drag(scroll, const Offset(0, 2000));
        await tester.pumpAndSettle();
        await choose(find.text(one).first, two);
        await press(find.text(save));
        expect(api.sent['/admin/learners/books'], {'free': 2});
        await tester.scrollUntilVisible(find.text(fr ? 'Gratuit : The test at a glance, The method. 1 chapitre avec un forfait.' : 'Free: The test at a glance, The method. 1 chapter with a plan.'), 120, scrollable: scroll);

        // Back to the usual setting: null is sent.
        await tester.pump(const Duration(seconds: 6));
        await choose(find.text(whole).first, fr ? 'Habituel (2 premiers chapitres gratuits)' : 'Usual setting (first 2 chapters free)');
        await press(find.text(save));
        expect(api.sent['/admin/learners/books/un-temps-pour-tout'], {'free': null});
        expect(tester.takeException(), isNull);
        await tester.pump(const Duration(seconds: 6));
      });
    }
  }

  testWidgets('Configuration is a screen of the menu: same settings, no side panel, and it leads to the tabs', (tester) async {
    for (final lang in ['en', 'fr']) {
      final went = <int>[];
      final api = await _show(tester, OnlineConfigScreen(onNavigate: went.add), lang: lang);
      final fr = lang == 'fr';
      // The same settings as the panel, without its title bar and close button.
      expect(find.text('Configuration'), findsOneWidget);
      expect(find.byIcon(Icons.close), findsNothing);
      expect(find.text(fr ? 'Forfaits payants' : 'Paid plans'), findsWidgets);
      expect(tester.takeException(), isNull, reason: 'fits a 360px phone ($lang)');

      // The access mode is changed here, after the same confirmation.
      if (!fr) {
        await tester.tap(find.text('Paid plans').last);
        await tester.pumpAndSettle();
        expect(find.text('Turn on paid plans?'), findsOneWidget);
        await tester.tap(find.text('Turn on paid plans'));
        await tester.pumpAndSettle();
        expect(api.sent['/admin/learners/mode'], {'mode': 'premium'});
      }

      // "Plans & pricing" lives in a tab of the Online courses screen: the menu goes there.
      final link = find.text(fr ? 'Forfaits et tarifs' : 'Plans & pricing');
      await tester.scrollUntilVisible(link, 200, scrollable: find.byType(Scrollable).first);
      await tester.ensureVisible(link);
      await tester.pumpAndSettle();
      await tester.tap(link);
      await tester.pumpAndSettle();
      expect(went, [AdminTab.onlineCourses]);
      final scope = ProviderScope.containerOf(tester.element(find.byType(OnlineConfigScreen)));
      expect(scope.read(onlineTabRequestProvider), 'payments');
      expect(tester.takeException(), isNull);
      // The next language starts from a fresh screen, at its top.
      await tester.pumpWidget(const SizedBox());
    }
  });

  testWidgets('Inside the admin space, "Configure" opens the Configuration screen, and a tab asked for from there is shown', (tester) async {
    final went = <int>[];
    await _show(tester, OnlineCoursesScreen(onNavigate: went.add), size: const Size(1200, 900));
    await tester.tap(find.textContaining('Configure').first);
    await tester.pumpAndSettle();
    expect(went, [AdminTab.onlineConfig]);
    expect(find.text('Access & sales'.toUpperCase()), findsNothing, reason: 'no side panel over the screen');

    // The Configuration screen asks for the certificates tab.
    final scope = ProviderScope.containerOf(tester.element(find.byType(OnlineCoursesScreen)));
    scope.read(onlineTabRequestProvider.notifier).state = 'certificates';
    await tester.pumpAndSettle();
    expect(scope.read(onlineTabRequestProvider), isNull, reason: 'the request is taken once');
    expect(find.byType(OnlineCertificatesTab), findsOneWidget);
    expect(tester.takeException(), isNull);
  });

  testWidgets('A tab asked for before the Online courses screen was ever opened is shown when it opens', (tester) async {
    tester.view.physicalSize = const Size(1200, 900);
    tester.view.devicePixelRatio = 1;
    addTearDown(tester.view.reset);
    await tester.pumpWidget(
      ProviderScope(
        overrides: [
          apiClientProvider.overrideWithValue(_FakeOnlineApi()),
          tokenStorageProvider.overrideWithValue(_NoSession()),
          onlineTabRequestProvider.overrideWith((ref) => 'points'),
        ],
        child: const MaterialApp(home: Scaffold(body: OnlineCoursesScreen())),
      ),
    );
    await tester.pumpAndSettle();
    expect(find.byType(OnlinePointsTab), findsOneWidget);
    final scope = ProviderScope.containerOf(tester.element(find.byType(OnlineCoursesScreen)));
    expect(scope.read(onlineTabRequestProvider), isNull);
    expect(tester.takeException(), isNull);
  });

  testWidgets('Learner detail panel opens, activates Standard plan, dismisses request, and revokes license', (tester) async {
    final api = await _show(tester, const OnlineCoursesScreen(), size: const Size(1200, 1200));
    await tester.tap(find.text('Olivera Diallo'));
    await tester.pumpAndSettle();

    await tester.scrollUntilVisible(find.textContaining('Ready for TEF prep!').last, 250, scrollable: find.byType(Scrollable).last);
    expect(find.textContaining('Ready for TEF prep!'), findsWidgets);
    await tester.tap(find.text('Dismiss request'));
    await tester.pumpAndSettle();
    expect(api.sent['/admin/learners/requests/77/dismiss'], isNotNull);

    final standardSegment = find.descendant(
      of: find.byWidgetPredicate((w) => w is SegmentedButton),
      matching: find.text('Standard'),
    );
    await tester.scrollUntilVisible(standardSegment, 250, scrollable: find.byType(Scrollable).last);
    await tester.tap(standardSegment);
    await tester.pumpAndSettle();
    await tester.tap(find.text('Activate Standard'));
    await tester.pumpAndSettle();
    final granted = api.sent['/admin/learners/11/premium'] as Map;
    expect(granted['tier'], 'standard');

    await tester.scrollUntilVisible(find.text('End active plan now'), 250, scrollable: find.byType(Scrollable).last);
    await tester.tap(find.text('End active plan now'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('End Plan'));
    await tester.pumpAndSettle();
    expect(api.sent['/admin/learners/11/premium/revoke'], isNotNull);
    expect(tester.takeException(), isNull);
  });

  testWidgets('Companies tab manages website access and company plans', (tester) async {
    final api = await _show(tester, const OnlineCoursesScreen(), size: const Size(1200, 900));
    await tester.tap(find.text('Companies'));
    await tester.pumpAndSettle();
    expect(find.text('SGTL Formation'), findsOneWidget);

    await tester.tap(find.text('Change plan'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Activate Company Plan'));
    await tester.pumpAndSettle();
    final compGrant = api.sent['/admin/learners/organizations/4/premium'] as Map;
    expect(compGrant['tier'], 'premium');
    expect(tester.takeException(), isNull);
  });

  testWidgets('Plans & payments studio recalculates discounts, saves plans, and rechecks review payment', (tester) async {
    final api = await _show(tester, const OnlineCoursesScreen(), size: const Size(1200, 1200));
    await tester.tap(find.text('Plans & payments'));
    await tester.pumpAndSettle();

    expect(find.text('Paystack Checkout Gateway'), findsOneWidget);
    expect(find.text('INV-2026-0042 · Waiting confirmation'), findsOneWidget);

    // Changing quarterly discount from 10% to 20% updates quarterly prices live:
    // Standard 9.99 * 3 * 0.8 = 23.98; Premium 14.99 * 3 * 0.8 = 35.98
    await tester.scrollUntilVisible(find.byKey(const Key('billing-q-disc')), 200, scrollable: find.byType(Scrollable).first);
    await tester.enterText(find.byKey(const Key('billing-q-disc')), '20');
    await tester.pumpAndSettle();

    final stdQField = tester.widget<TextFormField>(find.byKey(const Key('price-standard-quarterly')));
    expect(stdQField.controller?.text, '23.98');

    await tester.scrollUntilVisible(find.byKey(const Key('billing-save-plans')), 200, scrollable: find.byType(Scrollable).first);
    await tester.tap(find.byKey(const Key('billing-save-plans')));
    await tester.pumpAndSettle();
    final savedPlans = api.sent['/admin/learners/billing/plans'] as Map;
    expect((savedPlans['discounts'] as Map)['quarterly'], 20);

    // Dismiss floating save SnackBar before scrolling/tapping bottom ledger button.
    await tester.pump(const Duration(seconds: 5));
    await tester.pumpAndSettle();
    await tester.scrollUntilVisible(find.text('Ask Paystack'), 250, scrollable: find.byType(Scrollable).first);
    await tester.drag(find.byType(Scrollable).first, const Offset(0, -120));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Ask Paystack'));
    await tester.pumpAndSettle();
    expect(api.sent['/admin/learners/billing/payments/301/recheck'], isNotNull);
    expect(tester.takeException(), isNull);
  });

  testWidgets('A paid Polar payment offers our receipt, a paid Paystack payment our invoice', (tester) async {
    final api = await _show(tester, const OnlineCoursesScreen(), size: const Size(1200, 1200));
    await tester.tap(find.text('Plans & payments'));
    await tester.pumpAndSettle();
    final list = find.byType(Scrollable).first;

    await tester.scrollUntilVisible(find.byKey(const Key('payment-invoice-303')), 250, scrollable: list);
    expect(find.descendant(of: find.byKey(const Key('payment-invoice-303')), matching: find.text('Invoice PDF')), findsOneWidget);
    expect(find.descendant(of: find.byKey(const Key('payment-invoice-302')), matching: find.text('Receipt PDF')), findsOneWidget);
    // A payment that is not paid has no document.
    expect(find.byKey(const Key('payment-invoice-301')), findsNothing);
    expect(find.text('Receipt by Polar'), findsNothing);

    // The receipt is asked at the same address as an invoice; a file that does not come says so.
    await tester.drag(list, const Offset(0, -120));
    await tester.pumpAndSettle();
    await tester.tap(find.byKey(const Key('payment-invoice-302')));
    await tester.pumpAndSettle();
    expect(api.queries.containsKey('/admin/learners/billing/payments/302/invoice.pdf'), isTrue);
    expect(find.text('Could not generate the receipt PDF. Try again in a moment.'), findsOneWidget);
    await tester.pump(const Duration(seconds: 5));
    await tester.pumpAndSettle();
    expect(tester.takeException(), isNull);
  });

  testWidgets('DemoDetailPanel renders WhatsApp quick action cleanly at 360px', (tester) async {
    await _show(
      tester,
      DemoDetailPanel(
        request: {
          'id': 5,
          'full_name': 'Amira Benali',
          'email': 'amira@example.com',
          'phone': '+33 6 38 42 19 75',
          'country': 'France',
          'timezone': 'Europe/Paris',
          'status': 'new',
          'interest': 'exam',
          'created_at': '2026-11-24T09:00:00Z',
        },
        onChanged: () async {},
      ),
      size: const Size(360, 780),
    );
    expect(find.text('WhatsApp'), findsNWidgets(2), reason: 'quick action button + contact info row');
    expect(tester.takeException(), isNull);
  });

  testWidgets('DemoDetailPanel handles long text fields gracefully at 360px', (tester) async {
    await _show(
      tester,
      DemoDetailPanel(
        request: {
          'id': 6,
          'full_name': 'Jean-Baptiste Emmanuel de la Fontaine-Montmorency',
          'email': 'jean.baptiste.very.long.email.address@international-french-organization.example.com',
          'phone': '+212 6 36 80 06 82',
          'country': 'Morocco',
          'timezone': 'Africa/Casablanca',
          'status': 'new',
          'interest': 'classes',
          'current_level': 'A1',
          'interested_level': 'C1',
          'has_previous_experience': true,
          'previous_study_method': 'University evening courses combined with Alliance Francaise workshops and conversation clubs over two years.',
          'expected_start_time': 'Immediately after completing my relocation paperwork next month',
          'preferred_schedule': 'Weekday evenings after 7 PM local time or Saturday mornings before noon.',
          'learning_goals': 'Reach C1 level for TEF Canada immigration and lead client meetings fluently in French without hesitation.',
          'expectations': 'Structured speaking practice, written feedback after every session, and realistic mock interviews.',
          'created_at': '2026-11-24T09:00:00Z',
        },
        onChanged: () async {},
      ),
      size: const Size(360, 780),
    );
    expect(find.text('Contact'), findsOneWidget);
    await tester.scrollUntilVisible(find.text('Learning Profile'), 250, scrollable: find.byType(Scrollable).first);
    expect(find.text('Learning Profile'), findsOneWidget);
    await tester.scrollUntilVisible(find.text('Goals & Expectations'), 250, scrollable: find.byType(Scrollable).first);
    expect(find.text('Goals & Expectations'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });

  testWidgets('Free trial settings are checked, confirmed, then saved with exactly the chosen values', (tester) async {
    final api = await _show(tester, const FreeTrialPanel(), size: const Size(1200, 2200));
    expect(find.text('Running now'), findsOneWidget);
    expect(find.textContaining('Nothing more than a free account'), findsOneWidget);

    await tester.tap(find.byKey(const Key('trial-on')));
    await tester.enterText(find.byKey(const Key('trial-days')), '120');
    await tester.pumpAndSettle();
    await tester.tap(find.byKey(const Key('trial-save')));
    await tester.pumpAndSettle();
    expect(find.text('Choose between 1 and 90 days.'), findsWidgets);
    expect(api.sent['/admin/learners/trial'], isNull);

    await tester.enterText(find.byKey(const Key('trial-days')), '7');
    Future<void> choose(String skill, String option) async {
      await tester.tap(find.byKey(Key('trial-$skill')));
      await tester.pumpAndSettle();
      await tester.tap(find.text(option).last);
      await tester.pumpAndSettle();
    }

    await choose('ce', 'A number');
    // The list and the number beside it are level.
    final list = tester.getRect(find.descendant(of: find.byKey(const Key('trial-ce')), matching: find.byType(InputDecorator)));
    final number = tester.getRect(find.descendant(of: find.byKey(const Key('trial-ce-count')), matching: find.byType(InputDecorator)));
    expect([number.top, number.bottom], [closeTo(list.top, .5), closeTo(list.bottom, .5)]);
    await tester.enterText(find.byKey(const Key('trial-ce-count')), '5');
    await choose('co', 'Every series');
    await choose('ee', 'With AI credits');
    await tester.enterText(find.byKey(const Key('trial-ee-count')), '2');
    await tester.pumpAndSettle();
    const sentence = '7 days with every course, 5 more reading series, every listening series and 2 writing corrections.';
    expect(find.text(sentence), findsOneWidget);

    await tester.tap(find.byKey(const Key('trial-save')));
    await tester.pumpAndSettle();
    expect(find.text('Give this free trial to every new account?'), findsOneWidget);
    await tester.tap(find.text('Cancel'));
    await tester.pumpAndSettle();
    expect(api.sent['/admin/learners/trial'], isNull);

    await tester.tap(find.byKey(const Key('trial-save')));
    await tester.pumpAndSettle();
    await tester.tap(find.text('Turn on'));
    await tester.pumpAndSettle();
    expect(api.sent['/admin/learners/trial'], {'on': true, 'days': 7, 'ce': 5, 'co': 999, 'ee': 2, 'eo': 0});
    expect(tester.takeException(), isNull);
  });

  testWidgets('Emails before the end are saved on their own, with days between 1 and 30', (tester) async {
    final api = await _show(tester, const FreeTrialPanel(), size: const Size(1200, 2200));
    await tester.enterText(find.byKey(const Key('notice-trial-days')), '31');
    await tester.tap(find.byKey(const Key('notices-save')));
    await tester.pumpAndSettle();
    expect(find.text('End of a free trial: choose between 1 and 30 days.'), findsOneWidget);
    expect(api.sent['/admin/learners/trial/notices'], isNull);

    await tester.enterText(find.byKey(const Key('notice-trial-days')), '2');
    await tester.tap(find.byKey(const Key('notice-gift-on')));
    await tester.pumpAndSettle();
    await tester.tap(find.byKey(const Key('notices-save')));
    await tester.pumpAndSettle();
    expect(api.sent['/admin/learners/trial/notices'], {
      'trial': {'on': true, 'days': 2},
      'gift': {'on': false, 'days': 1},
      'plan': {'on': true, 'days': 1},
    });
    expect(api.sent['/admin/learners/trial'], isNull);
    expect(tester.takeException(), isNull);
  });

  testWidgets('Free trial settings fit a 360px phone in EN & FR', (tester) async {
    for (final lang in ['en', 'fr']) {
      await _show(tester, const FreeTrialPanel(coursesFree: true), lang: lang);
      await tester.scrollUntilVisible(find.byKey(const Key('notices-save')), 250, scrollable: find.byType(Scrollable).first);
      expect(tester.takeException(), isNull);
    }
  });

  testWidgets('A learner on a free trial says so in the list, and the trial can be ended', (tester) async {
    final api = await _show(tester, const OnlineCoursesScreen(), size: const Size(1200, 1200));
    await tester.scrollUntilVisible(find.text('Awa Traore'), 250, scrollable: find.byType(Scrollable).first);
    expect(find.textContaining('Free trial · until'), findsOneWidget);
    await tester.tap(find.text('Awa Traore'));
    await tester.pumpAndSettle();

    final line = find.textContaining('Free trial: 7 days, every course, 3 reading series and every listening series, 2 writing AI credits');
    await tester.scrollUntilVisible(line, 250, scrollable: find.byType(Scrollable).last);
    expect(line, findsOneWidget);
    await tester.tap(find.text('End'));
    await tester.pumpAndSettle();
    expect(find.text('End this free trial now?'), findsOneWidget);
    expect(api.sent['/admin/learners/13/trial/end'], isNull);
    await tester.tap(find.text('End the trial'));
    await tester.pumpAndSettle();
    expect(api.sent['/admin/learners/13/trial/end'], isNotNull);
    expect(tester.takeException(), isNull);
  });

  test('OnlineFmt helpers calculate rounded prices and discounts accurately', () {
    expect(OnlineFmt.discountedPrice(9.99, 3, 10, 'USD'), 26.97);
    expect(OnlineFmt.discountedPrice(14.99, 12, 20, 'USD'), 143.90);
    expect(OnlineFmt.discountedPrice(5000, 3, 10, 'XOF'), 13500);
    expect(OnlineFmt.whatsappDigits('+1 (514) 555-0199'), '15145550199');
  });
}
