import 'dart:async';
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../core/auth/auth_notifier.dart';
import '../../../core/constants/app_colors.dart';
import '../../../core/localization/translations.dart';
import '../../../core/navigation/space_shell.dart';
import '../../../core/realtime/socket_service.dart';
import '../../teacher/profile/screens/profile_settings_screen.dart';
import '../ai_engine/ai_engine_screen.dart';
import '../attendance/attendance_screen.dart';
import '../batches/batches_screen.dart';
import '../calendar/admin_calendar_screen.dart';
import '../common/admin_nav.dart';
import '../common/admin_kit.dart';
import '../common/admin_state.dart';
import '../companies/companies_screen.dart';
import '../dashboard/admin_dashboard_screen.dart';
import '../demo_requests/demo_requests_screen.dart';
import '../emails/emails_screen.dart';
import '../exam_prep/exam_prep_screen.dart';
import '../marketing/marketing_screen.dart';
import '../meetings/admin_meetings_screen.dart';
import '../monitoring/monitoring_screen.dart';
import '../online_courses/books_screen.dart';
import '../online_courses/feedback_screen.dart';
import '../online_courses/offers/offers_screen.dart';
import '../online_courses/online_config_screen.dart';
import '../online_courses/online_courses_screen.dart';
import '../online_courses/support_screen.dart';
import '../resources/admin_resources_screen.dart';
import '../settings/admin_settings_screen.dart';
import '../timetable/timetable_screen.dart';
import '../users/users_screen.dart';

Localized _t(String fr, String en) => (lang) => lang == 'en' ? en : fr;

/// The live link to the server that moves the menu's counts. Tests, which
/// have no network, put a link that never connects in its place.
final adminSocketProvider = Provider<SocketService>((ref) => SocketService());

/// The admin space: the same screens as the web admin console, grouped the
/// same way (Management, Content, System), plus the profile.
class AdminShell extends ConsumerStatefulWidget {
  final int initialTab;
  const AdminShell({super.key, this.initialTab = AdminTab.dashboard});

  @override
  ConsumerState<AdminShell> createState() => _AdminShellState();
}

class _AdminShellState extends ConsumerState<AdminShell> {
  static final _sections = [
    SpaceSection('management', _t('GESTION', 'MANAGEMENT')),
    SpaceSection('content', _t('CONTENUS', 'CONTENT')),
    SpaceSection('system', _t('SYSTÈME', 'SYSTEM')),
    SpaceSection('account', (lang) => AppTranslations.tr('nav_account', lang: lang)),
  ];

  /// "Online courses" folds its six screens under one name, as on the website.
  static final _groups = [
    SpaceNavGroup('online', icon: Icons.workspace_premium_outlined, label: _t('Cours en ligne', 'Online courses')),
  ];

  static final _items = [
    SpaceNavItem(
      section: 'management',
      icon: Icons.grid_view_outlined,
      label: _t('Tableau de bord', 'Dashboard'),
      shortLabel: _t('Accueil', 'Home'),
    ),
    SpaceNavItem(section: 'management', icon: Icons.people_alt_outlined, label: _t('Utilisateurs', 'Users')),
    SpaceNavItem(section: 'management', icon: Icons.apartment_outlined, label: _t('Entreprises', 'Companies')),
    SpaceNavItem(
      section: 'management',
      icon: Icons.workspace_premium_outlined,
      label: _t('Cours en ligne', 'Online courses'),
      shortLabel: _t('Apprenants', 'Learners'),
      group: 'online',
      menuLabel: _t('Apprenants', 'Learners'),
      badge: (ref) => ref.watch(openOnlineRequestsProvider),
    ),
    SpaceNavItem(
      section: 'management',
      icon: Icons.menu_book_outlined,
      label: _t('Livres', 'Books'),
      group: 'online',
      visible: (ref) => booksSample,
    ),
    SpaceNavItem(
      section: 'management',
      icon: Icons.confirmation_number_outlined,
      label: _t('Support apprenants', 'Learner support'),
      shortLabel: _t('Support', 'Support'),
      group: 'online',
      menuLabel: _t('Support', 'Support'),
      badge: (ref) => ref.watch(supportUnreadProvider),
    ),
    SpaceNavItem(
      section: 'management',
      icon: Icons.rate_review_outlined,
      label: _t('Avis des apprenants', 'Learner feedback'),
      group: 'online',
      menuLabel: _t('Avis', 'Feedback'),
      badge: (ref) => ref.watch(feedbackWaitingProvider),
    ),
    SpaceNavItem(
      section: 'management',
      icon: Icons.local_offer_outlined,
      label: _t('Offres spéciales', 'Special offers'),
      shortLabel: _t('Offres', 'Offers'),
      group: 'online',
    ),
    SpaceNavItem(
      section: 'management',
      icon: Icons.tune_outlined,
      label: _t('Configuration', 'Configuration'),
      group: 'online',
    ),
    SpaceNavItem(section: 'management', icon: Icons.groups_outlined, label: _t('Promotions', 'Batches')),
    SpaceNavItem(
      section: 'management',
      icon: Icons.support_agent_outlined,
      label: _t('Demandes de démo', 'Demo requests'),
      shortLabel: _t('Démos', 'Demos'),
      badge: (ref) => ref.watch(newDemoRequestsProvider),
    ),
    SpaceNavItem(
      section: 'management',
      icon: Icons.videocam_outlined,
      label: _t('Réunions en direct', 'Live meetings'),
      badge: (ref) => ref.watch(meetingRequestsPendingProvider),
    ),
    SpaceNavItem(section: 'management', icon: Icons.event_available_outlined, label: _t('Calendrier Admin', 'Admin calendar')),
    SpaceNavItem(
      section: 'management',
      icon: Icons.campaign_outlined,
      label: _t('Marketing', 'Marketing'),
      badge: (ref) => ref.watch(newPromoRegistrationsProvider),
    ),
    SpaceNavItem(section: 'management', icon: Icons.mail_outline, label: _t('Campagnes email', 'Email campaigns')),
    SpaceNavItem(section: 'management', icon: Icons.calendar_month_outlined, label: _t('Emploi du temps', 'Teacher timetable')),
    SpaceNavItem(section: 'management', icon: Icons.fact_check_outlined, label: _t('Présences', 'Attendance')),
    SpaceNavItem(section: 'content', icon: Icons.folder_open_outlined, label: _t('Ressources', 'Resources')),
    SpaceNavItem(section: 'content', icon: Icons.school_outlined, label: _t('Préparation aux examens', 'Exam preparation')),
    SpaceNavItem(
      section: 'system',
      icon: Icons.insights_outlined,
      label: _t('Suivi du site', 'Monitoring'),
      visible: (ref) => ref.watch(authNotifierProvider).user?.mayViewMonitoring ?? false,
    ),
    SpaceNavItem(section: 'system', icon: Icons.smart_toy_outlined, label: _t('Moteur d’IA', 'AI engine')),
    SpaceNavItem(section: 'system', icon: Icons.settings_outlined, label: _t('Paramètres', 'Settings')),
    SpaceNavItem(section: 'account', icon: Icons.manage_accounts_outlined, label: (lang) => AppTranslations.tr('nav_profile', lang: lang)),
  ];

