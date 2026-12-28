import 'dart:async';
import 'dart:convert';
import 'package:dio/dio.dart';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../core/api/api_client.dart';
import '../../../core/constants/app_colors.dart';
import '../../../core/constants/app_typography.dart';
import '../../../core/localization/translations.dart';
import '../common/admin_export.dart';
import '../common/admin_kit.dart';
import 'offer_editor_panel.dart';
import 'online_courses_model.dart';

/// Payment company (Paystack or Polar), plans, discounts and the payments
/// ledger, inside [OnlineCoursesScreen].
class OnlineBillingTab extends ConsumerStatefulWidget {
  final String? learnMode;
  final int refreshSignal;

  const OnlineBillingTab({super.key, this.learnMode, this.refreshSignal = 0});

  @override
  ConsumerState<OnlineBillingTab> createState() => _OnlineBillingTabState();
}

class _OnlineBillingTabState extends ConsumerState<OnlineBillingTab> {
  static const _periods = [
    ('monthly', 'Monthly', 'Mensuel', 1, 30),
    ('quarterly', 'Quarterly', 'Trimestriel', 3, 90),
    ('semiannual', 'Semiannual', 'Semestriel', 6, 180),
    ('yearly', 'Yearly', 'Annuel', 12, 365),
  ];
  static const _paidTiers = ['standard', 'exam', 'premium'];

  BillingInfo? _info;
  PlanDraft _draft = PlanDraft.fromCatalog(null);
  String _savedJson = '';
  bool _loading = true;
  bool _savingPlans = false;
  String? _error;

  /// Prices are shown in dollars only: the estimates in the currency of the
  /// Paystack account (and the exchange rate) stay hidden.
  static const _showLocalEstimates = false;

  /// The payment whose invoice is being fetched.
  int? _invoiceBusy;

  // Payment company (Paystack or Polar) and the copy of the plans at Polar
  bool _companyBusy = false;
  bool _syncBusy = false;
  Timer? _syncTimer;
  int _syncRun = 0;

  // Plan form text controllers
  late final _qDiscCtrl = TextEditingController();
  late final _sDiscCtrl = TextEditingController();
  late final _yDiscCtrl = TextEditingController();
  late final _eeCreditsCtrl = TextEditingController();
  late final _eoCreditsCtrl = TextEditingController();
  late final Map<String, TextEditingController> _priceCtrls = {
    for (final t in _paidTiers)
      for (final p in _periods) '${t}_${p.$1}': TextEditingController(),
  };
  late final Map<String, TextEditingController> _plnCtrls = {
    for (final t in _paidTiers)
      for (final p in _periods) '${t}_${p.$1}': TextEditingController(),
  };
  late final Map<String, TextEditingController> _examEeCtrls = {
    for (final p in _periods) p.$1: TextEditingController(),
  };
  late final Map<String, TextEditingController> _examEoCtrls = {
    for (final p in _periods) p.$1: TextEditingController(),
  };

  // Payments ledger state
  List<PaymentRow> _payments = [];
  PaymentsSummary? _summary;
  int _payTotal = 0;
  int _payPage = 1;
  bool _payLoading = true;
  String _payStatus = 'all';
  final _paySearchCtrl = TextEditingController();
  String _payQuery = '';
  Timer? _searchDebounce;

  @override
  void initState() {
    super.initState();
    _loadAll();
  }

  @override
  void didUpdateWidget(covariant OnlineBillingTab oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (widget.refreshSignal != oldWidget.refreshSignal) {
      _loadAll();
    }
  }

  @override
  void dispose() {
    _searchDebounce?.cancel();
    _syncTimer?.cancel();
    _qDiscCtrl.dispose();
    _sDiscCtrl.dispose();
    _yDiscCtrl.dispose();
    _eeCreditsCtrl.dispose();
    _eoCreditsCtrl.dispose();
    _paySearchCtrl.dispose();
    for (final c in _priceCtrls.values) {
      c.dispose();
    }
    for (final c in _plnCtrls.values) {
      c.dispose();
    }
    for (final c in _examEeCtrls.values) {
      c.dispose();
    }
    for (final c in _examEoCtrls.values) {
      c.dispose();
    }
    super.dispose();
  }

  Future<void> _loadAll() async {
    await Future.wait([_loadBilling(), _loadPayments(reset: true)]);
  }

  /// [keepDraft]: prices being typed are not thrown away by this reload.
  Future<void> _loadBilling({bool keepDraft = false}) async {
    setState(() {
      _loading = _info == null;
      _error = null;
    });
    try {
      final res = await ref.read(apiClientProvider).get('/admin/learners/billing');
      if (!mounted) return;
      final info = BillingInfo.fromJson(J.map(res.data));
      final draft = PlanDraft.fromCatalog(info.catalog);
      final typing = keepDraft && _info != null && jsonEncode(_draft.toPayload()) != _savedJson;
      setState(() {
        _info = info;
        if (!typing) _draft = draft;
        _savedJson = jsonEncode(draft.toPayload());
        _loading = false;
      });
      if (!typing) _syncAllControllers();
    } catch (e) {
      if (!mounted) return;
      setState(() {
        _error = apiErrorText(context, e);
        _loading = false;
      });
    }
  }

  Future<void> _loadPayments({bool reset = false}) async {
    final targetPage = reset ? 1 : _payPage;
    setState(() => _payLoading = true);
    try {
      final res = await ref.read(apiClientProvider).get(
        '/admin/learners/billing/payments',
        queryParameters: {
          'page': targetPage,
          'limit': 25,
          if (_payStatus != 'all') 'status': _payStatus,
          if (_payQuery.isNotEmpty) 'q': _payQuery,
        },
      );
      if (!mounted) return;
      final data = J.map(res.data);
      final incoming = J.list(data, ['rows']).map(PaymentRow.fromJson).toList();
      setState(() {
        _payments = reset ? incoming : [..._payments, ...incoming];
        _payTotal = J.i(data['total'] ?? incoming.length);
        _payPage = targetPage;
        _summary = data['summary'] is Map ? PaymentsSummary.fromJson(J.map(data['summary'])) : _summary;
        _payLoading = false;
      });
    } catch (e) {
      if (!mounted) return;
      setState(() => _payLoading = false);
      adminToast(context, apiErrorText(context, e), error: true);
    }
  }

  void _syncAllControllers() {
    _qDiscCtrl.text = '${_draft.quarterlyDiscount}';
    _sDiscCtrl.text = '${_draft.semiannualDiscount}';
    _yDiscCtrl.text = '${_draft.yearlyDiscount}';
    _eeCreditsCtrl.text = '${_draft.premiumEeCredits}';
    _eoCreditsCtrl.text = '${_draft.premiumEoCredits}';
    for (final t in _paidTiers) {
      final tier = _draft.tier(t);
      for (final p in _periods) {
        final pd = tier.period(p.$1);
        _priceCtrls['${t}_${p.$1}']!.text = OnlineFmt.inputPriceText(pd.price, _draft.currency);
        _plnCtrls['${t}_${p.$1}']!.text = pd.paystackPlanCode;
        if (t == 'exam') {
          _examEeCtrls[p.$1]!.text = '${pd.eeCredits}';
          _examEoCtrls[p.$1]!.text = '${pd.eoCredits}';
        }
      }
    }
  }

  void _onDiscountChanged(String period, String raw) {
    final parsed = int.tryParse(raw.trim());
    if (parsed == null) return;
    final pct = parsed.clamp(0, 80);
    final months = period == 'quarterly' ? 3 : (period == 'semiannual' ? 6 : 12);
    setState(() {
      if (period == 'quarterly') {
        _draft.quarterlyDiscount = pct;
      } else if (period == 'semiannual') {
        _draft.semiannualDiscount = pct;
      } else {
        _draft.yearlyDiscount = pct;
      }
      for (final t in _paidTiers) {
        final td = _draft.tier(t);
        final pd = td.period(period);
        pd.discountPct = pct;
        pd.price = OnlineFmt.discountedPrice(td.monthly.price, months, pct, _draft.currency);
        _priceCtrls['${t}_$period']!.text = OnlineFmt.inputPriceText(pd.price, _draft.currency);
      }
    });
  }

  void _recalculateAllFromDiscounts(bool fr) {
    setState(() {
      for (final t in _paidTiers) {
        final td = _draft.tier(t);
        final m = td.monthly.price;
        td.quarterly.discountPct = _draft.quarterlyDiscount;
        td.quarterly.price = OnlineFmt.discountedPrice(m, 3, _draft.quarterlyDiscount, _draft.currency);
        td.semiannual.discountPct = _draft.semiannualDiscount;
        td.semiannual.price = OnlineFmt.discountedPrice(m, 6, _draft.semiannualDiscount, _draft.currency);
        td.yearly.discountPct = _draft.yearlyDiscount;
        td.yearly.price = OnlineFmt.discountedPrice(m, 12, _draft.yearlyDiscount, _draft.currency);
        _priceCtrls['${t}_quarterly']!.text = OnlineFmt.inputPriceText(td.quarterly.price, _draft.currency);
        _priceCtrls['${t}_semiannual']!.text = OnlineFmt.inputPriceText(td.semiannual.price, _draft.currency);
        _priceCtrls['${t}_yearly']!.text = OnlineFmt.inputPriceText(td.yearly.price, _draft.currency);
      }
    });
    adminToast(
      context,
      fr ? 'Prix multi-mois recalculés depuis les remises' : 'Quarterly, 6-month and yearly prices recalculated from %',
    );
  }

