import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:mobile/core/api/api_client.dart';
import 'package:mobile/core/auth/token_storage.dart';
import 'package:mobile/core/navigation/space_shell.dart';
import 'package:mobile/core/widgets/tricolore_bar.dart';

/// No saved session, without touching the phone's secure storage.
class _NoSession extends TokenStorage {
  @override
  Future<String?> getToken() async => null;
  @override
  Future<String?> getUserJson() async => null;
  @override
  Future<void> clearSession() async {}
}

/// A space with two pages, on a device whose status bar (top) and gesture bar
/// (bottom) are drawn over the window, as Android 15 does for every app.
Future<void> _shell(WidgetTester tester, Size size) async {
  tester.view.physicalSize = size;
  tester.view.devicePixelRatio = 1;
  tester.view.padding = const FakeViewPadding(top: 36, bottom: 24);
  tester.view.viewPadding = const FakeViewPadding(top: 36, bottom: 24);
  addTearDown(tester.view.reset);
  await tester.pumpWidget(
    ProviderScope(
      overrides: [
        apiClientProvider.overrideWithValue(ApiClient(customBaseUrl: 'http://test.invalid/api')),
        tokenStorageProvider.overrideWithValue(_NoSession()),
      ],
      child: MaterialApp(
        home: SpaceShell(
          spaceLabel: (_) => 'Admin console',
          accent: Colors.blue,
          accentBg: Colors.white,
          sections: [SpaceSection('main', (_) => 'MAIN')],
          items: [
            SpaceNavItem(section: 'main', icon: Icons.campaign_outlined, label: (_) => 'Marketing'),
            SpaceNavItem(section: 'main', icon: Icons.person, label: (_) => 'Me'),
          ],
          profileIndex: 1,
          fallbackName: (_) => 'Admin',
          pages: (_) => [
            ListView(children: [for (var i = 0; i < 60; i++) ListTile(title: Text('Row $i'))]),
            const Center(child: Text('Profile')),
          ],
        ),
      ),
    ),
  );
  await tester.pumpAndSettle();
}

/// A space whose "Online courses" folds three screens, with something waiting in two of them.
Future<void> _grouped(WidgetTester tester, Size size, {int initialTab = 0}) async {
  tester.view.physicalSize = size;
  tester.view.devicePixelRatio = 1;
  addTearDown(tester.view.reset);
  await tester.pumpWidget(
    ProviderScope(
      overrides: [
        apiClientProvider.overrideWithValue(ApiClient(customBaseUrl: 'http://test.invalid/api')),
        tokenStorageProvider.overrideWithValue(_NoSession()),
      ],
      child: MaterialApp(
        home: SpaceShell(
          spaceLabel: (_) => 'Admin console',
          accent: Colors.blue,
          accentBg: const Color(0xFFE8F0FF),
          sections: [SpaceSection('main', (_) => 'MAIN')],
          groups: [SpaceNavGroup('online', icon: Icons.workspace_premium_outlined, label: (_) => 'Online courses')],
          items: [
            SpaceNavItem(section: 'main', icon: Icons.grid_view_outlined, label: (_) => 'Dashboard'),
            SpaceNavItem(
              section: 'main',
              icon: Icons.people_alt_outlined,
              label: (_) => 'Online courses',
              group: 'online',
              menuLabel: (_) => 'Learners',
              badge: (_) => 2,
            ),
            SpaceNavItem(
              section: 'main',
              icon: Icons.confirmation_number_outlined,
              label: (_) => 'Learner support',
              group: 'online',
              menuLabel: (_) => 'Support',
              badge: (_) => 3,
            ),
            SpaceNavItem(section: 'main', icon: Icons.tune_outlined, label: (_) => 'Configuration', group: 'online'),
            SpaceNavItem(section: 'main', icon: Icons.groups_outlined, label: (_) => 'Batches'),
            SpaceNavItem(section: 'main', icon: Icons.person, label: (_) => 'Me'),
          ],
          profileIndex: 5,
          initialTab: initialTab,
          fallbackName: (_) => 'Admin',
          pages: (_) => const [
            Center(child: Text('page dashboard')),
            Center(child: Text('page learners')),
            Center(child: Text('page support')),
            Center(child: Text('page configuration')),
            Center(child: Text('page batches')),
            Center(child: Text('page me')),
          ],
        ),
      ),
    ),
  );
  await tester.pumpAndSettle();
}

Future<void> _openMenu(WidgetTester tester) async {
  await tester.tap(find.byIcon(Icons.menu));
  await tester.pumpAndSettle();
}

