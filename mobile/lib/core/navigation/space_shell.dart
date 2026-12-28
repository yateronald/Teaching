import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../auth/auth_notifier.dart';
import '../constants/app_colors.dart';
import '../constants/app_typography.dart';
import '../localization/app_locale_notifier.dart';
import '../localization/translations.dart';
import '../responsive/responsive_layout.dart';
import '../widgets/brand_logo.dart';
import '../widgets/language_switcher_button.dart';
import '../widgets/tricolore_bar.dart';

/// A label in both languages of the app.
typedef Localized = String Function(String lang);

/// What the frame of a space tells the screens inside it: the name it already
/// shows in its bar, so a screen does not print the same title under it.
class SpaceScope extends InheritedWidget {
  final String title;
  const SpaceScope({super.key, required this.title, required super.child});

  static String? titleOf(BuildContext context) =>
      context.dependOnInheritedWidgetOfExactType<SpaceScope>()?.title;

  @override
  bool updateShouldNotify(SpaceScope oldWidget) => oldWidget.title != title;
}

/// A group of the navigation ("Management", "Content"…).
class SpaceSection {
  final String id;
  final Localized label;
  const SpaceSection(this.id, this.label);
}

/// Screens listed under one name that folds, as "Online courses" in the
/// website's menu. The screens themselves are [SpaceNavItem]s carrying its id.
class SpaceNavGroup {
  final String id;
  final IconData icon;
  final Localized label;
  const SpaceNavGroup(this.id, {required this.icon, required this.label});
}

/// One screen of a space, as listed in its navigation.
class SpaceNavItem {
  final String section;
  final IconData icon;
  final Localized label;

  /// The [SpaceNavGroup] this screen is listed under (null: on its own).
  final String? group;

  /// Its name under its group ("Support" under "Online courses"); the bar
  /// above the screen keeps [label].
  final Localized? menuLabel;

  /// A number shown beside the entry (e.g. new demo requests); 0 hides it.
  final int Function(WidgetRef ref)? badge;

  /// Hides the entry for accounts that may not open it.
  final bool Function(WidgetRef ref)? visible;

  /// A shorter name for the bar at the bottom of a phone ("Home", "Demos").
  final Localized? shortLabel;

  const SpaceNavItem({
    required this.section,
    required this.icon,
    required this.label,
    this.badge,
    this.visible,
    this.shortLabel,
    this.group,
    this.menuLabel,
  });
}

/// The frame shared by the teacher and admin spaces: a persistent sidebar
/// (collapsible) on tablets, an app bar with a drawer on phones, and the
/// screens kept alive side by side so switching keeps their state.
class SpaceShell extends ConsumerStatefulWidget {
  final Localized spaceLabel;
  final Color accent;
  final Color accentBg;
  final List<SpaceSection> sections;
  final List<SpaceNavItem> items;

  /// The names some screens are folded under (see [SpaceNavItem.group]).
  final List<SpaceNavGroup> groups;

  /// Builds the screens, in the order of [items]. `navigate` switches screen.
  final List<Widget> Function(void Function(int index) navigate) pages;

  /// The profile screen, opened by the avatar.
  final int profileIndex;
  final int initialTab;

  /// Default name under the avatar when the account has none.
  final Localized fallbackName;

  /// Screens (positions in [items]) kept one tap away in a bar at the bottom
  /// of a phone, followed by "Menu". Empty: no bar, the menu button sits in
  /// the top bar.
  final List<int> quickTabs;

  const SpaceShell({
    super.key,
    required this.spaceLabel,
    required this.accent,
    required this.accentBg,
    required this.sections,
    required this.items,
    required this.pages,
    required this.profileIndex,
    required this.fallbackName,
    this.initialTab = 0,
    this.quickTabs = const [],
    this.groups = const [],
  });

  @override
  ConsumerState<SpaceShell> createState() => _SpaceShellState();
}

class _SpaceShellState extends ConsumerState<SpaceShell> {
  late int _currentIndex;
  bool? _navigationExpanded;
  final GlobalKey<ScaffoldState> _scaffoldKey = GlobalKey<ScaffoldState>();
  late final List<Widget> _pages;

  /// Screens are built the first time they are opened, then kept alive, so
  /// signing in does not load every screen's data at once.
  final Set<int> _opened = {};