  void _onTierPriceChanged(String tierKey, String periodKey, String raw) {
    final parsed = double.tryParse(raw.trim().replaceAll(',', '.'));
    if (parsed == null || parsed < 0.01) return;
    setState(() {
      final td = _draft.tier(tierKey);
      if (periodKey == 'monthly') {
        final rounded = OnlineFmt.roundPrice(parsed, _draft.currency);
        td.monthly.price = rounded;
        td.monthly.discountPct = 0;
        td.quarterly.discountPct = _draft.quarterlyDiscount;
        td.quarterly.price = OnlineFmt.discountedPrice(rounded, 3, _draft.quarterlyDiscount, _draft.currency);
        td.semiannual.discountPct = _draft.semiannualDiscount;
        td.semiannual.price = OnlineFmt.discountedPrice(rounded, 6, _draft.semiannualDiscount, _draft.currency);
        td.yearly.discountPct = _draft.yearlyDiscount;
        td.yearly.price = OnlineFmt.discountedPrice(rounded, 12, _draft.yearlyDiscount, _draft.currency);
        _priceCtrls['${tierKey}_quarterly']!.text = OnlineFmt.inputPriceText(td.quarterly.price, _draft.currency);
        _priceCtrls['${tierKey}_semiannual']!.text = OnlineFmt.inputPriceText(td.semiannual.price, _draft.currency);
        _priceCtrls['${tierKey}_yearly']!.text = OnlineFmt.inputPriceText(td.yearly.price, _draft.currency);
      } else {
        final months = periodKey == 'quarterly' ? 3 : (periodKey == 'semiannual' ? 6 : 12);
        final baseline = td.monthly.price * months;
        final effPct = baseline > 0 ? ((1 - parsed / baseline) * 100).round().clamp(0, 95) : 0;
        final pd = td.period(periodKey);
        pd.price = OnlineFmt.roundPrice(parsed, _draft.currency);
        pd.discountPct = effPct;
      }
    });
  }

  Future<void> _savePlans() async {
    final fr = context.isFrench;
    for (final t in const ['standard', 'exam', 'premium']) {
      final td = _draft.tier(t);
      if (td.specialOn && (td.specialEndsOn ?? '').isEmpty) {
        adminToast(
          context,
          fr
              ? '${OnlineFmt.tierLabel(t, fr)} : choisissez la date de fin de l’offre spéciale.'
              : '${OnlineFmt.tierLabel(t, fr)}: choose the date the special offer ends.',
          error: true,
        );
        return;
      }
    }
    setState(() => _savingPlans = true);
    try {
      final res = await ref.read(apiClientProvider).put('/admin/learners/billing/plans', data: _draft.toPayload());
      if (!mounted) return;
      final data = J.map(res.data);
      final updatedCat = data['catalog'] is Map ? PlanCatalog.fromJson(J.map(data['catalog'])) : _info!.catalog;
      final updatedOffers = data['offers'] is List ? J.list(data, ['offers']).map(OfferRow.fromJson).toList() : _info!.offers;
      final nextDraft = PlanDraft.fromCatalog(updatedCat);
      setState(() {
        _info = _info!.copyWith(catalog: updatedCat, offers: updatedOffers);
        _draft = nextDraft;
        _savedJson = jsonEncode(nextDraft.toPayload());
      });
      _syncAllControllers();
      adminToast(context, fr ? 'Forfaits et tarifs enregistrés' : 'Subscription plans & discounts saved');
      // The server corrects Polar's products after a change of price.
      _followPolarSync();
    } catch (e) {
      if (mounted) adminToast(context, apiErrorText(context, e), error: true);
    } finally {
      if (mounted) setState(() => _savingPlans = false);
    }
  }

  Future<void> _recheckPayment(PaymentRow p) async {
    final fr = context.isFrench;
    try {
      final res = await ref.read(apiClientProvider).post('/admin/learners/billing/payments/${p.id}/recheck', data: {});
      if (!mounted) return;
      final outcome = J.s(J.map(res.data)['outcome']);
      final company = OnlineFmt.companyName(p.provider);
      adminToast(context, fr ? 'Réponse de $company : $outcome' : '$company says: $outcome');
      await _loadPayments(reset: true);
    } catch (e) {
      if (mounted) adminToast(context, apiErrorText(context, e), error: true);
    }
  }

  Future<void> _openOfferEditor(OfferRow? offer) async {
    final info = _info;
    if (info == null) return;
    final saved = await showAdminPanel<bool>(
      context,
      tabletWidth: 560,
      builder: (_) => OfferEditorPanel(
        offer: offer,
        currencies: info.currencies,
        merchantCurrencies: info.merchantCurrencies,
        company: info.provider,
      ),
    );
    if (saved == true && mounted) {
      await _loadBilling(keepDraft: true);
      _followPolarSync();
    }
  }

  /// Our PDF of a paid payment: our invoice when Paystack took it, our receipt when
  /// Polar did (Polar, the seller of record, also sends its own tax invoice).
  Future<void> _downloadInvoice(PaymentRow p) async {
    final fr = context.isFrench;
    final receipt = p.isPolar;
    setState(() => _invoiceBusy = p.id);
    try {
      final res = await ref.read(apiClientProvider).get<dynamic>(
            '/admin/learners/billing/payments/${p.id}/invoice.pdf',
            options: Options(responseType: ResponseType.bytes),
          );
      if (!mounted) return;
      final data = res.data;
      final bytes = data is Uint8List ? data : (data is List ? Uint8List.fromList(data.cast<int>()) : Uint8List(0));
      if (bytes.isEmpty) throw StateError('empty file');
      final name = adminFileSlug(p.invoiceNumber.isNotEmpty ? p.invoiceNumber : p.reference, fallback: '${p.id}');
      await saveAdminFile(context, fileName: '${receipt ? 'Receipt' : 'Invoice'}-$name.pdf', bytes: bytes);
    } catch (_) {
      if (mounted) {
        adminToast(
          context,
          receipt
              ? (fr ? 'Le reçu PDF n’a pas pu être créé. Réessayez dans un instant.' : 'Could not generate the receipt PDF. Try again in a moment.')
              : (fr ? 'La facture PDF n’a pas pu être créée.' : 'Could not generate the invoice PDF.'),
          error: true,
        );
      }
    } finally {
      if (mounted) setState(() => _invoiceBusy = null);
    }
  }

  /// The payments on screen, as a file a spreadsheet opens. Same columns as
  /// the export of the website's admin console.
  Future<void> _exportPaymentsCsv() async {
    String two(int v) => v.toString().padLeft(2, '0');
    String stamp(DateTime? d) {
      if (d == null) return '';
      final l = d.toLocal();
      return '${adminFileDay(l)} ${two(l.hour)}:${two(l.minute)}';
    }

    final rows = <List<Object?>>[
      const ['Date', 'Learner', 'Email', 'Offer', 'Invoice or receipt', 'Amount', 'Currency', 'Settled amount', 'Settled currency', 'Status', 'Detail', 'Reference'],
      for (final p in _payments)
        [
          stamp(p.paidAt ?? p.createdAt),
          '${p.firstName} ${p.lastName}'.trim(),
          p.email,
          p.offer,
          p.invoiceNumber,
          (p.displayAmount / 100).toStringAsFixed(2),
          p.displayCurrency,
          (p.amount / 100).toStringAsFixed(2),
          p.currency,
          OnlineFmt.paymentStatusLabel(p.status, false),
          p.statusDetail,
          p.reference,
        ],
    ];
    await saveAdminCsv(
      context,
      fileName: 'payments-${adminFileDay()}.csv',
      rows: rows,
      quoteAll: true,
      emptyMessage: context.isFrench ? 'Aucun paiement à exporter.' : 'There is no payment to export.',
    );
  }

  // ── Payment company: Paystack or Polar, one at a time ──────────────────

  /// What a company still needs on the server, in plain words.
  static String _missingText(String company, String item, bool fr) => switch ('$company.$item') {
        'paystack.api_key' => fr
            ? 'La clé secrète Paystack manque sur le serveur : ajoutez PAYSTACK_SECRET_KEY dans backend/.env, puis redémarrez l’API.'
            : 'The Paystack secret key is missing on the server: add PAYSTACK_SECRET_KEY to backend/.env, then restart the API.',
        'polar.api_key' => fr
            ? 'La clé d’accès Polar manque sur le serveur : ajoutez POLAR_API_KEY dans backend/.env, puis redémarrez l’API.'
            : 'The Polar access key is missing on the server: add POLAR_API_KEY to backend/.env, then restart the API.',
        'polar.webhook_secret' => fr
            ? 'Le secret du webhook Polar manque sur le serveur : ajoutez POLAR_WEBHOOK_SECRET dans backend/.env, puis redémarrez l’API.'
            : 'The Polar webhook secret is missing on the server: add POLAR_WEBHOOK_SECRET to backend/.env, then restart the API.',
        'polar.migration_048' => fr
            ? 'La migration 048 de la base de données (paiements Polar) n’a pas encore été lancée.'
            : 'Database migration 048 (Polar payments) has not been run yet.',
        'polar.sandbox_on_live_server' => fr
            ? 'Le serveur de production est réglé sur l’environnement de test de Polar : retirez POLAR_ENV=sandbox, les paiements de test y sont refusés.'
            : 'The live server is set to the Polar sandbox: remove POLAR_ENV=sandbox, test payments are refused there.',
        _ => item,
      };

  /// One line per company: ready to be used, or how much it still needs.
  static String _companyLine(BillingInfo info, String which, bool fr) {
    final st = info.statusOf(which);
    if (st == null) {
      return which == info.provider ? (fr ? 'En service.' : 'In use now.') : (fr ? 'État inconnu.' : 'Status unknown.');
    }
    if (!st.ready) {
      final n = st.missing.length;
      return fr
          ? 'Pas encore prêt : $n réglage${n > 1 ? 's' : ''} à faire sur le serveur.'
          : 'Not ready: $n thing${n == 1 ? '' : 's'} to set on the server first.';
    }
    if (st.mode == 'test') {
      return fr ? 'Prêt, en mode test : aucun argent réel ne circule.' : 'Ready, in test mode: no real money moves.';
    }
    return fr ? 'Prêt : la clé de production est installée sur le serveur.' : 'Ready: live key set on the server.';
  }

  Future<void> _changeCompany(String which) async {
    final info = _info;
    if (info == null || _companyBusy || which == info.provider) return;
    final fr = context.isFrench;
    final name = OnlineFmt.companyName(which);
    final other = OnlineFmt.companyName(which == 'polar' ? 'paystack' : 'polar');
    final status = info.statusOf(which);

    // Not ready: say what is missing instead of asking the server to refuse.
    if (status != null && !status.ready) {
      await showDialog<void>(
        context: context,
        builder: (ctx) => AlertDialog(
          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
          title: Text(
            fr ? '$name n’est pas encore prêt' : '$name is not ready yet',
            style: AppTypography.titleMedium.copyWith(fontWeight: FontWeight.w800),
          ),
          content: SingleChildScrollView(
            child: Column(
              mainAxisSize: MainAxisSize.min,
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                for (final m in status.missing) _BulletLine(_missingText(which, m, fr)),
                _BulletLine(fr ? '$other continue d’encaisser les paiements en attendant.' : '$other keeps taking the payments until then.'),
              ],
            ),
          ),
          actions: [
            FilledButton(
              onPressed: () => Navigator.pop(ctx),
              style: FilledButton.styleFrom(backgroundColor: AppColors.adminAccent),
              child: Text(fr ? 'Compris' : 'Understood'),
            ),
          ],
        ),
      );
      return;
    }

