import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../core/api/api_client.dart';
import '../../../core/auth/auth_notifier.dart';
import '../../../core/constants/app_colors.dart';
import '../../../core/constants/app_typography.dart';
import '../../../core/localization/translations.dart';
import '../common/admin_export.dart';
import '../common/admin_kit.dart';
import '../common/admin_nav.dart';
import 'user_detail_panel.dart';
import 'user_editor_panel.dart';
import 'user_model.dart';

/// Every account of the school: search, filter by role, status and joining
/// date, sort, export, open a profile, add, edit, reset, disable or delete.
/// A long press selects several accounts to enable or disable them together.
class UsersScreen extends ConsumerStatefulWidget {
  const UsersScreen({super.key});

  @override
  ConsumerState<UsersScreen> createState() => _UsersScreenState();
}

class _UsersScreenState extends ConsumerState<UsersScreen> {
  List<AdminUser> _users = [];
  bool _loading = true;
  String? _error;
  String _search = '';
  String _role = 'all';
  String _status = 'all';
  DateTimeRange? _joined;
  String _sort = 'joined';
  int _limit = 40;
  final Set<int> _selected = {};
  bool _bulkBusy = false;

  /// Remounts the search field when the filters are cleared.
  int _searchKey = 0;

  @override
  void initState() {
    super.initState();
    _load();
  }

  Future<void> _load() async {
    setState(() {
      _loading = _users.isEmpty;
      _error = null;
    });
    try {
      final res = await ref.read(apiClientProvider).get('/users');
      if (!mounted) return;
      setState(() {
        _users = J.list(res.data, ['users']).map(AdminUser.fromJson).toList();
        _selected.removeWhere((id) => !_users.any((u) => u.id == id));
        _loading = false;
      });
      _takeIntent();
    } catch (e) {
      if (!mounted) return;
      setState(() {
        _error = apiErrorText(context, e);
        _loading = false;
      });
    }
  }

  bool get _hasFilters => _search.trim().isNotEmpty || _role != 'all' || _status != 'all' || _joined != null;

  void _clearFilters() => setState(() {
        _search = '';
        _role = 'all';
        _status = 'all';
        _joined = null;
        _limit = 40;
        _searchKey++;
      });

  static DateTime _day(DateTime d) => DateTime(d.year, d.month, d.day);

  List<AdminUser> get _filtered {
    final q = _search.trim().toLowerCase();
    final list = _users.where((u) {
      if (_role != 'all' && u.role != _role) return false;
      switch (_status) {
        case 'active':
          if (!u.isActive) return false;
        case 'disabled':
          if (u.isActive) return false;
        case 'attention':
          if (!u.needsAttention) return false;
        case 'new':
          if (!u.isNew) return false;
      }
      if (_joined != null) {
        final at = u.createdAt;
        if (at == null) return false;
        final d = _day(at);
        if (d.isBefore(_day(_joined!.start)) || d.isAfter(_day(_joined!.end))) return false;
      }
      if (q.isEmpty) return true;
      return '${u.fullName} ${u.email} ${u.username}'.toLowerCase().contains(q);
    }).toList();
    int byName(AdminUser a, AdminUser b) => a.fullName.toLowerCase().compareTo(b.fullName.toLowerCase());
    switch (_sort) {
      case 'name':
        list.sort(byName);
      case 'role':
        list.sort((a, b) {
          final r = AdminUser.listedRoles.indexOf(a.role).compareTo(AdminUser.listedRoles.indexOf(b.role));
          return r != 0 ? r : byName(a, b);
        });
      case 'status':
        list.sort((a, b) => a.isActive == b.isActive ? byName(a, b) : (a.isActive ? -1 : 1));
      default:
        final none = DateTime(0);
        list.sort((a, b) => (b.createdAt ?? none).compareTo(a.createdAt ?? none));
    }
    return list;
  }

  Future<void> _openUser(AdminUser u) async {
    await showAdminPanel(context, builder: (_) => UserDetailPanel(user: u, onChanged: _load));
  }

