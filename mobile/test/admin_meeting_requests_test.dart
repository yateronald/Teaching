import 'package:dio/dio.dart';
import 'package:flutter/material.dart';
import 'package:flutter_localizations/flutter_localizations.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:intl/date_symbol_data_local.dart';
import 'package:mobile/core/api/api_client.dart';
import 'package:mobile/core/auth/token_storage.dart';
import 'package:mobile/features/admin/common/admin_kit.dart';
import 'package:mobile/features/admin/meetings/admin_meetings_screen.dart';
import 'package:mobile/features/admin/meetings/meeting_requests.dart';
import 'package:mobile/features/admin/online_courses/learner_detail_panel.dart';

class _NoSession extends TokenStorage {
  @override
  Future<String?> getToken() async => null;
  @override
  Future<String?> getUserJson() async => null;
  @override
  Future<void> clearSession() async {}
}

String _iso(DateTime d) => d.toUtc().toIso8601String();

/// A server with made-up people: two meeting requests waiting, one public
/// meeting with a learner in it, and three accounts for the student switch.
class _FakeApi extends ApiClient {
  _FakeApi() : super(customBaseUrl: 'http://test.invalid/api', tokenStorage: _NoSession());

  final sent = <String, dynamic>{};
  final gets = <String, Map<String, dynamic>?>{};
  final deleted = <String>[];
  bool requestsReady = true;

  final _now = DateTime.now();

  /// Three days from now at midnight (UTC): the requests' times count from there.
  late final DateTime _day = DateTime.utc(_now.year, _now.month, _now.day + 3);
  DateTime at(int days, int hour) => _day.add(Duration(days: days, hours: hour));

  late final List<Map<String, dynamic>> _requests = [
    {
      'id': 5,
      'topic': 'speaking',
      'subject': 'Practise my oral',
      'message': 'I would like to practise before my interview.',
      'preferred_start': _iso(at(0, 5)),
      'slots': [_iso(at(0, 5)), _iso(at(1, 5)), _iso(at(1, 9))],
      'duration_minutes': 30,
      'timezone': 'Asia/Tokyo',
      'status': 'pending',
      'admin_note': null,
      'proposed': null,
      'confirmed_start': null,
      'confirmed_at': null,
      'retimed_at': null,
      'created_at': _iso(_now.subtract(const Duration(hours: 2))),
      'updated_at': _iso(_now.subtract(const Duration(hours: 2))),
      'handled_at': null,
      'handled_by_name': null,
      'person': {'id': 21, 'name': 'Awa Koné', 'email': 'awa@example.com', 'role': 'learner', 'lang': 'fr', 'active': true},
      'meeting': null,
    },
    {
      'id': 6,
      'topic': 'exam',
      'subject': 'TCF writing questions',
      'message': null,
      'preferred_start': _iso(at(0, 15)),
      'slots': [_iso(at(0, 15))],
      'duration_minutes': 60,
      'timezone': 'America/Toronto',
      'status': 'confirmed',
      'admin_note': null,
      'proposed': {'slots': [_iso(at(1, 15)), _iso(at(2, 15))], 'note': null, 'at': _iso(_now.subtract(const Duration(hours: 5))), 'by_name': 'Yao Maxime'},
      'confirmed_start': _iso(at(2, 15)),
      'confirmed_at': _iso(_now.subtract(const Duration(hours: 1))),
      'retimed_at': null,
      'created_at': _iso(_now.subtract(const Duration(days: 1))),
      'updated_at': _iso(_now.subtract(const Duration(hours: 1))),
      'handled_at': null,
      'handled_by_name': null,
      'person': {'id': 22, 'name': 'Jean Dupont', 'email': 'jean@example.com', 'role': 'student', 'lang': 'en', 'active': true},
      'meeting': null,
    },
    {
      'id': 7,
      'topic': 'course',
      'subject': 'The subjunctive after bien que',
      'message': 'When do I use it?',
      'preferred_start': _iso(at(0, 12)),
      'slots': [_iso(at(0, 12))],
      'duration_minutes': 30,
      'timezone': 'Africa/Dakar',
      'status': 'proposed',
      'admin_note': null,
      'proposed': {'slots': [_iso(at(3, 10)), _iso(at(4, 10))], 'note': 'Our teacher is free on those mornings.', 'at': _iso(_now.subtract(const Duration(hours: 3))), 'by_name': 'Yao Maxime'},
      'confirmed_start': null,
      'confirmed_at': null,
      'retimed_at': null,
      'created_at': _iso(_now.subtract(const Duration(days: 2))),
      'updated_at': _iso(_now.subtract(const Duration(hours: 3))),
      'handled_at': null,
      'handled_by_name': null,
      'person': {'id': 23, 'name': 'Fatou Diop', 'email': 'fatou@example.com', 'role': 'learner', 'lang': 'en', 'active': true},
      'meeting': null,
    },
  ];

