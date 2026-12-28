import 'dart:async';
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:url_launcher/url_launcher.dart';
import '../../../core/api/api_client.dart';
import '../../../core/api/api_endpoints.dart';
import '../../../core/constants/app_colors.dart';
import '../../../core/constants/app_typography.dart';
import '../../../core/localization/translations.dart';
import '../../../core/responsive/responsive_layout.dart';
import '../common/admin_export.dart';
import '../common/admin_kit.dart';
import '../common/admin_nav.dart';
import '../common/admin_state.dart';
import 'help_words.dart';
import 'learner_detail_panel.dart';
import 'online_billing_tab.dart';
import 'online_certificates_tab.dart';
import 'online_config_panel.dart';
import 'online_courses_model.dart';
import 'online_insights_tab.dart';
import 'online_parts.dart';
import 'online_points_tab.dart';

/// The website academy, for the administrator:
///  - a line that says how the academy runs today (free or paid courses, Exam
///    Simulator store), with the door to its configuration
///  - People: figures, plan mix and activity, then the directory with its
///    filters, points per learner and a CSV of what is on screen
///  - Companies: website access and company-wide plans
///  - Insights: how the website learners learn ([OnlineInsightsTab])
///  - Plans & payments ([OnlineBillingTab]), Certificates
///    ([OnlineCertificatesTab]) and Points ([OnlinePointsTab])
class OnlineCoursesScreen extends ConsumerStatefulWidget {
  /// Opens another screen of the admin space (Support, Feedback…).
  final void Function(int tab)? onNavigate;

  const OnlineCoursesScreen({super.key, this.onNavigate});

  @override
  ConsumerState<OnlineCoursesScreen> createState() => _OnlineCoursesScreenState();
}

class _OnlineCoursesScreenState extends ConsumerState<OnlineCoursesScreen> {
  String _tab = 'people'; // 'people' | 'companies' | 'insights' | 'payments' | 'certificates' | 'points'
  LearnModeInfo? _modeInfo;
  int _billingRefresh = 0;
  int _certsRefresh = 0;
  int _pointsRefresh = 0;
  int _insightsRefresh = 0;

  // People directory state
  List<LearnerRow> _people = [];
  OnlineStats? _stats;

  /// Points of the learners on screen, by account number.
  Map<int, Map<String, dynamic>> _points = {};
  int _peopleTotal = 0;
  int _page = 1;
  bool _peopleLoading = true;
  String? _peopleError;
  String _filter = 'all'; // 'all' | 'learners' | 'portal' | 'premium' | 'requests'
  String _tier = '';
  String _level = '';
  String _source = '';
  String _activity = ''; // '' | 'today' | 'week' | 'month' | 'inactive' | 'never'
  String _joined = ''; // '' | 'week' | 'month' | 'quarter'
  String _sort = 'recent';
  final _searchCtrl = TextEditingController();
  String _query = '';
  Timer? _debounce;

  /// Plan mix and activity cards: open from the start on a tablet, behind a
  /// link on a phone, where the list matters more.
  bool? _overview;

  // Companies state
  List<OnlineCompanyRow>? _orgs;
  bool _orgsLoading = false;
  String? _orgsError;
  String _orgSearch = '';
  String _orgFilter = 'all';

  @override
  void initState() {
    super.initState();
    // Opened from the Configuration screen for one of its tabs.
    final asked = ref.read(onlineTabRequestProvider);
    if (asked != null) {
      _tab = asked;
      WidgetsBinding.instance.addPostFrameCallback((_) {
        if (mounted) ref.read(onlineTabRequestProvider.notifier).state = null;
      });
    }
    _loadMode();
    _loadPeople(reset: true);
  }

  @override
  void dispose() {
    _debounce?.cancel();
    _searchCtrl.dispose();
    super.dispose();
  }

  Future<void> _refreshAll() async {
    await _loadMode();
    switch (_tab) {
      case 'people':
        await _loadPeople(reset: true);
      case 'companies':
        await _loadOrgs();
      case 'insights':
        setState(() => _insightsRefresh += 1);
      case 'payments':
        setState(() => _billingRefresh += 1);
      case 'certificates':
        setState(() => _certsRefresh += 1);
      default:
        setState(() => _pointsRefresh += 1);
    }
  }

  Future<void> _loadMode() async {
    try {
      final res = await ref.read(apiClientProvider).get('/admin/learners/mode');
      if (!mounted) return;
      setState(() => _modeInfo = LearnModeInfo.fromJson(J.map(res.data)));
    } catch (_) {
      // Errors on individual widgets do not block the screen.
    }
  }

  Future<void> _loadPeople({bool reset = false}) async {
    final targetPage = reset ? 1 : _page;
    setState(() {
      _peopleLoading = true;
      _peopleError = null;
    });
    try {
      final res = await ref.read(apiClientProvider).get(
        '/admin/learners',
        queryParameters: {
          'filter': _filter,
          'sort': _sort,
          'page': targetPage,
          'limit': 25,
          if (_tier.isNotEmpty) 'tier': _tier,
          if (_level.isNotEmpty) 'level': _level,
          if (_source.isNotEmpty) 'source': _source,
          if (_activity.isNotEmpty) 'activity': _activity,
          if (_joined.isNotEmpty) 'joined': _joined,
          if (_query.isNotEmpty) 'q': _query,
        },
      );
      if (!mounted) return;
      final data = J.map(res.data);
      final incoming = J.list(data, ['rows']).map(LearnerRow.fromJson).toList();
      final stats = data['stats'] is Map ? OnlineStats.fromJson(J.map(data['stats'])) : _stats;
      if (stats != null) {
        ref.read(openOnlineRequestsProvider.notifier).state = stats.openRequests;
      }
      setState(() {
        _people = reset ? incoming : [..._people, ...incoming];
        _peopleTotal = J.i(data['total']);
        _page = targetPage;
        _stats = stats;
        _peopleLoading = false;
      });
      _loadPoints(incoming);
    } catch (e) {
      if (!mounted) return;
      setState(() {
        _peopleError = apiErrorText(context, e);
        _peopleLoading = false;
      });
    }
  }

  /// The points of the website learners that just arrived on screen.
  Future<void> _loadPoints(List<LearnerRow> rows) async {
    final ids = [
      for (final r in rows)
        if (r.role == 'learner') r.id,
    ];
    if (ids.isEmpty) return;
    try {
      final res = await ref.read(apiClientProvider).get('/admin/learn-points/summary', queryParameters: {'ids': ids.join(',')});
      if (!mounted) return;
      final people = J.map(J.map(res.data)['people']);
      setState(() {
        _points = {
          ..._points,
          for (final e in people.entries) int.tryParse(e.key) ?? -1: J.map(e.value),
        };
      });
    } catch (_) {
      // Points are an extra on the row: the list works without them.
    }
  }

