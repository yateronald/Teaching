import 'dart:async';

import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../../core/api/api_client.dart';
import '../../../../core/constants/app_colors.dart';
import '../../../../core/constants/app_typography.dart';
import '../../../../core/localization/translations.dart';
import '../../common/admin_kit.dart';
import '../online_parts.dart';
import 'gift_panels.dart';
import 'offers_model.dart';
import 'voucher_panels.dart';
import 'welcome_voucher_panel.dart';

/// Online courses → Special offers, as on the web admin: vouchers (a code that
/// lowers the price of one payment, for everyone or for chosen people),
/// days offered (free access for free accounts, more days for those who have
/// a plan) and the welcome voucher of new accounts. Every offer is emailed
/// and written in the access history.
class SpecialOffersScreen extends ConsumerStatefulWidget {
  const SpecialOffersScreen({super.key});

  @override
  ConsumerState<SpecialOffersScreen> createState() => _SpecialOffersScreenState();
}

class _SpecialOffersScreenState extends ConsumerState<SpecialOffersScreen> {
  String _tab = 'vouchers';
  String _filter = 'active';
  Map<String, dynamic> _summary = {};
  List<Map<String, dynamic>> _vouchers = [];
  List<Map<String, dynamic>> _gifts = [];
  bool _loading = true;
  bool _notReady = false;
  String? _error;
  Timer? _follow;

  /// The welcome voucher of new accounts: on or off, once the server has said
  /// it (an older server says nothing: the tab then shows it after it is read).
  bool? _welcomeOn;

  /// Goes up when the page is refreshed: the welcome voucher is read again.
  int _welcomeRefresh = 0;

  @override
  void initState() {
    super.initState();
    _load();
  }

  @override
  void dispose() {
    _follow?.cancel();
    super.dispose();
  }

  List<Map<String, dynamic>> get _plans => J.list(_summary['plans']);

  /// null until the server has them (its database update 055).
  List<Map<String, dynamic>>? get _occasions => _summary['occasions'] is List ? J.list(_summary['occasions']) : null;

  Future<void> _load({bool quiet = false}) async {
    _follow?.cancel();
    if (!quiet) {
      setState(() {
        _loading = true;
        _error = null;
      });
    }
    final api = ref.read(apiClientProvider);
    try {
      final res = await Future.wait([
        api.get('/admin/offers/summary'),
        api.get('/admin/offers/vouchers'),
        api.get('/admin/offers/gifts'),
      ]);
      if (!mounted) return;
      setState(() {
        _summary = J.map(res[0].data);
        _vouchers = J.list(res[1].data, ['vouchers']);
        _gifts = J.list(res[2].data, ['gifts']);
        if (_summary['welcome_on'] is bool) _welcomeOn = _summary['welcome_on'] as bool;
        _loading = false;
        _notReady = false;
        _error = null;
      });
      // A gift being handed out: its counts follow until it is done.
      if (_gifts.any((g) => J.s(g['status']) == 'sending')) _follow = Timer(const Duration(seconds: 4), () => _load(quiet: true));
    } catch (e) {
      if (!mounted) return;
      setState(() {
        _loading = false;
        _notReady = OfferWords.code(e) == 'NOT_READY';
        _error = _notReady ? null : apiErrorText(context, e);
      });
    }
  }

  bool _inFilter(Map<String, dynamic> v, String f) {
    final s = J.s(v['state']);
    return switch (f) {
      'active' => s == 'active' || s == 'scheduled',
      'all' => true,
      _ => s == f,
    };
  }

