import 'dart:async';

import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../core/api/api_client.dart';
import '../../../core/constants/app_colors.dart';
import '../../../core/constants/app_typography.dart';
import '../../../core/localization/translations.dart';
import '../common/admin_kit.dart';
import 'email_model.dart';

const _pageSize = 100;

/// Everyone the email went to: search a name or an address, keep those who
/// opened, clicked, unsubscribed or failed, a hundred at a time. Each row says
/// what happened to the email and when.
class EmailRecipientsSection extends ConsumerStatefulWidget {
  /// `/admin/email-campaigns/{id}`.
  final String base;

  /// Changes each time the email's figures are read again: the list follows.
  final int refresh;
  const EmailRecipientsSection({super.key, required this.base, required this.refresh});

  @override
  ConsumerState<EmailRecipientsSection> createState() => _EmailRecipientsSectionState();
}

class _EmailRecipientsSectionState extends ConsumerState<EmailRecipientsSection> {
  List<Map<String, dynamic>> _rows = [];
  int _total = 0;
  String _filter = 'all';
  String _query = '';
  int _page = 0;
  bool _loading = true;
  String? _error;
  Timer? _wait;
  int _asked = 0;

  @override
  void initState() {
    super.initState();
    _fetch();
  }

  @override
  void didUpdateWidget(EmailRecipientsSection old) {
    super.didUpdateWidget(old);
    if (old.refresh != widget.refresh || old.base != widget.base) _fetch(quiet: true);
  }

  @override
  void dispose() {
    _wait?.cancel();
    super.dispose();
  }

  Future<void> _fetch({bool quiet = false}) async {
    final mine = ++_asked;
    if (!quiet && !_loading) setState(() => _loading = true);
    try {
      final res = await ref.read(apiClientProvider).get(
        '${widget.base}/recipients',
        queryParameters: {'filter': _filter, 'q': _query.trim(), 'page': _page},
      );
      // Only the latest question counts (typing asks several times).
      if (!mounted || mine != _asked) return;
      setState(() {
        _rows = J.list(res.data, ['recipients']);
        _total = J.i(J.map(res.data)['total']);
        _loading = false;
        _error = null;
      });
    } catch (e) {
      if (!mounted || mine != _asked) return;
      setState(() {
        _loading = false;
        // A silent refresh that fails keeps the list already shown.
        if (!quiet || _rows.isEmpty) _error = emailErrorText(context, e);
      });
    }
  }

  void _search(String v) {
    _query = v;
    _page = 0;
    _wait?.cancel();
    _wait = Timer(const Duration(milliseconds: 300), _fetch);
  }