  Future<void> _loadOrgs() async {
    setState(() {
      _orgsLoading = true;
      _orgsError = null;
    });
    try {
      final res = await ref.read(apiClientProvider).get('/admin/learners/organizations');
      if (!mounted) return;
      setState(() {
        _orgs = J.list(res.data, ['rows']).map(OnlineCompanyRow.fromJson).toList();
        _orgsLoading = false;
      });
    } catch (e) {
      if (!mounted) return;
      setState(() {
        _orgsError = apiErrorText(context, e);
        _orgsLoading = false;
      });
    }
  }

  void _selectTab(String tab) {
    setState(() => _tab = tab);
    if (tab == 'companies' && _orgs == null) _loadOrgs();
  }

  Future<void> _openConfig() async {
    // Inside the admin space, the configuration is a screen of the menu.
    final navigate = widget.onNavigate;
    if (navigate != null) return navigate(AdminTab.onlineConfig);
    await showAdminPanel<void>(
      context,
      tabletWidth: 560,
      builder: (panelContext) => OnlineConfigPanel(
        info: _modeInfo,
        onChanged: (info) {
          if (mounted) setState(() => _modeInfo = info);
        },
        onOpenTab: (tab) {
          Navigator.of(panelContext).maybePop();
          _selectTab(tab);
        },
      ),
    );
  }

  Future<void> _openLearner(int id) async {
    await showAdminPanel(
      context,
      tabletWidth: 560,
      builder: (_) => LearnerDetailPanel(userId: id, onChanged: () => _loadPeople(reset: true)),
    );
  }

  Future<void> _openWhatsApp(String raw) async {
    final digits = OnlineFmt.whatsappDigits(raw);
    if (digits.length < 7) return;
    final uri = Uri.parse('https://wa.me/$digits');
    if (!await launchUrl(uri, mode: LaunchMode.externalApplication) && mounted) {
      adminToast(context, context.isFrench ? 'Impossible d’ouvrir WhatsApp.' : 'Could not open WhatsApp.', error: true);
    }
  }

  Future<void> _openAcademy(bool fr) async {
    final uri = Uri.parse('${ApiEndpoints.siteUrl}${fr ? '/fr/apprendre/' : '/learn/'}');
    if (!await launchUrl(uri, mode: LaunchMode.externalApplication) && mounted) {
      adminToast(context, fr ? 'Impossible d’ouvrir le site.' : 'Could not open the website.', error: true);
    }
  }

  /// How many of the filters of the "Filters" panel are set.
  int get _panelFilters => [_tier, _level, _activity, _joined, _source].where((v) => v.isNotEmpty).length;

  bool get _hasExtraFilters => _filter != 'all' || _panelFilters > 0 || _sort != 'recent' || _query.isNotEmpty;

  void _resetFilters() {
    _searchCtrl.clear();
    setState(() {
      _filter = 'all';
      _tier = '';
      _level = '';
      _source = '';
      _activity = '';
      _joined = '';
      _sort = 'recent';
      _query = '';
    });
    _loadPeople(reset: true);
  }

  List<FilterOption<String>> _tierOptions(bool fr) => [
        FilterOption('', fr ? 'Tous les forfaits' : 'Any plan'),
        const FilterOption('premium', 'Premium'),
        const FilterOption('standard', 'Standard'),
        FilterOption('exam', fr ? 'Simulateur d’examen seul' : 'Exam Simulator only'),
        FilterOption('trial', fr ? 'Essai gratuit' : 'Free trial'),
        FilterOption('free', fr ? 'Accès gratuit' : 'Free access'),
        FilterOption('off', fr ? 'Site désactivé' : 'Website off'),
      ];