    final lines = [
      fr ? 'Chaque nouveau paiement s’ouvrira désormais chez $name.' : 'Every new checkout opens on $name from now on.',
      fr
          ? 'Les paiements déjà commencés avec $other iront à leur terme, et leurs remboursements restent suivis.'
          : 'Payments already started with $other still complete, and their refunds are still followed.',
      if (which == 'polar') ...[
        fr
            ? 'Polar encaisse vos prix en dollars américains et ajoute la taxe de vente là où elle s’applique. Les apprenants reçoivent notre reçu PDF, et la facture de Polar.'
            : 'Polar charges your US dollar prices and adds sales tax where it applies. Learners get our PDF receipt, and Polar’s own invoice.',
        fr
            ? 'Les produits de Polar sont mis à jour d’après vos forfaits tout de suite, puis après chaque changement de prix.'
            : 'Polar’s products are updated from your plans right away, and after every price change.',
      ] else
        fr
            ? 'Paystack encaisse dans la devise de votre compte Paystack, et les apprenants reçoivent notre facture PDF.'
            : 'Paystack charges in the currency of your Paystack account, and learners get our PDF invoice.',
    ];
    final ok = await confirmAdmin(
      context,
      title: fr ? 'Encaisser les paiements avec $name ?' : 'Take payments with $name?',
      message: lines.map((l) => '• $l').join('\n\n'),
      confirmLabel: fr ? 'Utiliser $name' : 'Use $name',
      danger: false,
    );
    if (!ok || !mounted) return;

