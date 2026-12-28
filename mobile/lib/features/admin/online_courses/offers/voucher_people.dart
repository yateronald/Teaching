import 'dart:async';

import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../../core/api/api_client.dart';
import '../../../../core/constants/app_colors.dart';
import '../../../../core/constants/app_typography.dart';
import '../../../../core/localization/translations.dart';
import '../../common/admin_kit.dart';
import 'offer_people.dart';
import 'offers_model.dart';

/// The people of one voucher: the figures first, then the list a page at a time.
///
/// A list may hold thousands of people, so the search, the filter and the pages are done by the
/// server (`GET /admin/offers/vouchers/:id/people`). The list is folded when it is long, and a
/// figure opens it on the people it counts.
class VoucherPeopleList extends ConsumerStatefulWidget {
  /// The voucher as the panel holds it: its figures show before the list has answered, and a new
  /// one (after people were added or removed) reloads the list.
  final Map<String, dynamic> voucher;

  /// Takes a person off the list (null: the voucher has ended, nobody is removed any more).
  final Future<void> Function(Map<String, dynamic> person)? onRemove;
  const VoucherPeopleList({super.key, required this.voucher, this.onRemove});

  /// A list this short is shown at once; a longer one waits behind "Show the list".
  static const openUpTo = 8;
  static const pageSize = 10;

  @override
  ConsumerState<VoucherPeopleList> createState() => _VoucherPeopleListState();
}

class _VoucherPeopleListState extends ConsumerState<VoucherPeopleList> {
  static const _filters = ['all', 'emailed', 'no_email', 'waiting', 'used'];

  final _ctrl = TextEditingController();
  Timer? _debounce;
  late bool _open = J.i(widget.voucher['people']) <= VoucherPeopleList.openUpTo;
  String _filter = 'all';
  String _q = '';
  List<Map<String, dynamic>> _people = [];
  Map<String, dynamic>? _counts;
  int _total = 0;
  int _page = 1;
  bool _loading = true;
  String? _error;
  int _request = 0;

  @override
  void initState() {
    super.initState();
    _load(quiet: true);
  }

  @override
  void didUpdateWidget(VoucherPeopleList old) {
    super.didUpdateWidget(old);
    if (!identical(old.voucher, widget.voucher)) _load(quiet: true);
  }

  @override
  void dispose() {
    _debounce?.cancel();
    _ctrl.dispose();
    super.dispose();
  }

  /// [quiet]: called while the widget is being built (first show, new voucher), so nothing is redrawn before the answer.
  Future<void> _load({bool more = false, bool quiet = false}) async {
    final request = ++_request;
    void begin() {
      _loading = true;
      _error = null;
    }

    if (quiet) {
      begin();
    } else if (mounted) {
      setState(begin);
    }
    try {
      final res = await ref.read(apiClientProvider).get(
        '/admin/offers/vouchers/${J.i(widget.voucher['id'])}/people',
        queryParameters: {'status': _filter, 'page': more ? _page + 1 : 1, 'size': VoucherPeopleList.pageSize, if (_q.isNotEmpty) 'q': _q},
      );
      if (!mounted || request != _request) return;
      final data = J.map(res.data);
      setState(() {
        final found = J.list(data, ['people']);
        _people = more ? [..._people, ...found] : found;
        _counts = data['counts'] is Map ? J.map(data['counts']) : _counts;
        _total = J.i(data['total']);
        _page = J.i(data['page']) < 1 ? 1 : J.i(data['page']);
        _loading = false;
      });
    } catch (e) {
      if (!mounted || request != _request) return;
      setState(() {
        _loading = false;
        _error = apiErrorText(context, e);
      });
    }
  }

  void _typed(String text) {
    _debounce?.cancel();
    _debounce = Timer(const Duration(milliseconds: 300), () {
      if (!mounted || text.trim() == _q) return;
      _q = text.trim();
      _load();
    });
  }

  void _pick(String filter) {
    final same = _open && _filter == filter;
    setState(() {
      _open = true;
      _filter = filter;
    });
    if (!same) _load();
  }

