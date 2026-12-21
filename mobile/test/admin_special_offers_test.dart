import 'package:dio/dio.dart';
import 'package:flutter/material.dart';
import 'package:flutter_localizations/flutter_localizations.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:intl/date_symbol_data_local.dart';
import 'package:mobile/core/api/api_client.dart';
import 'package:mobile/core/auth/token_storage.dart';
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

/// Answers like backend/routes/adminOffers.js, without a network.
class _FakeOffersApi extends ApiClient {
  _FakeOffersApi() : super(customBaseUrl: 'http://test.invalid/api');

  final sent = <String, dynamic>{};
  final patched = <String, dynamic>{};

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
    'days': 3,
    'audience': 'free',
    'free_plan': 'premium',
    'premium_scope': 'both',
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
    switch (path) {
      case '/admin/offers/summary':
        return _ok<T>(path, {'active_vouchers': 1, 'uses': 3, 'discount_total': 1740, 'gifted_people': 10, 'gifts_sending': 0, 'polar': {'mode': 'test'}, 'plans': _plans});
      case '/admin/offers/vouchers':
        return _ok<T>(path, {
          'vouchers': [_voucher(1, 'K7QP-M2XD', 'active', audience: 'people'), _voucher(2, 'SUMMER25', 'ended')],
        });
      case '/admin/offers/gifts':
        return _ok<T>(path, {'gifts': [_gift]});
      case '/admin/offers/vouchers/1':
        return _ok<T>(path, {
          ..._voucher(1, 'K7QP-M2XD', 'active', audience: 'people'),
          'recipients': [
            {'id': 11, 'name': 'Olivera Diallo', 'email': 'olivera@example.com', 'role': 'learner', 'added_at': '2026-12-01T00:00:00Z', 'emailed_at': '2026-12-01T00:01:00Z', 'used': 1},
          ],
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
          ],
        });
    }
    return _ok<T>(path, <String, dynamic>{});
  }

  @override
  Future<Response<T>> post<T>(String path, {dynamic data, Map<String, dynamic>? queryParameters, Options? options, ProgressCallback? onSendProgress}) async {
    sent[path] = data;
    if (path == '/admin/offers/vouchers') return _ok<T>(path, {..._voucher(9, 'NEWYEAR25', 'active'), 'recipients': [], 'uses': []});
    return _ok<T>(path, {'ok': true});
  }

  @override
  Future<Response<T>> patch<T>(String path, {dynamic data, Map<String, dynamic>? queryParameters, Options? options}) async {
    patched[path] = data;
    return _ok<T>(path, {..._voucher(1, 'K7QP-M2XD', 'paused', audience: 'people'), 'recipients': [], 'uses': []});
  }
}

Future<_FakeOffersApi> _show(WidgetTester tester, {Size size = const Size(360, 780), String lang = 'en'}) async {
  tester.view.physicalSize = size;
  tester.view.devicePixelRatio = 1;
  addTearDown(tester.view.reset);
  final api = _FakeOffersApi();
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

  testWidgets('days offered: the list and one gift person by person', (tester) async {
    await _show(tester, size: const Size(360, 780));
    await tester.scrollUntilVisible(find.text('Days offered'), 200, scrollable: find.byType(Scrollable).first);
    await tester.tap(find.text('Days offered'));
    await tester.pumpAndSettle();
    await tester.scrollUntilVisible(find.text('A gift for the holidays'), 200, scrollable: find.byType(Scrollable).first);
    await tester.tap(find.text('A gift for the holidays'));
    await tester.pumpAndSettle();
    expect(find.text('Free access given'), findsOneWidget);
    // The people come below the figures, in the panel's own list.
    await tester.scrollUntilVisible(find.textContaining('Managed by a company'), 200, scrollable: find.byType(Scrollable).last);
    expect(find.textContaining('Managed by a company'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });

  testWidgets('the panels fit a small phone in French: one voucher, new voucher, give days', (tester) async {
    await _show(tester, size: const Size(360, 780), lang: 'fr');
    await tester.scrollUntilVisible(find.text('K7QP-M2XD'), 250, scrollable: find.byType(Scrollable).first);
    await tester.tap(find.text('K7QP-M2XD'));
    await tester.pumpAndSettle();
    expect(find.text('Payés avec ce code'), findsOneWidget);
    await tester.scrollUntilVisible(find.textContaining('au lieu de'), 250, scrollable: find.byType(Scrollable).last);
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
    expect(find.text('Offrir des jours'), findsWidgets);
    expect(tester.takeException(), isNull);
  });
}