  List<FilterOption<String>> _levelOptions(bool fr) => [
        FilterOption('', fr ? 'Tous les niveaux' : 'Any level'),
        FilterOption('beginner', fr ? 'Débutant' : 'Beginner'),
        for (final l in const ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']) FilterOption(l, l),
        FilterOption('none', fr ? 'Non défini' : 'Not set'),
      ];

  List<FilterOption<String>> _activityOptions(bool fr) => [
        FilterOption('', fr ? 'Peu importe' : 'Any time'),
        FilterOption('today', fr ? 'Actifs aujourd’hui' : 'Active today'),
        FilterOption('week', fr ? 'Actifs sur 7 jours' : 'Active in 7 days'),
        FilterOption('month', fr ? 'Actifs sur 30 jours' : 'Active in 30 days'),
        FilterOption('inactive', fr ? 'Inactifs depuis 30 jours ou plus' : 'Inactive 30+ days'),
        FilterOption('never', fr ? 'Aucune visite' : 'No visit yet'),
      ];

  List<FilterOption<String>> _joinedOptions(bool fr) => [
        FilterOption('', fr ? 'Peu importe' : 'Any date'),
        FilterOption('week', fr ? '7 derniers jours' : 'Last 7 days'),
        FilterOption('month', fr ? '30 derniers jours' : 'Last 30 days'),
        FilterOption('quarter', fr ? '90 derniers jours' : 'Last 90 days'),
      ];

  List<FilterOption<String>> _sourceOptions(bool fr) => [
        FilterOption('', fr ? 'Toutes les origines' : 'Any source'),
        const FilterOption('google', 'Google'),
        FilterOption('email', fr ? 'E-mail' : 'Email'),
        FilterOption('portal', fr ? 'École ou entreprise' : 'School or company'),
      ];

  List<FilterOption<String>> _sortOptions(bool fr) => [
        FilterOption('recent', fr ? 'Demandes, puis récents' : 'Requests, then newest'),
        FilterOption('seen_desc', fr ? 'Actifs récemment' : 'Recently active'),
        FilterOption('joined_desc', fr ? 'Comptes les plus récents' : 'Newest accounts'),
        FilterOption('joined_asc', fr ? 'Comptes les plus anciens' : 'Oldest accounts'),
        FilterOption('name_asc', fr ? 'Nom de A à Z' : 'Name A to Z'),
      ];

  /// Plan, level, activity, sign-up date and origin, in a panel: five
  /// drop-downs would push the list off a phone screen.
  Future<void> _openFilters() async {
    final fr = context.isFrench;
    var tier = _tier, level = _level, activity = _activity, joined = _joined, source = _source;
    final result = await showAdminPanel<String>(
      context,
      tabletWidth: 420,
      builder: (ctx) => AdminPanel(
        title: fr ? 'Filtres' : 'Filters',
        subtitle: fr ? 'Ils s’ajoutent à la recherche et à l’onglet choisi.' : 'They add to the search and the chosen tab.',
        actions: [
          AdminButton(fr ? 'Tout effacer' : 'Clear all', primary: false, onPressed: () => Navigator.of(ctx).pop('clear')),
          AdminButton(fr ? 'Appliquer' : 'Apply', onPressed: () => Navigator.of(ctx).pop('apply')),
        ],
        children: [
          const SizedBox(height: 12),
          AdminSelect<String>(label: fr ? 'Forfait' : 'Plan', value: tier, options: _tierOptions(fr), onChanged: (v) => tier = v ?? ''),
          AdminSelect<String>(label: fr ? 'Niveau de français' : 'French level', value: level, options: _levelOptions(fr), onChanged: (v) => level = v ?? ''),
          AdminSelect<String>(label: fr ? 'Activité' : 'Activity', value: activity, options: _activityOptions(fr), onChanged: (v) => activity = v ?? ''),
          AdminSelect<String>(label: fr ? 'Inscription' : 'Joined', value: joined, options: _joinedOptions(fr), onChanged: (v) => joined = v ?? ''),
          AdminSelect<String>(label: fr ? 'Origine du compte' : 'Sign-up', value: source, options: _sourceOptions(fr), onChanged: (v) => source = v ?? ''),
        ],
      ),
    );
    if (result == null || !mounted) return;
    final clear = result == 'clear';
    setState(() {
      _tier = clear ? '' : tier;
      _level = clear ? '' : level;
      _activity = clear ? '' : activity;
      _joined = clear ? '' : joined;
      _source = clear ? '' : source;
    });
    _loadPeople(reset: true);
  }

  /// The people on screen, as a file a spreadsheet opens. Same columns as
  /// the export of the website's admin console.
  Future<void> _exportCsv() async {
    String day(DateTime? d) => d == null ? '' : adminFileDay(d);
    final rows = <List<Object?>>[
      const ['ID', 'First name', 'Last name', 'Email', 'Account type', 'Company', 'Plan / Access', 'Plan until', 'French level', 'WhatsApp', 'Country', 'Request date', 'Joined', 'Last active'],
      for (final r in _people)
        [
          r.id,
          r.firstName,
          r.lastName,
          r.email,
          OnlineFmt.roleLabel(r.role, false),
          r.organization,
          r.premium
              ? (r.premiumCombined
                  ? 'Premium (Standard + Exam)'
                  : r.premiumTier == 'standard'
                      ? 'Standard'
                      : r.premiumTier == 'exam'
                          ? 'Exam Simulator'
                          : 'Premium')
              : (r.hasWebsiteAccess ? 'Free' : 'Website off'),
          day(r.premiumUntil),
          r.frenchLevel.isEmpty ? '' : OnlineFmt.levelLabel(r.frenchLevel, false),
          r.whatsapp,
          r.country,
          day(r.requestedAt),
          day(r.createdAt),
          day(r.lastSeenAt),
        ],
    ];
    await saveAdminCsv(context, fileName: 'online-learners-${adminFileDay()}.csv', rows: rows, quoteAll: true);
  }

  Future<void> _grantCompanyPlan(OnlineCompanyRow org) async {
    final fr = context.isFrench;
    await showDialog<void>(
      context: context,
      builder: (ctx) {
        var busy = false;
        return StatefulBuilder(
          builder: (ctx, setDlgState) => AlertDialog(
            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
            title: Text(
              fr ? 'Forfait pour ${org.name}' : 'Plan access for ${org.name}',
              style: AppTypography.titleMedium.copyWith(fontWeight: FontWeight.w800),
            ),
            content: SizedBox(
              width: 440,
              child: SingleChildScrollView(
                child: GrantPlanForm(
                  initialTier: org.premiumTier == 'standard' ? 'standard' : 'premium',
                  allowExam: false,
                  busy: busy,
                  submitLabel: fr ? 'Activer pour l’entreprise' : 'Activate Company Plan',
                  onSubmit: (tier, endsAtIso, reason, _, _) async {
                    setDlgState(() => busy = true);
                    try {
                      await ref.read(apiClientProvider).post(
                        '/admin/learners/organizations/${org.id}/premium',
                        data: {'tier': tier, 'ends_at': endsAtIso, 'reason': reason},
                      );
                      if (!ctx.mounted) return;
                      Navigator.of(ctx).pop();
                      if (!mounted) return;
                      adminToast(context, fr ? 'Forfait activé pour l’entreprise' : 'Plan activated for the company');
                      await _loadOrgs();
                    } catch (e) {
                      setDlgState(() => busy = false);
                      if (mounted) adminToast(context, apiErrorText(context, e), error: true);
                    }
                  },
                ),
              ),
            ),
            actions: [
              TextButton(
                onPressed: busy ? null : () => Navigator.of(ctx).pop(),
                child: Text(fr ? 'Fermer' : 'Close'),
              ),
            ],
          ),
        );
      },
    );
  }

  @override
  Widget build(BuildContext context) {
    // The Configuration screen sends here for prices, certificates and points…
    ref.listen<String?>(onlineTabRequestProvider, (_, tab) {
      if (tab == null) return;
      _selectTab(tab);
      ref.read(onlineTabRequestProvider.notifier).state = null;
    });
    // …and what it changes (free or plans, the store) shows here at once.
    ref.listen<int>(learnModePulseProvider, (_, _) => _loadMode());
    final fr = context.isFrench;
    final s = _stats;
    final supportUnread = ref.watch(supportUnreadProvider);
    final feedbackWaiting = ref.watch(feedbackWaitingProvider);

    return AdminPage(
      onRefresh: _refreshAll,
      children: [
        AdminHeader(
          title: fr ? 'Cours en ligne' : 'Online courses',
          subtitle: fr
              ? 'Apprenants, entreprises, forfaits, certificats et points de l’académie en ligne.'
              : 'Learners, companies, plans, certificates and points of the website academy.',
          actions: [
            AdminButton(
              fr ? 'Voir le site' : 'Open the website',
              icon: Icons.open_in_new,
              primary: false,
              onPressed: () => _openAcademy(fr),
            ),
          ],
        ),

        // How the academy runs today, and the door to its configuration.
        _StatusStrip(info: _modeInfo, fr: fr, onConfigure: _openConfig),
        if (widget.onNavigate != null)
          Padding(
            padding: const EdgeInsets.only(top: 4),
            child: Wrap(
              children: [
                AdminLink(
                  supportUnread > 0
                      ? (fr ? 'Support · $supportUnread non lu${supportUnread > 1 ? 's' : ''}' : 'Support · $supportUnread unread')
                      : (fr ? 'Support apprenants' : 'Learner support'),
                  onTap: () => widget.onNavigate!(AdminTab.support),
                ),
                AdminLink(
                  feedbackWaiting > 0
                      ? (fr ? 'Avis · $feedbackWaiting nouveau${feedbackWaiting > 1 ? 'x' : ''}' : 'Feedback · $feedbackWaiting new')
                      : (fr ? 'Avis des apprenants' : 'Learner feedback'),
                  onTap: () => widget.onNavigate!(AdminTab.feedback),
                ),
              ],
            ),
          ),
        const SizedBox(height: 6),

        TabStrip(
          selected: _tab,
          onSelected: _selectTab,
          items: [
            TabStripItem('people', fr ? 'Personnes' : 'People', count: s?.totalPeople, alert: s?.openRequests ?? 0),
            TabStripItem('companies', fr ? 'Entreprises' : 'Companies', count: _orgs?.length),
            TabStripItem('insights', fr ? 'Statistiques' : 'Insights'),
            TabStripItem('payments', fr ? 'Forfaits et paiements' : 'Plans & payments'),
            TabStripItem('certificates', fr ? 'Certificats' : 'Certificates'),
            const TabStripItem('points', 'Points'),
          ],
        ),
        const SizedBox(height: 14),

        if (_tab == 'people')
          _buildPeopleTab(fr)
        else if (_tab == 'companies')
          _buildCompaniesTab(fr)
        else if (_tab == 'insights')
          OnlineInsightsTab(refreshSignal: _insightsRefresh, onConfigure: _openConfig)
        else if (_tab == 'payments')
          OnlineBillingTab(learnMode: _modeInfo?.mode, refreshSignal: _billingRefresh)
        else if (_tab == 'certificates')
          OnlineCertificatesTab(refreshSignal: _certsRefresh)
        else
          OnlinePointsTab(refreshSignal: _pointsRefresh),
      ],
    );
  }

  Widget _buildPeopleTab(bool fr) {
    final s = _stats;
    final wide = MediaQuery.sizeOf(context).width >= ResponsiveLayout.navigationBreakpoint;
    final overview = _overview ?? wide;

    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        // Figures: each one filters the list under it.
        if (s != null) ...[
          AdminGrid(
            minTileWidth: 150,
            maxColumns: 5,
            spacing: 10,
            children: [
              StatTile(
                label: fr ? 'Apprenants du site' : 'Website learners',
                value: AdminFmt.number(context, s.learners),
                sub: fr ? '${s.portalPeople} autres via écoles et entreprises' : '${s.portalPeople} more from schools & companies',
                icon: Icons.person_outline,
                onTap: () {
                  setState(() => _filter = _filter == 'learners' ? 'all' : 'learners');
                  _loadPeople(reset: true);
                },
              ),
              StatTile(
                label: fr ? 'Actifs cette semaine' : 'Active this week',
                value: AdminFmt.number(context, s.active7d),
                sub: fr ? '${s.activeToday} aujourd’hui · ${s.active30d} sur 30 jours' : '${s.activeToday} today · ${s.active30d} in 30 days',
                icon: Icons.bolt_outlined,
                color: AppColors.frenchBlueLight,
                onTap: () {
                  setState(() => _activity = _activity == 'week' ? '' : 'week');
                  _loadPeople(reset: true);
                },
              ),
              StatTile(
                label: fr ? 'Nouveaux (30 jours)' : 'New learners (30 days)',
                value: AdminFmt.number(context, s.newMonth > 0 ? s.newMonth : s.newWeek),
                sub: fr ? '${s.newWeek} ces 7 derniers jours' : '${s.newWeek} in the last 7 days',
                icon: Icons.trending_up,
                color: AppColors.textMuted,
                onTap: () {
                  setState(() => _joined = _joined == 'month' ? '' : 'month');
                  _loadPeople(reset: true);
                },
              ),
              StatTile(
                label: fr ? 'Forfaits payants' : 'Paid plans',
                value: AdminFmt.number(context, s.premiumPeople),
                sub: '${s.premiumTierPeople} Premium · ${s.standardPeople} Standard · ${s.examPeople} ${fr ? 'Simulateur' : 'Exam'}',
                icon: Icons.workspace_premium_outlined,
                color: AppColors.good,
                onTap: () {
                  setState(() => _filter = _filter == 'premium' ? 'all' : 'premium');
                  _loadPeople(reset: true);
                },
              ),
              StatTile(
                label: fr ? 'Demandes ouvertes' : 'Open requests',
                value: AdminFmt.number(context, s.openRequests),
                sub: s.openRequests > 0 ? (fr ? 'En attente de réponse' : 'Waiting for an answer') : (fr ? 'Tout est traité' : 'All caught up'),
                icon: Icons.notifications_none_outlined,
                color: s.openRequests > 0 ? AppColors.warn : AppColors.textMuted,
                onTap: () {
                  setState(() => _filter = _filter == 'requests' ? 'all' : 'requests');
                  _loadPeople(reset: true);
                },
              ),
            ],
          ),
          Align(
            alignment: Alignment.centerLeft,
            child: TextButton.icon(
              onPressed: () => setState(() => _overview = !overview),
              style: TextButton.styleFrom(
                foregroundColor: AppColors.adminAccent,
                padding: const EdgeInsets.symmetric(horizontal: 4),
                minimumSize: const Size(0, 44),
                textStyle: AppTypography.caption.copyWith(fontWeight: FontWeight.w700, fontSize: 12.5),
              ),
              icon: Icon(overview ? Icons.expand_less : Icons.expand_more, size: 18),
              label: Text(
                overview
                    ? (fr ? 'Masquer la répartition' : 'Hide the breakdown')
                    : (fr ? 'Répartition des forfaits et activité' : 'Plan mix and activity'),
              ),
            ),
          ),
          if (overview) ...[
            AdminGrid(
              minTileWidth: 300,
              maxColumns: 2,
              children: [
                _PlanMixCard(stats: s, fr: fr),
                _ActivityCard(stats: s, fr: fr),
              ],
            ),
            const SizedBox(height: 14),
          ],
        ],

        AdminCard(
          padding: const EdgeInsets.all(14),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              AdminSearchField(
                controller: _searchCtrl,
                hint: fr ? 'Nom, e-mail, WhatsApp ou entreprise' : 'Name, email, WhatsApp or company',
                onChanged: (v) {
                  _debounce?.cancel();
                  _debounce = Timer(const Duration(milliseconds: 280), () {
                    if (!mounted) return;
                    setState(() => _query = v.trim());
                    _loadPeople(reset: true);
                  });
                },
              ),
              const SizedBox(height: 10),
              AdminFilterChips<String>(
                selected: _filter,
                options: [
                  FilterOption('all', fr ? 'Tous' : 'Everyone', count: s?.totalPeople),
                  FilterOption('learners', fr ? 'Apprenants du site' : 'Website learners', count: s?.learners),
                  FilterOption('portal', fr ? 'Écoles et entreprises' : 'Schools & companies', count: s?.portalPeople),
                  FilterOption('premium', fr ? 'Payants' : 'Paid plans', count: s?.premiumPeople),
                  FilterOption('requests', fr ? 'Demandes' : 'Requests', count: (s?.openRequests ?? 0) > 0 ? s!.openRequests : null),
                ],
                onSelected: (v) {
                  setState(() => _filter = v);
                  _loadPeople(reset: true);
                },
              ),
              const SizedBox(height: 10),
              Wrap(
                spacing: 8,
                runSpacing: 8,
                crossAxisAlignment: WrapCrossAlignment.center,
                children: [
                  AdminButton(
                    _panelFilters > 0 ? (fr ? 'Filtres ($_panelFilters)' : 'Filters ($_panelFilters)') : (fr ? 'Filtres' : 'Filters'),
                    icon: Icons.tune,
                    primary: false,
                    onPressed: _openFilters,
                  ),
                  HelpMenuField<String>(
                    label: fr ? 'Tri' : 'Sort',
                    value: _sortOptions(fr).firstWhere((o) => o.value == _sort, orElse: () => _sortOptions(fr).first).label,
                    items: [
                      for (final o in _sortOptions(fr)) CheckedPopupMenuItem(value: o.value, checked: o.value == _sort, child: Text(o.label)),
                    ],
                    onSelected: (v) {
                      setState(() => _sort = v);
                      _loadPeople(reset: true);
                    },
                  ),
                  if (_hasExtraFilters)
                    TextButton(
                      onPressed: _resetFilters,
                      child: Text(fr ? 'Réinitialiser' : 'Reset', style: AppTypography.caption.copyWith(fontWeight: FontWeight.w700)),
                    ),
                ],
              ),
              const SizedBox(height: 4),
              Row(
                children: [
                  Expanded(
                    child: Text(
                      _peopleSummary(fr),
                      style: AppTypography.caption.copyWith(color: AppColors.textMuted),
                    ),
                  ),
                  if (_people.isNotEmpty)
                    TextButton.icon(
                      onPressed: _exportCsv,
                      icon: const Icon(Icons.download_outlined, size: 16),
                      label: Text(fr ? 'Exporter en CSV' : 'Export as CSV'),
                      style: TextButton.styleFrom(
                        foregroundColor: AppColors.adminAccent,
                        padding: const EdgeInsets.symmetric(horizontal: 8),
                        minimumSize: const Size(0, 40),
                        textStyle: AppTypography.caption.copyWith(fontWeight: FontWeight.w700, fontSize: 12.5),
                      ),
                    ),
                ],
              ),
            ],
          ),
        ),
        const SizedBox(height: 12),
        if (_peopleLoading && _people.isEmpty)
          const AdminLoading()
        else if (_peopleError != null && _people.isEmpty)
          AdminError(message: _peopleError!, onRetry: () => _loadPeople(reset: true))
        else if (_people.isEmpty)
          AdminEmpty(
            icon: Icons.person_search_outlined,
            title: fr ? 'Aucun compte trouvé' : 'No matching people',
            message: _hasExtraFilters
                ? (fr ? 'Modifiez ou effacez un des filtres.' : 'Try clearing one of the filters.')
                : (fr ? 'Les inscrits au site apparaîtront ici.' : 'Website learners will appear here when they sign up.'),
          )
        else ...[
          AdminGrid(
            minTileWidth: 330,
            maxColumns: 2,
            spacing: 12,
            children: [
              for (final row in _people)
                _PersonCard(
                  row: row,
                  fr: fr,
                  points: _points[row.id],
                  onTap: () => _openLearner(row.id),
                  onWhatsApp: () => _openWhatsApp(row.whatsapp),
                ),
            ],
          ),
          if (_people.length < _peopleTotal) ...[
            const SizedBox(height: 12),
            Center(
              child: AdminButton(
                fr ? 'Afficher plus (${_people.length}/$_peopleTotal)' : 'Show more (${_people.length}/$_peopleTotal)',
                primary: false,
                busy: _peopleLoading,
                onPressed: () {
                  setState(() => _page += 1);
                  _loadPeople();
                },
              ),
            ),
          ],
        ],
      ],
    );
  }

  /// "38 people · Plan: Premium · Activity: Active in 7 days".
  String _peopleSummary(bool fr) {
    String pick(List<FilterOption<String>> options, String value) =>
        options.firstWhere((o) => o.value == value, orElse: () => options.first).label;
    return [
      fr ? '$_peopleTotal compte${_peopleTotal > 1 ? 's' : ''}' : '$_peopleTotal ${_peopleTotal == 1 ? 'person' : 'people'}',
      if (_tier.isNotEmpty) '${fr ? 'Forfait' : 'Plan'} : ${pick(_tierOptions(fr), _tier)}',
      if (_level.isNotEmpty) '${fr ? 'Niveau' : 'Level'} : ${pick(_levelOptions(fr), _level)}',
      if (_activity.isNotEmpty) '${fr ? 'Activité' : 'Activity'} : ${pick(_activityOptions(fr), _activity)}',
      if (_joined.isNotEmpty) '${fr ? 'Inscription' : 'Joined'} : ${pick(_joinedOptions(fr), _joined)}',
      if (_source.isNotEmpty) '${fr ? 'Origine' : 'Sign-up'} : ${pick(_sourceOptions(fr), _source)}',
    ].join(' · ');
  }

  Widget _buildCompaniesTab(bool fr) {
    if (_orgsLoading && _orgs == null) return const AdminLoading();
    if (_orgsError != null && _orgs == null) return AdminError(message: _orgsError!, onRetry: _loadOrgs);
    final all = _orgs ?? const <OnlineCompanyRow>[];
    final term = _orgSearch.trim().toLowerCase();
    final list = all.where((o) {
      if (term.isNotEmpty && !o.name.toLowerCase().contains(term)) return false;
      if (_orgFilter == 'paid' && !o.premium) return false;
      if (_orgFilter == 'free' && (o.premium || o.learnAccess != 'free')) return false;
      if (_orgFilter == 'off' && (o.premium || o.learnAccess != 'off')) return false;
      return true;
    }).toList();

    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        AdminCard(
          padding: const EdgeInsets.all(14),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              AdminSearchField(
                hint: fr ? 'Rechercher une entreprise' : 'Search company name',
                onChanged: (v) => setState(() => _orgSearch = v),
              ),
              const SizedBox(height: 10),
              AdminFilterChips<String>(
                selected: _orgFilter,
                options: [
                  FilterOption('all', fr ? 'Toutes' : 'All', count: all.length),
                  FilterOption('paid', fr ? 'Forfaits payants' : 'Paid plans'),
                  FilterOption('free', fr ? 'Accès gratuit' : 'Free access'),
                  FilterOption('off', fr ? 'Site off' : 'Website off'),
                ],
                onSelected: (v) => setState(() => _orgFilter = v),
              ),
            ],
          ),
        ),
        const SizedBox(height: 12),
        if (list.isEmpty)
          AdminEmpty(
            icon: Icons.apartment_outlined,
            title: fr ? 'Aucune entreprise correspondante' : 'No matching companies',
            message: fr ? 'Modifiez votre recherche ou vos filtres.' : 'Try clearing your search or filter.',
          )
        else
          AdminGrid(
            minTileWidth: 330,
            maxColumns: 2,
            spacing: 12,
            children: [
              for (final org in list)
                _CompanyOnlineCard(
                  org: org,
                  fr: fr,
                  onWebsiteChanged: (v) async {
                    try {
                      await ref.read(apiClientProvider).put('/admin/learners/organizations/${org.id}/website', data: {'learn_access': v});
                      if (!mounted) return;
                      adminToast(context, fr ? 'Accès site enregistré' : 'Website access saved');
                      await _loadOrgs();
                    } catch (e) {
                      if (mounted) adminToast(context, apiErrorText(context, e), error: true);
                    }
                  },
                  onGrant: () => _grantCompanyPlan(org),
                  onRevoke: () async {
                    final ok = await confirmAdmin(
                      context,
                      title: fr ? 'Terminer le forfait de ${org.name} ?' : 'End company plan for ${org.name}?',
                      message: fr ? 'L’accès payant de tous les apprenants de l’entreprise prendra fin.' : 'Paid website access for all learners of this company will end.',
                      confirmLabel: fr ? 'Terminer' : 'End',
                    );
                    if (!ok || !mounted) return;
                    try {
                      await ref.read(apiClientProvider).post(
                        '/admin/learners/organizations/${org.id}/premium/revoke',
                        data: {'reason': 'Ended by an administrator'},
                      );
                      if (!mounted) return;
                      adminToast(context, fr ? 'Forfait entreprise terminé' : 'Company plan ended');
                      await _loadOrgs();
                    } catch (e) {
                      if (mounted) adminToast(context, apiErrorText(context, e), error: true);
                    }
                  },
                ),
            ],
          ),
      ],
    );
  }
}