    setState(() => _companyBusy = true);
    try {
      await ref.read(apiClientProvider).put('/admin/learners/billing/provider', data: {'provider': which});
      if (!mounted) return;
      adminToast(context, fr ? '$name encaisse désormais les paiements' : '$name now takes the payments');
      await _loadBilling(keepDraft: true);
      if (which == 'polar') _followPolarSync();
    } catch (e) {
      if (mounted) adminToast(context, apiErrorText(context, e), error: true);
    } finally {
      if (mounted) setState(() => _companyBusy = false);
    }
  }

  /// Polar's products are corrected by the server after each change: this
  /// reads the result a few times, until that run has finished.
  void _followPolarSync() {
    // Nothing to follow while Polar is neither in use nor set up on the server.
    if (_info?.isPolar != true && _info?.polarSync?.configured != true) return;
    _syncTimer?.cancel();
    final run = ++_syncRun;
    var tries = 0;
    Future<void> ask() async {
      if (!mounted || run != _syncRun) return;
      tries += 1;
      try {
        final res = await ref.read(apiClientProvider).get('/admin/learners/billing/polar/sync');
        if (!mounted || run != _syncRun) return;
        final raw = J.map(res.data)['sync'];
        if (raw is! Map) return;
        final sync = PolarSyncInfo.fromJson(J.map(raw));
        setState(() => _info = _info?.copyWith(polarSync: sync));
        if (!sync.configured || (!sync.running && tries > 1)) return;
      } catch (_) {
        return;
      }
      if (tries < 12) _syncTimer = Timer(const Duration(milliseconds: 2500), () => ask());
    }

    _syncTimer = Timer(const Duration(milliseconds: 1200), () => ask());
  }

  Future<void> _syncPolarNow() async {
    final fr = context.isFrench;
    setState(() => _syncBusy = true);
    try {
      final res = await ref.read(apiClientProvider).post('/admin/learners/billing/polar/sync', data: {});
      if (!mounted) return;
      final data = J.map(res.data);
      final sync = data['sync'] is Map ? PolarSyncInfo.fromJson(J.map(data['sync'])) : null;
      if (sync != null) setState(() => _info = _info?.copyWith(polarSync: sync));
      if (data['ok'] != true) {
        adminToast(
          context,
          sync != null && sync.error.isNotEmpty ? sync.error : (fr ? 'Polar n’a pas pu être mis à jour.' : 'Polar could not be updated.'),
          error: true,
        );
      } else {
        final n = sync?.changed ?? 0;
        adminToast(
          context,
          n > 0
              ? (fr ? 'Polar mis à jour : $n produit${n > 1 ? 's' : ''} corrigé${n > 1 ? 's' : ''}' : 'Polar updated: $n product${n == 1 ? '' : 's'} corrected')
              : (fr ? 'Polar correspond déjà à vos forfaits' : 'Polar already matches your plans'),
        );
      }
    } catch (e) {
      if (mounted) adminToast(context, apiErrorText(context, e), error: true);
    } finally {
      if (mounted) setState(() => _syncBusy = false);
    }
  }

  Widget _buildCompanyCard(BillingInfo info, bool fr) {
    final gateway = info.companyName;
    final modeText = info.mode == 'live'
        ? (fr ? 'en production' : 'live')
        : info.mode == 'test'
            ? (fr ? 'mode test' : 'test mode')
            : (fr ? 'non configuré' : 'not configured');
    final modeColor = info.mode == 'live' ? AppColors.good : info.mode == 'test' ? AppColors.warn : AppColors.textMuted;
    final points = {
      'paystack': [
        fr
            ? 'Carte et mobile money, encaissés dans la devise de votre compte Paystack.'
            : 'Card and mobile money, charged in the currency of your Paystack account.',
        fr ? 'Les apprenants reçoivent notre facture PDF.' : 'Learners get our PDF invoice.',
      ],
      'polar': [
        fr
            ? 'Carte, Apple Pay et Google Pay, encaissés en dollars américains. Polar ajoute la taxe de vente là où elle s’applique.'
            : 'Card, Apple Pay and Google Pay, charged in US dollars. Polar adds sales tax where it applies.',
        fr
            ? 'Polar est le vendeur : il envoie le reçu, et ses produits suivent vos forfaits tout seuls.'
            : 'Polar is the seller: it sends the receipt, and its products follow your plans by themselves.',
      ],
    };
    final changed = info.providerSource == 'admin' && info.providerUpdatedAt != null
        ? (fr
            ? 'Dernier changement le ${AdminFmt.day(context, info.providerUpdatedAt)}${info.providerUpdatedBy.isNotEmpty ? ' par ${info.providerUpdatedBy}' : ''}'
            : 'Last changed ${AdminFmt.day(context, info.providerUpdatedAt)}${info.providerUpdatedBy.isNotEmpty ? ' by ${info.providerUpdatedBy}' : ''}')
        : (fr ? 'Jamais changé ici : c’est le réglage par défaut du serveur.' : 'Never changed here: this is the server default.');

    return AdminCard(
      title: fr ? 'Prestataire de paiement' : 'Payment company',
      icon: Icons.account_balance_outlined,
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Align(alignment: Alignment.centerLeft, child: FitPill('$gateway · $modeText', color: modeColor)),
          const SizedBox(height: 8),
          Text(
            fr
                ? 'Le prestataire qui encaisse les paiements des apprenants. Un seul à la fois ; vous pouvez en changer quand vous voulez.'
                : 'The company that takes learners’ payments on the checkout. One at a time; you can change it whenever you need.',
            style: AppTypography.bodySmall.copyWith(color: AppColors.textMuted, height: 1.4),
          ),
          const SizedBox(height: 12),
          for (final c in const ['paystack', 'polar']) ...[
            _CompanyChoice(
              key: Key('billing-company-$c'),
              name: OnlineFmt.companyName(c),
              current: info.provider == c,
              busy: _companyBusy,
              points: points[c]!,
              statusLine: _companyLine(info, c, fr),
              ready: info.statusOf(c)?.ready,
              missing: [for (final m in info.statusOf(c)?.missing ?? const <String>[]) _missingText(c, m, fr)],
              fr: fr,
              onUse: () => _changeCompany(c),
            ),
            const SizedBox(height: 10),
          ],
          Text(changed, style: AppTypography.caption.copyWith(color: AppColors.textSubtle)),
        ],
      ),
    );
  }

  /// Polar's products are a copy of the plans: when they were last compared.
  Widget _buildPolarSyncBox(PolarSyncInfo sync, bool fr) {
    final IconData icon;
    final Color color;
    final String line;
    if (sync.running) {
      icon = Icons.sync;
      color = AppColors.adminAccent;
      line = fr ? 'Mise à jour des produits de Polar…' : 'Updating Polar’s products…';
    } else if (sync.ok == false) {
      icon = Icons.error_outline;
      color = AppColors.bad;
      line = '${sync.error.isNotEmpty ? sync.error : (fr ? 'Polar n’a pas pu être mis à jour.' : 'Polar could not be updated.')} '
          '${fr ? 'Les produits sont corrigés de nouveau avant l’ouverture de chaque paiement.' : 'They are corrected again before each checkout opens.'}';
    } else if (sync.at != null) {
      icon = Icons.check_circle_outline;
      color = AppColors.good;
      final changes = [
        if (sync.created > 0) fr ? '${sync.created} créé${sync.created > 1 ? 's' : ''}' : '${sync.created} created',
        if (sync.updated > 0) fr ? '${sync.updated} mis à jour' : '${sync.updated} updated',
        if (sync.archived > 0) fr ? '${sync.archived} archivé${sync.archived > 1 ? 's' : ''}' : '${sync.archived} archived',
      ].join(', ');
      line = '${fr ? 'Conformes à vos forfaits · vérifiés le' : 'In step with your plans · checked'} '
          '${AdminFmt.dateTime(context, sync.at)}${changes.isNotEmpty ? ' · $changes' : ''}';
    } else {
      icon = Icons.schedule;
      color = AppColors.textMuted;
      line = fr
          ? 'Corrigés après chaque changement de prix et avant chaque paiement. Pas encore comparés depuis le démarrage du serveur.'
          : 'Corrected after every price change and before each checkout. Not compared yet since the server started.';
    }
    return Container(
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: AppColors.surfaceSoft,
        borderRadius: BorderRadius.circular(10),
        border: Border.all(color: AppColors.border),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Text(
            fr ? 'Produits Polar (copiés de vos forfaits, tenus à jour automatiquement)' : 'Polar products (copied from your plans, kept in step automatically)',
            style: AppTypography.caption.copyWith(color: AppColors.textMuted, fontWeight: FontWeight.w700, height: 1.3),
          ),
          const SizedBox(height: 6),
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Padding(padding: const EdgeInsets.only(top: 1), child: Icon(icon, size: 16, color: color)),
              const SizedBox(width: 6),
              Expanded(child: Text(line, style: AppTypography.caption.copyWith(color: AppColors.text, height: 1.4))),
            ],
          ),
          const SizedBox(height: 10),
          Align(
            alignment: Alignment.centerLeft,
            child: AdminButton(
              fr ? 'Synchroniser maintenant' : 'Sync now',
              key: const Key('billing-polar-sync'),
              icon: Icons.sync,
              primary: false,
              busy: _syncBusy,
              onPressed: sync.running ? null : _syncPolarNow,
            ),
          ),
        ],
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    if (_loading && _info == null) return const AdminLoading();
    if (_error != null && _info == null) return AdminError(message: _error!, onRetry: _loadBilling);

    final info = _info!;
    final gateway = info.companyName;
    final otherCompany = OnlineFmt.companyName(info.isPolar ? 'paystack' : 'polar');
    final otherWebhook = info.isPolar ? info.webhookUrlPaystack : info.webhookUrlPolar;
    final isDirty = jsonEncode(_draft.toPayload()) != _savedJson;
    final effectiveMode = widget.learnMode ?? info.learnMode;
    final revenueText = (_summary?.revenue.isNotEmpty ?? false)
        ? _summary!.revenue.map((r) => OnlineFmt.money(r.amount, r.currency, fr)).join(' + ')
        : OnlineFmt.money(0, _draft.currency, fr);

    bool isAutoConverted(String currency, bool recurring) => !recurring && currency == 'USD' && info.canAutoConvertUsd;
    final unsupportedOffers = info.merchantCurrencies.isNotEmpty
        ? info.offers.where((o) => o.active && !info.merchantCurrencies.contains(o.currency) && !isAutoConverted(o.currency, o.recurring)).toList()
        : <OfferRow>[];

    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        // 1. Billing KPI Strip
        AdminGrid(
          minTileWidth: 155,
          maxColumns: 4,
          spacing: 10,
          children: [
            StatTile(
              label: fr ? 'Revenus encaissés' : 'Collected revenue',
              value: revenueText,
              sub: fr ? '${info.statsPaid} paiement${info.statsPaid > 1 ? 's' : ''}' : '${info.statsPaid} paid checkout${info.statsPaid == 1 ? '' : 's'}',
              icon: Icons.payments_outlined,
              color: AppColors.good,
            ),
            StatTile(
              label: fr ? 'Abonnements actifs' : 'Active subscriptions',
              value: '${info.statsSubscriptions}',
              sub: '$gateway${fr ? ' :' : ':'} ${info.mode == 'live' ? (fr ? 'en production' : 'live mode') : info.mode == 'test' ? (fr ? 'mode test' : 'test mode') : (fr ? 'non configuré' : 'not configured')}',
              icon: Icons.verified_outlined,
              color: const Color(0xFF4F46E5),
            ),
            StatTile(
              label: fr ? 'À vérifier' : 'Needs review',
              value: '${_summary?.review ?? info.statsReview}',
              sub: _summary != null
                  ? (fr ? '${_summary!.failed} échec${_summary!.failed > 1 ? 's' : ''}' : '${_summary!.failed} failed')
                  : (fr ? 'Appuyer pour filtrer' : 'Tap to filter'),
              icon: Icons.report_problem_outlined,
              color: (_summary?.review ?? info.statsReview) > 0 ? AppColors.warn : AppColors.textMuted,
              onTap: () {
                setState(() => _payStatus = _payStatus == 'review' ? 'all' : 'review');
                _loadPayments(reset: true);
              },
            ),
            StatTile(
              label: fr ? 'Webhooks (30 j)' : 'Webhooks (30d)',
              value: fr ? '${info.statsProblems} alerte${info.statsProblems > 1 ? 's' : ''}' : '${info.statsProblems} issue${info.statsProblems == 1 ? '' : 's'}',
              sub: info.merchantCurrencies.isNotEmpty
                  ? '${fr ? 'Règlement :' : 'Settlement:'} ${info.merchantCurrencies.join(', ')}'
                  : (fr ? 'Devises $gateway en attente' : '$gateway currencies pending'),
              icon: Icons.hub_outlined,
              color: info.statsProblems > 0 ? AppColors.bad : const Color(0xFF2563EB),
            ),
          ],
        ),
        const SizedBox(height: 16),

        // 2. Payment company: Paystack or Polar, one at a time
        _buildCompanyCard(info, fr),
        const SizedBox(height: 16),

        // 3. Gateway of the company in use
        AdminCard(
          title: fr ? 'Passerelle de paiement $gateway' : '$gateway Checkout Gateway',
          icon: Icons.hub_outlined,
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              Wrap(
                spacing: 6,
                runSpacing: 6,
                children: [
                  FitPill(
                    info.mode == 'live' ? (fr ? 'En production' : 'Live') : info.mode == 'test' ? (fr ? 'Mode test' : 'Test mode') : (fr ? 'Non configuré' : 'Not configured'),
                    color: info.mode == 'live' ? AppColors.good : info.mode == 'test' ? AppColors.warn : AppColors.bad,
                  ),
                  for (final cur in info.merchantCurrencies) FitPill('$cur ${fr ? 'règlement' : 'settlement'}', color: const Color(0xFF2563EB)),
                ],
              ),
              if (info.mode == 'off') ...[
                const SizedBox(height: 10),
                _NoticeBox(
                  color: AppColors.warn,
                  bg: AppColors.warnBg,
                  border: AppColors.warnBorder,
                  text: info.isPolar
                      ? (fr
                          ? 'Ajoutez POLAR_API_KEY dans backend/.env et redémarrez l’API pour activer le paiement en ligne.'
                          : 'Add POLAR_API_KEY to backend/.env and restart the API to enable online checkout.')
                      : (fr
                          ? 'Ajoutez PAYSTACK_SECRET_KEY dans backend/.env et redémarrez l’API pour activer le paiement en ligne.'
                          : 'Add PAYSTACK_SECRET_KEY to backend/.env and restart the API to enable online checkout.'),
                ),
              ],
              if (info.isPolar && info.polarSchemaReady == false) ...[
                const SizedBox(height: 10),
                _NoticeBox(
                  color: AppColors.warn,
                  bg: AppColors.warnBg,
                  border: AppColors.warnBorder,
                  text: fr
                      ? 'Le paiement Polar reste fermé tant que la migration 048 de la base de données (paiements Polar) n’a pas été lancée.'
                      : 'The Polar checkout stays closed until database migration 048 (Polar payments) has been run.',
                ),
              ],
              if (info.isPolar && info.polarWebhookReady == false) ...[
                const SizedBox(height: 10),
                _NoticeBox(
                  color: AppColors.warn,
                  bg: AppColors.warnBg,
                  border: AppColors.warnBorder,
                  text: fr
                      ? 'Ajoutez POLAR_WEBHOOK_SECRET dans backend/.env : sans lui, les notifications de paiement et de remboursement de Polar sont refusées.'
                      : 'Add POLAR_WEBHOOK_SECRET to backend/.env: without it, Polar’s payment and refund notifications are refused.',
                ),
              ],
              const SizedBox(height: 10),
              _CopyUrlRow(
                label: info.isPolar
                    ? (fr ? 'Adresse de retour (fixée par le serveur à chaque paiement, rien à régler)' : 'Return address (set by the server on each checkout, nothing to configure)')
                    : (fr ? 'Adresse de retour (Paystack → API Keys & Webhooks)' : 'Callback URL (Paystack → API Keys & Webhooks)'),
                url: info.callbackUrl,
                emptyText: fr ? 'Renseignez API_PUBLIC_URL sur le serveur' : 'Set API_PUBLIC_URL on the server',
              ),
              const SizedBox(height: 8),
              _CopyUrlRow(
                label: info.isPolar
                    ? (fr ? 'Adresse du webhook (Polar → Settings → Webhooks)' : 'Webhook URL (Polar → Settings → Webhooks)')
                    : (fr ? 'Adresse du webhook (Paystack → API Keys & Webhooks)' : 'Webhook URL (Paystack → API Keys & Webhooks)'),
                url: info.webhookUrl,
                emptyText: fr ? 'Renseignez API_PUBLIC_URL sur le serveur' : 'Set API_PUBLIC_URL on the server',
              ),
              if (otherWebhook.isNotEmpty) ...[
                const SizedBox(height: 8),
                _CopyUrlRow(
                  label: fr
                      ? 'Adresse du webhook $otherCompany (à donner à $otherCompany avant de changer de prestataire)'
                      : '$otherCompany webhook URL (to give to $otherCompany before changing company)',
                  url: otherWebhook,
                  emptyText: '',
                ),
              ],
              if (info.polarSync?.configured == true) ...[
                const SizedBox(height: 8),
                _buildPolarSyncBox(info.polarSync!, fr),
              ],
              if (unsupportedOffers.isNotEmpty) ...[
                const SizedBox(height: 10),
                _NoticeBox(
                  color: AppColors.bad,
                  bg: AppColors.badBg,
                  border: AppColors.badBorder,
                  text: fr
                      ? '$gateway refuse ${unsupportedOffers.map((o) => '${o.nameFr} (${o.currency})').join(', ')} : devise non activée chez $gateway. ${info.isPolar ? 'Le paiement Polar n’encaisse que des prix en dollars américains.' : 'Devises acceptées par votre compte Paystack : ${info.merchantCurrencies.join(', ')}.'}'
                      : '$gateway rejected ${unsupportedOffers.map((o) => '${o.nameEn} (${o.currency})').join(', ')}: currency not enabled on $gateway. ${info.isPolar ? 'The Polar checkout charges US dollar prices only.' : 'Your Paystack account accepts ${info.merchantCurrencies.join(', ')}.'}',
                ),
              ],
            ],
          ),
        ),
        const SizedBox(height: 16),

        // 4. 3-Tier x 4-Period Subscription Plans & Discounts Configurator
        AdminCard(
          title: fr ? 'Forfaits et périodes de facturation' : 'Subscription Plans & Billing Periods',
          icon: Icons.workspace_premium_outlined,
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              Wrap(
                spacing: 6,
                runSpacing: 6,
                children: [
                  FitPill(
                    effectiveMode == 'premium'
                        ? (fr ? 'Actif sur l’espace apprenant' : 'Live on learner portal')
                        : (fr ? 'Cours gratuits en ce moment' : 'Courses free right now'),
                    color: effectiveMode == 'premium' ? AppColors.good : const Color(0xFF2563EB),
                  ),
                  if (!info.catalog.configured)
                    FitPill(fr ? 'Valeurs par défaut : enregistrez pour publier' : 'Defaults: save to publish', color: AppColors.warn),
                  if (isDirty) FitPill(fr ? 'Modifications non enregistrées' : 'Unsaved changes', color: const Color(0xFFD97706)),
                ],
              ),
              const SizedBox(height: 8),
              Text(
                fr
                    ? 'Configurez Gratuit, Standard (cours), Simulateur d’examen seul et Premium (tous cours + simulateur & crédits IA mensuels) sur 1, 3, 6 et 12 mois.'
                    : 'Configure Free, Standard (courses), Exam Simulator Only, and Premium (courses + Exam Simulator & monthly AI credits) across 1, 3, 6 and 12 months.',
                style: AppTypography.bodySmall.copyWith(color: AppColors.textMuted),
              ),
              if (effectiveMode == 'free') ...[
                const SizedBox(height: 10),
                _NoticeBox(
                  color: const Color(0xFF1D4ED8),
                  bg: AppColors.adminAccentBg,
                  border: AppColors.adminAccentLine,
                  text: fr
                      ? 'Les cours du site sont gratuits. Le Simulateur d’examen seul reste payant ; Standard et Premium s’activeront dès que les forfaits payants seront activés.'
                      : 'Website courses are currently Free. Exam Simulator passes remain paid; Standard and Premium go live when Paid Plans is turned on.',
                ),
              ],
              const SizedBox(height: 14),

              // Global currency, 3/6/12m discount %, Premium EE/EO credits per 30 days
              AdminGrid(
                minTileWidth: 150,
                maxColumns: 3,
                spacing: 10,
                children: [
                  AdminSelect<String>(
                    label: fr ? 'Devise' : 'Display Currency',
                    value: _draft.currency,
                    options: [
                      for (final c in info.currencies)
                        FilterOption(c, c),
                    ],
                    onChanged: (v) {
                      if (v == null) return;
                      setState(() => _draft.currency = v);
                    },
                  ),
                  Padding(
                    padding: const EdgeInsets.only(bottom: 14),
                    child: TextFormField(
                      key: const Key('billing-q-disc'),
                      controller: _qDiscCtrl,
                      keyboardType: TextInputType.number,
                      style: AppTypography.bodyMedium,
                      decoration: adminInputDecoration(fr ? 'Remise 3 mois (%)' : '3-mo Disc. (%)', hint: '0-80'),
                      onChanged: (v) => _onDiscountChanged('quarterly', v),
                    ),
                  ),
                  Padding(
                    padding: const EdgeInsets.only(bottom: 14),
                    child: TextFormField(
                      key: const Key('billing-s-disc'),
                      controller: _sDiscCtrl,
                      keyboardType: TextInputType.number,
                      style: AppTypography.bodyMedium,
                      decoration: adminInputDecoration(fr ? 'Remise 6 mois (%)' : '6-mo Disc. (%)', hint: '0-80'),
                      onChanged: (v) => _onDiscountChanged('semiannual', v),
                    ),
                  ),
                  Padding(
                    padding: const EdgeInsets.only(bottom: 14),
                    child: TextFormField(
                      key: const Key('billing-y-disc'),
                      controller: _yDiscCtrl,
                      keyboardType: TextInputType.number,
                      style: AppTypography.bodyMedium,
                      decoration: adminInputDecoration(fr ? 'Remise 12 mois (%)' : '12-mo Disc. (%)', hint: '0-80'),
                      onChanged: (v) => _onDiscountChanged('yearly', v),
                    ),
                  ),
                  Padding(
                    padding: const EdgeInsets.only(bottom: 14),
                    child: TextFormField(
                      key: const Key('billing-ee-credits'),
                      controller: _eeCreditsCtrl,
                      keyboardType: TextInputType.number,
                      style: AppTypography.bodyMedium,
                      decoration: adminInputDecoration(fr ? 'Premium EE / 30j' : 'Premium EE / mo', hint: '30'),
                      onChanged: (v) {
                        final parsed = int.tryParse(v.trim());
                        if (parsed == null) return;
                        setState(() {
                          _draft.premiumEeCredits = parsed.clamp(0, 9999);
                          _draft.premiumAiCredits = _draft.premiumEeCredits;
                        });
                      },
                    ),
                  ),
                  Padding(
                    padding: const EdgeInsets.only(bottom: 14),
                    child: TextFormField(
                      key: const Key('billing-eo-credits'),
                      controller: _eoCreditsCtrl,
                      keyboardType: TextInputType.number,
                      style: AppTypography.bodyMedium,
                      decoration: adminInputDecoration(fr ? 'Premium EO / 30j' : 'Premium EO / mo', hint: '30'),
                      onChanged: (v) {
                        final parsed = int.tryParse(v.trim());
                        if (parsed == null) return;
                        setState(() => _draft.premiumEoCredits = parsed.clamp(0, 9999));
                      },
                    ),
                  ),
                ],
              ),
              Wrap(
                spacing: 8,
                runSpacing: 8,
                children: [
                  AdminButton(
                    fr ? 'Recalculer depuis %' : 'Recalculate from %',
                    icon: Icons.calculate_outlined,
                    primary: false,
                    onPressed: () => _recalculateAllFromDiscounts(fr),
                  ),
                  if (isDirty)
                    AdminButton(
                      fr ? 'Réinitialiser' : 'Reset',
                      icon: Icons.undo,
                      primary: false,
                      onPressed: () {
                        setState(() => _draft = PlanDraft.fromCatalog(info.catalog));
                        _syncAllControllers();
                      },
                    ),
                  AdminButton(
                    fr ? 'Enregistrer les forfaits' : 'Save Plans & Pricing',
                    key: const Key('billing-save-plans'),
                    icon: Icons.save_outlined,
                    busy: _savingPlans,
                    onPressed: _savePlans,
                  ),
                ],
              ),
              const SizedBox(height: 16),

              // 4 Plan Cards: Free, Standard, Exam Simulator, Premium
              AdminGrid(
                minTileWidth: 280,
                maxColumns: 2,
                spacing: 12,
                children: [
                  _FreePlanAdminCard(currency: _draft.currency, fr: fr),
                  for (final tierKey in _paidTiers) _buildPaidTierCard(info, tierKey, fr),
                ],
              ),
              const SizedBox(height: 14),

              // Advanced Paystack recurring plan codes
              ExpansionTile(
                tilePadding: EdgeInsets.zero,
                childrenPadding: const EdgeInsets.only(bottom: 10),
                title: Text(
                  fr ? 'Codes de plan Paystack (renouvellement automatique, facultatif)' : 'Recurring Paystack plan codes (optional auto-renew)',
                  style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink),
                ),
                children: [
                  Text(
                    fr
                        ? 'Laissez désactivé pour un paiement unique (recommandé). Activez uniquement si vous avez créé un code PLN_ dans Paystack.'
                        : 'Leave off for one-time checkout (recommended). Enable only with a matching PLN_ plan in Paystack.',
                    style: AppTypography.caption.copyWith(color: AppColors.textMuted),
                  ),
                  if (info.isPolar) ...[
                    const SizedBox(height: 8),
                    _NoticeBox(
                      color: AppColors.warn,
                      bg: AppColors.warnBg,
                      border: AppColors.warnBorder,
                      text: fr
                          ? 'Polar encaisse chaque paiement une seule fois, sans renouvellement automatique : une période réglée en renouvellement automatique ne peut pas être payée tant que Polar est le prestataire.'
                          : 'Polar takes each payment once, with no automatic renewal: a period set to renew automatically cannot be paid while Polar is the payment company.',
                    ),
                  ],
                  const SizedBox(height: 10),
                  for (final tierKey in _paidTiers) ...[
                    Padding(
                      padding: const EdgeInsets.only(top: 6, bottom: 4),
                      child: Text(OnlineFmt.tierLabel(tierKey, fr), style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w800)),
                    ),
                    for (final p in _periods)
                      Padding(
                        padding: const EdgeInsets.symmetric(vertical: 4),
                        child: Row(
                          children: [
                            SizedBox(width: 84, child: Text(fr ? p.$3 : p.$2, style: AppTypography.caption.copyWith(fontWeight: FontWeight.w600))),
                            Switch.adaptive(
                              value: _draft.tier(tierKey).period(p.$1).recurring,
                              onChanged: (v) => setState(() => _draft.tier(tierKey).period(p.$1).recurring = v),
                            ),
                            const SizedBox(width: 6),
                            Expanded(
                              child: TextField(
                                controller: _plnCtrls['${tierKey}_${p.$1}'],
                                enabled: _draft.tier(tierKey).period(p.$1).recurring,
                                style: AppTypography.bodySmall,
                                decoration: adminInputDecoration('PLN_...'),
                                onChanged: (v) => setState(() => _draft.tier(tierKey).period(p.$1).paystackPlanCode = v),
                              ),
                            ),
                          ],
                        ),
                      ),
                  ],
                ],
              ),

              // Advanced raw offer rows
              ExpansionTile(
                tilePadding: EdgeInsets.zero,
                childrenPadding: const EdgeInsets.only(bottom: 10),
                title: Text(
                  fr ? 'Toutes les lignes d’offres (${info.offers.length})' : 'All Offer Rows (${info.offers.length})',
                  style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink),
                ),
                children: [
                  if (info.offers.any((o) => o.active && !OnlineFmt.isCanonicalOfferCode(o.code))) ...[
                    _NoticeBox(
                      color: AppColors.adminAccent,
                      bg: AppColors.adminAccentBg,
                      border: AppColors.adminAccentLine,
                      text: fr
                          ? 'Les anciennes offres sur mesure ne sont plus proposées aux apprenants dès que les forfaits du catalogue existent. « Enregistrer les forfaits » publie le catalogue ci-dessus et masque automatiquement les anciennes offres encore actives.'
                          : 'Legacy custom offer rows are excluded from learner checkout once canonical plans exist. “Save Plans & Pricing” publishes the catalog above and automatically deactivates active legacy rows.',
                    ),
                    const SizedBox(height: 10),
                  ],
                  Align(
                    alignment: Alignment.centerRight,
                    child: AdminButton(
                      fr ? 'Nouvelle offre' : 'Add custom offer',
                      icon: Icons.add,
                      primary: false,
                      onPressed: () => _openOfferEditor(null),
                    ),
                  ),
                  const SizedBox(height: 8),
                  if (info.offers.isEmpty)
                    AdminEmpty(icon: Icons.local_offer_outlined, title: fr ? 'Aucune offre enregistrée' : 'No offer rows saved yet')
                  else
                    for (final o in info.offers) ...[
                      Container(
                        margin: const EdgeInsets.only(bottom: 8),
                        padding: const EdgeInsets.all(12),
                        decoration: BoxDecoration(
                          color: AppColors.surfaceSoft,
                          borderRadius: BorderRadius.circular(12),
                          border: Border.all(color: AppColors.border),
                        ),
                        child: Row(
                          children: [
                            Expanded(
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Text(fr ? o.nameFr : o.nameEn, style: AppTypography.bodyMedium.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink)),
                                  const SizedBox(height: 4),
                                  Wrap(
                                    spacing: 6,
                                    runSpacing: 4,
                                    children: [
                                      FitPill(o.code, color: AppColors.textMuted),
                                      if (!OnlineFmt.isCanonicalOfferCode(o.code))
                                        FitPill(fr ? 'Ancienne offre / sur mesure' : 'Legacy / custom', color: const Color(0xFFEA580C)),
                                      FitPill(OnlineFmt.tierLabel(o.planTier, fr), color: OnlineFmt.tierColor(o.planTier)),
                                      if ((o.billingPeriod ?? '').isNotEmpty) FitPill(OnlineFmt.periodLabel(o.billingPeriod, fr), color: AppColors.textMuted),
                                      if (o.eeCredits > 0 || o.eoCredits > 0)
                                        FitPill('${o.eeCredits} EE · ${o.eoCredits} EO', color: const Color(0xFF0F766E)),
                                      FitPill('${OnlineFmt.money(o.amount, o.currency, fr)} / ${o.days}${fr ? ' j' : 'd'}', color: AppColors.good),
                                      FitPill(
                                        o.recurring ? (fr ? 'Renouvellement automatique' : 'Recurring') : (fr ? 'Paiement unique' : 'One payment'),
                                        color: o.recurring ? const Color(0xFFB45309) : AppColors.textMuted,
                                      ),
                                      FitPill(o.active ? (fr ? 'Actif' : 'Active') : (fr ? 'Masqué' : 'Hidden'), color: o.active ? AppColors.good : AppColors.textMuted),
                                    ],
                                  ),
                                ],
                              ),
                            ),
                            IconButton(
                              tooltip: fr ? 'Modifier' : 'Edit',
                              constraints: const BoxConstraints(minWidth: 44, minHeight: 44),
                              icon: const Icon(Icons.edit_outlined, size: 19),
                              onPressed: () => _openOfferEditor(o),
                            ),
                          ],
                        ),
                      ),
                    ],
                ],
              ),
            ],
          ),
        ),
        const SizedBox(height: 16),

        // 5. Payments & Invoices Ledger
        AdminCard(
          title: fr ? 'Paiements & factures' : 'Payments & Invoices',
          icon: Icons.receipt_long_outlined,
          action: IconButton(
            tooltip: fr ? 'Actualiser' : 'Refresh',
            icon: const Icon(Icons.refresh, size: 20),
            onPressed: () => _loadAll(),
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              AdminSearchField(
                controller: _paySearchCtrl,
                hint: fr ? 'Nom, e-mail, facture ou référence' : 'Search learner, email, invoice or reference',
                onChanged: (v) {
                  _searchDebounce?.cancel();
                  _searchDebounce = Timer(const Duration(milliseconds: 260), () {
                    setState(() => _payQuery = v.trim());
                    _loadPayments(reset: true);
                  });
                },
              ),
              const SizedBox(height: 10),
              AdminFilterChips<String>(
                selected: _payStatus,
                options: [
                  FilterOption('all', fr ? 'Tous' : 'All', count: _summary?.all),
                  FilterOption('success', fr ? 'Payés' : 'Paid', count: _summary?.success),
                  FilterOption('review', fr ? 'À vérifier' : 'To review', count: _summary?.review),
                  FilterOption('failed', fr ? 'Échoués' : 'Failed', count: _summary?.failed),
                  FilterOption('refunded', fr ? 'Remboursés' : 'Refunded', count: _summary?.refunded),
                  FilterOption('initialized', fr ? 'En cours' : 'In progress', count: _summary?.initialized),
                ],
                onSelected: (v) {
                  setState(() => _payStatus = v);
                  _loadPayments(reset: true);
                },
              ),
              const SizedBox(height: 10),
              Align(
                alignment: Alignment.centerLeft,
                child: AdminButton(
                  fr ? 'Exporter en CSV' : 'Export CSV',
                  key: const Key('billing-payments-csv'),
                  icon: Icons.download_outlined,
                  primary: false,
                  onPressed: _payments.isEmpty ? null : _exportPaymentsCsv,
                ),
              ),
              const SizedBox(height: 12),
              if (_payLoading && _payments.isEmpty)
                const AdminLoading()
              else if (_payments.isEmpty)
                AdminEmpty(
                  icon: Icons.credit_card_off_outlined,
                  title: fr ? 'Aucune transaction trouvée' : 'No transactions found',
                  message: (_payStatus != 'all' || _payQuery.isNotEmpty)
                      ? (fr ? 'Effacez le filtre ou la recherche.' : 'Try clearing the status filter or search query.')
                      : (fr
                          ? 'Les paiements $gateway apparaîtront ici dès qu’un apprenant aura payé.'
                          : '$gateway checkouts will appear here once learners start checking out.'),
                )
              else ...[
                for (final p in _payments)
                  _PaymentCard(
                    payment: p,
                    fr: fr,
                    onRecheck: () => _recheckPayment(p),
                    onInvoice: _invoiceBusy != null ? null : () => _downloadInvoice(p),
                    invoiceBusy: _invoiceBusy == p.id,
                  ),
                if (_payments.length < _payTotal)
                  Padding(
                    padding: const EdgeInsets.only(top: 6),
                    child: Center(
                      child: AdminButton(
                        fr ? 'Afficher plus (${_payments.length}/$_payTotal)' : 'Show more (${_payments.length}/$_payTotal)',
                        primary: false,
                        busy: _payLoading,
                        onPressed: () {
                          setState(() => _payPage += 1);
                          _loadPayments();
                        },
                      ),
                    ),
                  ),
              ],
            ],
          ),
        ),
      ],
    );
  }

  static const Color _offerRed = Color(0xFFC2273A);

  String _offerDay(String day, bool fr) {
    final d = DateTime.tryParse(day);
    if (d == null) return day;
    const en = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const frm = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
    return fr ? '${d.day} ${frm[d.month - 1]} ${d.year}' : '${d.day} ${en[d.month - 1]} ${d.year}';
  }

  Future<void> _pickOfferEnd(TierDraft td) async {
    final now = DateTime.now();
    final today = DateTime(now.year, now.month, now.day);
    final last = today.add(const Duration(days: 365));
    final current = DateTime.tryParse(td.specialEndsOn ?? '');
    final picked = await showDatePicker(
      context: context,
      initialDate: current != null && !current.isBefore(today) && !current.isAfter(last) ? current : today.add(const Duration(days: 7)),
      firstDate: today,
      lastDate: last,
    );
    if (picked == null || !mounted) return;
    final mm = picked.month.toString().padLeft(2, '0');
    final dd = picked.day.toString().padLeft(2, '0');
    setState(() => td.specialEndsOn = '${picked.year}-$mm-$dd');
  }

  /// Special offer: a tick box, then its last day (required while ticked).
  Widget _specialOfferBox(String tierKey, TierDraft td, bool fr) {
    final on = td.specialOn;
    final day = td.specialEndsOn ?? '';
    final hint = on
        ? (day.isNotEmpty
            ? (fr
                ? 'Les apprenants voient ce forfait en offre spéciale, en rouge, jusqu’au ${_offerDay(day, fr)} inclus. L’étiquette disparaît ensuite ; le prix reste celui que vous avez fixé.'
                : 'Learners see this plan as a special offer, in red, until ${_offerDay(day, fr)} (included). The label then goes by itself; the price stays as you set it.')
            : (fr ? 'Choisissez le dernier jour de l’offre : il est obligatoire.' : 'Choose the last day of the offer: it is required.'))
        : (td.specialEnded != null
            ? (fr ? 'La dernière offre spéciale s’est terminée le ${_offerDay(td.specialEnded!, fr)}.' : 'The last special offer ended on ${_offerDay(td.specialEnded!, fr)}.')
            : (fr ? 'Cochez pour présenter ce forfait en offre spéciale, en rouge, avec sa date de fin.' : 'Tick to show this plan as a special offer, in red, with its end date.'));
    return Container(
      padding: const EdgeInsets.fromLTRB(4, 2, 10, 10),
      decoration: BoxDecoration(
        color: on ? const Color(0xFFFFF5F6) : AppColors.surfaceSoft,
        borderRadius: BorderRadius.circular(10),
        border: Border.all(color: on ? const Color(0xFFF6D3D8) : AppColors.borderSoft),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Row(
            children: [
              Checkbox(
                value: on,
                activeColor: _offerRed,
                onChanged: (v) => setState(() {
                  td.specialOn = v == true;
                  if (!td.specialOn) td.specialEndsOn = null;
                }),
              ),
              const Icon(Icons.local_offer, size: 16, color: _offerRed),
              const SizedBox(width: 6),
              Expanded(
                child: Text(
                  fr ? 'Offre spéciale' : 'Special offer',
                  style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w800, color: AppColors.ink),
                ),
              ),
            ],
          ),
          if (on)
            Padding(
              padding: const EdgeInsets.only(left: 10, bottom: 6),
              child: OutlinedButton.icon(
                onPressed: () => _pickOfferEnd(td),
                icon: Icon(Icons.event, size: 18, color: day.isEmpty ? AppColors.bad : _offerRed),
                label: Text(
                  day.isEmpty ? (fr ? 'Date de fin (obligatoire)' : 'End date (required)') : (fr ? 'Se termine le ${_offerDay(day, fr)}' : 'Ends on ${_offerDay(day, fr)}'),
                  style: TextStyle(color: day.isEmpty ? AppColors.bad : AppColors.ink, fontWeight: FontWeight.w700),
                ),
                style: OutlinedButton.styleFrom(
                  alignment: Alignment.centerLeft,
                  minimumSize: const Size.fromHeight(44),
                  side: BorderSide(color: day.isEmpty ? AppColors.bad : const Color(0xFFEFB4BD), width: day.isEmpty ? 1.5 : 1),
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
                ),
              ),
            ),
          Padding(
            padding: const EdgeInsets.only(left: 10),
            child: Text(
              hint,
              style: AppTypography.caption.copyWith(color: on ? const Color(0xFF9F1F30) : AppColors.textMuted, height: 1.4),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildPaidTierCard(BillingInfo info, String tierKey, bool fr) {
    final isPremium = tierKey == 'premium';
    final isExam = tierKey == 'exam';
    final td = _draft.tier(tierKey);
    final mPrice = td.monthly.price;
    final showAutoXof = _showLocalEstimates && _draft.currency == 'USD' && info.canAutoConvertUsd && info.fxUsdXofRate != null;
    final borderColor = td.specialOn
        ? _offerRed
        : isExam
            ? const Color(0xFF99F6E4)
            : (isPremium ? const Color(0xFFC7D2FE) : const Color(0xFFBFDBFE));

    return Container(
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(
        color: AppColors.pureWhite,
        borderRadius: BorderRadius.circular(14),
        border: Border.all(
          color: borderColor,
          width: td.specialOn ? 2 : ((isPremium || isExam) ? 1.5 : 1),
        ),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Row(
            children: [
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Wrap(
                      spacing: 6,
                      runSpacing: 4,
                      crossAxisAlignment: WrapCrossAlignment.center,
                      children: [
                        Text(
                          OnlineFmt.tierLabel(tierKey, fr),
                          style: AppTypography.titleSmall.copyWith(fontWeight: FontWeight.w800, color: AppColors.ink),
                        ),
                        FitPill(
                          isPremium
                              ? (fr ? 'Populaire' : 'Most Popular')
                              : isExam
                                  ? (fr ? 'Simulateur seul' : 'Simulator only')
                                  : (fr ? 'Cours seuls' : 'Courses only'),
                          color: OnlineFmt.tierColor(tierKey),
                          icon: isPremium
                              ? Icons.workspace_premium
                              : (isExam ? Icons.assignment_turned_in_outlined : null),
                        ),
                        if (td.specialOn) FitPill(fr ? 'Offre spéciale' : 'Special offer', color: _offerRed, icon: Icons.local_offer),
                      ],
                    ),
                    const SizedBox(height: 4),
                    Text(
                      isPremium
                          ? (fr
                              ? 'Tous les cours + Simulateur d’examen TCF et +${_draft.premiumEeCredits} EE / +${_draft.premiumEoCredits} EO tous les 30 jours'
                              : 'All courses + TCF Exam Simulator & +${_draft.premiumEeCredits} EE / +${_draft.premiumEoCredits} EO every 30 days')
                          : isExam
                              ? (fr
                                  ? 'Simulateur d’examen TCF uniquement (cours payants exclus)'
                                  : 'TCF Exam Simulator only (excludes paid website courses)')
                              : (fr ? 'Accès complet aux 844+ cours, 400+ ateliers, dictées & certificats' : 'Full access to 844+ courses, 400+ labs & verifiable certificates'),
                      style: AppTypography.caption.copyWith(color: AppColors.textMuted),
                    ),
                  ],
                ),
              ),
              Column(
                children: [
                  Switch.adaptive(
                    value: td.active,
                    onChanged: (v) => setState(() => td.active = v),
                  ),
                  Text(td.active ? 'Visible' : (fr ? 'Masqué' : 'Hidden'), style: AppTypography.caption.copyWith(fontSize: 10.5)),
                ],
              ),
            ],
          ),
          const SizedBox(height: 12),
          _specialOfferBox(tierKey, td, fr),
          const SizedBox(height: 12),
          for (final p in _periods) ...[
            Builder(builder: (context) {
              final periodKey = p.$1;
              final months = p.$4;
              final pd = td.period(periodKey);
              final perMonthSub = ((pd.price / months) * 100).round();
              final totalSub = (pd.price * 100).round();
              final baseline = mPrice * months;
              final livePct = months > 1 && baseline > 0 ? ((1 - pd.price / baseline) * 100).round().clamp(0, 99) : 0;
              final xofEst = showAutoXof ? OnlineFmt.approxXofSubunits(totalSub, info.fxUsdXofRate) : null;

              return Container(
                margin: const EdgeInsets.only(bottom: 10),
                padding: const EdgeInsets.all(10),
                decoration: BoxDecoration(
                  color: pd.active ? AppColors.surfaceSoft : AppColors.surfaceSoft.withValues(alpha: 0.55),
                  borderRadius: BorderRadius.circular(10),
                  border: Border.all(color: pd.active ? AppColors.border : AppColors.borderSoft),
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.stretch,
                  children: [
                    Row(
                      children: [
                        Expanded(
                          child: Text(
                            '${fr ? p.$3 : p.$2} (${pd.days}${fr ? 'j' : 'd'})',
                            style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink),
                          ),
                        ),
                        Text(
                          months > 1 ? '${OnlineFmt.money(perMonthSub, _draft.currency, fr)}/${fr ? 'mois' : 'mo'}' : (fr ? 'Tarif de base' : 'Base rate'),
                          style: AppTypography.caption.copyWith(color: AppColors.textMuted, fontWeight: FontWeight.w600),
                        ),
                        if (livePct > 0) ...[
                          const SizedBox(width: 6),
                          FitPill('-$livePct%', color: AppColors.good),
                        ],
                      ],
                    ),
                    // One period can be hidden while the plan stays on sale.
                    SizedBox(
                      height: 44,
                      child: Row(
                        children: [
                          Expanded(
                            child: Text(
                              !td.active
                                  ? (fr ? 'Forfait masqué' : 'Plan hidden')
                                  : pd.active
                                      ? (fr ? 'Visible pour les apprenants' : 'Visible to learners')
                                      : (fr ? 'Période masquée' : 'Period hidden'),
                              style: AppTypography.caption.copyWith(color: td.active && pd.active ? AppColors.text : AppColors.textMuted),
                            ),
                          ),
                          Switch.adaptive(
                            key: Key('visible-$tierKey-$periodKey'),
                            value: td.active && pd.active,
                            onChanged: td.active ? (v) => setState(() => pd.active = v) : null,
                          ),
                        ],
                      ),
                    ),
                    const SizedBox(height: 4),
                    TextFormField(
                      key: Key('price-$tierKey-$periodKey'),
                      controller: _priceCtrls['${tierKey}_$periodKey'],
                      enabled: !isExam || pd.active,
                      keyboardType: const TextInputType.numberWithOptions(decimal: true),
                      style: AppTypography.bodyMedium.copyWith(fontWeight: FontWeight.w700),
                      decoration: adminInputDecoration('${fr ? 'Prix' : 'Price'} (${_draft.currency})'),
                      onChanged: (v) => _onTierPriceChanged(tierKey, periodKey, v),
                    ),
                    if (isExam && pd.active) ...[
                      const SizedBox(height: 8),
                      Row(
                        children: [
                          Expanded(
                            child: TextFormField(
                              controller: _examEeCtrls[periodKey],
                              keyboardType: TextInputType.number,
                              style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700),
                              decoration: adminInputDecoration(fr ? 'Crédits EE' : 'EE credits'),
                              onChanged: (v) {
                                final parsed = int.tryParse(v.trim());
                                if (parsed == null) return;
                                setState(() => pd.eeCredits = parsed.clamp(0, 9999));
                              },
                            ),
                          ),
                          const SizedBox(width: 8),
                          Expanded(
                            child: TextFormField(
                              controller: _examEoCtrls[periodKey],
                              keyboardType: TextInputType.number,
                              style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700),
                              decoration: adminInputDecoration(fr ? 'Crédits EO' : 'EO credits'),
                              onChanged: (v) {
                                final parsed = int.tryParse(v.trim());
                                if (parsed == null) return;
                                setState(() => pd.eoCredits = parsed.clamp(0, 9999));
                              },
                            ),
                          ),
                        ],
                      ),
                    ],
                    if (xofEst != null && (!isExam || pd.active)) ...[
                      const SizedBox(height: 4),
                      Text(
                        '${fr ? 'Paiement auto Paystack :' : 'Auto Paystack checkout:'} ~${OnlineFmt.money(xofEst, 'XOF', fr)}',
                        style: AppTypography.caption.copyWith(color: const Color(0xFF0E7490), fontWeight: FontWeight.w600),
                      ),
                    ],
                  ],
                ),
              );
            }),
          ],
        ],
      ),
    );
  }
}