  /// The groups the person opened or closed by hand; the others are open
  /// while the screen shown is one of theirs.
  final Map<String, bool> _groupOpen = {};

  bool _isGroupOpen(String id) => _groupOpen[id] ?? widget.items[_currentIndex].group == id;

  @override
  void initState() {
    super.initState();
    _currentIndex = widget.initialTab;
    _pages = widget.pages(_onTabSelected);
    _opened.add(_currentIndex);
  }

  List<Widget> get _stack => [
        for (var i = 0; i < _pages.length; i++) _opened.contains(i) ? _pages[i] : const SizedBox.shrink(),
      ];

  void _onTabSelected(int idx) {
    setState(() {
      _currentIndex = idx;
      _opened.add(idx);
      // Going to a screen of a group shows where it is in the menu.
      final group = widget.items[idx].group;
      if (group != null) _groupOpen[group] = true;
    });
    if (_scaffoldKey.currentState?.isDrawerOpen == true) {
      _scaffoldKey.currentState?.closeDrawer();
    }
  }

  String _initial(dynamic user) =>
      user?.fullName.isNotEmpty == true ? user!.fullName[0].toUpperCase() : 'P';

  @override
  Widget build(BuildContext context) {
    final isTablet = ResponsiveLayout.hasPersistentNavigation(context);
    final navigationExpanded =
        _navigationExpanded ?? ResponsiveLayout.defaultsToExpandedNavigation(context);
    final user = ref.watch(authNotifierProvider).user;
    final lang = ref.watch(appLocaleProvider).languageCode;
    final title = widget.items[_currentIndex].label(lang);

    if (isTablet) {
      // Android 15 draws every app edge to edge: the status bar (clock,
      // battery) and the gesture bar sit over the window. The space keeps
      // clear of them; the strip behind the status bar stays white, with
      // dark icons, so it reads as part of the top bar.
      return AnnotatedRegion<SystemUiOverlayStyle>(
        value: _systemBars,
        child: Scaffold(
          backgroundColor: AppColors.pureWhite,
          body: SafeArea(
            child: Row(
              children: [
                _buildSidebar(user, lang, navigationExpanded),
                const VerticalDivider(width: 1, color: AppColors.border),
                Expanded(
                  child: ColoredBox(
                    color: AppColors.frenchPaper,
                    child: Column(
                      children: [
                        const TricoloreBar(height: 3),
                        _buildTabletTopBar(user, lang, title, navigationExpanded),
                        const Divider(height: 1, color: AppColors.borderSoft),
                        Expanded(
                          child: SpaceScope(title: title, child: IndexedStack(index: _currentIndex, children: _stack)),
                        ),
                      ],
                    ),
                  ),
                ),
              ],
            ),
          ),
        ),
      );
    }

    final hasQuickBar = widget.quickTabs.isNotEmpty;
    return Scaffold(
      key: _scaffoldKey,
      backgroundColor: AppColors.frenchPaper,
      appBar: AppBar(
        backgroundColor: AppColors.pureWhite,
        elevation: 0.5,
        automaticallyImplyLeading: false,
        // With the bar at the bottom, "Menu" lives there: the top bar keeps
        // the room for the screen's name.
        leading: hasQuickBar
            ? const Center(child: BrandMark(size: 28, borderRadius: 7))
            : IconButton(
                icon: Badge(
                  isLabelVisible: _totalBadges() > 0,
                  backgroundColor: AppColors.frenchRed,
                  smallSize: 8,
                  child: const Icon(Icons.menu, color: AppColors.frenchNavy),
                ),
                onPressed: () => _scaffoldKey.currentState?.openDrawer(),
              ),
        titleSpacing: hasQuickBar ? 2 : 4,
        title: Row(
          children: [
            if (!hasQuickBar) ...[
              const BrandMark(size: 26, borderRadius: 6),
              const SizedBox(width: 8),
            ],
            Expanded(
              child: Text(
                title,
                style: AppTypography.titleMedium.copyWith(
                  color: AppColors.frenchNavy,
                  fontSize: hasQuickBar ? 17 : 16,
                  fontWeight: hasQuickBar ? FontWeight.w700 : FontWeight.w600,
                ),
                maxLines: 1,
                overflow: TextOverflow.ellipsis,
              ),
            ),
          ],
        ),
        actions: [
          if (!hasQuickBar) ...[
            const LanguageSwitcherButton(),
            const SizedBox(width: 6),
          ],
          Padding(
            padding: const EdgeInsets.only(right: 14),
            child: GestureDetector(
              onTap: () => _onTabSelected(widget.profileIndex),
              child: CircleAvatar(
                radius: 16,
                backgroundColor: AppColors.frenchNavy,
                foregroundColor: AppColors.pureWhite,
                child: Text(
                  _initial(user),
                  style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 13),
                ),
              ),
            ),
          ),
        ],
        bottom: const PreferredSize(
          preferredSize: Size.fromHeight(3),
          child: TricoloreBar(height: 3),
        ),
      ),
      drawer: _buildDrawer(user, lang),
      bottomNavigationBar: hasQuickBar ? _buildQuickBar(lang) : null,
      // The app bar keeps clear of the status bar; the pages keep clear of the gesture bar.
      body: SafeArea(
        top: false,
        child: SpaceScope(title: title, child: IndexedStack(index: _currentIndex, children: _stack)),
      ),
    );
  }

  /// The daily screens, one tap away, then "Menu" for everything else.
  Widget _buildQuickBar(String lang) {
    final tabs = [
      for (final i in widget.quickTabs)
        if (widget.items[i].visible?.call(ref) ?? true) i,
    ];
    var elsewhere = 0;
    for (var i = 0; i < widget.items.length; i++) {
      if (!tabs.contains(i)) elsewhere += widget.items[i].badge?.call(ref) ?? 0;
    }
    return Container(
      decoration: const BoxDecoration(
        color: AppColors.pureWhite,
        border: Border(top: BorderSide(color: AppColors.border)),
      ),
      child: SafeArea(
        top: false,
        child: SizedBox(
          height: 58,
          child: Row(
            children: [
              for (final i in tabs)
                Expanded(
                  child: _quickItem(
                    icon: widget.items[i].icon,
                    label: (widget.items[i].shortLabel ?? widget.items[i].label)(lang),
                    selected: _currentIndex == i,
                    count: widget.items[i].badge?.call(ref) ?? 0,
                    onTap: () => _onTabSelected(i),
                  ),
                ),
              Expanded(
                child: _quickItem(
                  icon: Icons.menu_rounded,
                  label: 'Menu',
                  selected: !tabs.contains(_currentIndex),
                  count: elsewhere,
                  dot: true,
                  onTap: () => _scaffoldKey.currentState?.openDrawer(),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _quickItem({
    required IconData icon,
    required String label,
    required bool selected,
    required int count,
    required VoidCallback onTap,
    bool dot = false,
  }) {
    final color = selected ? widget.accent : AppColors.textMuted;
    final glyph = Icon(icon, size: 22, color: color);
    return Semantics(
      button: true,
      selected: selected,
      label: count > 0 ? '$label, $count' : label,
      excludeSemantics: true,
      child: InkWell(
        onTap: onTap,
        child: Container(
          decoration: BoxDecoration(
            border: Border(top: BorderSide(color: selected ? widget.accent : Colors.transparent, width: 2)),
          ),
          child: Column(
            mainAxisAlignment: MainAxisAlignment.center,
            children: [
              if (count > 0)
                Badge(
                  backgroundColor: AppColors.frenchRed,
                  smallSize: 8,
                  label: dot ? null : Text(count > 99 ? '99+' : '$count'),
                  child: glyph,
                )
              else
                glyph,
              const SizedBox(height: 3),
              Padding(
                padding: const EdgeInsets.symmetric(horizontal: 2),
                child: Text(
                  label,
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: AppTypography.caption.copyWith(
                    fontSize: 10.5,
                    fontWeight: selected ? FontWeight.w700 : FontWeight.w600,
                    color: color,
                  ),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }

  /// Dark icons on a transparent status bar, a white gesture bar.
  static const _systemBars = SystemUiOverlayStyle(
    statusBarColor: Colors.transparent,
    statusBarIconBrightness: Brightness.dark,
    statusBarBrightness: Brightness.light,
    systemNavigationBarColor: AppColors.pureWhite,
    systemNavigationBarIconBrightness: Brightness.dark,
  );

  int _totalBadges() {
    var total = 0;
    for (final item in widget.items) {
      total += item.badge?.call(ref) ?? 0;
    }
    return total;
  }

  Widget _buildTabletTopBar(dynamic user, String lang, String title, bool navigationExpanded) {
    return Container(
      color: AppColors.pureWhite,
      padding: const EdgeInsets.fromLTRB(10, 10, 20, 10),
      child: Row(
        children: [
          IconButton(
            tooltip: navigationExpanded
                ? (lang == 'en' ? 'Collapse menu' : 'Réduire le menu')
                : (lang == 'en' ? 'Expand menu' : 'Développer le menu'),
            onPressed: () => setState(() => _navigationExpanded = !navigationExpanded),
            icon: Icon(
              navigationExpanded ? Icons.menu_open_rounded : Icons.menu_rounded,
              color: AppColors.frenchNavy,
            ),
          ),
          const SizedBox(width: 4),
          Expanded(
            child: Text(
              title,
              style: AppTypography.titleLarge.copyWith(
                fontWeight: FontWeight.w700,
                color: AppColors.frenchNavy,
              ),
              maxLines: 1,
              overflow: TextOverflow.ellipsis,
            ),
          ),
          Row(
            children: [
              const LanguageSwitcherButton(),
              const SizedBox(width: 14),
              if (MediaQuery.sizeOf(context).width >= 960) ...[
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                  decoration: BoxDecoration(
                    color: AppColors.surfaceSoft,
                    borderRadius: BorderRadius.circular(20),
                    border: Border.all(color: AppColors.border),
                  ),
                  child: Row(
                    children: [
                      const Icon(Icons.public, size: 14, color: AppColors.textMuted),
                      const SizedBox(width: 6),
                      Text(
                        user?.timezone ?? 'Europe/Paris',
                        style: AppTypography.caption.copyWith(
                          color: AppColors.textMuted,
                          fontWeight: FontWeight.w600,
                        ),
                      ),
                    ],
                  ),
                ),
                const SizedBox(width: 14),
              ],
              GestureDetector(
                onTap: () => _onTabSelected(widget.profileIndex),
                child: Row(
                  children: [
                    CircleAvatar(
                      radius: 18,
                      backgroundColor: AppColors.frenchNavy,
                      foregroundColor: AppColors.pureWhite,
                      child: Text(_initial(user), style: const TextStyle(fontWeight: FontWeight.bold)),
                    ),
                    const SizedBox(width: 8),
                    if (MediaQuery.sizeOf(context).width >= 980)
                      Text(
                        user?.fullName ?? widget.fallbackName(lang),
                        style: AppTypography.bodySmall.copyWith(
                          fontWeight: FontWeight.w700,
                          color: AppColors.ink,
                        ),
                      ),
                  ],
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }

  Widget _spaceTag(String lang, {required bool expanded}) {
    return Tooltip(
      message: widget.spaceLabel(lang),
      child: Row(
        mainAxisAlignment: expanded ? MainAxisAlignment.start : MainAxisAlignment.center,
        children: [
          Container(
            width: 8,
            height: 8,
            decoration: BoxDecoration(color: widget.accent, shape: BoxShape.circle),
          ),
          if (expanded) ...[
            const SizedBox(width: 8),
            Flexible(
              child: Text(
                widget.spaceLabel(lang),
                style: AppTypography.caption.copyWith(
                  color: widget.accent,
                  fontWeight: FontWeight.w800,
                  letterSpacing: 0.5,
                ),
              ),
            ),
          ],
        ],
      ),
    );
  }

  List<Widget> _navList(String lang, {required bool expanded, required double gap}) {
    final children = <Widget>[];
    for (final section in widget.sections) {
      final entries = [
        for (var i = 0; i < widget.items.length; i++)
          if (widget.items[i].section == section.id && (widget.items[i].visible?.call(ref) ?? true)) i,
      ];
      if (entries.isEmpty) continue;
      if (children.isNotEmpty) children.add(SizedBox(height: gap));
      if (expanded) children.add(_buildSectionHeader(section.label(lang)));
      final listed = <String>{};
      for (final i in entries) {
        // The narrow rail of a tablet has no room for names: each screen keeps its own icon there.
        final id = expanded ? widget.items[i].group : null;
        final group = id == null ? null : widget.groups.where((g) => g.id == id).firstOrNull;
        if (group == null) {
          children.add(_buildNavItem(i, lang, expanded: expanded));
        } else if (listed.add(group.id)) {
          children.add(_buildNavGroup(group, [for (final j in entries) if (widget.items[j].group == group.id) j], lang));
        }
      }
    }
    return children;
  }

  Widget _countPill(int count) => Container(
        constraints: const BoxConstraints(minWidth: 20),
        padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 1),
        decoration: BoxDecoration(color: AppColors.frenchRed, borderRadius: BorderRadius.circular(10)),
        child: Text(
          count > 99 ? '99+' : '$count',
          textAlign: TextAlign.center,
          style: AppTypography.caption.copyWith(color: AppColors.pureWhite, fontWeight: FontWeight.w800, fontSize: 11),
        ),
      );

  /// A name that folds, then its screens under a thin line, as on the website.
  Widget _buildNavGroup(SpaceNavGroup group, List<int> members, String lang) {
    final open = _isGroupOpen(group.id);
    final inside = members.contains(_currentIndex);
    var waiting = 0;
    for (final i in members) {
      waiting += widget.items[i].badge?.call(ref) ?? 0;
    }
    final label = group.label(lang);
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Padding(
          padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 2),
          child: Semantics(
            button: true,
            expanded: open,
            child: InkWell(
              key: Key('nav-group-${group.id}'),
              onTap: () => setState(() => _groupOpen[group.id] = !open),
              borderRadius: BorderRadius.circular(8),
              child: Padding(
                padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
                child: Row(
                  children: [
                    Icon(group.icon, size: 18, color: inside ? widget.accent : AppColors.textMuted),
                    const SizedBox(width: 12),
                    Expanded(
                      child: Text(
                        label,
                        style: AppTypography.bodySmall.copyWith(
                          fontWeight: inside ? FontWeight.w700 : FontWeight.w500,
                          color: inside ? widget.accent : AppColors.text,
                        ),
                      ),
                    ),
                    // Folded, the name carries what waits in its screens.
                    if (!open && waiting > 0) ...[_countPill(waiting), const SizedBox(width: 6)],
                    Icon(open ? Icons.expand_less : Icons.expand_more, size: 18, color: AppColors.textSubtle),
                  ],
                ),
              ),
            ),
          ),
        ),
        if (open)
          Padding(
            // The line falls under the middle of the group's icon.
            padding: const EdgeInsets.only(left: 32, right: 12, bottom: 2),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [for (final i in members) _buildGroupChild(i, lang)],
            ),
          ),
      ],
    );
  }

  Widget _buildGroupChild(int idx, String lang) {
    final item = widget.items[idx];
    final selected = _currentIndex == idx;
    final count = item.badge?.call(ref) ?? 0;
    return Container(
      decoration: BoxDecoration(
        border: Border(left: BorderSide(color: selected ? widget.accent : AppColors.border, width: 2)),
      ),
      padding: const EdgeInsets.only(left: 8, top: 1, bottom: 1),
      child: Semantics(
        button: true,
        selected: selected,
        child: InkWell(
          key: Key('nav-child-$idx'),
          onTap: () => _onTabSelected(idx),
          borderRadius: BorderRadius.circular(8),
          child: Container(
            constraints: const BoxConstraints(minHeight: 38),
            padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
            decoration: BoxDecoration(
              color: selected ? widget.accentBg : Colors.transparent,
              borderRadius: BorderRadius.circular(8),
            ),
            child: Row(
              children: [
                Expanded(
                  child: Text(
                    (item.menuLabel ?? item.label)(lang),
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    style: AppTypography.bodySmall.copyWith(
                      fontWeight: selected ? FontWeight.w700 : FontWeight.w500,
                      color: selected ? widget.accent : AppColors.textMuted,
                    ),
                  ),
                ),
                if (count > 0) _countPill(count),
              ],
            ),
          ),
        ),
      ),
    );
  }

  Widget _buildSidebar(dynamic user, String lang, bool expanded) {
    return AnimatedContainer(
      duration: const Duration(milliseconds: 220),
      curve: Curves.easeOutCubic,
      width: expanded
          ? ResponsiveLayout.expandedNavigationWidth
          : ResponsiveLayout.compactNavigationWidth,
      color: AppColors.pureWhite,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Padding(
            padding: EdgeInsets.fromLTRB(expanded ? 20 : 12, 18, expanded ? 20 : 12, 14),
            child: Column(
              crossAxisAlignment: expanded ? CrossAxisAlignment.start : CrossAxisAlignment.center,
              children: [
                if (expanded)
                  const BrandLogo(height: 40, tight: true)
                else
                  const BrandMark(size: 40, borderRadius: 10),
                const SizedBox(height: 12),
                _spaceTag(lang, expanded: expanded),
              ],
            ),
          ),
          const Divider(height: 1, color: AppColors.borderSoft),
          Expanded(
            child: ListView(
              padding: const EdgeInsets.symmetric(vertical: 12),
              children: _navList(lang, expanded: expanded, gap: 16),
            ),
          ),
          const Divider(height: 1, color: AppColors.borderSoft),
          Padding(
            padding: EdgeInsets.all(expanded ? 16 : 10),
            child: InkWell(
              onTap: () => _onTabSelected(widget.profileIndex),
              borderRadius: BorderRadius.circular(10),
              child: Padding(
                padding: const EdgeInsets.all(6),
                child: Row(
                  children: [
                    CircleAvatar(
                      radius: 18,
                      backgroundColor: AppColors.frenchNavy,
                      foregroundColor: AppColors.pureWhite,
                      child: Text(_initial(user), style: const TextStyle(fontWeight: FontWeight.bold)),
                    ),
                    if (expanded) ...[
                      const SizedBox(width: 10),
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(
                              user?.fullName ?? widget.fallbackName(lang),
                              style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700),
                              maxLines: 1,
                              overflow: TextOverflow.ellipsis,
                            ),
                            Text(
                              widget.items[widget.profileIndex].label(lang),
                              style: AppTypography.caption.copyWith(color: AppColors.textSubtle),
                            ),
                          ],
                        ),
                      ),
                    ],
                  ],
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildDrawer(dynamic user, String lang) {
    return Drawer(
      backgroundColor: AppColors.pureWhite,
      child: SafeArea(
        child: Column(
          children: [
            const TricoloreBar(height: 4),
            Padding(
              padding: const EdgeInsets.fromLTRB(18, 14, 18, 12),
              child: Row(
                children: [
                  const BrandMark(size: 36, borderRadius: 9),
                  const SizedBox(width: 12),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          'Learn French with Natives',
                          style: AppTypography.bodyMedium.copyWith(
                            fontWeight: FontWeight.w800,
                            color: AppColors.frenchNavy,
                            height: 1.15,
                          ),
                          maxLines: 1,
                          overflow: TextOverflow.ellipsis,
                        ),
                        const SizedBox(height: 3),
                        _spaceTag(lang, expanded: true),
                      ],
                    ),
                  ),
                ],
              ),
            ),
            const Divider(height: 1, color: AppColors.borderSoft),
            Expanded(
              child: ListView(
                padding: const EdgeInsets.symmetric(vertical: 8),
                children: _navList(lang, expanded: true, gap: 10),
              ),
            ),
            const Divider(height: 1, color: AppColors.borderSoft),
            // The account, as at the foot of the website's menu.
            InkWell(
              onTap: () => _onTabSelected(widget.profileIndex),
              child: Padding(
                padding: const EdgeInsets.fromLTRB(18, 10, 12, 6),
                child: Row(
                  children: [
                    CircleAvatar(
                      radius: 18,
                      backgroundColor: AppColors.frenchNavy,
                      foregroundColor: AppColors.pureWhite,
                      child: Text(_initial(user), style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 14)),
                    ),
                    const SizedBox(width: 12),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            user?.fullName ?? widget.fallbackName(lang),
                            style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink, fontSize: 13),
                            maxLines: 1,
                            overflow: TextOverflow.ellipsis,
                          ),
                          Text(
                            user?.email ?? '',
                            style: AppTypography.caption.copyWith(color: AppColors.textMuted),
                            maxLines: 1,
                            overflow: TextOverflow.ellipsis,
                          ),
                        ],
                      ),
                    ),
                    const Icon(Icons.chevron_right, size: 20, color: AppColors.textSubtle),
                  ],
                ),
              ),
            ),
            Padding(
              padding: const EdgeInsets.fromLTRB(18, 0, 8, 6),
              child: Row(
                children: [
                  const LanguageSwitcherButton(),
                  const SizedBox(width: 8),
                  // Takes the room left: with large text the word is cut, the line never overflows.
                  Expanded(
                    child: Align(
                      alignment: Alignment.centerRight,
                      child: TextButton.icon(
                        onPressed: () async {
                          Navigator.pop(context);
                          await ref.read(authNotifierProvider.notifier).logout();
                          // The app returns to the sign-in screen on its own (main.dart).
                        },
                        style: TextButton.styleFrom(foregroundColor: AppColors.bad, minimumSize: const Size(0, 44)),
                        icon: const Icon(Icons.logout, size: 18),
                        label: Text(
                          AppTranslations.tr('logout', lang: lang),
                          maxLines: 1,
                          overflow: TextOverflow.ellipsis,
                          style: AppTypography.bodySmall.copyWith(color: AppColors.bad, fontWeight: FontWeight.w700),
                        ),
                      ),
                    ),
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildSectionHeader(String title) {
    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 6),
      child: Text(
        title,
        style: AppTypography.caption.copyWith(
          color: AppColors.textSubtle,
          fontWeight: FontWeight.w800,
          letterSpacing: 1.2,
          fontSize: 10,
        ),
      ),
    );
  }

  Widget _buildNavItem(int idx, String lang, {bool expanded = true}) {
    final item = widget.items[idx];
    final isSelected = _currentIndex == idx;
    final label = item.label(lang);
    final count = item.badge?.call(ref) ?? 0;

    final icon = Icon(
      item.icon,
      size: 18,
      color: isSelected ? widget.accent : AppColors.textMuted,
    );

    final itemWidget = Padding(
      padding: EdgeInsets.symmetric(horizontal: expanded ? 12 : 10, vertical: 2),
      child: InkWell(
        onTap: () => _onTabSelected(idx),
        borderRadius: BorderRadius.circular(8),
        child: Container(
          padding: EdgeInsets.symmetric(horizontal: expanded ? 12 : 0, vertical: 10),
          decoration: BoxDecoration(
            color: isSelected ? widget.accentBg : Colors.transparent,
            borderRadius: BorderRadius.circular(8),
          ),
          child: Row(
            mainAxisAlignment: expanded ? MainAxisAlignment.start : MainAxisAlignment.center,
            children: [
              if (!expanded && count > 0)
                Badge(backgroundColor: AppColors.frenchRed, smallSize: 8, child: icon)
              else
                icon,
              if (expanded) ...[
                const SizedBox(width: 12),
                Expanded(
                  child: Text(
                    label,
                    style: AppTypography.bodySmall.copyWith(
                      fontWeight: isSelected ? FontWeight.w700 : FontWeight.w500,
                      color: isSelected ? widget.accent : AppColors.text,
                    ),
                  ),
                ),
              ],
              if (expanded && count > 0)
                Container(
                  constraints: const BoxConstraints(minWidth: 20),
                  padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 1),
                  decoration: BoxDecoration(
                    color: AppColors.frenchRed,
                    borderRadius: BorderRadius.circular(10),
                  ),
                  child: Text(
                    count > 99 ? '99+' : '$count',
                    textAlign: TextAlign.center,
                    style: AppTypography.caption.copyWith(
                      color: AppColors.pureWhite,
                      fontWeight: FontWeight.w800,
                      fontSize: 11,
                    ),
                  ),
                )
              else if (expanded && isSelected)
                Container(
                  width: 6,
                  height: 6,
                  decoration: BoxDecoration(color: widget.accent, shape: BoxShape.circle),
                ),
            ],
          ),
        ),
      ),
    );

    if (expanded) return itemWidget;
    return Tooltip(
      message: label,
      waitDuration: const Duration(milliseconds: 350),
      child: itemWidget,
    );
  }
}