/// One line that says how the academy runs today.
class _StatusStrip extends StatelessWidget {
  final LearnModeInfo? info;
  final bool fr;
  final VoidCallback onConfigure;

  const _StatusStrip({required this.info, required this.fr, required this.onConfigure});

  @override
  Widget build(BuildContext context) {
    final info = this.info;
    return Container(
      padding: const EdgeInsets.fromLTRB(14, 5, 6, 5),
      decoration: BoxDecoration(
        color: AppColors.pureWhite,
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: AppColors.border),
      ),
      child: Row(
        children: [
          Expanded(
            child: info == null
                ? Text(fr ? 'Lecture des réglages…' : 'Reading the settings…', style: AppTypography.caption.copyWith(color: AppColors.textMuted))
                : Wrap(
                    spacing: 16,
                    runSpacing: 4,
                    children: [
                      StateDot(
                        info.isFree ? (fr ? 'Cours gratuits pour tous' : 'Courses free for everyone') : (fr ? 'Cours payants actifs' : 'Paid courses live'),
                        color: info.isFree ? AppColors.good : AppColors.adminAccent,
                      ),
                      StateDot(
                        info.examSalesEnabled
                            ? (fr ? 'Boutique Simulateur ouverte' : 'Exam store open')
                            : (fr ? 'Boutique Simulateur en pause' : 'Exam store paused'),
                        color: info.examSalesEnabled ? AppColors.good : AppColors.textSubtle,
                      ),
                    ],
                  ),
          ),
          AdminLink(fr ? 'Configurer' : 'Configure', onTap: onConfigure),
        ],
      ),
    );
  }
}