class _FreePlanAdminCard extends StatelessWidget {
  final String currency;
  final bool fr;
  const _FreePlanAdminCard({required this.currency, required this.fr});

  @override
  Widget build(BuildContext context) {
    final bullets = fr
        ? ['Leçons d’ouverture A1–C2 (Module 1)', 'Test de niveau CECRL adaptatif', 'Aperçu des ateliers d’écoute', 'Suivi de progression enregistré']
        : ['Starter lessons across A1–C2 (Module 1)', 'Adaptive CEFR level placement test', 'Sample practice & listening labs', 'Progress tracking synced to account'];
    return Container(
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(
        color: AppColors.surfaceSoft,
        borderRadius: BorderRadius.circular(14),
        border: Border.all(color: AppColors.border),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Wrap(
            spacing: 6,
            runSpacing: 4,
            children: [
              Text(fr ? 'Gratuit' : 'Free', style: AppTypography.titleSmall.copyWith(fontWeight: FontWeight.w800, color: AppColors.ink)),
              FitPill(fr ? 'Toujours gratuit' : 'Always Free', color: AppColors.good),
            ],
          ),
          const SizedBox(height: 4),
          Text(
            fr ? 'Niveau découverte pour visiteurs et comptes gratuits.' : 'Starter tier for visitors & signed-in free accounts.',
            style: AppTypography.caption.copyWith(color: AppColors.textMuted),
          ),
          const SizedBox(height: 10),
          Text(
            '${OnlineFmt.money(0, currency, fr)} / ${fr ? 'mois' : 'month'}',
            style: AppTypography.titleLarge.copyWith(fontWeight: FontWeight.w800, color: AppColors.ink),
          ),
          const SizedBox(height: 10),
          for (final b in bullets)
            Padding(
              padding: const EdgeInsets.only(bottom: 5),
              child: Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  const Padding(
                    padding: EdgeInsets.only(top: 2),
                    child: Icon(Icons.check, size: 15, color: AppColors.good),
                  ),
                  const SizedBox(width: 6),
                  Expanded(child: Text(b, style: AppTypography.caption.copyWith(color: AppColors.text))),
                ],
              ),
            ),
        ],
      ),
    );
  }
}

