import 'dart:async';

import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../core/api/api_client.dart';
import '../../../core/constants/app_colors.dart';
import '../../../core/constants/app_typography.dart';
import '../../../core/localization/translations.dart';
import '../common/admin_kit.dart';
import '../marketing/marketing_widgets.dart' show MarketingBanner;
import 'email_model.dart';

/// The addresses that never receive a campaign: people who unsubscribed,
/// addresses that bounced or marked an email as spam, and the ones removed by
/// hand. Search, add by hand, allow again. Pops true when the list changed.
class EmailSuppressionsPanel extends ConsumerStatefulWidget {
  const EmailSuppressionsPanel({super.key});

  @override
  ConsumerState<EmailSuppressionsPanel> createState() => _EmailSuppressionsPanelState();
}

class _EmailSuppressionsPanelState extends ConsumerState<EmailSuppressionsPanel> {
  static const _path = '/admin/email-campaigns/suppressions';

  final _add = TextEditingController();
  final _search = TextEditingController();
  List<Map<String, dynamic>>? _rows;
  String? _error;
  bool _adding = false;
  bool _changed = false;
  Timer? _wait;
  // Only the answer to the latest search fills the list.
  int _latest = 0;

  @override
  void initState() {
    super.initState();
    _add.addListener(() => setState(() {}));
    _load();
  }

  @override
  void dispose() {
    _wait?.cancel();
    _add.dispose();
    _search.dispose();
    super.dispose();
  }

  Future<void> _load() async {
    final mine = ++_latest;
    try {
      final res = await ref.read(apiClientProvider).get(_path, queryParameters: {'q': _search.text.trim()});
      if (!mounted || mine != _latest) return;
      setState(() {
        _rows = J.list(res.data, ['suppressions']);
        _error = null;
      });
    } catch (e) {
      if (!mounted || mine != _latest) return;
      setState(() => _error = emailErrorText(context, e));
    }
  }

  /// The list follows the search a moment after the last letter.
  void _searched(String _) {
    _wait?.cancel();
    _wait = Timer(const Duration(milliseconds: 350), _load);
  }

  Future<void> _addAll() async {
    final fr = context.isFrench;
    setState(() => _adding = true);
    try {
      final res = await ref.read(apiClientProvider).post(_path, data: {'emails': _add.text});
      if (!mounted) return;
      final n = J.i(J.map(res.data)['added']);
      _changed = true;
      _add.clear();
      adminToast(
        context,
        fr
            ? (n <= 1 ? '$n adresse ne recevra plus de campagne' : '$n adresses ne recevront plus de campagne')
            : (n == 1 ? '1 address will never receive a campaign' : '$n addresses will never receive a campaign'),
      );
      await _load();
    } catch (e) {
      if (mounted) adminToast(context, emailErrorText(context, e), error: true);
    } finally {
      if (mounted) setState(() => _adding = false);
    }
  }

  Future<void> _allow(Map<String, dynamic> row) async {
    final fr = context.isFrench;
    final email = J.s(row['email']);
    final ok = await confirmAdmin(
      context,
      title: fr ? 'Écrire de nouveau à $email ?' : 'Email $email again?',
      message: row['reason'] == 'manual'
          ? (fr ? 'Cette adresse recevra de nouveau les campagnes.' : 'This address will receive campaigns again.')
          : (fr
              ? 'Seulement si la personne a demandé à recevoir de nouveau vos emails. La loi canadienne anti-pourriel impose de respecter une désinscription.'
              : 'Only if the person asked to receive your emails again. Under Canada’s anti-spam law, an unsubscribe must be respected.'),
      confirmLabel: fr ? 'Autoriser de nouveau' : 'Allow again',
      danger: false,
    );
    if (!ok || !mounted) return;
    try {
      await ref.read(apiClientProvider).delete('$_path/${Uri.encodeComponent(email)}');
      _changed = true;
      if (mounted) adminToast(context, fr ? '$email recevra de nouveau les campagnes' : '$email will receive campaigns again');
      await _load();
    } catch (e) {
      if (mounted) adminToast(context, emailErrorText(context, e), error: true);
    }
  }