  Future<void> _newVoucher() async {
    final made = await showAdminPanel<Map<String, dynamic>>(context, tabletWidth: 560, builder: (_) => NewVoucherPanel(plans: _plans, occasions: _occasions, groups: _summary['groups'] == true, welcomeRunning: J.i(_summary['welcome_running'])));
    if (!mounted) return;
    if (made != null && made['id'] != null) {
      // Said once, here: who was left out because their welcome voucher is still running.
      final left = OfferWords.leftOut(made['left_out'], context.isFrench);
      adminToast(context, '${context.isFrench ? 'Bon ${J.s(made['code'])} créé' : 'Voucher ${J.s(made['code'])} created'}${left.isEmpty ? '' : ' · $left'}');
      await _load(quiet: true);
      if (mounted) await _openVoucher(J.i(made['id']));
    }
  }

  Future<void> _openVoucher(int id) async {
    await showAdminPanel<void>(context, tabletWidth: 600, builder: (_) => VoucherPanel(id: id, plans: _plans, occasions: _occasions, welcomeRunning: J.i(_summary['welcome_running'])));
    if (mounted) _load(quiet: true);
  }

  Future<void> _newGift() async {
    final sent = await showAdminPanel<Map<String, dynamic>>(context, tabletWidth: 600, builder: (_) => NewGiftPanel(there: J.map(_summary['series']), occasions: _occasions));
    if (!mounted) return;
    if (sent != null && sent['id'] != null) {
      adminToast(context, context.isFrench ? 'Le cadeau est en route' : 'The gift is on its way');
      setState(() => _tab = 'gifts');
      await _load(quiet: true);
      if (mounted) await _openGift(J.i(sent['id']));
    }
  }