  late final Map<String, dynamic> _meeting = {
    'id': 50,
    'room_name': 'pub-50',
    'code': 'pub-50',
    'title': 'Conversation club',
    'status': 'scheduled',
    'is_public': true,
    'meeting_kind': 'admin',
    'batch_id': null,
    'scheduled_start': _iso(_now.add(const Duration(days: 2))),
    'scheduled_end': _iso(_now.add(const Duration(days: 2, hours: 1))),
    'teacher_first_name': 'Yao',
    'teacher_last_name': 'Maxime',
    'participants': [
      {'id': 21, 'first_name': 'Awa', 'last_name': 'Koné', 'role': 'learner'},
    ],
  };

  final _people = [
    {'id': 21, 'first_name': 'Awa', 'last_name': 'Koné', 'email': 'awa@example.com', 'role': 'learner'},
    {'id': 22, 'first_name': 'Jean', 'last_name': 'Dupont', 'email': 'jean@example.com', 'role': 'student'},
  ];

  // ── Accounts for the student switch ──
  final Map<int, Map<String, dynamic>> _users = {
    31: {'id': 31, 'first_name': 'Olivera', 'last_name': 'Diallo', 'email': 'olivera@example.com', 'role': 'learner', 'google_linked': true},
    32: {'id': 32, 'first_name': 'Tahera', 'last_name': 'Bashar', 'email': 'tahera@example.com', 'role': 'student'},
    33: {'id': 33, 'first_name': 'Marc', 'last_name': 'Lebon', 'email': 'marc@example.com', 'role': 'student'},
  };
  final Map<int, Map<String, dynamic>> _student = {
    31: {'ready': true, 'is_student': false, 'became_student_at': null, 'became_student_by': null, 'can_switch': true, 'has_password': false, 'batches': 0},
    32: {'ready': true, 'is_student': true, 'became_student_at': '2026-12-01T09:00:00Z', 'became_student_by': 'Yao Maxime', 'can_switch': true, 'has_password': true, 'batches': 2},
    33: {'ready': true, 'is_student': true, 'became_student_at': null, 'became_student_by': null, 'can_switch': false, 'has_password': true, 'batches': 1},
  };

  Map<String, dynamic> _detail(int id) => {
    'student': _student[id],
    'user': {..._users[id]!, 'is_active': true, 'created_at': '2026-11-23T10:00:00Z', 'signup_source': 'email', 'email_verified': true, 'lang': 'en', 'learn_access': 'free', 'organization': null},
    'access': {'level': 'free', 'plan': 'free', 'website': true, 'premium': null},
    'licenses': const [],
    'history': const [],
    'requests': const [],
    'devices': 1,
    'lessons_opened_30d': 3,
  };

  Response<T> _ok<T>(String path, dynamic data, [int status = 200]) => Response<T>(
    requestOptions: RequestOptions(path: path),
    statusCode: status,
    data: data as T,
  );

  Map<String, int> _counts() {
    int n(String s) => _requests.where((r) => r['status'] == s).length;
    return {
      'todo': n('pending') + n('confirmed'),
      for (final s in ['pending', 'proposed', 'confirmed', 'scheduled', 'declined', 'cancelled']) s: n(s),
      'all': _requests.length,
    };
  }