  String _reason(dynamic reason, bool fr) => switch (reason) {
        'bounced' => fr ? 'Adresse rejetée' : 'Address bounced',
        'complaint' => fr ? 'Signalé comme indésirable' : 'Marked as spam',
        'manual' => fr ? 'Retirée à la main' : 'Removed by hand',
        _ => fr ? 'Désinscrit' : 'Unsubscribed',
      };

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final rows = _rows;
    return PopScope(
      canPop: false,
      onPopInvokedWithResult: (didPop, _) {
        if (!didPop) Navigator.of(context).pop(_changed);
      },
      child: AdminPanel(
        title: fr ? 'Adresses qui ne reçoivent jamais de campagne' : 'Addresses that never receive a campaign',
        subtitle: fr ? 'Désinscrits, adresses rejetées et adresses retirées à la main' : 'Unsubscribed, bounced and removed by hand',
        actions: [AdminButton(fr ? 'Terminé' : 'Done', key: const Key('suppressions-done'), onPressed: () => Navigator.of(context).pop(_changed))],
        children: [
          PanelSection(fr ? 'Ajouter à la main' : 'Add by hand'),
          AdminField(
            key: const Key('suppressions-add'),
            label: fr ? 'Adresses à ne plus contacter' : 'Addresses to stop emailing',
            hint: fr ? 'Une par ligne, ou séparées par des virgules' : 'One per line, or separated by commas',
            controller: _add,
            maxLines: 3,
            keyboardType: TextInputType.multiline,
          ),
          Align(
            alignment: Alignment.centerLeft,
            child: AdminButton(
              fr ? 'Ajouter' : 'Add',
              key: const Key('suppressions-add-button'),
              icon: Icons.block,
              primary: false,
              busy: _adding,
              onPressed: _adding || _add.text.trim().isEmpty ? null : _addAll,
            ),
          ),
          PanelSection(rows == null ? (fr ? 'La liste' : 'The list') : (fr ? 'La liste (${rows.length})' : 'The list (${rows.length})')),
          AdminSearchField(key: const Key('suppressions-search'), hint: fr ? 'Rechercher une adresse' : 'Search an address', controller: _search, onChanged: _searched),
          const SizedBox(height: 8),
          if (_error != null)
            MarketingBanner(icon: Icons.error_outline, color: AppColors.bad, title: fr ? 'La liste n’a pas pu être chargée' : 'The list could not be loaded', text: _error!)
          else if (rows == null)
            const AdminLoading()
          else if (rows.isEmpty)
            AdminEmpty(
              icon: Icons.block,
              title: fr ? 'Personne' : 'Nobody',
              message: _search.text.trim().isEmpty
                  ? (fr ? 'Les désinscrits, les adresses rejetées et celles que vous ajoutez apparaissent ici.' : 'People who unsubscribe, addresses that bounce and the ones you add appear here.')
                  : (fr ? 'Aucune adresse ne correspond à cette recherche.' : 'No address matches this search.'),
            )
          else ...[
            Text(
              fr ? 'Touchez une adresse pour lui écrire de nouveau.' : 'Tap an address to allow emails to it again.',
              style: AppTypography.caption.copyWith(color: AppColors.textMuted),
            ),
            const SizedBox(height: 4),
            for (var i = 0; i < rows.length; i++) ...[
              if (i > 0) const Divider(height: 1, color: AppColors.borderSoft),
              InkWell(
                key: Key('suppression-${J.s(rows[i]['email'])}'),
                onTap: () => _allow(rows[i]),
                child: ConstrainedBox(
                  constraints: const BoxConstraints(minHeight: 48),
                  child: Padding(
                    padding: const EdgeInsets.symmetric(vertical: 8),
                    child: Row(
                      children: [
                        Expanded(
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Text(J.s(rows[i]['email']), maxLines: 1, overflow: TextOverflow.ellipsis, style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink)),
                              Text(
                                [
                                  _reason(rows[i]['reason'], fr),
                                  if (J.s(rows[i]['note']).trim().isNotEmpty) J.s(rows[i]['note']).trim(),
                                  AdminFmt.dateTime(context, J.date(rows[i]['created_at'])),
                                ].join(' · '),
                                maxLines: 2,
                                overflow: TextOverflow.ellipsis,
                                style: AppTypography.caption.copyWith(color: AppColors.textMuted),
                              ),
                            ],
                          ),
                        ),
                        const SizedBox(width: 8),
                        const Icon(Icons.undo, size: 18, color: AppColors.textSubtle),
                      ],
                    ),
                  ),
                ),
              ),
            ],
            if (rows.length >= 500)
              Padding(
                padding: const EdgeInsets.only(top: 8),
                child: Text(
                  fr ? 'Les 500 plus récentes sont affichées : cherchez une adresse pour trouver les autres.' : 'The 500 most recent are shown: search an address to find the others.',
                  style: AppTypography.caption.copyWith(color: AppColors.textSubtle),
                ),
              ),
          ],
        ],
      ),
    );
  }
}