class _PaymentCard extends StatelessWidget {
  final PaymentRow payment;
  final bool fr;
  final VoidCallback onRecheck;

  /// Fetches our PDF invoice (null while another one is being fetched).
  final VoidCallback? onInvoice;
  final bool invoiceBusy;

  const _PaymentCard({required this.payment, required this.fr, required this.onRecheck, required this.onInvoice, this.invoiceBusy = false});

  @override
  Widget build(BuildContext context) {
    final p = payment;
    final converted = p.displayCurrency != p.currency;
    final statusColor = OnlineFmt.paymentStatusColor(p.status);

    return Container(
      margin: const EdgeInsets.only(bottom: 10),
      padding: const EdgeInsets.all(13),
      decoration: BoxDecoration(
        color: AppColors.pureWhite,
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: AppColors.border),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Row(
            children: [
              InitialsAvatar(p.learnerName, size: 36, color: const Color(0xFF4F46E5)),
              const SizedBox(width: 10),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(p.learnerName, style: AppTypography.bodyMedium.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink), maxLines: 1, overflow: TextOverflow.ellipsis),
                    Text(p.email, style: AppTypography.caption.copyWith(color: AppColors.textMuted), maxLines: 1, overflow: TextOverflow.ellipsis),
                  ],
                ),
              ),
              const SizedBox(width: 8),
              FitPill(OnlineFmt.paymentStatusLabel(p.status, fr), color: statusColor),
            ],
          ),
          const SizedBox(height: 10),
          Row(
            children: [
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(OnlineFmt.money(p.displayAmount, p.displayCurrency, fr), style: AppTypography.titleSmall.copyWith(fontWeight: FontWeight.w800, color: AppColors.ink)),
                    if (converted)
                      Text('${fr ? 'Réglé :' : 'Settled:'} ${OnlineFmt.money(p.amount, p.currency, fr)}', style: AppTypography.caption.copyWith(color: AppColors.textMuted)),
                  ],
                ),
              ),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.end,
                  children: [
                    Text(
                      '${p.offer.isNotEmpty ? p.offer : '—'}${p.renewal ? (fr ? ' · renouvellement' : ' · renewal') : ''}',
                      style: AppTypography.caption.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink),
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                    ),
                    Text(AdminFmt.dateTime(context, p.paidAt ?? p.createdAt), style: AppTypography.caption.copyWith(color: AppColors.textMuted)),
                  ],
                ),
              ),
            ],
          ),
          if (p.invoiceNumber.isNotEmpty || p.statusDetail.isNotEmpty) ...[
            const SizedBox(height: 6),
            Text(
              [if (p.invoiceNumber.isNotEmpty) p.invoiceNumber, if (p.statusDetail.isNotEmpty) p.statusDetail].join(' · '),
              style: AppTypography.caption.copyWith(color: AppColors.textMuted),
            ),
          ],
          if (p.status == 'success' && p.premiumUntil != null) ...[
            const SizedBox(height: 2),
            Text(
              fr ? 'Accès actif jusqu’au ${AdminFmt.day(context, p.premiumUntil)}' : 'Active until ${AdminFmt.day(context, p.premiumUntil)}',
              style: AppTypography.caption.copyWith(color: AppColors.textSubtle),
            ),
          ],
          InkWell(
            onTap: () {
              Clipboard.setData(ClipboardData(text: p.reference));
              adminToast(context, fr ? 'Référence copiée' : 'Reference copied');
            },
            borderRadius: BorderRadius.circular(8),
            child: ConstrainedBox(
              constraints: const BoxConstraints(minHeight: 44),
              child: Row(
                children: [
                  const Icon(Icons.copy_outlined, size: 14, color: AppColors.textMuted),
                  const SizedBox(width: 5),
                  Expanded(
                    child: Text(
                      p.reference,
                      style: AppTypography.caption.copyWith(color: AppColors.textMuted, fontFamily: 'monospace'),
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                    ),
                  ),
                ],
              ),
            ),
          ),
          if (p.status == 'success')
            Align(
              alignment: Alignment.centerLeft,
              child: AdminButton(
                // Our receipt for a payment Polar took (Polar issues the tax invoice), our invoice otherwise.
                p.isPolar ? (fr ? 'Reçu PDF' : 'Receipt PDF') : (fr ? 'Facture PDF' : 'Invoice PDF'),
                key: Key('payment-invoice-${p.id}'),
                icon: Icons.download_outlined,
                primary: false,
                busy: invoiceBusy,
                onPressed: onInvoice,
              ),
            )
          else if (p.status == 'initialized' || p.status == 'review')
            Align(
              alignment: Alignment.centerLeft,
              child: AdminButton(
                fr ? 'Demander à ${OnlineFmt.companyName(p.provider)}' : 'Ask ${OnlineFmt.companyName(p.provider)}',
                icon: Icons.sync,
                primary: false,
                onPressed: onRecheck,
              ),
            ),
        ],
      ),
    );
  }
}