  /// Opens the form when the dashboard asked for it, once the list is
  /// ready (the screen may be opened for the first time by that request).
  void _takeIntent() {
    if (_loading || ref.read(adminIntentProvider) != AdminIntent.newUser) return;
    ref.read(adminIntentProvider.notifier).state = null;
    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (mounted) _create();
    });
  }

  Future<void> _create() async {
    final saved = await showAdminPanel<bool>(context, builder: (_) => const UserEditorPanel());
    if (saved == true) _load();
  }

  Future<void> _pickJoined() async {
    final now = DateTime.now();
    final r = await showDateRangePicker(context: context, firstDate: DateTime(2015), lastDate: now, initialDateRange: _joined);
    if (r != null && mounted) {
      setState(() {
        _joined = r;
        _limit = 40;
      });
    }
  }

  // ── Several accounts at once ──────────────────────────────────────────

  void _toggle(int id) => setState(() {
        if (!_selected.remove(id)) _selected.add(id);
      });

  Future<void> _bulk(bool enable) async {
    final fr = context.isFrench;
    final me = ref.read(authNotifierProvider).user?.id;
    final targets = _users.where((u) => _selected.contains(u.id) && u.id != me && u.isActive != enable).toList();
    final n = targets.length;
    if (n == 0) {
      adminToast(
        context,
        enable
            ? (fr ? 'Les comptes choisis sont déjà actifs.' : 'The chosen accounts are already active.')
            : (fr ? 'Aucun compte à désactiver dans ce choix.' : 'There is no account to disable in this selection.'),
        error: true,
      );
      return;
    }
    if (!enable) {
      final ok = await confirmAdmin(
        context,
        title: fr ? 'Désactiver $n compte${n > 1 ? 's' : ''} ?' : 'Disable $n account${n == 1 ? '' : 's'}?',
        message: fr
            ? 'Ils ne pourront plus se connecter tant que vous ne les aurez pas réactivés. Votre propre compte n’est jamais concerné.'
            : "They won't be able to sign in until you enable them again. Your own account is never included.",
        confirmLabel: fr ? 'Désactiver' : 'Disable',
      );
      if (!ok || !mounted) return;
    }
    setState(() => _bulkBusy = true);
    final api = ref.read(apiClientProvider);
    var done = 0;
    // A few at a time: quick without flooding the server.
    for (var i = 0; i < n; i += 4) {
      final results = await Future.wait([
        for (final u in targets.skip(i).take(4))
          api.put('/users/${u.id}', data: {'is_active': enable}).then((_) => true).catchError((Object _) => false),
      ]);
      done += results.where((ok) => ok).length;
    }
    if (!mounted) return;
    setState(() {
      _bulkBusy = false;
      _selected.clear();
    });
    if (done == n) {
      adminToast(
        context,
        enable
            ? (fr ? '$n compte${n > 1 ? 's' : ''} réactivé${n > 1 ? 's' : ''}' : '$n account${n == 1 ? '' : 's'} enabled')
            : (fr ? '$n compte${n > 1 ? 's' : ''} désactivé${n > 1 ? 's' : ''}' : '$n account${n == 1 ? '' : 's'} disabled'),
      );
    } else {
      adminToast(
        context,
        fr ? '$done compte${done > 1 ? 's' : ''} sur $n mis à jour : les autres n’ont pas pu être modifiés.' : '$done of $n accounts updated — the others could not be changed.',
        error: true,
      );
    }
    _load();
  }

  Future<void> _export(List<AdminUser> list) async {
    final fr = context.isFrench;
    String day(DateTime? d) => d == null ? '' : adminFileDay(d);
    await saveAdminCsv(
      context,
      fileName: 'users-${adminFileDay()}.csv',
      quoteAll: true,
      rows: [
        fr
            ? ['ID', 'Prénom', 'Nom', 'Identifiant', 'E-mail', 'Rôle', 'Statut', 'Connexions échouées', 'Inscrit le']
            : ['ID', 'First name', 'Last name', 'Username', 'Email', 'Role', 'Status', 'Failed sign-ins', 'Joined'],
        for (final u in list)
          [
            u.id,
            u.firstName,
            u.lastName,
            u.username,
            u.email,
            AdminUser.roleLabel(u.role, fr),
            u.isActive ? (fr ? 'Actif' : 'Active') : (fr ? 'Désactivé' : 'Disabled'),
            u.failedLogins,
            day(u.createdAt),
          ],
      ],
      emptyMessage: fr ? 'Aucun compte à exporter avec ces filtres.' : 'There is no account to export with these filters.',
    );
  }

  @override
  Widget build(BuildContext context) {
    // "Add user" on the dashboard opens the form here.
    ref.listen<AdminIntent?>(adminIntentProvider, (_, next) {
      if (next == AdminIntent.newUser) _takeIntent();
    });
    final fr = context.isFrench;
    if (_loading) return const AdminLoading();
    if (_error != null && _users.isEmpty) return AdminError(message: _error!, onRetry: _load);

    final me = ref.watch(authNotifierProvider).user?.id;
    final list = _filtered;
    final selecting = _selected.isNotEmpty;
    int count(String role) => _users.where((u) => u.role == role).length;
    final roles = [
      FilterOption('all', fr ? 'Tous' : 'All', count: _users.length),
      for (final r in AdminUser.listedRoles)
        if (AdminUser.roles.contains(r) || count(r) > 0) FilterOption(r, AdminUser.rolePlural(r, fr), count: count(r)),
    ];
    final statuses = [
      FilterOption('all', fr ? 'Tous les statuts' : 'Any status'),
      FilterOption('active', fr ? 'Actifs' : 'Active', count: _users.where((u) => u.isActive).length),
      FilterOption('disabled', fr ? 'Désactivés' : 'Disabled', count: _users.where((u) => !u.isActive).length),
      FilterOption('attention', fr ? 'À surveiller' : 'Needs attention', count: _users.where((u) => u.needsAttention).length),
      FilterOption('new', fr ? 'Nouveaux (30 j)' : 'New (30 days)', count: _users.where((u) => u.isNew).length),
    ];
    final sorts = [
      ('joined', fr ? 'Inscription la plus récente' : 'Newest first'),
      ('name', fr ? 'Nom (A–Z)' : 'Name (A–Z)'),
      ('role', fr ? 'Rôle' : 'Role'),
      ('status', fr ? 'Actifs d’abord' : 'Active first'),
    ];
    final caption = AppTypography.caption.copyWith(color: AppColors.textMuted, fontWeight: FontWeight.w600);

    final page = AdminPage(
      onRefresh: _load,
      toolbar: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Row(
            children: [
              Expanded(
                child: AdminSearchField(
                  key: ValueKey(_searchKey),
                  hint: fr ? 'Nom, e-mail ou identifiant' : 'Name, email or username',
                  onChanged: (v) => setState(() {
                    _search = v;
                    _limit = 40;
                  }),
                ),
              ),
              const SizedBox(width: 10),
              AdminButton(fr ? 'Ajouter' : 'Add', icon: Icons.person_add_alt_1, onPressed: _create),
            ],
          ),
          const SizedBox(height: 10),
          AdminFilterChips<String>(
            options: roles,
            selected: _role,
            onSelected: (v) => setState(() {
              _role = v;
              _limit = 40;
            }),
          ),
          const SizedBox(height: 6),
          AdminFilterChips<String>(
            options: statuses,
            selected: _status,
            onSelected: (v) => setState(() {
              _status = v;
              _limit = 40;
            }),
          ),
        ],
      ),
      children: [
        if (_users.isNotEmpty) ...[
          _RoleShare(
            users: _users,
            selected: _role,
            onRole: (r) => setState(() {
              _role = _role == r ? 'all' : r;
              _limit = 40;
            }),
          ),
          const SizedBox(height: 12),
        ],
        Row(
          children: [
            Expanded(
              child: Text(
                list.length == _users.length
                    ? (fr ? '${_users.length} comptes' : '${_users.length} users')
                    : (fr ? '${list.length} sur ${_users.length} comptes' : '${list.length} of ${_users.length} users'),
                style: caption,
              ),
            ),
            PopupMenuButton<String>(
              tooltip: fr ? 'Trier' : 'Sort',
              icon: const Icon(Icons.sort, color: AppColors.textMuted),
              onSelected: (v) => setState(() => _sort = v),
              itemBuilder: (_) => [
                for (final s in sorts)
                  PopupMenuItem(
                    value: s.$1,
                    child: Row(
                      children: [
                        Expanded(child: Text(s.$2)),
                        if (_sort == s.$1) const Icon(Icons.check, size: 18, color: AppColors.adminAccent),
                      ],
                    ),
                  ),
              ],
            ),
            IconButton(
              tooltip: fr ? 'Exporter cette liste (CSV)' : 'Export this list (CSV)',
              icon: const Icon(Icons.download_outlined, color: AppColors.adminAccent),
              onPressed: () => _export(list),
            ),
          ],
        ),
        Row(
          children: [
            Flexible(
              child: _RangeButton(
                label: _joined == null
                    ? (fr ? 'Date d’inscription' : 'Joined date')
                    : '${AdminFmt.dayShort(context, _joined!.start)} – ${AdminFmt.day(context, _joined!.end)}',
                active: _joined != null,
                onTap: _pickJoined,
                onClear: _joined == null
                    ? null
                    : () => setState(() {
                          _joined = null;
                          _limit = 40;
                        }),
              ),
            ),
            const Spacer(),
            if (_hasFilters) TextButton(onPressed: _clearFilters, child: Text(fr ? 'Effacer les filtres' : 'Clear filters')),
          ],
        ),
        const SizedBox(height: 8),
        if (list.isEmpty)
          AdminCard(
            child: Column(
              children: [
                AdminEmpty(
                  icon: Icons.person_search_outlined,
                  title: _users.isEmpty
                      ? (fr ? 'Aucun compte pour le moment' : 'No users yet')
                      : (fr ? 'Aucun compte ne correspond' : 'No users match these filters'),
                  message: _users.isEmpty
                      ? (fr ? 'Ajoutez un premier professeur ou étudiant.' : 'Add your first teacher or student.')
                      : (fr ? 'Essayez une autre recherche ou retirez les filtres.' : 'Try another search or clear the filters.'),
                ),
                if (_users.isNotEmpty && _hasFilters) AdminButton(fr ? 'Effacer les filtres' : 'Clear filters', primary: false, onPressed: _clearFilters),
              ],
            ),
          )
        else ...[
          LayoutBuilder(
            builder: (context, c) => c.maxWidth >= 720
                ? _UserTable(users: list.take(_limit).toList(), me: me, selected: _selected, onOpen: selecting ? (u) => _toggle(u.id) : _openUser, onLongPress: (u) => _toggle(u.id))
                : Column(
                    children: [
                      for (final u in list.take(_limit))
                        _UserCard(
                          user: u,
                          isMe: u.id == me,
                          selecting: selecting,
                          selected: _selected.contains(u.id),
                          onTap: selecting ? () => _toggle(u.id) : () => _openUser(u),
                          onLongPress: () => _toggle(u.id),
                        ),
                    ],
                  ),
          ),
          if (!selecting)
            Padding(
              padding: const EdgeInsets.only(top: 4),
              child: Text(
                fr ? 'Appui long sur un compte pour en sélectionner plusieurs.' : 'Press and hold an account to select several.',
                textAlign: TextAlign.center,
                style: AppTypography.caption.copyWith(color: AppColors.textSubtle),
              ),
            ),
        ],
        if (list.length > _limit)
          Padding(
            padding: const EdgeInsets.only(top: 8),
            child: Center(
              child: AdminButton(
                fr ? 'Afficher plus' : 'Show more',
                primary: false,
                onPressed: () => setState(() => _limit += 40),
              ),
            ),
          ),
      ],
    );

    if (!selecting) return page;
    final all = list.every((u) => _selected.contains(u.id));
    return Column(
      children: [
        Expanded(child: page),
        Material(
          color: AppColors.pureWhite,
          child: Container(
            decoration: const BoxDecoration(border: Border(top: BorderSide(color: AppColors.border))),
            padding: const EdgeInsets.fromLTRB(8, 4, 12, 10),
            child: SafeArea(
              top: false,
              child: Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  Row(
                    children: [
                      IconButton(
                        tooltip: fr ? 'Annuler la sélection' : 'Cancel the selection',
                        icon: const Icon(Icons.close, color: AppColors.textMuted),
                        onPressed: _bulkBusy ? null : () => setState(_selected.clear),
                      ),
                      Expanded(
                        child: Text(
                          fr ? '${_selected.length} sélectionné${_selected.length > 1 ? 's' : ''}' : '${_selected.length} selected',
                          style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w800, color: AppColors.ink),
                        ),
                      ),
                      if (!all)
                        TextButton(
                          onPressed: _bulkBusy ? null : () => setState(() => _selected.addAll(list.map((u) => u.id))),
                          child: Text(fr ? 'Tout sélectionner (${list.length})' : 'Select all (${list.length})'),
                        ),
                    ],
                  ),
                  Padding(
                    padding: const EdgeInsets.only(left: 4),
                    child: Row(
                      children: [
                        Expanded(
                          child: AdminButton(fr ? 'Réactiver' : 'Enable', icon: Icons.check_circle_outline, primary: false, busy: _bulkBusy, onPressed: () => _bulk(true)),
                        ),
                        const SizedBox(width: 10),
                        Expanded(
                          child: AdminButton(fr ? 'Désactiver' : 'Disable', icon: Icons.block, primary: false, danger: true, busy: _bulkBusy, onPressed: () => _bulk(false)),
                        ),
                      ],
                    ),
                  ),
                ],
              ),
            ),
          ),
        ),
      ],
    );
  }
}