void main() {
  testWidgets('on a phone, a group is one folded name with what waits inside; a tap lists its screens', (tester) async {
    await _grouped(tester, const Size(360, 780));
    await _openMenu(tester);
    // Folded: one line, with the 2 + 3 waiting in its screens.
    expect(find.text('Online courses'), findsOneWidget);
    expect(find.text('5'), findsOneWidget);
    expect(find.text('Learners'), findsNothing);
    expect(find.text('Support'), findsNothing);
    expect(find.byIcon(Icons.expand_more), findsOneWidget);
    // The screens outside the group stay as they were.
    expect(find.text('Batches'), findsOneWidget);

    await tester.tap(find.byKey(const Key('nav-group-online')));
    await tester.pumpAndSettle();
    // Open: each screen under its short name, each with its own count; the total leaves the name.
    expect(find.text('Learners'), findsOneWidget);
    expect(find.text('Support'), findsOneWidget);
    expect(find.text('Configuration'), findsOneWidget);
    expect(find.text('2'), findsOneWidget);
    expect(find.text('3'), findsOneWidget);
    expect(find.text('5'), findsNothing);
    expect(find.byIcon(Icons.expand_less), findsOneWidget);
    // Each line is tall enough for a finger and nothing overflows.
    expect(tester.getSize(find.byKey(const Key('nav-child-2'))).height, greaterThanOrEqualTo(38));
    expect(tester.takeException(), isNull);

    // A screen of the group opens it and closes the menu.
    await tester.tap(find.byKey(const Key('nav-child-2')));
    await tester.pumpAndSettle();
    expect(find.text('page support'), findsOneWidget);
    expect(find.text('Learner support'), findsOneWidget, reason: 'the bar above keeps the full name');
    expect(find.byKey(const Key('nav-group-online')), findsNothing, reason: 'the menu closed');

    // Back in the menu, the group is open on the screen shown.
    await _openMenu(tester);
    expect(find.text('Support'), findsOneWidget);
    final chosen = tester.widget<Text>(find.text('Support'));
    expect(chosen.style?.fontWeight, FontWeight.w700);
    expect(chosen.style?.color, Colors.blue);
    expect(tester.widget<Text>(find.text('Learners')).style?.fontWeight, FontWeight.w500);

    // Folded by hand, it stays folded even with one of its screens shown.
    await tester.tap(find.byKey(const Key('nav-group-online')));
    await tester.pumpAndSettle();
    expect(find.text('Support'), findsNothing);
    expect(find.text('5'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });

  testWidgets('a group starts open when the space opens on one of its screens', (tester) async {
    await _grouped(tester, const Size(360, 780), initialTab: 3);
    expect(find.text('page configuration'), findsOneWidget);
    await _openMenu(tester);
    expect(find.text('Learners'), findsOneWidget);
    expect(tester.widget<Text>(find.text('Configuration').last).style?.fontWeight, FontWeight.w700);
    expect(tester.takeException(), isNull);
  });

  testWidgets('on a tablet, the group folds in the wide menu and gives way to icons in the narrow one', (tester) async {
    await _grouped(tester, const Size(1600, 1000));
    // Wide menu: the name, folded.
    expect(find.byKey(const Key('nav-group-online')), findsOneWidget);
    expect(find.text('Learners'), findsNothing);
    await tester.tap(find.byKey(const Key('nav-group-online')));
    await tester.pumpAndSettle();
    expect(find.text('Learners'), findsOneWidget);
    await tester.tap(find.byKey(const Key('nav-child-1')));
    await tester.pumpAndSettle();
    expect(find.text('page learners'), findsOneWidget);
    expect(find.text('Learners'), findsOneWidget, reason: 'the group stays open on a tablet');

    // Narrow menu: no names, so each screen keeps its own icon.
    await tester.tap(find.byIcon(Icons.menu_open_rounded));
    await tester.pumpAndSettle();
    expect(find.byKey(const Key('nav-group-online')), findsNothing);
    expect(find.byIcon(Icons.people_alt_outlined), findsOneWidget);
    expect(find.byIcon(Icons.confirmation_number_outlined), findsOneWidget);
    expect(find.byIcon(Icons.tune_outlined), findsOneWidget);
    await tester.tap(find.byIcon(Icons.tune_outlined));
    await tester.pumpAndSettle();
    expect(find.text('page configuration'), findsOneWidget);
    expect(tester.takeException(), isNull);
  });

  testWidgets('on a tablet, the menu and the top bar start below the status bar', (tester) async {
    await _shell(tester, const Size(1600, 1000));
    // The tricolour line is the first thing of the content column, the logo the first of the menu.
    expect(tester.getTopLeft(find.byType(TricoloreBar)).dy, greaterThanOrEqualTo(36), reason: 'nothing under the clock and the battery');
    expect(tester.getTopLeft(find.text('Marketing').first).dy, greaterThan(36));
    // The pages end above the gesture bar.
    expect(tester.getBottomLeft(find.byType(IndexedStack)).dy, lessThanOrEqualTo(1000 - 24));
    expect(tester.takeException(), isNull);
  });

  testWidgets('on a phone, the app bar clears the status bar and the pages clear the gesture bar', (tester) async {
    await _shell(tester, const Size(400, 860));
    expect(tester.getTopLeft(find.byType(AppBar)).dy, 0);
    expect(tester.getTopLeft(find.byType(TricoloreBar)).dy, greaterThan(36), reason: 'the app bar grows by the status bar');
    expect(tester.getBottomLeft(find.byType(IndexedStack)).dy, lessThanOrEqualTo(860 - 24));
    expect(tester.takeException(), isNull);
  });
}