/// One payment company on the "Payment company" card.
class _CompanyChoice extends StatelessWidget {
  final String name;
  final bool current;
  final bool busy;
  final List<String> points;
  final String statusLine;
  /// null: the server did not say.
  final bool? ready;
  final List<String> missing;
  final bool fr;
  final VoidCallback onUse;

  const _CompanyChoice({
    super.key,
    required this.name,
    required this.current,
    required this.busy,
    required this.points,
    required this.statusLine,
    required this.ready,
    required this.missing,
    required this.fr,
    required this.onUse,
  });

  @override
  Widget build(BuildContext context) {
    final statusColor = ready == null ? AppColors.textMuted : (ready! ? AppColors.good : AppColors.warn);
    return Container(
      padding: const EdgeInsets.fromLTRB(12, 8, 12, 12),
      decoration: BoxDecoration(
        color: current ? AppColors.adminAccentBg : AppColors.pureWhite,
        borderRadius: BorderRadius.circular(10),
        border: Border.all(color: current ? AppColors.adminAccent : AppColors.border, width: current ? 1.4 : 1),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          ConstrainedBox(
            constraints: const BoxConstraints(minHeight: 44),
            child: Row(
              children: [
                Expanded(
                  child: Text(name, style: AppTypography.titleSmall.copyWith(fontWeight: FontWeight.w800, color: AppColors.ink)),
                ),
                if (current)
                  FitPill(fr ? 'En service' : 'In use', color: AppColors.adminAccent, icon: Icons.check, solid: true)
                else
                  AdminButton(fr ? 'Utiliser $name' : 'Use $name', primary: false, busy: busy, onPressed: onUse),
              ],
            ),
          ),
          const SizedBox(height: 4),
          for (final p in points)
            Padding(
              padding: const EdgeInsets.only(bottom: 4),
              child: Text(p, style: AppTypography.caption.copyWith(color: AppColors.text, height: 1.4)),
            ),
          const SizedBox(height: 4),
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Padding(
                padding: const EdgeInsets.only(top: 1),
                child: Icon(ready == false ? Icons.error_outline : Icons.check_circle_outline, size: 15, color: statusColor),
              ),
              const SizedBox(width: 6),
              Expanded(
                child: Text(statusLine, style: AppTypography.caption.copyWith(color: statusColor, fontWeight: FontWeight.w700, height: 1.35)),
              ),
            ],
          ),
          for (final m in missing) Padding(padding: const EdgeInsets.only(left: 21, top: 4), child: _BulletLine(m, dense: true)),
        ],
      ),
    );
  }
}