  Future<void> _openGift(int id) async {
    await showAdminPanel<void>(context, tabletWidth: 640, builder: (_) => GiftPanel(id: id, occasions: _occasions));
    if (mounted) _load(quiet: true);
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    if (_loading && _summary.isEmpty) return const AdminLoading();
    if (_notReady) {
      return AdminPage(onRefresh: _load, children: [
        AdminEmpty(
          icon: Icons.storage_outlined,
          title: fr ? 'Les offres spéciales ne sont pas encore installées' : 'Special offers are not installed yet',
          message: fr ? 'Lancez d’abord la mise à jour de la base de données (052).' : 'Run the database update first (052).',
        ),
      ]);
    }
    if (_error != null && _summary.isEmpty) return AdminError(message: _error!, onRetry: _load);

    final shown = _vouchers.where((v) => _inFilter(v, _filter)).toList();
    return AdminPage(
      onRefresh: () {
        if (_tab == 'welcome') setState(() => _welcomeRefresh++);
        return _load(quiet: true);
      },
      children: [
        AdminHeader(
          overline: fr ? 'Cours en ligne' : 'Online courses',
          title: fr ? 'Offres spéciales' : 'Special offers',
          subtitle: fr
              ? 'Des bons qui baissent un prix, des cadeaux aux apprenants, et le bon de bienvenue des nouveaux comptes.'
              : 'Vouchers that lower a price, gifts to learners, and the welcome voucher of new accounts.',
          actions: [
            AdminButton(fr ? 'Envoyer un cadeau' : 'Send a gift', key: const Key('offers-give-days'), icon: Icons.card_giftcard_outlined, primary: false, onPressed: _newGift),
            AdminButton(fr ? 'Nouveau bon' : 'New voucher', key: const Key('offers-new-voucher'), icon: Icons.add, onPressed: _newVoucher),
          ],
        ),
        AdminGrid(
          minTileWidth: 150,
          maxColumns: 4,
          spacing: 10,
          children: [
            StatTile(label: fr ? 'Bons actifs' : 'Active vouchers', value: '${J.i(_summary['active_vouchers'])}', icon: Icons.local_offer_outlined),
            StatTile(label: fr ? 'Paiements avec un bon' : 'Payments with a voucher', value: AdminFmt.number(context, J.i(_summary['uses'])), icon: Icons.receipt_long_outlined, color: AppColors.good),
            StatTile(label: fr ? 'Réduction accordée' : 'Discount given', value: OfferWords.money(J.n(_summary['discount_total'])), icon: Icons.savings_outlined, color: AppColors.warn),
            StatTile(label: fr ? 'Personnes avec un cadeau' : 'People with a gift', value: AdminFmt.number(context, J.i(_summary['gifted_people'])), icon: Icons.card_giftcard_outlined, color: AppColors.frenchBlueLight),
          ],
        ),
        const SizedBox(height: 16),
        TabStrip(
          selected: _tab,
          onSelected: (t) => setState(() => _tab = t),
          items: [
            TabStripItem('vouchers', fr ? 'Bons de réduction' : 'Vouchers', count: _vouchers.length),
            TabStripItem('gifts', fr ? 'Cadeaux' : 'Gifts', count: _gifts.length),
            TabStripItem(
              'welcome',
              fr ? 'Bon de bienvenue' : 'Welcome voucher',
              note: _welcomeOn == null ? null : (_welcomeOn! ? (fr ? 'Activé' : 'On') : (fr ? 'Désactivé' : 'Off')),
            ),
          ],
        ),
        const SizedBox(height: 12),
        if (_tab == 'vouchers') ...[
          AdminFilterChips<String>(
            selected: _filter,
            onSelected: (f) => setState(() => _filter = f),
            options: [
              for (final f in const ['active', 'paused', 'ended', 'all'])
                FilterOption(
                  f,
                  switch (f) {
                    'active' => fr ? 'Actifs' : 'Active',
                    'paused' => fr ? 'En pause' : 'Paused',
                    'ended' => fr ? 'Terminés' : 'Ended',
                    _ => fr ? 'Tous' : 'All',
                  },
                  count: _vouchers.where((v) => _inFilter(v, f)).length,
                ),
            ],
          ),
          const SizedBox(height: 12),
          AdminCard(
            padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 4),
            child: shown.isEmpty
                ? AdminEmpty(
                    icon: Icons.local_offer_outlined,
                    title: _vouchers.isEmpty ? (fr ? 'Aucun bon pour l’instant' : 'No voucher yet') : (fr ? 'Aucun bon ici' : 'No voucher here'),
                    message: _vouchers.isEmpty
                        ? (fr ? 'Un bon baisse le prix d’un paiement, pour tout le monde ou pour des personnes choisies.' : 'A voucher lowers the price of one payment, for everyone or for chosen people.')
                        : null,
                  )
                : Column(
                    children: [
                      for (var i = 0; i < shown.length; i++) ...[
                        if (i > 0) const Divider(height: 1, color: AppColors.borderSoft),
                        _VoucherRow(v: shown[i], plans: _plans, onTap: () => _openVoucher(J.i(shown[i]['id']))),
                      ],
                    ],
                  ),
          ),
        ] else if (_tab == 'welcome')
          WelcomeVoucherPanel(
            plans: _plans,
            refresh: _welcomeRefresh,
            onChanged: (on) {
              if (mounted && _welcomeOn != on) setState(() => _welcomeOn = on);
            },
          )
        else
          AdminCard(
            padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 4),
            child: _gifts.isEmpty
                ? AdminEmpty(
                    icon: Icons.card_giftcard_outlined,
                    title: fr ? 'Aucun cadeau pour l’instant' : 'No gift yet',
                    message: fr ? 'Offrez quelques jours d’accès, des séries d’examen, ou des jours en plus à ceux qui ont une formule.' : 'Give a few days of free access, exam series, or more days to those who have a plan.',
                  )
                : Column(
                    children: [
                      for (var i = 0; i < _gifts.length; i++) ...[
                        if (i > 0) const Divider(height: 1, color: AppColors.borderSoft),
                        _GiftRow(g: _gifts[i], onTap: () => _openGift(J.i(_gifts[i]['id']))),
                      ],
                    ],
                  ),
          ),
      ],
    );
  }
}