  @override
  Future<Response<T>> get<T>(String path, {Map<String, dynamic>? queryParameters, Options? options}) async {
    gets[path] = queryParameters;
    switch (path) {
      case '/meetings':
        return _ok<T>(path, [_meeting]);
      case '/batches':
        return _ok<T>(path, {'batches': <Map<String, dynamic>>[]});
      case '/meetings/requests/summary':
        return _ok<T>(path, {'pending': requestsReady ? _counts()['todo'] : 0});
      case '/meetings/requests':
        if (!requestsReady) {
          throw ApiException(message: 'Meeting requests need migration 051 first.', statusCode: 503, details: {'code': 'NOT_READY'});
        }
        final status = '${queryParameters?['status'] ?? 'todo'}';
        bool shown(Map<String, dynamic> r) => switch (status) {
          'all' => true,
          'todo' => r['status'] == 'pending' || r['status'] == 'confirmed',
          _ => r['status'] == status,
        };
        return _ok<T>(path, {
          'requests': _requests.where(shown).toList(),
          'counts': _counts(),
          'topics': ['speaking', 'course', 'exam', 'student', 'other'],
          'limits': {'proposeMax': 4, 'noteMax': 500, 'proposeLeadMinutes': 30},
        });
      case '/meetings/people':
        final q = '${queryParameters?['q'] ?? ''}'.toLowerCase();
        return _ok<T>(path, _people.where((p) => '${p['first_name']} ${p['last_name']} ${p['email']}'.toLowerCase().contains(q)).toList());
      case '/meetings/50/participants':
        return _ok<T>(path, [
          {
            'id': 21,
            'first_name': 'Awa',
            'last_name': 'Koné',
            'email': 'awa@example.com',
            'role': 'learner',
            'added_at': '2026-12-20T09:00:00Z',
            'notified_at': '2026-12-20T09:01:00Z',
            'joined_at': null,
            'removed': deleted.contains('/meetings/50/participants/21'),
          },
        ]);
      case '/users':
        return _ok<T>(path, [
          {'id': 1, 'first_name': 'Yao', 'last_name': 'Maxime', 'email': 'yao@example.com', 'role': 'admin', 'is_active': true},
          {'id': 2, 'first_name': 'Marie', 'last_name': 'Curie', 'email': 'marie@example.com', 'role': 'teacher', 'is_active': true},
        ]);
      case '/users/role/teachers':
        return _ok<T>(path, <Map<String, dynamic>>[]);
    }
    final learner = RegExp(r'^/admin/learners/(\d+)$').firstMatch(path);
    if (learner != null) return _ok<T>(path, _detail(int.parse(learner.group(1)!)));
    if (RegExp(r'^/meetings/\d+$').hasMatch(path)) return _ok<T>(path, {..._meeting, 'id': 99, 'title': 'Created', 'participants': const []});
    return _ok<T>(path, <String, dynamic>{});
  }

  @override
  Future<Response<T>> post<T>(String path, {dynamic data, Map<String, dynamic>? queryParameters, Options? options, ProgressCallback? onSendProgress}) async {
    sent[path] = data;
    final decline = RegExp(r'^/meetings/requests/(\d+)/decline$').firstMatch(path);
    if (decline != null) {
      final r = _requests.firstWhere((x) => x['id'] == int.parse(decline.group(1)!));
      r['status'] = 'declined';
      r['admin_note'] = (data as Map)['note'];
      return _ok<T>(path, {'ok': true, 'id': r['id'], 'status': 'declined'});
    }
    final propose = RegExp(r'^/meetings/requests/(\d+)/propose$').firstMatch(path);
    if (propose != null) {
      final r = _requests.firstWhere((x) => x['id'] == int.parse(propose.group(1)!));
      final body = data as Map;
      r['status'] = 'proposed';
      r['proposed'] = {'slots': body['slots'], 'note': body['note'], 'at': _iso(DateTime.now()), 'by_name': 'Yao Maxime'};
      return _ok<T>(path, {'ok': true, 'id': r['id'], 'status': 'proposed'});
    }
    if (path == '/meetings') {
      final body = data as Map;
      final requestId = body['request_id'];
      if (requestId != null) {
        _requests.firstWhere((x) => x['id'] == requestId)['status'] = 'scheduled';
      }
      return _ok<T>(path, {'id': 99, 'title': body['title'], 'code': 'new-99', 'room_name': 'new-99', 'status': 'scheduled', 'participants': const []}, 201);
    }
    return _ok<T>(path, {'ok': true});
  }