int _percent(int n, int total) => total > 0 ? (n * 100 / total).round() : 0;

/// Personal plans across all accounts: one thin bar cut in parts, its legend,
/// and the share without a plan.
class _PlanMixCard extends StatelessWidget {
  final OnlineStats stats;
  final bool fr;
  const _PlanMixCard({required this.stats, required this.fr});

  @override
  Widget build(BuildContext context) {
    final total = stats.totalPeople;
    final parts = <(String, int, Color)>[
      ('Premium', stats.premiumTierPeople, OnlineFmt.tierColor('premium')),
      ('Standard', stats.standardPeople, OnlineFmt.tierColor('standard')),
      (fr ? 'Simulateur d’examen' : 'Exam Simulator', stats.examPeople, OnlineFmt.tierColor('exam')),
    ];
    final paid = parts.fold<int>(0, (a, p) => a + p.$2);
    final none = total > paid ? total - paid : 0;
    final all = [...parts, (fr ? 'Sans forfait personnel' : 'No personal plan', none, AppColors.border)];
    final shown = all.where((p) => p.$2 > 0).toList();

    return AdminCard(
      title: fr ? 'Forfaits personnels' : 'Personal plans',
      icon: Icons.donut_small_outlined,
      action: Text(
        fr ? '${AdminFmt.number(context, total)} comptes' : '${AdminFmt.number(context, total)} accounts',
        style: AppTypography.caption.copyWith(color: AppColors.textMuted),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Semantics(
            label: all.map((p) => '${p.$1} ${p.$2} (${_percent(p.$2, total)}%)').join(', '),
            child: ClipRRect(
              borderRadius: BorderRadius.circular(5),
              child: SizedBox(
                height: 10,
                child: shown.isEmpty
                    ? const ColoredBox(color: AppColors.borderSoft)
                    : Row(
                        crossAxisAlignment: CrossAxisAlignment.stretch,
                        children: [
                          for (var i = 0; i < shown.length; i++) ...[
                            if (i > 0) const SizedBox(width: 2),
                            Expanded(flex: shown[i].$2, child: ColoredBox(color: shown[i].$3)),
                          ],
                        ],
                      ),
              ),
            ),
          ),
          const SizedBox(height: 10),
          for (final p in all)
            Padding(
              padding: const EdgeInsets.symmetric(vertical: 4),
              child: Row(
                children: [
                  Container(width: 10, height: 10, decoration: BoxDecoration(color: p.$3, borderRadius: BorderRadius.circular(3))),
                  const SizedBox(width: 9),
                  Expanded(child: Text(p.$1, style: AppTypography.bodySmall.copyWith(color: AppColors.text))),
                  Text(
                    AdminFmt.number(context, p.$2),
                    style: AppTypography.bodySmall.copyWith(
                      fontWeight: FontWeight.w700,
                      color: AppColors.ink,
                      fontFeatures: const [FontFeature.tabularFigures()],
                    ),
                  ),
                  SizedBox(
                    width: 44,
                    child: Text(
                      '${_percent(p.$2, total)}%',
                      textAlign: TextAlign.right,
                      style: AppTypography.caption.copyWith(color: AppColors.textMuted, fontFeatures: const [FontFeature.tabularFigures()]),
                    ),
                  ),
                ],
              ),
            ),
          const SizedBox(height: 6),
          Text(
            fr ? 'Les forfaits d’entreprise sont dans l’onglet Entreprises.' : 'Company plans are listed on the Companies tab.',
            style: AppTypography.caption.copyWith(color: AppColors.textMuted),
          ),
        ],
      ),
    );
  }
}