/// One line of a short list in a dialog or a card.
class _BulletLine extends StatelessWidget {
  final String text;
  final bool dense;
  const _BulletLine(this.text, {this.dense = false});

  @override
  Widget build(BuildContext context) {
    final style = (dense ? AppTypography.caption : AppTypography.bodyMedium)
        .copyWith(color: dense ? AppColors.textMuted : AppColors.text, height: 1.4);
    return Padding(
      padding: EdgeInsets.only(bottom: dense ? 0 : 8),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text('•  ', style: style),
          Expanded(child: Text(text, style: style)),
        ],
      ),
    );
  }
}

class _CopyUrlRow extends StatelessWidget {
  final String label;
  final String url;
  final String emptyText;

  const _CopyUrlRow({required this.label, required this.url, required this.emptyText});

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
      decoration: BoxDecoration(
        color: AppColors.surfaceSoft,
        borderRadius: BorderRadius.circular(10),
        border: Border.all(color: AppColors.border),
      ),
      child: Row(
        children: [
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(label, style: AppTypography.caption.copyWith(color: AppColors.textMuted, fontWeight: FontWeight.w700, height: 1.3)),
                const SizedBox(height: 2),
                Text(
                  url.isNotEmpty ? url : emptyText,
                  style: AppTypography.caption.copyWith(color: url.isNotEmpty ? AppColors.ink : AppColors.textSubtle, fontFamily: url.isNotEmpty ? 'monospace' : null),
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                ),
              ],
            ),
          ),
          if (url.isNotEmpty)
            IconButton(
              tooltip: fr ? 'Copier' : 'Copy',
              icon: const Icon(Icons.copy_outlined, size: 18),
              onPressed: () {
                Clipboard.setData(ClipboardData(text: url));
                adminToast(context, fr ? 'Adresse copiée' : 'Address copied');
              },
            ),
        ],
      ),
    );
  }
}

class _NoticeBox extends StatelessWidget {
  final Color color;
  final Color bg;
  final Color border;
  final String text;

  const _NoticeBox({required this.color, required this.bg, required this.border, required this.text});

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(color: bg, borderRadius: BorderRadius.circular(10), border: Border.all(color: border)),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Icon(Icons.info_outline, size: 17, color: color),
          const SizedBox(width: 8),
          Expanded(child: Text(text, style: AppTypography.caption.copyWith(color: color, fontWeight: FontWeight.w600, height: 1.4))),
        ],
      ),
    );
  }
}