  @override
  Future<Response<T>> put<T>(String path, {dynamic data, Map<String, dynamic>? queryParameters, Options? options}) async {
    sent[path] = data;
    final m = RegExp(r'^/admin/learners/(\d+)/student$').firstMatch(path);
    if (m != null) {
      final id = int.parse(m.group(1)!);
      final on = (data as Map)['student'] == true;
      _users[id]!['role'] = on ? 'student' : 'learner';
      _student[id] = {..._student[id]!, 'is_student': on, 'became_student_at': on ? '2026-12-20T10:00:00Z' : null, 'became_student_by': on ? 'Yao Maxime' : null, 'batches': on ? 0 : 0};
      return _ok<T>(path, {'ok': true, 'student': _student[id], if (!on) 'ended': 1});
    }
    return _ok<T>(path, {'ok': true});
  }

  @override
  Future<Response<T>> delete<T>(String path, {dynamic data, Map<String, dynamic>? queryParameters, Options? options}) async {
    deleted.add(path);
    return _ok<T>(path, {'ok': true});
  }
}

Future<_FakeApi> _show(WidgetTester tester, Widget screen, {Size size = const Size(360, 800), String lang = 'en', _FakeApi? api}) async {
  tester.view.physicalSize = size;
  tester.view.devicePixelRatio = 1;
  addTearDown(tester.view.reset);
  final fake = api ?? _FakeApi();
  await tester.pumpWidget(
    ProviderScope(
      overrides: [apiClientProvider.overrideWithValue(fake), tokenStorageProvider.overrideWithValue(_NoSession())],
      child: MaterialApp(
        locale: Locale(lang),
        supportedLocales: const [Locale('en'), Locale('fr')],
        localizationsDelegates: const [GlobalMaterialLocalizations.delegate, GlobalWidgetsLocalizations.delegate, GlobalCupertinoLocalizations.delegate],
        home: Scaffold(body: screen),
      ),
    ),
  );
  await tester.pumpAndSettle();
  return fake;
}

/// The vertical list of the panel on top (a sheet on a phone).
Finder _panelList() => find.descendant(of: find.byType(AdminPanel).last, matching: find.byType(Scrollable)).first;

/// The vertical list of the page itself.
Finder _pageList() => find.byWidgetPredicate((w) => w is Scrollable && w.axisDirection == AxisDirection.down).first;

Future<void> _waitToast(WidgetTester tester) async {
  await tester.pump(const Duration(seconds: 5));
  await tester.pumpAndSettle();
}