/// Who the accounts are: the total, active and disabled, and each role's
/// share. A role's line narrows the list to it.
class _RoleShare extends StatelessWidget {
  final List<AdminUser> users;
  final String selected;
  final ValueChanged<String> onRole;
  const _RoleShare({required this.users, required this.selected, required this.onRole});

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final total = users.length;
    final active = users.where((u) => u.isActive).length;
    final counts = <String, int>{};
    for (final u in users) {
      counts[u.role] = (counts[u.role] ?? 0) + 1;
    }
    final roles = [
      for (final r in AdminUser.listedRoles)
        if ((counts[r] ?? 0) > 0) r,
      for (final r in counts.keys)
        if (!AdminUser.listedRoles.contains(r)) r,
    ];
    return AdminCard(
      padding: const EdgeInsets.fromLTRB(14, 12, 14, 8),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Row(
            crossAxisAlignment: CrossAxisAlignment.end,
            children: [
              Text(AdminFmt.number(context, total), style: AppTypography.titleLarge.copyWith(fontWeight: FontWeight.w800, color: AppColors.ink, height: 1.1)),
              const SizedBox(width: 6),
              Expanded(
                child: Text(fr ? 'compte${total > 1 ? 's' : ''}' : 'user${total == 1 ? '' : 's'}', style: AppTypography.bodySmall.copyWith(color: AppColors.textMuted)),
              ),
              Text(
                fr ? '$active actif${active > 1 ? 's' : ''} · ${total - active} désactivé${total - active > 1 ? 's' : ''}' : '$active active · ${total - active} disabled',
                style: AppTypography.caption.copyWith(color: AppColors.textMuted, fontWeight: FontWeight.w600),
              ),
            ],
          ),
          const SizedBox(height: 10),
          ClipRRect(
            borderRadius: BorderRadius.circular(6),
            child: Row(
              children: [
                for (final r in roles) Expanded(flex: counts[r]!, child: Container(height: 10, color: AdminUser.colorFor(r))),
              ],
            ),
          ),
          const SizedBox(height: 4),
          AdminGrid(
            minTileWidth: 150,
            maxColumns: 3,
            spacing: 0,
            children: [
              for (final r in roles)
                InkWell(
                  onTap: () => onRole(r),
                  borderRadius: BorderRadius.circular(8),
                  child: ConstrainedBox(
                    constraints: const BoxConstraints(minHeight: 44),
                    child: Padding(
                      padding: const EdgeInsets.symmetric(horizontal: 4),
                      child: Row(
                        children: [
                          Container(width: 10, height: 10, decoration: BoxDecoration(color: AdminUser.colorFor(r), borderRadius: BorderRadius.circular(3))),
                          const SizedBox(width: 8),
                          Expanded(
                            child: Text(
                              AdminUser.rolePlural(r, fr),
                              maxLines: 1,
                              overflow: TextOverflow.ellipsis,
                              style: AppTypography.caption.copyWith(
                                fontWeight: selected == r ? FontWeight.w800 : FontWeight.w600,
                                color: selected == r ? AppColors.adminAccent : AppColors.text,
                              ),
                            ),
                          ),
                          Text('${counts[r]}', style: AppTypography.caption.copyWith(fontWeight: FontWeight.w800, color: AppColors.ink)),
                          SizedBox(
                            width: 40,
                            child: Text(
                              '${(counts[r]! * 100 / total).round()}%',
                              textAlign: TextAlign.right,
                              style: AppTypography.caption.copyWith(color: AppColors.textMuted),
                            ),
                          ),
                        ],
                      ),
                    ),
                  ),
                ),
            ],
          ),
        ],
      ),
    );
  }
}