/// Share of all accounts that used the website today, this week, this month.
class _ActivityCard extends StatelessWidget {
  final OnlineStats stats;
  final bool fr;
  const _ActivityCard({required this.stats, required this.fr});

  @override
  Widget build(BuildContext context) {
    final total = stats.totalPeople;
    final rows = <(String, int)>[
      (fr ? 'Aujourd’hui' : 'Today', stats.activeToday),
      (fr ? '7 derniers jours' : 'Last 7 days', stats.active7d),
      (fr ? '30 derniers jours' : 'Last 30 days', stats.active30d),
    ];
    return AdminCard(
      title: fr ? 'Comptes qui ont utilisé le site' : 'Accounts that used the website',
      icon: Icons.insights_outlined,
      action: Text(
        fr ? 'sur ${AdminFmt.number(context, total)}' : 'of ${AdminFmt.number(context, total)}',
        style: AppTypography.caption.copyWith(color: AppColors.textMuted),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          for (final r in rows)
            MeterLine(
              label: r.$1,
              share: total > 0 ? r.$2 / total : 0,
              figure: AdminFmt.number(context, r.$2),
              note: '${_percent(r.$2, total)}%',
              labelWidth: 112,
            ),
          const SizedBox(height: 6),
          Text(
            fr
                ? 'Nouveaux comptes : ${stats.newWeek} cette semaine, ${stats.newMonth > 0 ? stats.newMonth : stats.newWeek} en 30 jours.'
                : 'New accounts: ${stats.newWeek} this week, ${stats.newMonth > 0 ? stats.newMonth : stats.newWeek} in 30 days.',
            style: AppTypography.caption.copyWith(color: AppColors.textMuted),
          ),
        ],
      ),
    );
  }
}