  /// Before the list has answered, the figures of the voucher itself (null: not known yet).
  int? _count(String filter) {
    if (_counts != null) return J.i(_counts![filter]);
    final v = widget.voucher;
    final people = J.i(v['people']), emailed = J.i(v['emailed']), quiet = J.i(v['no_email']);
    return switch (filter) {
      'all' => people,
      'emailed' => emailed,
      'no_email' => quiet,
      'waiting' => people - emailed - quiet < 0 ? 0 : people - emailed - quiet,
      _ => null,
    };
  }

  static String _label(String filter, bool fr) => switch (filter) {
        'all' => fr ? 'Sur la liste' : 'On the list',
        'emailed' => fr ? 'E-mail envoyé' : 'Emailed',
        'no_email' => fr ? 'Pas d’e-mail' : 'Not emailed',
        'waiting' => fr ? 'E-mail en attente' : 'Not sent yet',
        _ => fr ? 'Code utilisé' : 'Used the code',
      };

  Widget _figure(String filter, bool fr) {
    final on = _open && _filter == filter;
    final n = _count(filter);
    return Semantics(
      button: true,
      selected: on,
      child: InkWell(
        key: Key('people-fig-$filter'),
        onTap: () => _pick(filter),
        child: Container(
          padding: const EdgeInsets.fromLTRB(12, 10, 12, 8),
          decoration: BoxDecoration(
            color: on ? AppColors.adminAccentBg : null,
            border: Border(bottom: BorderSide(color: on ? AppColors.adminAccent : Colors.transparent, width: 2)),
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            mainAxisSize: MainAxisSize.min,
            children: [
              Text(n == null ? '–' : '$n', style: AppTypography.titleMedium.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink)),
              const SizedBox(height: 2),
              Text(_label(filter, fr), maxLines: 1, overflow: TextOverflow.ellipsis, style: AppTypography.caption.copyWith(color: on ? AppColors.adminAccent : AppColors.textMuted)),
            ],
          ),
        ),
      ),
    );
  }

  /// One row of figures on a wide screen; on a phone, the total over two rows of two.
  Widget _figures(bool fr) {
    const line = BorderSide(color: AppColors.borderSoft);
    Widget row(List<String> filters) => IntrinsicHeight(
          child: Row(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              for (var i = 0; i < filters.length; i++)
                Expanded(
                  child: DecoratedBox(
                    decoration: BoxDecoration(border: Border(left: i == 0 ? BorderSide.none : line)),
                    child: _figure(filters[i], fr),
                  ),
                ),
            ],
          ),
        );
    return LayoutBuilder(
      builder: (context, box) => Container(
        clipBehavior: Clip.antiAlias,
        decoration: BoxDecoration(color: AppColors.pureWhite, borderRadius: BorderRadius.circular(10), border: Border.all(color: AppColors.border)),
        child: box.maxWidth >= 520
            ? row(_filters)
            : Column(
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  _figure('all', fr),
                  const Divider(height: 1, color: AppColors.borderSoft),
                  row(const ['emailed', 'no_email']),
                  const Divider(height: 1, color: AppColors.borderSoft),
                  row(const ['waiting', 'used']),
                ],
              ),
      ),
    );
  }

  Widget _person(Map<String, dynamic> p, bool fr) {
    final used = J.i(p['used']);
    final quiet = p['emailed_at'] == null && p['no_email'] == true;
    final email = p['emailed_at'] != null
        ? (fr ? 'Prévenu le ${AdminFmt.day(context, J.date(p['emailed_at']))}' : 'Emailed ${AdminFmt.day(context, J.date(p['emailed_at']))}')
        : quiet
            ? OfferWords.noEmail(J.s(p['no_email_why']), fr)
            : (fr ? 'Pas encore prévenu' : 'Not emailed yet');
    final remove = widget.onRemove;
    return OfferPersonLine(
      name: J.s(p['name']),
      line: J.s(p['email']),
      note: used > 0 ? '$email · ${fr ? 'Utilisé $used fois' : 'Used $used×'}' : email,
      noteColor: quiet ? AppColors.warn : null,
      trailing: remove == null
          ? null
          : IconButton(
              tooltip: fr ? 'Retirer de la liste' : 'Take off the list',
              icon: const Icon(Icons.person_remove_outlined, size: 20, color: AppColors.textMuted),
              onPressed: () => remove(p),
            ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final total = J.i(widget.voucher['people']);
    if (total == 0) return const SizedBox.shrink();
    final left = _total - _people.length;
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        const SizedBox(height: 6),
        _figures(fr),
        Align(
          alignment: Alignment.centerRight,
          child: TextButton.icon(
            key: const Key('people-fold'),
            onPressed: () => setState(() => _open = !_open),
            style: TextButton.styleFrom(
              foregroundColor: AppColors.adminAccent,
              padding: const EdgeInsets.symmetric(horizontal: 8),
              minimumSize: const Size(0, 40),
              textStyle: AppTypography.caption.copyWith(fontWeight: FontWeight.w700, fontSize: 12.5),
            ),
            iconAlignment: IconAlignment.end,
            icon: Icon(_open ? Icons.keyboard_arrow_up : Icons.keyboard_arrow_down, size: 18),
            label: Text(_open ? (fr ? 'Masquer la liste' : 'Hide the list') : (fr ? 'Afficher la liste' : 'Show the list')),
          ),
        ),
        if (_open) ...[
          AdminSearchField(key: const Key('people-search'), controller: _ctrl, hint: fr ? 'Chercher un nom ou un e-mail' : 'Search a name or an email', onChanged: _typed),
          if (_loading)
            const Padding(
              padding: EdgeInsets.only(top: 8),
              child: LinearProgressIndicator(minHeight: 2, color: AppColors.adminAccent, backgroundColor: AppColors.borderSoft),
            ),
          if (_error != null)
            Padding(
              padding: const EdgeInsets.only(top: 10),
              child: Row(
                children: [
                  Expanded(child: Text(_error!, style: AppTypography.caption.copyWith(color: AppColors.bad, fontWeight: FontWeight.w600))),
                  TextButton(onPressed: _load, child: Text(fr ? 'Réessayer' : 'Try again')),
                ],
              ),
            )
          else if (!_loading && _people.isEmpty)
            Padding(
              padding: const EdgeInsets.symmetric(vertical: 14),
              child: Text(
                _q.isNotEmpty ? (fr ? 'Personne ne correspond à « $_q ».' : 'Nobody matches “$_q”.') : (fr ? 'Personne ici.' : 'Nobody here.'),
                style: AppTypography.bodySmall.copyWith(color: AppColors.textMuted),
              ),
            )
          else ...[
            const SizedBox(height: 4),
            for (var i = 0; i < _people.length; i++) ...[
              if (i > 0) const Divider(height: 1, color: AppColors.borderSoft),
              _person(_people[i], fr),
            ],
            Padding(
              padding: const EdgeInsets.only(top: 6),
              child: Row(
                children: [
                  Expanded(
                    child: Text(
                      fr ? '${_people.length} sur $_total' : '${_people.length} of $_total',
                      style: AppTypography.caption.copyWith(color: AppColors.textMuted),
                    ),
                  ),
                  if (left > 0)
                    TextButton(
                      key: const Key('people-more'),
                      onPressed: _loading ? null : () => _load(more: true),
                      style: TextButton.styleFrom(foregroundColor: AppColors.adminAccent, minimumSize: const Size(0, 40), textStyle: AppTypography.caption.copyWith(fontWeight: FontWeight.w700, fontSize: 12.5)),
                      child: Text(fr ? 'Afficher ${left < VoucherPeopleList.pageSize ? left : VoucherPeopleList.pageSize} de plus' : 'Show ${left < VoucherPeopleList.pageSize ? left : VoucherPeopleList.pageSize} more'),
                    ),
                ],
              ),
            ),
          ],
        ],
      ],
    );
  }
}