/// The joining-date filter: opens the calendar, and clears itself.
class _RangeButton extends StatelessWidget {
  final String label;
  final bool active;
  final VoidCallback onTap;
  final VoidCallback? onClear;
  const _RangeButton({required this.label, required this.active, required this.onTap, this.onClear});

  @override
  Widget build(BuildContext context) {
    final ink = active ? AppColors.adminAccent : AppColors.text;
    return Material(
      color: active ? AppColors.adminAccentBg : AppColors.pureWhite,
      borderRadius: BorderRadius.circular(8),
      child: InkWell(
        onTap: onTap,
        borderRadius: BorderRadius.circular(8),
        child: Container(
          constraints: const BoxConstraints(minHeight: 44),
          padding: EdgeInsets.only(left: 10, right: onClear == null ? 12 : 0),
          decoration: BoxDecoration(borderRadius: BorderRadius.circular(8), border: Border.all(color: active ? AppColors.adminAccent : AppColors.border)),
          child: Row(
            mainAxisSize: MainAxisSize.min,
            children: [
              Icon(Icons.date_range, size: 16, color: ink),
              const SizedBox(width: 6),
              Flexible(
                child: Text(label, maxLines: 1, overflow: TextOverflow.ellipsis, style: AppTypography.caption.copyWith(fontWeight: FontWeight.w700, color: ink)),
              ),
              if (onClear != null)
                IconButton(
                  tooltip: MaterialLocalizations.of(context).deleteButtonTooltip,
                  icon: Icon(Icons.close, size: 16, color: ink),
                  onPressed: onClear,
                ),
            ],
          ),
        ),
      ),
    );
  }
}

