import 'dart:async';
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../core/api/api_client.dart';
import '../../../core/constants/app_colors.dart';
import '../../../core/constants/app_typography.dart';
import '../../../core/localization/translations.dart';
import '../common/admin_kit.dart';
import 'online_courses_model.dart';

/// Points → People: everyone who has points (search, order, frozen only).
/// A touch on a person calls [onPerson] with the id of the account.
class PointsPeopleView extends ConsumerStatefulWidget {
  final ValueChanged<int> onPerson;

  /// Changes when the list must be read again (pull to refresh, a change in a panel).
  final int refreshSignal;

  const PointsPeopleView({super.key, required this.onPerson, this.refreshSignal = 0});

  @override
  ConsumerState<PointsPeopleView> createState() => _PointsPeopleViewState();
}

class _PointsPeopleViewState extends ConsumerState<PointsPeopleView> {
  static const _limit = 25;

  final _searchCtrl = TextEditingController();
  Timer? _debounce;
  String _query = '';
  String _sort = 'balance';
  bool _frozenOnly = false;

  List<Map<String, dynamic>> _rows = const [];
  int _total = 0;
  int _page = 1;
  bool _loading = true;
  String? _error;
  int _run = 0;

  @override
  void initState() {
    super.initState();
    _load(reset: true);
  }

  @override
  void didUpdateWidget(covariant PointsPeopleView oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (widget.refreshSignal != oldWidget.refreshSignal) _load(reset: true);
  }

  @override
  void dispose() {
    _debounce?.cancel();
    _searchCtrl.dispose();
    super.dispose();
  }

  Future<void> _load({required bool reset}) async {
    final run = ++_run;
    final page = reset ? 1 : _page + 1;
    setState(() {
      _loading = true;
      _error = null;
    });
    try {
      final res = await ref.read(apiClientProvider).get('/admin/learn-points/wallets', queryParameters: {
        'sort': _sort,
        'page': page,
        'limit': _limit,
        if (_query.isNotEmpty) 'q': _query,
        if (_frozenOnly) 'frozen': '1',
      });
      if (!mounted || run != _run) return;
      final data = J.map(res.data);
      final rows = J.list(data, ['rows']);
      setState(() {
        _rows = reset ? rows : [..._rows, ...rows];
        _total = J.i(data['total']);
        _page = page;
        _loading = false;
      });
    } catch (e) {
      if (!mounted || run != _run) return;
      setState(() {
        _error = apiErrorText(context, e);
        _loading = false;
      });
    }
  }

  void _onSearch(String value) {
    _debounce?.cancel();
    _debounce = Timer(const Duration(milliseconds: 350), () {
      final q = value.trim();
      if (!mounted || q == _query) return;
      _query = q;
      _load(reset: true);
    });
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    return AdminCard(
      title: fr ? 'Personnes qui ont des points' : 'People with points',
      icon: Icons.groups_outlined,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          AdminSearchField(
            key: const Key('points-people-search'),
            controller: _searchCtrl,
            hint: fr ? 'Chercher un nom ou un e-mail' : 'Search a name or an email',
            onChanged: _onSearch,
          ),
          const SizedBox(height: 10),
          AdminFilterChips<String>(
            selected: _sort,
            options: [
              FilterOption('balance', fr ? 'Solde' : 'Balance'),
              FilterOption('earned', fr ? 'Gagnés' : 'Earned'),
              FilterOption('pending', fr ? 'En attente' : 'On hold'),
              FilterOption('invited', fr ? 'Amis' : 'Friends'),
              FilterOption('recent', fr ? 'Récents' : 'Recent'),
            ],
            onSelected: (v) {
              if (v == _sort) return;
              _sort = v;
              _load(reset: true);
            },
          ),
          InkWell(
            onTap: () {
              _frozenOnly = !_frozenOnly;
              _load(reset: true);
            },
            borderRadius: BorderRadius.circular(8),
            child: ConstrainedBox(
              constraints: const BoxConstraints(minHeight: 48),
              child: Row(
                children: [
                  IgnorePointer(
                    child: Checkbox(
                      value: _frozenOnly,
                      onChanged: (_) {},
                      activeColor: AppColors.adminAccent,
                      visualDensity: VisualDensity.compact,
                    ),
                  ),
                  Expanded(
                    child: Text(fr ? 'Points gelés seulement' : 'Frozen only', style: AppTypography.bodySmall.copyWith(color: AppColors.text)),
                  ),
                  if (!_loading || _rows.isNotEmpty)
                    Text(
                      fr ? '${AdminFmt.number(context, _total)} personne${_total > 1 ? 's' : ''}' : '${AdminFmt.number(context, _total)} ${_total == 1 ? 'person' : 'people'}',
                      style: AppTypography.caption.copyWith(color: AppColors.textMuted),
                    ),
                ],
              ),
            ),
          ),
          const Divider(height: 1, color: AppColors.borderSoft),
          if (_error != null && _rows.isEmpty)
            AdminError(message: _error!, onRetry: () => _load(reset: true))
          else if (_loading && _rows.isEmpty)
            const AdminLoading()
          else if (_rows.isEmpty)
            AdminEmpty(
              icon: Icons.stars_outlined,
              title: _query.isNotEmpty
                  ? (fr ? 'Personne ne correspond à cette recherche' : 'Nobody matches this search')
                  : _frozenOnly
                      ? (fr ? 'Aucun compte gelé' : 'No frozen account')
                      : (fr ? 'Personne n’a encore de points' : 'Nobody has points yet'),
            )
          else ...[
            for (var i = 0; i < _rows.length; i++) ...[
              if (i > 0) const Divider(height: 1, color: AppColors.borderSoft),
              _PersonRow(row: _rows[i], fr: fr, onTap: () => widget.onPerson(J.i(_rows[i]['id']))),
            ],
            if (_error != null)
              Padding(
                padding: const EdgeInsets.only(top: 10),
                child: Text(_error!, style: AppTypography.caption.copyWith(color: AppColors.bad)),
              ),
            if (_rows.length < _total) ...[
              const SizedBox(height: 12),
              Center(
                child: AdminButton(
                  fr ? 'Afficher plus' : 'Show more',
                  primary: false,
                  busy: _loading,
                  onPressed: () => _load(reset: false),
                ),
              ),
            ],
          ],
        ],
      ),
    );
  }
}