/// "Active today", "This week"… from the last visit.
(String, Color) _activityOf(DateTime? seen, bool fr) {
  if (seen == null) return (fr ? 'Aucune visite' : 'No visit yet', AppColors.textSubtle);
  final hours = DateTime.now().difference(seen).inHours;
  if (hours < 24) return (fr ? 'Actif aujourd’hui' : 'Active today', AppColors.good);
  if (hours < 24 * 7) return (fr ? 'Actif cette semaine' : 'Active this week', AppColors.frenchBlueLight);
  if (hours < 24 * 30) return (fr ? 'Actif ce mois-ci' : 'Active this month', AppColors.textMuted);
  return (fr ? 'Inactif' : 'Inactive', AppColors.textSubtle);
}

class _PersonCard extends StatelessWidget {
  final LearnerRow row;
  final bool fr;

  /// Points of a website learner (`balance`, `pending`…), when known.
  final Map<String, dynamic>? points;
  final VoidCallback onTap;
  final VoidCallback onWhatsApp;

  const _PersonCard({required this.row, required this.fr, this.points, required this.onTap, required this.onWhatsApp});

  @override
  Widget build(BuildContext context) {
    final hasRequest = row.requestId != null;
    final waDigits = OnlineFmt.whatsappDigits(row.whatsapp);
    final activity = _activityOf(row.lastSeenAt, fr);
    final balance = J.i(points?['balance']);
    final pending = J.i(points?['pending']);

    String planText() {
      final until = row.premiumUntil;
      final String text;
      if (row.premiumCombined) {
        text = until != null
            ? (fr ? 'Standard + Simulateur · cours jusqu’au ${AdminFmt.dayShort(context, until)}' : 'Standard + Exam · courses until ${AdminFmt.dayShort(context, until)}')
            : (fr ? 'Standard + Simulateur · cours sans date de fin' : 'Standard + Exam · courses with no end date');
      } else {
        text = until != null
            ? (fr ? 'Jusqu’au ${AdminFmt.dayShort(context, until)}' : 'Until ${AdminFmt.dayShort(context, until)}')
            : (fr ? 'Sans date de fin' : 'No end date');
      }
      return row.premiumViaCompany ? '$text · ${fr ? 'Entreprise' : 'Company'}' : text;
    }

    return Material(
      color: AppColors.pureWhite,
      borderRadius: BorderRadius.circular(12),
      child: InkWell(
        onTap: onTap,
        borderRadius: BorderRadius.circular(12),
        child: Container(
          padding: const EdgeInsets.all(14),
          decoration: BoxDecoration(
            borderRadius: BorderRadius.circular(12),
            border: Border.all(color: hasRequest ? AppColors.warnBorder : AppColors.border, width: hasRequest ? 1.5 : 1),
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  InitialsAvatar(row.fullName, size: 40, color: OnlineFmt.roleColor(row.role)),
                  const SizedBox(width: 10),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Wrap(
                          spacing: 6,
                          runSpacing: 4,
                          crossAxisAlignment: WrapCrossAlignment.center,
                          children: [
                            Text(row.fullName, style: AppTypography.bodyMedium.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink)),
                            if (row.frenchLevel.isNotEmpty)
                              Pill(OnlineFmt.levelLabel(row.frenchLevel, fr), color: OnlineFmt.levelColor(row.frenchLevel)),
                            if (!row.isActive) Pill(fr ? 'Suspendu' : 'Suspended', color: AppColors.bad, solid: true),
                          ],
                        ),
                        const SizedBox(height: 2),
                        Row(
                          children: [
                            Flexible(
                              child: Text(row.email, style: AppTypography.caption.copyWith(color: AppColors.textMuted), maxLines: 1, overflow: TextOverflow.ellipsis),
                            ),
                            if (row.googleLinked) ...[
                              const SizedBox(width: 5),
                              const Icon(Icons.g_mobiledata, size: 18, color: AppColors.textMuted),
                            ],
                          ],
                        ),
                      ],
                    ),
                  ),
                  const Icon(Icons.chevron_right, color: AppColors.textSubtle, size: 20),
                ],
              ),
              const SizedBox(height: 10),
              Wrap(
                spacing: 6,
                runSpacing: 6,
                crossAxisAlignment: WrapCrossAlignment.center,
                children: [
                  if (row.premium)
                    Pill(
                      row.premiumCombined ? 'Premium' : OnlineFmt.tierLabel(row.premiumTier, fr),
                      color: OnlineFmt.tierColor(row.premiumCombined ? 'premium' : row.premiumTier),
                      icon: row.premiumCombined
                          ? Icons.workspace_premium
                          : row.premiumTier == 'standard'
                              ? Icons.layers_outlined
                              : row.premiumTier == 'exam'
                                  ? Icons.assignment_turned_in_outlined
                                  : Icons.workspace_premium,
                      solid: true,
                    )
                  else if (row.trialUntil != null)
                    FitPill(
                      '${OnlineFmt.tierLabel('trial', fr)} · ${fr ? 'jusqu’au' : 'until'} ${AdminFmt.day(context, row.trialUntil)}',
                      color: OnlineFmt.tierColor('trial'),
                    )
                  else
                    Pill(
                      row.hasWebsiteAccess ? (fr ? 'Gratuit' : 'Free') : (fr ? 'Site désactivé' : 'Website off'),
                      color: row.hasWebsiteAccess ? AppColors.good : AppColors.textMuted,
                    ),
                  Pill(OnlineFmt.roleLabel(row.role, fr), color: OnlineFmt.roleColor(row.role)),
                  if (row.becameStudentAt != null && row.role == 'student') Pill(fr ? 'Ancien apprenant' : 'Former learner', color: AppColors.textMuted),
                  if (row.organization.isNotEmpty) Pill(row.organization, color: const Color(0xFF0F766E), icon: Icons.apartment_outlined),
                  if (balance > 0 || pending > 0)
                    FitPill(
                      pending > 0
                          ? (fr
                              ? '${AdminFmt.number(context, balance)} pts · ${AdminFmt.number(context, pending)} en attente'
                              : '${AdminFmt.number(context, balance)} pts · ${AdminFmt.number(context, pending)} pending')
                          : '${AdminFmt.number(context, balance)} pts',
                      color: AppColors.frenchGold,
                      icon: Icons.stars_outlined,
                    ),
                ],
              ),
              const SizedBox(height: 8),
              Wrap(
                spacing: 10,
                runSpacing: 6,
                crossAxisAlignment: WrapCrossAlignment.center,
                children: [
                  if (row.premium) Text(planText(), style: AppTypography.caption.copyWith(color: AppColors.textMuted)),
                  Row(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      Container(width: 7, height: 7, decoration: BoxDecoration(color: activity.$2, shape: BoxShape.circle)),
                      const SizedBox(width: 6),
                      Flexible(
                        child: Text(
                          row.lastSeenAt == null ? activity.$1 : '${activity.$1} · ${AdminFmt.relative(context, row.lastSeenAt)}',
                          style: AppTypography.caption.copyWith(color: AppColors.textMuted),
                        ),
                      ),
                    ],
                  ),
                  if (waDigits.length >= 7)
                    InkWell(
                      onTap: onWhatsApp,
                      borderRadius: BorderRadius.circular(6),
                      child: Padding(
                        padding: const EdgeInsets.symmetric(horizontal: 2, vertical: 3),
                        child: Row(
                          mainAxisSize: MainAxisSize.min,
                          children: [
                            const Icon(Icons.chat_outlined, size: 13, color: Color(0xFF15803D)),
                            const SizedBox(width: 4),
                            Flexible(
                              child: Text(
                                row.whatsapp,
                                maxLines: 1,
                                overflow: TextOverflow.ellipsis,
                                style: AppTypography.caption.copyWith(color: const Color(0xFF15803D), fontWeight: FontWeight.w700),
                              ),
                            ),
                          ],
                        ),
                      ),
                    ),
                ],
              ),
              if (hasRequest) ...[
                const SizedBox(height: 8),
                Container(
                  width: double.infinity,
                  padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 7),
                  decoration: BoxDecoration(
                    color: AppColors.warnBg,
                    borderRadius: BorderRadius.circular(8),
                    border: Border.all(color: AppColors.warnBorder),
                  ),
                  child: Text(
                    '${fr ? 'Demandé le' : 'Asked'} ${AdminFmt.dayShort(context, row.requestedAt)}${row.requestMessage.isNotEmpty ? ' · “${row.requestMessage}”' : ''}',
                    style: AppTypography.caption.copyWith(color: const Color(0xFF92400E), fontWeight: FontWeight.w600),
                    maxLines: 2,
                    overflow: TextOverflow.ellipsis,
                  ),
                ),
              ],
            ],
          ),
        ),
      ),
    );
  }
}