  Timer? _badgeTimer;
  late final SocketService _socket;

  @override
  void initState() {
    super.initState();
    _socket = ref.read(adminSocketProvider);
    // The menu badges are right from the first screen, whichever it is.
    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (!mounted) return;
      _refreshBadges();
      _listen();
    });
    // And they stay right while the app is open, as on the website.
    _badgeTimer = Timer.periodic(const Duration(seconds: 120), (_) {
      if (mounted) _refreshBadges();
    });
  }

  void _refreshBadges() {
    refreshDemoBadge(ref);
    refreshMarketingBadge(ref);
    refreshOnlineRequestsBadge(ref);
    refreshHelpBadges(ref);
    refreshMeetingRequestsBadge(ref);
  }

  /// The server tells every signed-in administrator when a learner writes to
  /// Support, sends feedback, asks for a demo or for a meeting: the counts
  /// move at once.
  Future<void> _listen() async {
    try {
      await _socket.connect();
      if (!mounted) return;
      _socket.on('support:update', (data) {
        if (!mounted) return;
        final payload = J.map(data);
        if (payload.containsKey('unread')) {
          ref.read(supportUnreadProvider.notifier).state = J.i(payload['unread']);
        }
        ref.read(supportPulseProvider.notifier).state++;
      });
      _socket.on('feedback:update', (data) {
        if (!mounted) return;
        final payload = J.map(data);
        if (payload.containsKey('waiting')) {
          ref.read(feedbackWaitingProvider.notifier).state = J.i(payload['waiting']);
        }
        ref.read(feedbackPulseProvider.notifier).state++;
      });
      _socket.on('meeting-requests:update', (data) {
        if (!mounted) return;
        final payload = J.map(data);
        if (payload.containsKey('pending')) {
          ref.read(meetingRequestsPendingProvider.notifier).state = J.i(payload['pending']);
        }
        ref.read(meetingRequestsPulseProvider.notifier).state++;
      });
      void demo(dynamic data) {
        if (!mounted) return;
        final payload = J.map(data);
        if (payload.containsKey('waiting')) {
          ref.read(newDemoRequestsProvider.notifier).state = J.i(payload['waiting']);
        }
      }

      _socket.on('demo:new', demo);
      _socket.on('demo:waiting', demo);
    } catch (_) {
      // Live updates are a convenience: the counts still refresh on a timer.
    }
  }

  @override
  void dispose() {
    _badgeTimer?.cancel();
    _socket.disconnect();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return SpaceShell(
      spaceLabel: _t('Console d’administration', 'Admin console'),
      accent: AppColors.adminAccent,
      accentBg: AppColors.adminAccentBg,
      sections: _sections,
      groups: _groups,
      items: _items,
      profileIndex: AdminTab.profile,
      initialTab: widget.initialTab,
      fallbackName: _t('Administrateur', 'Administrator'),
      // On a phone: the screens an administrator opens every day, one tap away.
      quickTabs: const [AdminTab.dashboard, AdminTab.onlineCourses, AdminTab.support, AdminTab.demoRequests],
      pages: (navigate) => [
        AdminDashboardScreen(onNavigate: navigate), // 0
        const UsersScreen(), // 1
        const CompaniesScreen(), // 2
        OnlineCoursesScreen(onNavigate: navigate), // 3
        const OnlineBooksScreen(), // 4
        const SupportScreen(), // 5
        const FeedbackScreen(), // 6
        const SpecialOffersScreen(), // 7
        OnlineConfigScreen(onNavigate: navigate), // 8
        const BatchesScreen(), // 9
        const DemoRequestsScreen(), // 10
        const AdminMeetingsScreen(), // 11
        const AdminCalendarScreen(), // 12
        const MarketingScreen(), // 13
        const EmailsScreen(), // 14
        TimetableScreen(onNavigate: navigate), // 15
        const AttendanceScreen(), // 16
        const AdminResourcesScreen(), // 17
        const AdminExamPrepScreen(), // 18
        const MonitoringScreen(), // 19, only reachable with the monitoring key
        const AiEngineScreen(), // 20
        const AdminSettingsScreen(), // 21
        const ProfileSettingsScreen(), // 22
      ],
    );
  }
}