void main() {
  setUpAll(() async {
    await initializeDateFormatting('en');
    await initializeDateFormatting('fr');
  });

  group('Meeting requests', () {
    testWidgets('Requests to answer: suggest other times, then schedule a confirmed time (360 px)', (tester) async {
      final api = await _show(tester, const AdminMeetingsScreen());

      // The tab carries the number of requests to answer (new + confirmed), and the page says so.
      final tab = find.ancestor(of: find.text('Requests'), matching: find.byType(InkWell)).first;
      expect(find.descendant(of: tab, matching: find.text('2')), findsOneWidget);
      expect(find.text('2 requests are waiting for your answer.'), findsOneWidget);
      expect(tester.takeException(), isNull);

      await tester.ensureVisible(find.text('Requests'));
      await tester.pumpAndSettle();
      await tester.tap(find.text('Requests'));
      await tester.pumpAndSettle();
      expect(api.gets['/meetings/requests']?['status'], 'todo');
      expect(find.text('Practise my oral'), findsOneWidget);
      expect(find.text('TCF writing questions'), findsOneWidget);
      expect(find.text('The subjunctive after bien que'), findsNothing, reason: 'waiting for the learner, not for us');
      expect(find.text('Awa Koné · Learner · Speaking practice'), findsOneWidget);
      expect(find.text('Jean Dupont · Student · TCF preparation'), findsOneWidget);
      expect(find.textContaining('and 2 other times'), findsOneWidget);
      expect(find.textContaining('Chosen by Jean'), findsOneWidget);
      expect(find.text('To answer'), findsWidgets);
      expect(find.text('Time confirmed'), findsOneWidget);
      expect(find.textContaining('Times in your time zone'), findsOneWidget);
      expect(tester.takeException(), isNull);

      // Awa's times: the first future one is chosen; suggest another one instead.
      await tester.tap(find.text('Practise my oral'));
      await tester.pumpAndSettle();
      expect(find.text('TIMES AWA OFFERED'), findsOneWidget);
      expect(find.text('I would like to practise before my interview.'), findsOneWidget);
      expect(find.textContaining('Awa’s time:'), findsWidgets);
      expect(find.byIcon(Icons.radio_button_checked), findsOneWidget);
      expect(find.byIcon(Icons.radio_button_unchecked), findsNWidgets(2));
      expect(find.text('Schedule this time'), findsOneWidget);
      expect(tester.takeException(), isNull);

      await tester.tap(find.text('Suggest times'));
      await tester.pumpAndSettle();
      expect(find.text('SUGGEST OTHER TIMES'), findsOneWidget);
      // Sending with no time says what is missing.
      await tester.tap(find.text('Send to Awa'));
      await tester.pumpAndSettle();
      expect(find.text('Choose at least one day and time.'), findsOneWidget);
      expect(api.sent.containsKey('/meetings/requests/5/propose'), isFalse);

      await tester.tap(find.text('Choose the day and time'));
      await tester.pumpAndSettle();
      await tester.tap(find.text('OK'));
      await tester.pumpAndSettle();
      await tester.tap(find.text('OK'));
      await tester.pumpAndSettle();
      expect(find.text('Choose the day and time'), findsNothing);
      await tester.enterText(find.byKey(const Key('meeting-request-note')), 'Thursday morning works for our teacher.');
      await tester.tap(find.text('Send to Awa'));
      await tester.pumpAndSettle();
      final sent = api.sent['/meetings/requests/5/propose'] as Map;
      expect(sent['note'], 'Thursday morning works for our teacher.');
      final slots = (sent['slots'] as List).cast<String>();
      expect(slots, hasLength(1));
      final when = DateTime.parse(slots.single);
      expect(when.isUtc, isTrue);
      expect(when.minute % 5, 0);
      expect(when.isAfter(DateTime.now().add(const Duration(minutes: 30))), isTrue);
      expect(find.text('Sent. Awa receives the time by email and confirms on the website.'), findsOneWidget);
      expect(find.text('Practise my oral'), findsNothing, reason: 'now waiting for Awa');
      await _waitToast(tester);

      // Jean confirmed one of our times: schedule it, the form opens at that time.
      await tester.tap(find.text('TCF writing questions'));
      await tester.pumpAndSettle();
      expect(find.text('TIME CONFIRMED BY JEAN'), findsOneWidget);
      expect(find.text('Chosen by Jean'), findsOneWidget);
      expect(find.text('TIMES WE SUGGESTED'), findsOneWidget);
      await tester.tap(find.text('Schedule this time'));
      await tester.pumpAndSettle();
      expect(find.text('Schedule the meeting'), findsOneWidget);
      final title = tester.widget<TextFormField>(find.widgetWithText(TextFormField, 'Title'));
      expect(title.controller?.text, 'TCF writing questions · Jean');
      expect(find.textContaining('Jean sees '), findsOneWidget);
      await tester.scrollUntilVisible(find.text('Asked for this meeting'), 200, scrollable: _panelList());
      await tester.pumpAndSettle();
      expect(tester.takeException(), isNull);

      await tester.tap(find.text('Create meeting'));
      await tester.pumpAndSettle();
      final body = api.sent['/meetings'] as Map;
      expect(body['request_id'], 6);
      expect(body['participant_ids'], [22]);
      expect(body['is_public'], true);
      expect(body['scheduled_start'], _iso(api.at(2, 15)));
      expect(body['scheduled_end'], _iso(api.at(2, 16)));
      expect(find.text('Nothing to answer'), findsOneWidget);
      expect(tester.takeException(), isNull);
      await _waitToast(tester);
    });

    testWidgets('Declines a request with a note, from its panel', (tester) async {
      final api = await _show(tester, const AdminMeetingsScreen());
      await tester.tap(find.text('Answer'));
      await tester.pumpAndSettle();
      await tester.tap(find.text('Practise my oral'));
      await tester.pumpAndSettle();
      await tester.tap(find.widgetWithText(OutlinedButton, 'Decline'));
      await tester.pumpAndSettle();
      expect(find.text('DECLINE THIS REQUEST'), findsOneWidget);
      expect(find.textContaining('Awa receives an email in French'), findsOneWidget);
      await tester.enterText(find.byKey(const Key('meeting-request-note')), 'This is covered in the B1 course.');
      await tester.tap(find.widgetWithText(FilledButton, 'Decline'));
      await tester.pumpAndSettle();
      expect(api.sent['/meetings/requests/5/decline'], {'note': 'This is covered in the B1 course.'});
      expect(find.text('Declined. Awa receives an email with your note.'), findsOneWidget);
      expect(find.text('Practise my oral'), findsNothing);
      expect(tester.takeException(), isNull);
      await _waitToast(tester);
    });

    testWidgets('Waiting for the learner: the times suggested, the note, and suggest again', (tester) async {
      final api = await _show(tester, const AdminMeetingsScreen());
      await tester.tap(find.text('Answer'));
      await tester.pumpAndSettle();
      await tester.ensureVisible(find.text('Waiting for learner'));
      await tester.pumpAndSettle();
      await tester.tap(find.text('Waiting for learner'));
      await tester.pumpAndSettle();
      expect(api.gets['/meetings/requests']?['status'], 'proposed');
      expect(find.text('The subjunctive after bien que'), findsOneWidget);
      expect(find.textContaining('2 times suggested'), findsOneWidget);
      expect(find.text('Waiting for the learner'), findsOneWidget);

      await tester.tap(find.text('The subjunctive after bien que'));
      await tester.pumpAndSettle();
      await tester.scrollUntilVisible(find.text('TIMES WE SUGGESTED'), 120, scrollable: _panelList());
      await tester.pumpAndSettle();
      expect(find.text('TIMES WE SUGGESTED'), findsOneWidget);
      await tester.scrollUntilVisible(find.text('Our teacher is free on those mornings.'), 120, scrollable: _panelList());
      await tester.pumpAndSettle();
      expect(find.text('Our teacher is free on those mornings.'), findsOneWidget);
      expect(find.text('Waiting for Fatou to confirm one. You are told as soon as they do.'), findsOneWidget);
      expect(find.text('Suggest again'), findsOneWidget);
      expect(tester.takeException(), isNull);
    });

    testWidgets('Requests read in French on a phone and on a tablet without overflow', (tester) async {
      for (final size in [const Size(360, 800), const Size(1200, 900)]) {
        await _show(tester, const AdminMeetingsScreen(), lang: 'fr', size: size);
        expect(find.text('2 demandes attendent votre réponse.'), findsOneWidget);
        await tester.tap(find.text('Répondre'));
        await tester.pumpAndSettle();
        expect(find.text('Awa Koné · Apprenant · Pratique de l’oral'), findsOneWidget);
        expect(find.text('À traiter'), findsWidgets);
        expect(find.text('Créneau confirmé'), findsOneWidget);
        expect(find.textContaining('Choisi par Jean'), findsOneWidget);
        await tester.tap(find.text('Practise my oral'));
        await tester.pumpAndSettle();
        expect(find.text('CRÉNEAUX PROPOSÉS PAR AWA'), findsOneWidget);
        expect(find.textContaining('Pour Awa :'), findsWidgets);
        expect(find.text('Programmer ce créneau'), findsOneWidget);
        expect(find.text('Autres créneaux'), findsOneWidget);
        expect(find.text('Refuser'), findsOneWidget);
        expect(tester.takeException(), isNull);
        await tester.tap(find.text('Autres créneaux'));
        await tester.pumpAndSettle();
        expect(find.text('PROPOSER D’AUTRES CRÉNEAUX'), findsOneWidget);
        expect(find.text('Envoyer à Awa'), findsOneWidget);
        expect(tester.takeException(), isNull);
        await tester.tap(find.byTooltip('Fermer'));
        await tester.pumpAndSettle();
        expect(tester.takeException(), isNull);
        // A fresh screen for the next size.
        await tester.pumpWidget(const SizedBox());
        await tester.pumpAndSettle();
      }
    });

    testWidgets('A server without the meeting requests update shows a calm notice, in French', (tester) async {
      final api = _FakeApi()..requestsReady = false;
      await _show(tester, const AdminMeetingsScreen(), lang: 'fr', api: api);
      await tester.ensureVisible(find.text('Demandes'));
      await tester.pumpAndSettle();
      await tester.tap(find.text('Demandes'));
      await tester.pumpAndSettle();
      expect(find.text('Les demandes de réunion ne sont pas encore installées'), findsOneWidget);
      expect(find.text('Réessayer'), findsNothing);
      expect(tester.takeException(), isNull);
    });

    testWidgets('New meeting adds learners and students by name (participant_ids)', (tester) async {
      final api = await _show(tester, const AdminMeetingsScreen());
      await tester.tap(find.text('New meeting'));
      await tester.pumpAndSettle();
      await tester.enterText(find.widgetWithText(TextFormField, 'Title'), 'Conversation club');

      final search = find.byKey(const Key('meeting-people-search'));
      await tester.scrollUntilVisible(search, 200, scrollable: _panelList());
      await tester.pumpAndSettle();
      await tester.enterText(search, 'jean');
      await tester.pump(const Duration(milliseconds: 350));
      await tester.pumpAndSettle();
      expect(api.gets['/meetings/people']?['q'], 'jean');
      expect(find.text('Jean Dupont'), findsOneWidget);

      await tester.ensureVisible(find.text('Jean Dupont'));
      await tester.pumpAndSettle();
      await tester.tap(find.text('Jean Dupont'));
      await tester.pumpAndSettle();
      expect(find.text('Added'), findsOneWidget);
      expect(find.text('Jean Dupont'), findsNWidgets(2), reason: 'in the people chosen and in the results');
      expect(tester.takeException(), isNull);

      await tester.tap(find.text('Create meeting'));
      await tester.pumpAndSettle();
      final body = api.sent['/meetings'] as Map;
      expect(body['title'], 'Conversation club');
      expect(body['participant_ids'], [22]);
      expect(body.containsKey('request_id'), isFalse);
      expect(tester.takeException(), isNull);
    });

    testWidgets('A meeting lists its people and takes one out', (tester) async {
      final api = await _show(tester, const AdminMeetingsScreen());
      final line = find.text('With Awa Koné');
      await tester.scrollUntilVisible(line, 200, scrollable: _pageList());
      await tester.pumpAndSettle();
      await tester.ensureVisible(line);
      await tester.pumpAndSettle();
      await tester.tap(line);
      await tester.pumpAndSettle();
      expect(find.text('Learners and students'), findsOneWidget);
      expect(find.textContaining('Emailed ·'), findsOneWidget);

      await tester.tap(find.byTooltip('Remove'));
      await tester.pumpAndSettle();
      expect(find.text('Remove Awa Koné?'), findsOneWidget);
      await tester.tap(find.widgetWithText(FilledButton, 'Remove'));
      await tester.pumpAndSettle();
      expect(api.deleted, contains('/meetings/50/participants/21'));
      expect(find.text('Removed from the meeting'), findsOneWidget);
      expect(tester.takeException(), isNull);
      await _waitToast(tester);
    });

    test('Labels and lengths read naturally', () {
      expect(MeetingRequestWords.topic('speaking', true), 'Pratique de l’oral');
      expect(MeetingRequestWords.topic('exam', true), 'Préparation au TCF');
      expect(MeetingRequestWords.topic('student', false), 'Becoming a student');
      expect(MeetingRequestWords.topic('anything', true), 'Autre');
      expect(MeetingRequestWords.length(30, true), '30 min');
      expect(MeetingRequestWords.length(60, true), '1 h');
      expect(MeetingRequestWords.length(90, true), '1 h 30');
      expect(MeetingRequestWords.length(90, false), '1h 30m');
      expect(MeetingRequestWords.firstName({'name': 'Awa Koné'}), 'Awa');
      expect(MeetingRequestWords.status('pending', true), 'À traiter');
      expect(MeetingRequestWords.status('confirmed', false), 'Time confirmed');
      expect(MeetingRequestWords.status('proposed', true), 'En attente de l’apprenant');
      expect(MeetingRequestWords.filter('todo', false), 'To answer');
      expect(MeetingRequestWords.slots({'slots': ['2026-12-24T15:00:00Z', '2026-12-23T10:00:00Z']}).first, DateTime.utc(2026, 12, 23, 10));
      expect(MeetingRequestWords.slots({'preferred_start': '2026-12-23T10:00:00Z'}), [DateTime.utc(2026, 12, 23, 10)]);
    });
  });

  group('Student access switch', () {
    testWidgets('turns a Google-only learner into a student, with the password note (360 px)', (tester) async {
      final api = await _show(tester, LearnerDetailPanel(userId: 31, onChanged: () {}));
      final toggle = find.byKey(const Key('learner-student-switch'));
      await tester.scrollUntilVisible(toggle, 200, scrollable: _panelList());
      await tester.pumpAndSettle();
      expect(find.text('Student access'), findsOneWidget);
      expect(find.textContaining('This account signs in with Google and has no password.'), findsOneWidget);
      expect(tester.takeException(), isNull);

      await tester.tap(toggle);
      await tester.pumpAndSettle();
      expect(find.text('Give Olivera student access?'), findsOneWidget);
      expect(find.textContaining('Forgot password?'), findsWidgets);
      await tester.tap(find.text('Give access'));
      await tester.pumpAndSettle();
      expect(api.sent['/admin/learners/31/student'], {'student': true});
      await tester.scrollUntilVisible(find.text('Turned on 20 Dec 2026 by Yao Maxime'), 200, scrollable: _panelList());
      await tester.pumpAndSettle();
      expect(find.text('Turned on 20 Dec 2026 by Yao Maxime'), findsOneWidget);
      expect(tester.takeException(), isNull);
      await _waitToast(tester);
    });

    testWidgets('turns a former learner back, warning about their batches (French, 360 px)', (tester) async {
      final api = await _show(tester, LearnerDetailPanel(userId: 32, onChanged: () {}), lang: 'fr');
      final toggle = find.byKey(const Key('learner-student-switch'));
      await tester.scrollUntilVisible(toggle, 200, scrollable: _panelList());
      await tester.pumpAndSettle();
      expect(find.text('Accès étudiant'), findsOneWidget);
      expect(find.text('Activé le 1 déc. 2026 par Yao Maxime'), findsOneWidget);
      expect(tester.widget<Switch>(toggle).value, isTrue);

      await tester.tap(toggle);
      await tester.pumpAndSettle();
      expect(find.text('Retirer l’accès étudiant ?'), findsOneWidget);
      expect(find.textContaining('inscrit dans 2 promotions'), findsOneWidget);
      await tester.tap(find.widgetWithText(FilledButton, 'Retirer l’accès'));
      await tester.pumpAndSettle();
      expect(api.sent['/admin/learners/32/student'], {'student': false});
      expect(tester.takeException(), isNull);
      await _waitToast(tester);
    });

    testWidgets('a student created by the school has no switch and says where to change it', (tester) async {
      await _show(tester, LearnerDetailPanel(userId: 33, onChanged: () {}));
      final why = find.text('Student created by the school: change this account from Users.');
      await tester.scrollUntilVisible(why, 200, scrollable: _panelList());
      await tester.pumpAndSettle();
      expect(why, findsOneWidget);
      expect(find.byKey(const Key('learner-student-switch')), findsNothing);
      expect(tester.takeException(), isNull);
    });
  });
}
