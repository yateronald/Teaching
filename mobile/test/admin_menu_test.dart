import 'package:dio/dio.dart';
import 'package:flutter/material.dart';
import 'package:flutter_localizations/flutter_localizations.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:intl/date_symbol_data_local.dart';
import 'package:mobile/core/api/api_client.dart';
import 'package:mobile/core/auth/token_storage.dart';
import 'package:mobile/core/localization/app_locale_notifier.dart';
import 'package:mobile/core/realtime/socket_service.dart';
import 'package:mobile/features/admin/common/admin_nav.dart';
import 'package:mobile/features/admin/online_courses/books_screen.dart';
import 'package:mobile/features/admin/online_courses/feedback_screen.dart';
import 'package:mobile/features/admin/online_courses/offers/offers_screen.dart';
import 'package:mobile/features/admin/online_courses/online_billing_tab.dart';
import 'package:mobile/features/admin/online_courses/online_config_screen.dart';
import 'package:mobile/features/admin/online_courses/online_courses_screen.dart';
import 'package:mobile/features/admin/online_courses/support_screen.dart';
import 'package:mobile/features/admin/shell/admin_shell.dart';

/// The real admin space, with its real menu and its real screens, and no
/// network: every request fails as it would offline, the live link never
/// connects. What is checked is where each line of the menu leads.
class _Offline extends ApiClient {
  _Offline() : super(customBaseUrl: 'http://test.invalid/api');

  Never _no(String path) =>
      throw DioException(requestOptions: RequestOptions(path: path), type: DioExceptionType.connectionError, message: 'offline');

  @override
  Future<Response<T>> get<T>(String path, {Map<String, dynamic>? queryParameters, Options? options}) async => _no(path);
  @override
  Future<Response<T>> post<T>(String path, {dynamic data, Map<String, dynamic>? queryParameters, Options? options, ProgressCallback? onSendProgress}) async => _no(path);
  @override
  Future<Response<T>> put<T>(String path, {dynamic data, Map<String, dynamic>? queryParameters, Options? options}) async => _no(path);
  @override
  Future<Response<T>> patch<T>(String path, {dynamic data, Map<String, dynamic>? queryParameters, Options? options}) async => _no(path);
  @override
  Future<Response<T>> delete<T>(String path, {dynamic data, Map<String, dynamic>? queryParameters, Options? options}) async => _no(path);
}

class _NoSession extends TokenStorage {
  @override
  Future<String?> getToken() async => null;
  @override
  Future<String?> getUserJson() async => null;
  @override
  Future<void> clearSession() async {}
}

class _NoSocket extends SocketService {
  _NoSocket() : super(tokenStorage: _NoSession());
  @override
  Future<Never> connect() async => throw StateError('no network in tests');
  @override
  void disconnect() {}
}

/// English is picked before the first frame; French is the app's own default.
class _English extends AppLocaleNotifier {
  _English() {
    state = const Locale('en', 'US');
  }
}

Future<void> _admin(WidgetTester tester, Size size, {String lang = 'en'}) async {
  tester.view.physicalSize = size;
  tester.view.devicePixelRatio = 1;
  addTearDown(tester.view.reset);
  await tester.pumpWidget(
    ProviderScope(
      overrides: [
        apiClientProvider.overrideWithValue(_Offline()),
        tokenStorageProvider.overrideWithValue(_NoSession()),
        adminSocketProvider.overrideWithValue(_NoSocket()),
        if (lang == 'en') appLocaleProvider.overrideWith((ref) => _English()),
      ],
      child: MaterialApp(
        locale: Locale(lang),
        supportedLocales: const [Locale('en'), Locale('fr')],
        localizationsDelegates: const [
          GlobalMaterialLocalizations.delegate,
          GlobalWidgetsLocalizations.delegate,
          GlobalCupertinoLocalizations.delegate,
        ],
        home: const AdminShell(),
      ),
    ),
  );
  await tester.pumpAndSettle();
}

/// The screen the space shows now: the one at the front of its stack.
Widget _shown(WidgetTester tester) {
  final stack = tester.widget<IndexedStack>(find.byType(IndexedStack).first);
  return stack.children[stack.index!];
}

int _shownIndex(WidgetTester tester) => tester.widget<IndexedStack>(find.byType(IndexedStack).first).index!;

/// The six lines under "Online courses", in the order of the website's menu:
/// position, name in the menu (en, fr), name in the bar above the screen (en, fr), the screen.
final _lines = <(int, String, String, String, String, bool Function(Widget))>[
  (AdminTab.onlineCourses, 'Learners', 'Apprenants', 'Online courses', 'Cours en ligne', (w) => w is OnlineCoursesScreen),
  (AdminTab.onlineBooks, 'Books', 'Livres', 'Books', 'Livres', (w) => w is OnlineBooksScreen),
  (AdminTab.support, 'Support', 'Support', 'Learner support', 'Support apprenants', (w) => w is SupportScreen),
  (AdminTab.feedback, 'Feedback', 'Avis', 'Learner feedback', 'Avis des apprenants', (w) => w is FeedbackScreen),
  (AdminTab.specialOffers, 'Special offers', 'Offres spéciales', 'Special offers', 'Offres spéciales', (w) => w is SpecialOffersScreen),
  (AdminTab.onlineConfig, 'Configuration', 'Configuration', 'Configuration', 'Configuration', (w) => w is OnlineConfigScreen),
];