class _CompanyOnlineCard extends StatelessWidget {
  final OnlineCompanyRow org;
  final bool fr;
  final ValueChanged<String> onWebsiteChanged;
  final VoidCallback onGrant;
  final VoidCallback onRevoke;

  const _CompanyOnlineCard({
    required this.org,
    required this.fr,
    required this.onWebsiteChanged,
    required this.onGrant,
    required this.onRevoke,
  });

  @override
  Widget build(BuildContext context) {
    return AdminCard(
      padding: const EdgeInsets.all(14),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Row(
            children: [
              InitialsAvatar(org.name, size: 38, color: const Color(0xFF0F766E)),
              const SizedBox(width: 10),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Wrap(
                      spacing: 6,
                      runSpacing: 4,
                      children: [
                        Text(org.name, style: AppTypography.bodyMedium.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink)),
                        if (org.status == 'suspended') Pill(fr ? 'Suspendue' : 'Suspended', color: AppColors.bad, solid: true),
                      ],
                    ),
                    Text(
                      fr ? '${org.accounts} compte${org.accounts > 1 ? 's' : ''}' : '${org.accounts} ${org.accounts == 1 ? 'account' : 'accounts'}',
                      style: AppTypography.caption.copyWith(color: AppColors.textMuted),
                    ),
                  ],
                ),
              ),
              if (org.premium)
                Pill(
                  org.premiumTier == 'standard' ? 'Standard' : 'Premium',
                  color: org.premiumTier == 'standard' ? const Color(0xFF2563EB) : AppColors.frenchGold,
                  solid: true,
                )
              else
                Pill(fr ? 'Sans forfait' : 'No plan', color: AppColors.textMuted),
            ],
          ),
          if (org.premium) ...[
            const SizedBox(height: 6),
            Text(
              org.premiumUntil != null
                  ? (fr ? 'Actif jusqu’au ${AdminFmt.day(context, org.premiumUntil)}' : 'Active until ${AdminFmt.day(context, org.premiumUntil)}')
                  : (fr ? 'Sans date de fin' : 'No end date'),
              style: AppTypography.caption.copyWith(color: AppColors.textMuted),
            ),
          ],
          const SizedBox(height: 12),
          AdminSelect<String>(
            label: fr ? 'Accès site (tous les apprenants)' : 'Website access (all learners)',
            value: org.learnAccess,
            options: [
              FilterOption('off', fr ? 'Désactivé (portail uniquement)' : 'Off (portal only)'),
              FilterOption('free', fr ? 'Compte site gratuit' : 'Free website account'),
            ],
            onChanged: (v) {
              if (v != null && v != org.learnAccess) onWebsiteChanged(v);
            },
          ),
          Wrap(
            spacing: 8,
            runSpacing: 8,
            children: [
              AdminButton(
                org.premium ? (fr ? 'Changer le forfait' : 'Change plan') : (fr ? 'Activer un forfait' : 'Activate plan'),
                icon: Icons.workspace_premium_outlined,
                onPressed: onGrant,
              ),
              if (org.premium)
                AdminButton(
                  fr ? 'Terminer' : 'End',
                  icon: Icons.block,
                  primary: false,
                  danger: true,
                  onPressed: onRevoke,
                ),
            ],
          ),
        ],
      ),
    );
  }
}