class _VoucherRow extends StatelessWidget {
  final Map<String, dynamic> v;
  final List<Map<String, dynamic>> plans;
  final VoidCallback onTap;
  const _VoucherRow({required this.v, required this.plans, required this.onTap});

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final state = J.s(v['state']);
    final forPeople = J.s(v['audience']) == 'people';
    final used = v['max_uses'] == null ? '${J.i(v['used'])}' : '${J.i(v['used'])}/${J.i(v['max_uses'])}';
    return InkWell(
      onTap: onTap,
      child: Padding(
        padding: const EdgeInsets.symmetric(vertical: 12),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                Expanded(child: Text(J.s(v['code']), style: AppTypography.bodyMedium.merge(offerCodeStyle).copyWith(color: AppColors.adminAccent))),
                StateDot(OfferWords.state(state, fr), color: OfferWords.stateColor(state)),
              ],
            ),
            const SizedBox(height: 3),
            Text('${OfferWords.discount(v, fr)} · ${J.s(v['name'])}', maxLines: 1, overflow: TextOverflow.ellipsis, style: AppTypography.bodySmall.copyWith(color: AppColors.ink, fontWeight: FontWeight.w600)),
            const SizedBox(height: 2),
            Text(
              [
                forPeople
                    ? '${v['group'] is Map ? (fr ? 'Groupe · ' : 'Group · ') : ''}${OfferWords.count(J.i(v['people']), fr ? 'personne' : 'person', fr ? 'personnes' : 'people')}'
                    : (fr ? 'Tout le monde' : 'Anyone with the code'),
                fr ? '$used utilisé(s)' : '$used used',
                OfferWords.plans(v['plan_codes'], plans, fr),
                if (v['ends_at'] != null) '${fr ? 'jusqu’au' : 'until'} ${AdminFmt.day(context, J.date(v['ends_at']))}',
              ].join(' · '),
              maxLines: 2,
              overflow: TextOverflow.ellipsis,
              style: AppTypography.caption.copyWith(color: AppColors.textMuted),
            ),
          ],
        ),
      ),
    );
  }
}

class _GiftRow extends StatelessWidget {
  final Map<String, dynamic> g;
  final VoidCallback onTap;
  const _GiftRow({required this.g, required this.onTap});

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final sending = J.s(g['status']) == 'sending';
    final audience = J.s(g['audience']);
    return InkWell(
      onTap: onTap,
      child: Padding(
        padding: const EdgeInsets.symmetric(vertical: 12),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Row(
              children: [
                Expanded(child: Text(J.s(g['name']), maxLines: 1, overflow: TextOverflow.ellipsis, style: AppTypography.bodyMedium.copyWith(color: AppColors.ink, fontWeight: FontWeight.w700))),
                Text(OfferWords.days(J.i(g['days']), fr), style: AppTypography.bodySmall.copyWith(color: AppColors.ink, fontWeight: FontWeight.w700)),
              ],
            ),
            const SizedBox(height: 3),
            Text(
              '${audience == 'people' ? OfferWords.count(J.i(g['people_count']), fr ? 'personne choisie' : 'chosen person', fr ? 'personnes choisies' : 'chosen people') : OfferWords.audience(audience, fr)} · ${AdminFmt.day(context, J.date(g['created_at']))}',
              style: AppTypography.caption.copyWith(color: AppColors.textMuted),
            ),
            const SizedBox(height: 4),
            sending
                ? StateDot(fr ? 'En cours (${J.i(g['pending'])} restants)' : 'Being given (${J.i(g['pending'])} left)', color: AppColors.frenchBlueLight)
                : Text(
                    [
                      fr ? '${J.i(g['granted'])} accès ouvert(s)' : '${J.i(g['granted'])} opened',
                      fr ? '${J.i(g['extended'])} prolongé(s)' : '${J.i(g['extended'])} extended',
                      if (J.i(g['skipped']) > 0) fr ? '${J.i(g['skipped'])} laissé(s) de côté' : '${J.i(g['skipped'])} left out',
                    ].join(' · '),
                    style: AppTypography.caption.copyWith(color: AppColors.text),
                  ),
          ],
        ),
      ),
    );
  }
}