  void _go(int page) {
    setState(() => _page = page);
    _fetch();
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final first = _page * _pageSize + 1;
    final last = _total < (_page + 1) * _pageSize ? _total : (_page + 1) * _pageSize;
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        PanelSection(fr ? 'Destinataires ($_total)' : 'Recipients ($_total)'),
        AdminSearchField(key: const Key('email-recipients-search'), hint: fr ? 'Rechercher un nom ou une adresse' : 'Search a name or an address', onChanged: _search),
        const SizedBox(height: 8),
        AdminFilterChips<String>(
          key: const Key('email-recipients-filter'),
          options: [
            FilterOption('all', fr ? 'Tous' : 'Everyone'),
            FilterOption('opened', fr ? 'Ouvert' : 'Opened'),
            FilterOption('clicked', fr ? 'Cliqué' : 'Clicked'),
            FilterOption('not_opened', fr ? 'Pas ouvert' : 'Not opened'),
            FilterOption('unsubscribed', fr ? 'Désinscrit' : 'Unsubscribed'),
            FilterOption('failed', fr ? 'Échec' : 'Failed'),
          ],
          selected: _filter,
          onSelected: (v) {
            setState(() {
              _filter = v;
              _page = 0;
            });
            _fetch();
          },
        ),
        const SizedBox(height: 6),
        if (_loading && _rows.isEmpty)
          const Padding(padding: EdgeInsets.symmetric(vertical: 24), child: Center(child: CircularProgressIndicator(strokeWidth: 2.5, color: AppColors.adminAccent)))
        else if (_error != null)
          AdminError(message: _error!, onRetry: _fetch)
        else if (_rows.isEmpty)
          AdminEmpty(icon: Icons.inbox_outlined, title: fr ? 'Personne ici' : 'Nobody here')
        else ...[
          for (var i = 0; i < _rows.length; i++) ...[
            if (i > 0) const Divider(height: 1, color: AppColors.borderSoft),
            _row(_rows[i], fr),
          ],
          if (_total > _pageSize) ...[
            const SizedBox(height: 8),
            Row(
              children: [
                AdminButton(fr ? 'Précédent' : 'Previous', key: const Key('email-recipients-previous'), primary: false, onPressed: _page == 0 || _loading ? null : () => _go(_page - 1)),
                Expanded(
                  child: Text(
                    '$first–$last / $_total',
                    textAlign: TextAlign.center,
                    style: AppTypography.caption.copyWith(color: AppColors.textMuted, fontFeatures: const [FontFeature.tabularFigures()]),
                  ),
                ),
                AdminButton(fr ? 'Suivant' : 'Next', key: const Key('email-recipients-next'), primary: false, onPressed: last >= _total || _loading ? null : () => _go(_page + 1)),
              ],
            ),
          ],
        ],
      ],
    );
  }

  /// One person: who, from which list, what happened to the email and when.
  Widget _row(Map<String, dynamic> p, bool fr) {
    final name = J.s(p['name']).trim();
    final email = J.s(p['email']);
    final status = J.s(p['status']);
    final error = J.s(p['error']).trim();
    final sent = J.date(p['sent_at']);
    final opened = J.date(p['opened_at']);
    final clicked = J.date(p['clicked_at']);
    final opens = J.i(p['opens']);
    final clicks = J.i(p['clicks']);
    final muted = AppTypography.caption.copyWith(color: AppColors.textMuted, height: 1.4);
    final events = [
      if (error.isEmpty && sent != null) fr ? 'Envoyé le ${AdminFmt.dateTime(context, sent)}' : 'Sent ${AdminFmt.dateTime(context, sent)}',
      if (opened != null)
        '${fr ? 'Ouvert le' : 'Opened'} ${AdminFmt.dateTime(context, opened)}${opens > 1 ? (fr ? ' ($opens fois)' : ' ($opens times)') : ''}',
      if (clicked != null)
        '${fr ? 'Cliqué le' : 'Clicked'} ${AdminFmt.dateTime(context, clicked)}${clicks > 1 ? (fr ? ' ($clicks clics)' : ' ($clicks clicks)') : ''}',
    ];
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 9),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Padding(padding: const EdgeInsets.only(top: 2), child: Icon(sourceIcon(J.s(p['source'])), size: 18, color: AppColors.textMuted)),
          const SizedBox(width: 10),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(name.isEmpty ? email : name, maxLines: 1, overflow: TextOverflow.ellipsis, style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink)),
                Text(
                  [if (name.isNotEmpty) email, sourceLabel(J.s(p['source']), fr), J.s(p['lang']).toUpperCase()].where((t) => t.isNotEmpty).join(' · '),
                  style: muted,
                ),
                const SizedBox(height: 5),
                Wrap(
                  spacing: 6,
                  runSpacing: 4,
                  children: [
                    Pill(recipientStatusLabel(status, fr), color: _statusColor(status)),
                    if (p['unsubscribed_at'] != null) Pill(fr ? 'Désinscrit' : 'Unsubscribed', color: AppColors.warn),
                  ],
                ),
                if (error.isNotEmpty) ...[
                  const SizedBox(height: 4),
                  Text(error, maxLines: 3, overflow: TextOverflow.ellipsis, style: muted.copyWith(color: AppColors.bad)),
                ],
                if (events.isNotEmpty) ...[
                  const SizedBox(height: 4),
                  Text(events.join(' · '), style: muted),
                ],
              ],
            ),
          ),
        ],
      ),
    );
  }

  Color _statusColor(String s) => switch (s) {
    'sent' || 'delivered' => AppColors.good,
    'failed' || 'bounced' => AppColors.bad,
    'queued' || 'sending' => AppColors.adminAccent,
    _ => AppColors.textMuted,
  };
}