/// The avatar, or the selection mark while several accounts are being chosen.
class _Lead extends StatelessWidget {
  final AdminUser user;
  final bool selecting;
  final bool selected;
  final double size;
  const _Lead({required this.user, required this.selecting, required this.selected, this.size = 38});

  @override
  Widget build(BuildContext context) {
    if (!selecting) return InitialsAvatar(user.fullName, size: size, color: user.roleColor);
    return Container(
      width: size,
      height: size,
      decoration: BoxDecoration(
        shape: BoxShape.circle,
        color: selected ? AppColors.adminAccent : AppColors.pureWhite,
        border: Border.all(color: selected ? AppColors.adminAccent : AppColors.border, width: 1.5),
      ),
      child: selected ? Icon(Icons.check, size: size * 0.55, color: AppColors.pureWhite) : null,
    );
  }
}

class _UserCard extends StatelessWidget {
  final AdminUser user;
  final bool isMe;
  final bool selecting;
  final bool selected;
  final VoidCallback onTap;
  final VoidCallback onLongPress;
  const _UserCard({required this.user, required this.isMe, required this.selecting, required this.selected, required this.onTap, required this.onLongPress});

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    return Padding(
      padding: const EdgeInsets.only(bottom: 10),
      child: Material(
        color: selected ? AppColors.adminAccentBg : AppColors.pureWhite,
        borderRadius: BorderRadius.circular(14),
        child: InkWell(
          onTap: onTap,
          onLongPress: onLongPress,
          borderRadius: BorderRadius.circular(14),
          child: Container(
            padding: const EdgeInsets.all(14),
            decoration: BoxDecoration(borderRadius: BorderRadius.circular(14), border: Border.all(color: selected ? AppColors.adminAccent : AppColors.border)),
            child: Row(
              children: [
                _Lead(user: user, selecting: selecting, selected: selected),
                const SizedBox(width: 12),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(user.fullName, style: AppTypography.bodyMedium.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink), maxLines: 1, overflow: TextOverflow.ellipsis),
                      const SizedBox(height: 2),
                      Text(user.email, style: AppTypography.caption.copyWith(color: AppColors.textMuted), maxLines: 1, overflow: TextOverflow.ellipsis),
                      const SizedBox(height: 8),
                      Wrap(
                        spacing: 6,
                        runSpacing: 6,
                        children: [
                          Pill(AdminUser.roleLabel(user.role, fr), color: user.roleColor),
                          if (isMe) Pill(fr ? 'Vous' : 'You', color: AppColors.adminAccent),
                          _StatusPill(user: user),
                        ],
                      ),
                    ],
                  ),
                ),
                if (!selecting) const Icon(Icons.chevron_right, color: AppColors.textSubtle),
              ],
            ),
          ),
        ),
      ),
    );
  }
}