class _PersonRow extends StatelessWidget {
  final Map<String, dynamic> row;
  final bool fr;
  final VoidCallback onTap;
  const _PersonRow({required this.row, required this.fr, required this.onTap});

  @override
  Widget build(BuildContext context) {
    final name = J.s(row['name']).trim().isNotEmpty ? J.s(row['name']).trim() : J.s(row['email']);
    final balance = J.i(row['balance']);
    final last = J.date(row['last_at']);
    final muted = AppTypography.caption.copyWith(color: AppColors.textMuted, height: 1.35);
    return InkWell(
      onTap: onTap,
      child: Padding(
        padding: const EdgeInsets.symmetric(vertical: 10),
        child: Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            InitialsAvatar(name, size: 36),
            const SizedBox(width: 10),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Expanded(
                        child: Text(
                          name,
                          style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink),
                          maxLines: 1,
                          overflow: TextOverflow.ellipsis,
                        ),
                      ),
                      const SizedBox(width: 8),
                      Text(
                        '${balance < 0 ? '−' : ''}${AdminFmt.number(context, balance.abs())} pts',
                        style: AppTypography.bodyMedium.copyWith(fontWeight: FontWeight.w800, color: balance < 0 ? AppColors.bad : AppColors.ink),
                      ),
                    ],
                  ),
                  Text(J.s(row['email']), style: muted, maxLines: 1, overflow: TextOverflow.ellipsis),
                  if (row['frozen'] == true || row['is_active'] == false)
                    Padding(
                      padding: const EdgeInsets.only(top: 4),
                      child: Wrap(
                        spacing: 6,
                        runSpacing: 4,
                        children: [
                          if (row['frozen'] == true) FitPill(fr ? 'Gelés' : 'Frozen', color: AppColors.bad, icon: Icons.lock_outline),
                          if (row['is_active'] == false) FitPill(fr ? 'Compte suspendu' : 'Suspended', color: AppColors.bad, solid: true),
                        ],
                      ),
                    ),
                  const SizedBox(height: 3),
                  Text(
                    fr
                        ? 'En attente ${AdminFmt.number(context, J.i(row['pending']))} · Gagnés ${AdminFmt.number(context, J.i(row['earned']))} · Échangés ${AdminFmt.number(context, J.i(row['spent']))}'
                        : 'On hold ${AdminFmt.number(context, J.i(row['pending']))} · Earned ${AdminFmt.number(context, J.i(row['earned']))} · Exchanged ${AdminFmt.number(context, J.i(row['spent']))}',
                    style: muted,
                  ),
                  Text(
                    fr
                        ? '${J.i(row['invited'])} invité${J.i(row['invited']) > 1 ? 's' : ''} · ${J.i(row['learning'])} ${J.i(row['learning']) > 1 ? 'apprennent' : 'apprend'} · ${J.i(row['paid'])} ${J.i(row['paid']) > 1 ? 'ont' : 'a'} payé'
                            '${last != null ? ' · derniers points ${AdminFmt.relative(context, last)}' : ''}'
                        : '${J.i(row['invited'])} invited · ${J.i(row['learning'])} learning · ${J.i(row['paid'])} paid'
                            '${last != null ? ' · last points ${AdminFmt.relative(context, last)}' : ''}',
                    style: muted,
                  ),
                ],
              ),
            ),
            const Padding(
              padding: EdgeInsets.only(left: 4, top: 8),
              child: Icon(Icons.chevron_right, size: 20, color: AppColors.textSubtle),
            ),
          ],
        ),
      ),
    );
  }
}