void main() {
  setUpAll(() async {
    await initializeDateFormatting('en');
    await initializeDateFormatting('fr');
  });

  for (final lang in ['en', 'fr']) {
    testWidgets('on a phone, each line under "Online courses" opens its own screen ($lang)', (tester) async {
      await _admin(tester, const Size(360, 780), lang: lang);
      final fr = lang == 'fr';
      expect(_shownIndex(tester), AdminTab.dashboard);

      for (final (tab, en, french, titleEn, titleFr, isRight) in _lines) {
        // "Menu", at the bottom of the phone, opens the drawer.
        await tester.tap(find.text('Menu'));
        await tester.pumpAndSettle();
        final group = find.byKey(const Key('nav-group-online'));
        expect(group, findsOneWidget);
        expect(find.descendant(of: group, matching: find.text(fr ? 'Cours en ligne' : 'Online courses')), findsOneWidget);
        final line = find.byKey(Key('nav-child-$tab'));
        if (line.evaluate().isEmpty) {
          // Folded as long as the screen shown is not one of its own.
          await tester.tap(group);
          await tester.pumpAndSettle();
        }
        expect(find.descendant(of: line, matching: find.text(fr ? french : en)), findsOneWidget, reason: 'line $tab is named as on the website');
        await tester.ensureVisible(line);
        await tester.pumpAndSettle();
        await tester.tap(line);
        await tester.pumpAndSettle();

        expect(_shownIndex(tester), tab, reason: '${fr ? french : en} opens position $tab');
        expect(isRight(_shown(tester)), isTrue, reason: '${fr ? french : en} opens ${_shown(tester).runtimeType}');
        expect(find.descendant(of: find.byType(AppBar), matching: find.text(fr ? titleFr : titleEn)), findsOneWidget, reason: 'the bar names the screen');
        expect(find.byKey(const Key('nav-group-online')), findsNothing, reason: 'the menu closed');
        expect(tester.takeException(), isNull, reason: '${fr ? french : en} ($lang)');
      }
    });
  }

  testWidgets('on a phone, the six lines come in the order of the website, under the name that folds', (tester) async {
    await _admin(tester, const Size(360, 780));
    await tester.tap(find.text('Menu'));
    await tester.pumpAndSettle();
    await tester.tap(find.byKey(const Key('nav-group-online')));
    await tester.pumpAndSettle();
    double top(int tab) => tester.getTopLeft(find.byKey(Key('nav-child-$tab'))).dy;
    final tops = [for (final line in _lines) top(line.$1)];
    final group = tester.getTopLeft(find.byKey(const Key('nav-group-online'))).dy;
    expect(tops.first, greaterThan(group));
    for (var i = 1; i < tops.length; i++) {
      expect(tops[i], greaterThan(tops[i - 1]), reason: 'line $i comes after line ${i - 1}');
    }
    // They are no longer listed a second time, on their own, in the menu.
    expect(find.text('Learner support'), findsNothing);
    expect(find.text('Learner feedback'), findsNothing);
    expect(tester.takeException(), isNull);
  });

  testWidgets('on a wide tablet, each line under "Online courses" opens its own screen', (tester) async {
    await _admin(tester, const Size(1600, 1000));
    await tester.tap(find.byKey(const Key('nav-group-online')));
    await tester.pumpAndSettle();
    for (final (tab, en, _, titleEn, _, isRight) in _lines) {
      final line = find.byKey(Key('nav-child-$tab'));
      expect(find.descendant(of: line, matching: find.text(en)), findsOneWidget);
      await tester.tap(line);
      await tester.pumpAndSettle();
      expect(_shownIndex(tester), tab, reason: '$en opens position $tab');
      expect(isRight(_shown(tester)), isTrue, reason: '$en opens ${_shown(tester).runtimeType}');
      expect(find.text(titleEn), findsWidgets);
      expect(line, findsOneWidget, reason: 'the group stays open beside the screen');
      expect(tester.takeException(), isNull, reason: en);
    }
  });

  testWidgets('on a tablet with the narrow menu, each screen keeps its own icon and opens', (tester) async {
    await _admin(tester, const Size(1024, 768));
    expect(find.byKey(const Key('nav-group-online')), findsNothing);
    for (final (tab, en, _, titleEn, _, isRight) in _lines) {
      await tester.tap(find.byTooltip(titleEn).first);
      await tester.pumpAndSettle();
      expect(_shownIndex(tester), tab, reason: '$en opens position $tab');
      expect(isRight(_shown(tester)), isTrue, reason: '$en opens ${_shown(tester).runtimeType}');
      expect(tester.takeException(), isNull, reason: en);
    }
  });

  testWidgets('Configuration leads to the prices tab of Online courses, and "Configure" leads back', (tester) async {
    await _admin(tester, const Size(1600, 1000));
    await tester.tap(find.byKey(const Key('nav-group-online')));
    await tester.pumpAndSettle();
    await tester.tap(find.byKey(Key('nav-child-${AdminTab.onlineConfig}')));
    await tester.pumpAndSettle();
    expect(_shown(tester), isA<OnlineConfigScreen>());

    final link = find.text('Plans & pricing');
    await tester.ensureVisible(link);
    await tester.pumpAndSettle();
    await tester.tap(link);
    await tester.pumpAndSettle();
    expect(_shown(tester), isA<OnlineCoursesScreen>());
    expect(find.byType(OnlineBillingTab), findsOneWidget, reason: 'opened on the prices tab');

    await tester.ensureVisible(find.text('Configure').first);
    await tester.pumpAndSettle();
    await tester.tap(find.text('Configure').first);
    await tester.pumpAndSettle();
    expect(_shown(tester), isA<OnlineConfigScreen>());
    expect(tester.takeException(), isNull);
  });
}