class _StatusPill extends StatelessWidget {
  final AdminUser user;
  const _StatusPill({required this.user});

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    return Wrap(
      spacing: 6,
      children: [
        Pill(
          user.isActive ? (fr ? 'Actif' : 'Active') : (fr ? 'Désactivé' : 'Disabled'),
          color: user.isActive ? AppColors.good : AppColors.textMuted,
          icon: Icons.circle,
        ),
        if (user.failedLogins > 0)
          Pill('${user.failedLogins}', color: user.needsAttention ? AppColors.bad : AppColors.warn, icon: Icons.warning_amber_rounded),
      ],
    );
  }
}

/// Denser rows for tablets, like the web table.
class _UserTable extends StatelessWidget {
  final List<AdminUser> users;
  final int? me;
  final Set<int> selected;
  final ValueChanged<AdminUser> onOpen;
  final ValueChanged<AdminUser> onLongPress;
  const _UserTable({required this.users, required this.me, required this.selected, required this.onOpen, required this.onLongPress});

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final selecting = selected.isNotEmpty;
    final head = AppTypography.caption.copyWith(color: AppColors.textMuted, fontWeight: FontWeight.w800, letterSpacing: 0.4);
    return AdminCard(
      padding: EdgeInsets.zero,
      child: Column(
        children: [
          Container(
            padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
            decoration: const BoxDecoration(
              color: AppColors.surfaceSoft,
              borderRadius: BorderRadius.vertical(top: Radius.circular(14)),
            ),
            child: Row(
              children: [
                Expanded(flex: 5, child: Text(fr ? 'UTILISATEUR' : 'USER', style: head)),
                Expanded(flex: 2, child: Text(fr ? 'RÔLE' : 'ROLE', style: head)),
                Expanded(flex: 3, child: Text(fr ? 'STATUT' : 'STATUS', style: head)),
                Expanded(flex: 2, child: Text(fr ? 'INSCRIT' : 'JOINED', style: head)),
                const SizedBox(width: 24),
              ],
            ),
          ),
          for (final u in users) ...[
            const Divider(height: 1, color: AppColors.borderSoft),
            Material(
              color: selected.contains(u.id) ? AppColors.adminAccentBg : Colors.transparent,
              child: InkWell(
                onTap: () => onOpen(u),
                onLongPress: () => onLongPress(u),
                child: Padding(
                  padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
                  child: Row(
                    children: [
                      Expanded(
                        flex: 5,
                        child: Row(
                          children: [
                            _Lead(user: u, selecting: selecting, selected: selected.contains(u.id), size: 34),
                            const SizedBox(width: 10),
                            Expanded(
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Text(
                                    u.id == me ? '${u.fullName} (${fr ? 'vous' : 'you'})' : u.fullName,
                                    style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink),
                                    maxLines: 1,
                                    overflow: TextOverflow.ellipsis,
                                  ),
                                  Text(u.email, style: AppTypography.caption.copyWith(color: AppColors.textMuted), maxLines: 1, overflow: TextOverflow.ellipsis),
                                ],
                              ),
                            ),
                          ],
                        ),
                      ),
                      Expanded(flex: 2, child: Align(alignment: Alignment.centerLeft, child: Pill(AdminUser.roleLabel(u.role, fr), color: u.roleColor))),
                      Expanded(flex: 3, child: Align(alignment: Alignment.centerLeft, child: _StatusPill(user: u))),
                      Expanded(
                        flex: 2,
                        child: Text(AdminFmt.day(context, u.createdAt), style: AppTypography.caption.copyWith(color: AppColors.text)),
                      ),
                      Icon(Icons.chevron_right, size: 20, color: selecting ? Colors.transparent : AppColors.textSubtle),
                    ],
                  ),
                ),
              ),
            ),
          ],
        ],
      ),
    );
  }
}
