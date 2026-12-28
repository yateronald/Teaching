import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../../core/api/api_client.dart';
import '../../../../core/constants/app_colors.dart';
import '../../../../core/constants/app_typography.dart';
import '../../../../core/localization/translations.dart';
import '../../common/admin_kit.dart';
import '../online_parts.dart';
import 'occasion_parts.dart';
import 'offer_people.dart';
import 'offers_model.dart';
import 'voucher_group.dart';

/// A plain hint under a form part.
class OfferHelp extends StatelessWidget {
  final String text;
  const OfferHelp(this.text, {super.key});

  @override
  Widget build(BuildContext context) => Padding(
        padding: const EdgeInsets.only(bottom: 12),
        child: Text(text, style: AppTypography.caption.copyWith(color: AppColors.textMuted, height: 1.45)),
      );
}

/// A date chosen with the system picker, or none ("no end date").
class OfferDateField extends StatelessWidget {
  final String label;
  final DateTime? value;
  final String emptyText;
  final ValueChanged<DateTime?> onChanged;
  const OfferDateField({super.key, required this.label, required this.value, required this.emptyText, required this.onChanged});

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    return Padding(
      padding: const EdgeInsets.only(bottom: 14),
      child: InkWell(
        borderRadius: BorderRadius.circular(10),
        onTap: () async {
          final now = DateTime.now();
          final picked = await showDatePicker(
            context: context,
            initialDate: value ?? now.add(const Duration(days: 7)),
            firstDate: now,
            lastDate: now.add(const Duration(days: 730)),
          );
          // The whole day counts: the offer ends at the end of the day chosen.
          if (picked != null) onChanged(DateTime(picked.year, picked.month, picked.day, 23, 59));
        },
        child: InputDecorator(
          decoration: adminInputDecoration(label).copyWith(
            suffixIcon: value == null
                ? const Icon(Icons.event_outlined, color: AppColors.textMuted)
                : IconButton(
                    tooltip: fr ? 'Retirer la date' : 'Remove the date',
                    icon: const Icon(Icons.close, size: 18, color: AppColors.textMuted),
                    onPressed: () => onChanged(null),
                  ),
          ),
          child: Text(value == null ? emptyText : AdminFmt.day(context, value), style: AppTypography.bodyMedium.copyWith(color: value == null ? AppColors.textMuted : AppColors.ink)),
        ),
      ),
    );
  }
}

// ═══ New voucher ═══
class NewVoucherPanel extends ConsumerStatefulWidget {
  final List<Map<String, dynamic>> plans;

  /// The occasions of the email (null: not available yet).
  final List<Map<String, dynamic>>? occasions;

  /// A voucher can be given to a group of learners (false until the database update 059 has been run).
  final bool groups;

  /// How many learners have a welcome voucher still running (they are left out unless asked otherwise).
  final int welcomeRunning;
  const NewVoucherPanel({super.key, required this.plans, this.occasions, this.groups = false, this.welcomeRunning = 0});

  @override
  ConsumerState<NewVoucherPanel> createState() => _NewVoucherPanelState();
}

class _NewVoucherPanelState extends ConsumerState<NewVoucherPanel> {
  final _name = TextEditingController();
  final _message = TextEditingController();
  late final _occasion = OccasionChoice(widget.occasions);
  final _value = TextEditingController(text: '20');
  final _code = TextEditingController();
  final _maxUses = TextEditingController();
  final _perPerson = TextEditingController(text: '1');
  String _type = 'percent';
  bool _somePlans = false;
  final Set<String> _plans = {};
  String _audience = 'everyone';
  final List<Map<String, dynamic>> _people = [];
  // A group of learners: its description, and how many the server counts in it now (null while it counts).
  final _group = VoucherGroupDraft();
  Map<String, dynamic>? _groupCount;
  bool _email = true;
  // One offer at a time: people whose welcome voucher is still running are left out.
  bool _skipWelcome = true;
  bool _ownCode = false;
  DateTime? _ends;
  bool _busy = false;
  String? _error;

  @override
  void dispose() {
    _occasion.dispose();
    for (final c in [_name, _message, _value, _code, _maxUses, _perPerson]) {
      c.dispose();
    }
    super.dispose();
  }

  String? _problem(bool fr) {
    final v = num.tryParse(_value.text.replaceAll(',', '.'));
    if (_name.text.trim().isEmpty) return fr ? 'Donnez un nom à l’offre.' : 'Give the offer a name.';
    if (_occasion.greetingMissing) return fr ? 'Écrivez le titre de l’e-mail pour cette occasion.' : 'Write the greeting of the occasion: it is the title of the email.';
    if (_type == 'percent' && (v == null || v < 1 || v > 95)) return fr ? 'Le pourcentage doit être entre 1 et 95.' : 'The percentage must be between 1 and 95.';
    if (_type == 'fixed' && (v == null || v < 1)) return fr ? 'Le montant doit être d’au moins 1 US\$.' : 'The amount must be at least US\$1.';
    if (_somePlans && _plans.isEmpty) return fr ? 'Choisissez au moins une formule.' : 'Choose at least one plan.';
    if (_audience == 'people' && _people.isEmpty) return fr ? 'Choisissez au moins une personne.' : 'Choose at least one person.';
    if (_audience == 'group') {
      final g = _group.problem(_groupCount, fr);
      if (g != null) return g;
    }
    if (_ownCode && !RegExp(r'^[A-Z0-9][A-Z0-9-]{3,23}$').hasMatch(_code.text)) {
      return fr ? 'Un code compte de 4 à 24 lettres, chiffres ou tirets.' : 'A code has 4 to 24 letters, digits or dashes.';
    }
    final max = _maxUses.text.trim();
    if (max.isNotEmpty && (int.tryParse(max) ?? 0) < 1) return fr ? 'Le nombre d’utilisations doit être d’au moins 1.' : 'The number of uses must be at least 1.';
    final per = int.tryParse(_perPerson.text.trim()) ?? 0;
    if (per < 1 || per > 20) return fr ? 'Utilisations par personne : entre 1 et 20.' : 'Uses per person: between 1 and 20.';
    return null;
  }

  Map<String, dynamic> _body() {
    final v = num.tryParse(_value.text.replaceAll(',', '.')) ?? 0;
    return {
      'name': _name.text.trim(),
      'message': _message.text.trim(),
      ..._occasion.body,
      'discount_type': _type,
      if (_type == 'percent') 'percent_off': v.round() else 'amount_off': (v * 100).round(),
      'plan_codes': _somePlans ? _plans.toList() : null,
      'audience': _audience,
      'people': _audience == 'people' ? [for (final p in _people) J.i(p['id'])] : <int>[],
      if (_audience == 'group') 'group': _group.body,
      if (_audience != 'everyone') 'skip_welcome': _skipWelcome,
      'send_email': _email,
      'code': _ownCode ? _code.text : null,
      'ends_at': _ends?.toUtc().toIso8601String(),
      'max_uses': int.tryParse(_maxUses.text.trim()),
      'per_person': int.tryParse(_perPerson.text.trim()) ?? 1,
    };
  }

  Future<void> _create() async {
    final fr = context.isFrench;
    final problem = _problem(fr);
    if (problem != null) {
      setState(() => _error = problem);
      return;
    }
    setState(() => _error = null);
    final v = num.parse(_value.text.replaceAll(',', '.'));
    final what = _type == 'percent' ? (fr ? '-${v.round()} %' : '${v.round()}% off') : (fr ? '-${OfferWords.money(v * 100)}' : '${OfferWords.money(v * 100)} off');
    final inGroup = _audience == 'group' ? _groupCount : null;
    final receive = inGroup == null ? 0 : VoucherGroupDraft.receives(inGroup);
    final held = J.i(inGroup?['welcome']);
    final seen = fr
        ? 'Ils voient aussi l’offre en haut de leurs pages, jusqu’à ce qu’ils l’utilisent ou qu’elle se termine.'
        : 'They also see the offer at the top of their pages, until they use it or it ends.';
    final who = inGroup != null
        ? (receive == J.i(inGroup['total'])
              ? (fr ? 'les ${VoucherGroupWords.learners(receive, true)} de ce groupe' : 'the ${VoucherGroupWords.learners(receive, false)} of this group')
              : (fr ? '${VoucherGroupWords.learners(receive, true)} de ce groupe' : '${VoucherGroupWords.learners(receive, false)} of this group'))
        : _audience == 'people'
        ? OfferWords.count(_people.length, fr ? 'personne choisie' : 'chosen person', fr ? 'personnes choisies' : 'chosen people')
        : (fr ? 'toute personne qui a le code' : 'anyone with the code');
    // What the group is, and who is written to: said before anything is sent.
    String groupLines() {
      final total = receive;
      final mail = J.i(inGroup!['emailable']);
      return [
        fr
            ? 'Groupe : ${VoucherGroupWords.text(context, _group.body, true)}. Ce sont les apprenants qui en font partie maintenant : ceux qui le rejoignent ensuite ne sont pas ajoutés.'
            : 'Group: ${VoucherGroupWords.text(context, _group.body, false)}. It is the learners in it now: someone who joins it later is not added.',
        if (held > 0 && _skipWelcome)
          fr
              ? '$held ${held > 1 ? 'membres ont encore leur bon de bienvenue et sont exclus' : 'membre a encore son bon de bienvenue et est exclu'}.'
              : '$held ${held == 1 ? 'member still has a welcome voucher running and is' : 'members still have a welcome voucher running and are'} left out.',
        if (held > 0 && !_skipWelcome)
          fr
              ? '$held ${held > 1 ? 'membres ont encore leur bon de bienvenue et reçoivent' : 'membre a encore son bon de bienvenue et reçoit'} celui-ci aussi.'
              : '$held ${held == 1 ? 'member still has a welcome voucher running and receives' : 'members still have a welcome voucher running and receive'} this one as well.',
        seen,
        if (!_email)
          fr ? 'Personne n’est prévenu par e-mail.' : 'Nobody is emailed.'
        else if (mail == total)
          fr ? 'Chacun reçoit le code par e-mail maintenant.' : 'Each of them receives the code by email now.'
        else
          fr ? '$mail d’entre eux reçoivent le code par e-mail maintenant.' : '$mail of them receive the code by email now.',
        if (_email && mail > 100)
          fr
              ? 'Les e-mails partent l’un après l’autre, en quelques minutes, et comptent dans les e-mails que l’école peut envoyer aujourd’hui.'
              : 'The emails leave one after the other, over a few minutes, and count in the emails the school can send today.',
      ].join('\n');
    }

    final ok = await confirmAdmin(
      context,
      title: fr ? 'Créer ce bon de réduction ?' : 'Create this voucher?',
      message: '$what · ${_somePlans ? OfferWords.plans(_plans.toList(), widget.plans, fr) : OfferWords.plans(null, widget.plans, fr)} · $who.\n'
          '${inGroup != null ? groupLines() : _audience == 'people' ? '${widget.welcomeRunning > 0 && _skipWelcome ? '${fr ? 'Ceux dont le bon de bienvenue est encore valable sont exclus : vous verrez lesquels.' : 'Anyone among them whose welcome voucher is still running is left out: you are told who.'}\n' : ''}$seen\n${_email ? (fr ? 'Chacun reçoit le code par e-mail maintenant.' : 'Each of them receives the code by email now.') : (fr ? 'Personne n’est prévenu par e-mail.' : 'Nobody is emailed.')}' : (fr ? 'Personne n’est prévenu : partagez le code vous-même.' : 'Nobody is emailed: share the code yourself.')}',
      confirmLabel: fr ? 'Créer' : 'Create voucher',
      danger: false,
    );
    if (!ok || !mounted) return;
    setState(() => _busy = true);
    try {
      final res = await ref.read(apiClientProvider).post('/admin/offers/vouchers', data: _body());
      if (!mounted) return;
      Navigator.of(context).pop(J.map(res.data));
    } catch (e) {
      if (!mounted) return;
      setState(() {
        _busy = false;
        _error = OfferWords.welcomeOnly(e, fr, group: _audience == 'group') ?? apiErrorText(context, e);
      });
    }
  }

  /// The rule on welcome vouchers, shown only while some learner has one running.
  Widget _welcomeSwitch(bool fr, {required bool group}) => SwitchListTile(
    key: const Key('skip-welcome'),
    contentPadding: EdgeInsets.zero,
    activeThumbColor: AppColors.adminAccent,
    value: _skipWelcome,
    title: Text(
      group
          ? (fr ? 'Exclure les apprenants dont le bon de bienvenue est encore valable' : 'Leave out learners whose welcome voucher is still running')
          : (fr ? 'Exclure les personnes dont le bon de bienvenue est encore valable' : 'Leave out people whose welcome voucher is still running'),
      style: AppTypography.bodySmall.copyWith(color: AppColors.ink),
    ),
    onChanged: (v) => setState(() {
      _skipWelcome = v;
      // The group is counted again with the new rule.
      if (group) _groupCount = null;
    }),
  );

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final sellable = OfferWords.sellable(widget.plans);
    return AdminPanel(
      title: fr ? 'Nouveau bon de réduction' : 'New voucher',
      subtitle: fr ? 'Un code qui baisse le prix d’un paiement. Le serveur calcule le prix.' : 'A code that lowers the price of one payment. The server works the price out.',
      actions: [
        AdminButton(fr ? 'Annuler' : 'Cancel', primary: false, onPressed: () => Navigator.of(context).maybePop()),
        AdminButton(fr ? 'Créer' : 'Create voucher', busy: _busy, onPressed: _create),
      ],
      problem: _error == null ? null : Text(_error!, key: const Key('voucher-error'), style: AppTypography.bodySmall.copyWith(color: AppColors.bad, fontWeight: FontWeight.w600)),
      children: [
        PanelSection(fr ? 'L’offre' : 'The offer'),
        OccasionField(
          choice: _occasion,
          onChanged: () => setState(() => _occasion.suggest(_name, 'offer')),
          note: _audience != 'everyone'
              ? null
              : (fr
                  ? 'L’occasion sert à l’e-mail. Un code pour tous n’est pas envoyé : sous « Qui peut l’utiliser », choisissez les personnes ou le groupe à prévenir.'
                  : 'The occasion is for the email. A code for anyone is not emailed: under “Who can use it”, choose the people or the group to send it to.'),
        ),
        AdminField(key: const Key('voucher-name'), label: fr ? 'Nom (vu par les apprenants)' : 'Name (people see it)', controller: _name, hint: fr ? 'Offre de fin d’année' : 'End of year offer'),
        AdminField(label: fr ? 'Message (facultatif)' : 'Message (optional)', controller: _message, maxLines: 3),
        PanelSection(fr ? 'Réduction' : 'Discount'),
        AdminSelect<String>(
          label: fr ? 'Type' : 'Type',
          value: _type,
          options: [FilterOption('percent', fr ? 'Pourcentage' : 'Percentage'), FilterOption('fixed', fr ? 'Montant en US\$' : 'Amount in US\$')],
          onChanged: (v) => setState(() => _type = v ?? 'percent'),
        ),
        AdminField(
          key: const Key('voucher-value'),
          label: _type == 'percent' ? (fr ? 'Pourcentage (1 à 95)' : 'Percentage (1 to 95)') : (fr ? 'Montant (US\$)' : 'Amount (US\$)'),
          controller: _value,
          keyboardType: const TextInputType.numberWithOptions(decimal: true),
        ),
        PanelSection(fr ? 'Formules' : 'Plans'),
        AdminSelect<bool>(
          label: fr ? 'S’applique à' : 'Applies to',
          value: _somePlans,
          options: [FilterOption(false, fr ? 'Toutes les formules à paiement unique' : 'Every one-time plan'), FilterOption(true, fr ? 'Formules choisies' : 'Chosen plans only')],
          onChanged: (v) => setState(() => _somePlans = v ?? false),
        ),
        if (_somePlans)
          for (final p in sellable)
            CheckboxListTile(
              dense: true,
              contentPadding: EdgeInsets.zero,
              controlAffinity: ListTileControlAffinity.leading,
              activeColor: AppColors.adminAccent,
              value: _plans.contains(J.s(p['code'])),
              title: Text(OfferWords.planName(p, fr), style: AppTypography.bodySmall.copyWith(color: AppColors.ink)),
              subtitle: Text(OfferWords.money(J.n(p['amount'])), style: AppTypography.caption.copyWith(color: AppColors.textMuted)),
              onChanged: (on) => setState(() => on == true ? _plans.add(J.s(p['code'])) : _plans.remove(J.s(p['code']))),
            ),
        OfferHelp(fr
            ? 'Les formules renouvelées automatiquement gardent leur prix. Un prix ne descend jamais sous 1 US\$.'
            : 'Plans that renew automatically keep their price. A price never goes under US\$1.'),
        PanelSection(fr ? 'Qui peut l’utiliser' : 'Who can use it'),
        AdminSelect<String>(
          label: fr ? 'Pour' : 'For',
          value: _audience,
          options: [
            FilterOption('everyone', fr ? 'Toute personne qui a le code' : 'Anyone who has the code'),
            FilterOption('people', fr ? 'Personnes choisies seulement' : 'Chosen people only'),
            if (widget.groups) FilterOption('group', fr ? 'Un groupe d’apprenants' : 'A group of learners'),
          ],
          onChanged: (v) => setState(() => _audience = v ?? 'everyone'),
        ),
        if (_audience == 'group') ...[
          VoucherGroupField(
            draft: _group,
            onChanged: () => setState(() {}),
            onCount: (c) => setState(() => _groupCount = c),
            skipWelcome: _skipWelcome,
          ),
          if (widget.welcomeRunning > 0) _welcomeSwitch(fr, group: true),
          SwitchListTile(
            contentPadding: EdgeInsets.zero,
            activeThumbColor: AppColors.adminAccent,
            value: _email,
            title: Text(fr ? 'Leur envoyer le code par e-mail maintenant' : 'Email the code to them now', style: AppTypography.bodySmall.copyWith(color: AppColors.ink)),
            onChanged: (v) => setState(() => _email = v),
          ),
          if (_email) EmailPreviewLink(choice: _occasion, body: () => {..._body(), 'kind': 'voucher'}),
          OfferHelp(fr
              ? 'Apprenants du site seulement : les élèves de l’école se choisissent par leur nom, et les comptes d’entreprise sont gérés par leur entreprise. Le groupe, ce sont les apprenants qui en font partie à la création du bon ; vous pouvez ensuite ajouter ou retirer des personnes. Seuls ces comptes peuvent utiliser le code, une fois connectés.'
              : 'Website learners only: school students are chosen by name, and company accounts are managed by their company. The group is the learners in it when the voucher is created; you can add or remove people afterwards. Only these accounts can use the code, signed in.'),
        ],
        if (_audience == 'people') ...[
          OfferPeoplePicker(
            chosen: {for (final p in _people) J.i(p['id'])},
            onPick: (p) => setState(() => _people.add(p)),
            welcomeNote: true,
          ),
          for (final p in _people)
            OfferPersonLine(
              name: J.s(p['name']),
              line: '${J.s(p['email'])}${offerWelcomeNote(context, p)}',
              trailing: IconButton(
                tooltip: fr ? 'Retirer' : 'Remove',
                icon: const Icon(Icons.close, size: 18, color: AppColors.textMuted),
                onPressed: () => setState(() => _people.remove(p)),
              ),
            ),
          if (widget.welcomeRunning > 0) _welcomeSwitch(fr, group: false),
          SwitchListTile(
            contentPadding: EdgeInsets.zero,
            activeThumbColor: AppColors.adminAccent,
            value: _email,
            title: Text(fr ? 'Leur envoyer le code par e-mail maintenant' : 'Email the code to them now', style: AppTypography.bodySmall.copyWith(color: AppColors.ink)),
            onChanged: (v) => setState(() => _email = v),
          ),
          if (_email) EmailPreviewLink(choice: _occasion, body: () => {..._body(), 'kind': 'voucher'}),
          OfferHelp(fr
              ? 'Seuls ces comptes peuvent utiliser le code, une fois connectés. Avec Polar, la réduction n’a pas de code sur Polar : notre serveur l’ajoute aux paiements de ces personnes seulement.'
              : 'Only these accounts can use the code, signed in. With Polar, the discount has no code on Polar: our server adds it to the payments of these people only.'),
        ],
        PanelSection(fr ? 'Code' : 'Code'),
        AdminSelect<bool>(
          label: fr ? 'Le code' : 'The code',
          value: _ownCode,
          options: [FilterOption(false, fr ? 'Le créer pour moi' : 'Make a code for me'), FilterOption(true, fr ? 'Le choisir' : 'Choose the code')],
          onChanged: (v) => setState(() => _ownCode = v ?? false),
        ),
        if (_ownCode)
          Padding(
            padding: const EdgeInsets.only(bottom: 14),
            child: TextField(
              controller: _code,
              maxLength: 24,
              textCapitalization: TextCapitalization.characters,
              inputFormatters: [TextInputFormatter.withFunction((old, v) => v.copyWith(text: cleanOfferCode(v.text)))],
              style: AppTypography.bodyMedium.merge(offerCodeStyle),
              decoration: adminInputDecoration(fr ? 'Code' : 'Code', hint: 'NEWYEAR25'),
            ),
          )
        else
          OfferHelp(fr ? '8 lettres et chiffres au hasard, difficiles à deviner (par exemple K7QP-M2XD).' : '8 random letters and digits, hard to guess (for example K7QP-M2XD).'),
        PanelSection(fr ? 'Dates et limites' : 'Dates and limits'),
        OfferDateField(label: fr ? 'Fin' : 'Ends', value: _ends, emptyText: fr ? 'Sans date de fin' : 'No end date', onChanged: (d) => setState(() => _ends = d)),
        AdminField(label: fr ? 'Utilisations en tout (facultatif)' : 'Uses in all (optional)', controller: _maxUses, keyboardType: TextInputType.number, hint: fr ? 'Sans limite' : 'No limit'),
        AdminField(label: fr ? 'Utilisations par personne' : 'Uses per person', controller: _perPerson, keyboardType: TextInputType.number),
      ],
    );
  }
}

// ═══ One voucher ═══
class VoucherPanel extends ConsumerStatefulWidget {
  final int id;
  final List<Map<String, dynamic>> plans;
  final List<Map<String, dynamic>>? occasions;

  /// How many learners have a welcome voucher still running (they are left out unless asked otherwise).
  final int welcomeRunning;
  const VoucherPanel({super.key, required this.id, required this.plans, this.occasions, this.welcomeRunning = 0});

  @override
  ConsumerState<VoucherPanel> createState() => _VoucherPanelState();
}

class _VoucherPanelState extends ConsumerState<VoucherPanel> {
  Map<String, dynamic>? _v;
  String? _error;
  bool _busy = false;
  bool _editing = false;
  final List<Map<String, dynamic>> _adding = [];
  // People added afterwards follow the same rule: not while their welcome voucher is running.
  bool _skipWelcome = true;

  @override
  void initState() {
    super.initState();
    _load();
  }

  Future<void> _load() async {
    try {
      final res = await ref.read(apiClientProvider).get('/admin/offers/vouchers/${widget.id}');
      if (!mounted) return;
      setState(() {
        _v = J.map(res.data);
        _error = null;
      });
    } catch (e) {
      if (!mounted) return;
      setState(() => _error = apiErrorText(context, e));
    }
  }

  Future<void> _act(Future<dynamic> Function(ApiClient api) call, String done) async {
    setState(() => _busy = true);
    try {
      final res = await call(ref.read(apiClientProvider));
      if (!mounted) return;
      final data = J.map(res?.data);
      setState(() {
        if (data['code'] != null && data['id'] != null) _v = data;
        _busy = false;
      });
      adminToast(context, done);
    } catch (e) {
      if (!mounted) return;
      setState(() => _busy = false);
      adminToast(context, apiErrorText(context, e), error: true);
    }
  }

  /// People added afterwards: the same rule as at the creation, and who was left out is said.
  Future<void> _addPeople() async {
    final fr = context.isFrench;
    final ids = [for (final p in _adding) J.i(p['id'])];
    setState(() => _busy = true);
    try {
      final res = await ref.read(apiClientProvider).post('/admin/offers/vouchers/${widget.id}/people', data: {'people': ids, 'send_email': true, 'skip_welcome': _skipWelcome});
      if (!mounted) return;
      final data = J.map(res.data);
      final left = OfferWords.leftOut(data['left_out'], fr);
      setState(() {
        if (data['code'] != null && data['id'] != null) _v = data;
        _busy = false;
        _adding.clear();
      });
      adminToast(context, '${fr ? 'Ajouté(s) et prévenu(s)' : 'Added and emailed'}${left.isEmpty ? '' : ' · $left'}');
    } catch (e) {
      if (!mounted) return;
      setState(() => _busy = false);
      adminToast(context, OfferWords.welcomeOnly(e, fr, group: false) ?? apiErrorText(context, e), error: true);
    }
  }

  Future<void> _patch(Map<String, dynamic> body, String done) =>
      _act((api) => api.patch('/admin/offers/vouchers/${widget.id}', data: body), done);

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final v = _v;
    if (v == null) {
      return AdminPanel(
        title: fr ? 'Bon de réduction' : 'Voucher',
        children: [_error == null ? const AdminLoading() : AdminError(message: _error!, onRetry: _load)],
      );
    }
    final state = J.s(v['state']);
    final ended = state == 'ended';
    final forPeople = J.s(v['audience']) == 'people';
    final people = J.list(v['recipients']);
    final uses = J.list(v['uses']);
    final polar = v['polar'] is Map ? J.map(v['polar']) : null;
    // The people of a group who stopped these emails are not waited for.
    final emailedAll = J.i(v['emailed']) + J.i(v['no_email']) >= J.i(v['people']);

    return AdminPanel(
      title: J.s(v['code']),
      subtitle: J.s(v['name']),
      actions: [
        if (!ended)
          J.s(v['status']) == 'paused'
              ? AdminButton(fr ? 'Reprendre' : 'Resume', icon: Icons.play_arrow_outlined, primary: false, busy: _busy, onPressed: () => _patch({'status': 'active'}, fr ? 'Bon de nouveau actif' : 'Voucher active again'))
              : AdminButton(fr ? 'Mettre en pause' : 'Pause', icon: Icons.pause_outlined, primary: false, busy: _busy, onPressed: () => _patch({'status': 'paused'}, fr ? 'Bon mis en pause' : 'Voucher paused')),
        if (!ended)
          AdminButton(
            fr ? 'Terminer' : 'End',
            icon: Icons.block_outlined,
            danger: true,
            primary: false,
            onPressed: _busy
                ? null
                : () async {
                    final ok = await confirmAdmin(
                      context,
                      title: fr ? 'Terminer ${J.s(v['code'])} ?' : 'End ${J.s(v['code'])}?',
                      message: fr
                          ? 'Personne ne pourra plus utiliser ce code, et sa réduction se termine aussi sur Polar. Les paiements déjà faits gardent leur prix. C’est définitif.'
                          : 'Nobody can use the code any more, and its discount ends on Polar too. Payments already made keep their price. This cannot be undone.',
                      confirmLabel: fr ? 'Terminer' : 'End the voucher',
                    );
                    if (ok && mounted) await _patch({'status': 'ended'}, fr ? 'Bon terminé' : 'Voucher ended');
                  },
          ),
      ],
      children: [
        const SizedBox(height: 8),
        StateDot(OfferWords.state(state, fr), color: OfferWords.stateColor(state)),
        Wrap(
          spacing: 4,
          children: [
            TextButton.icon(
              onPressed: () async {
                await Clipboard.setData(ClipboardData(text: J.s(v['code'])));
                if (context.mounted) adminToast(context, fr ? 'Code copié' : 'Code copied');
              },
              icon: const Icon(Icons.copy_outlined, size: 16),
              label: Text(fr ? 'Copier le code' : 'Copy the code'),
            ),
            if (!ended)
              TextButton.icon(
                onPressed: () => setState(() => _editing = !_editing),
                icon: Icon(_editing ? Icons.close : Icons.edit_outlined, size: 16),
                label: Text(_editing ? (fr ? 'Fermer la modification' : 'Close editing') : (fr ? 'Modifier' : 'Edit')),
              ),
          ],
        ),
        if (_editing) _VoucherEdit(v: v, plans: widget.plans, occasions: forPeople ? widget.occasions : null, busy: _busy, onSave: (body) async {
          await _patch(body, fr ? 'Modifications enregistrées' : 'Changes saved');
          if (mounted) setState(() => _editing = false);
        }),
        PanelSection(fr ? 'Offre' : 'Offer'),
        OfferFact(fr ? 'Réduction' : 'Discount', OfferWords.discount(v, fr)),
        if (v['group'] is Map)
          OfferFact(
            fr ? 'Groupe' : 'Group',
            '${VoucherGroupWords.text(context, J.map(v['group']), fr)}'
                '${J.i(J.map(v['group'])['people']) > 0 ? ' · ${VoucherGroupWords.learners(J.i(J.map(v['group'])['people']), fr)} ${fr ? 'à sa création' : 'when it was made'}' : ''}'
                '${J.i(J.map(v['group'])['left_out']) > 0 ? ' · ${fr ? OfferWords.count(J.i(J.map(v['group'])['left_out']), 'membre exclu', 'membres exclus') : '${OfferWords.count(J.i(J.map(v['group'])['left_out']), 'member', 'members')} left out'} (${fr ? 'bon de bienvenue encore valable' : 'welcome voucher still running'})' : ''}',
          ),
        if (OccasionWords.of(v, widget.occasions, fr).isNotEmpty) OfferFact('Occasion', OccasionWords.of(v, widget.occasions, fr)),
        OfferFact(fr ? 'Formules' : 'Plans', OfferWords.plans(v['plan_codes'], widget.plans, fr)),
        OfferFact(fr ? 'Pour' : 'For', forPeople ? OfferWords.count(J.i(v['people']), fr ? 'personne choisie' : 'chosen person', fr ? 'personnes choisies' : 'chosen people') : (fr ? 'Toute personne qui a le code' : 'Anyone with the code')),
        OfferFact(fr ? 'Début' : 'Starts', AdminFmt.day(context, J.date(v['starts_at']))),
        OfferFact(fr ? 'Fin' : 'Ends', v['ends_at'] == null ? (fr ? 'Sans date de fin' : 'No end date') : AdminFmt.day(context, J.date(v['ends_at']))),
        OfferFact(fr ? 'Payés avec ce code' : 'Paid with this code', v['max_uses'] == null ? '${J.i(v['used'])}' : '${J.i(v['used'])} / ${J.i(v['max_uses'])}'),
        OfferFact(fr ? 'Par personne' : 'Per person', '${J.i(v['per_person'])}'),
        OfferFact(fr ? 'Réduction accordée' : 'Discount given', OfferWords.money(J.n(v['discount_total']))),
        if (J.i(v['over_limit']) > 0)
          OfferHelp(fr
              ? '${J.i(v['over_limit'])} paiement(s) confirmé(s) au-delà de la limite : deux pages de paiement ouvertes en même temps ont été payées.'
              : '${J.i(v['over_limit'])} payment(s) confirmed over the limit: two payment pages left open at once were both paid.'),
        if (J.s(v['message']).isNotEmpty) ...[
          PanelSection(fr ? 'Message' : 'Message'),
          Text(J.s(v['message']), style: AppTypography.bodySmall.copyWith(color: AppColors.text, height: 1.45)),
        ],
        if (polar != null) ...[
          PanelSection(fr ? 'Sur Polar' : 'On Polar'),
          StateDot(
            switch (J.s(polar['state'])) {
              'ready' => fr ? 'Réduction prête' : 'Discount ready',
              'error' => fr ? 'Pas à jour' : 'Not up to date',
              _ => fr ? 'Créée au premier paiement' : 'Made at the first payment',
            },
            color: switch (J.s(polar['state'])) { 'ready' => AppColors.good, 'error' => AppColors.bad, _ => AppColors.frenchBlueLight },
          ),
          const SizedBox(height: 6),
          OfferHelp(J.s(polar['state']) == 'error'
              ? J.s(polar['error'])
              : (fr
                  ? 'La réduction n’a pas de code sur Polar : personne ne peut la saisir là-bas. Notre serveur l’ajoute aux paiements ouverts avec ce bon, pour les comptes autorisés.'
                  : 'The discount has no code on Polar: nobody can type it there. Our server adds it to the payments it opens with this voucher, for the accounts allowed to use it.')),
        ],
        if (forPeople) ...[
          PanelSection(
            fr ? 'Personnes (${people.length})' : 'People (${people.length})',
            trailing: ended
                ? null
                : AdminLink(
                    emailedAll ? (fr ? 'Renvoyer à tous' : 'Email everyone again') : (fr ? 'Prévenir les autres' : 'Email the others'),
                    onTap: () => _act(
                      (api) => api.post('/admin/offers/vouchers/${widget.id}/email', data: {'resend': emailedAll}),
                      fr ? 'L’e-mail part' : 'The email is going out',
                    ),
                  ),
          ),
          if (!ended) ...[
            OfferPeoplePicker(chosen: {for (final p in [...people, ..._adding]) J.i(p['id'])}, onPick: (p) => setState(() => _adding.add(p)), welcomeNote: true),
            for (final p in _adding)
              OfferPersonLine(
                name: J.s(p['name']),
                line: '${J.s(p['email'])}${offerWelcomeNote(context, p)}',
                trailing: IconButton(icon: const Icon(Icons.close, size: 18, color: AppColors.textMuted), onPressed: () => setState(() => _adding.remove(p))),
              ),
            if (_adding.isNotEmpty && widget.welcomeRunning > 0)
              SwitchListTile(
                key: const Key('skip-welcome-add'),
                contentPadding: EdgeInsets.zero,
                activeThumbColor: AppColors.adminAccent,
                value: _skipWelcome,
                title: Text(
                  fr ? 'Exclure les personnes dont le bon de bienvenue est encore valable' : 'Leave out people whose welcome voucher is still running',
                  style: AppTypography.bodySmall.copyWith(color: AppColors.ink),
                ),
                onChanged: (v) => setState(() => _skipWelcome = v),
              ),
            if (_adding.isNotEmpty)
              Padding(
                padding: const EdgeInsets.only(top: 4, bottom: 8),
                child: AdminButton(
                  fr ? 'Ajouter et prévenir (${_adding.length})' : 'Add and email (${_adding.length})',
                  icon: Icons.person_add_alt_outlined,
                  busy: _busy,
                  onPressed: _addPeople,
                ),
              ),
          ],
          for (final p in people)
            OfferPersonLine(
              name: J.s(p['name']),
              line: J.i(p['used']) > 0
                  ? (fr ? 'Utilisé ${J.i(p['used'])} fois' : 'Used ${J.i(p['used'])}×')
                  : p['emailed_at'] != null
                      ? (fr ? 'Prévenu le ${AdminFmt.day(context, J.date(p['emailed_at']))}' : 'Emailed ${AdminFmt.day(context, J.date(p['emailed_at']))}')
                      : p['no_email'] == true
                      ? (fr ? 'Ne reçoit pas d’e-mail' : 'Gets no email')
                      : (fr ? 'Pas encore prévenu' : 'Not emailed yet'),
              trailing: ended
                  ? null
                  : IconButton(
                      tooltip: fr ? 'Retirer de la liste' : 'Take off the list',
                      icon: const Icon(Icons.person_remove_outlined, size: 20, color: AppColors.textMuted),
                      onPressed: () async {
                        final ok = await confirmAdmin(
                          context,
                          title: fr ? 'Retirer ${J.s(p['name'])} ?' : 'Remove ${J.s(p['name'])}?',
                          message: fr ? 'Cette personne ne pourra plus utiliser le code.' : 'They can no longer use the code.',
                          confirmLabel: fr ? 'Retirer' : 'Remove',
                        );
                        if (ok && mounted) await _act((api) => api.delete('/admin/offers/vouchers/${widget.id}/people/${J.i(p['id'])}'), fr ? 'Retiré de la liste' : 'Removed from the list');
                      },
                    ),
            ),
        ],
        PanelSection(fr ? 'Paiements (${uses.length})' : 'Payments (${uses.length})'),
        if (uses.isEmpty)
          Text(fr ? 'Aucun paiement avec ce code pour l’instant.' : 'No payment with this code yet.', style: AppTypography.bodySmall.copyWith(color: AppColors.textMuted))
        else
          for (final u in uses)
            OfferPersonLine(
              name: J.s(u['name']),
              muted: J.s(u['status']) == 'released',
              line: '${OfferWords.money(J.n(u['amount_after']))} (${fr ? 'au lieu de' : 'instead of'} ${OfferWords.money(J.n(u['amount_before']))}) · '
                  '${switch (J.s(u['status'])) { 'used' => fr ? 'Payé' : 'Paid', 'reserved' => fr ? 'Paiement ouvert' : 'Payment open', _ => fr ? 'Non payé' : 'Not paid' }}'
                  '${u['over_limit'] == true ? (fr ? ' · au-delà de la limite' : ' · over the limit') : ''} · ${AdminFmt.day(context, J.date(u['used_at'] ?? u['created_at']))}',
            ),
      ],
    );
  }
}

class _VoucherEdit extends StatefulWidget {
  final Map<String, dynamic> v;
  final List<Map<String, dynamic>> plans;

  /// null for a code given to everyone: it is not emailed.
  final List<Map<String, dynamic>>? occasions;
  final bool busy;
  final Future<void> Function(Map<String, dynamic> body) onSave;
  const _VoucherEdit({required this.v, required this.plans, required this.occasions, required this.busy, required this.onSave});

  @override
  State<_VoucherEdit> createState() => _VoucherEditState();
}

class _VoucherEditState extends State<_VoucherEdit> {
  late final _name = TextEditingController(text: J.s(widget.v['name']));
  late final _message = TextEditingController(text: J.s(widget.v['message']));
  late final _occasion = OccasionChoice(widget.occasions, of: widget.v);
  late final _maxUses = TextEditingController(text: widget.v['max_uses'] == null ? '' : '${J.i(widget.v['max_uses'])}');
  late final _perPerson = TextEditingController(text: '${J.i(widget.v['per_person'])}');
  late DateTime? _ends = J.date(widget.v['ends_at']);
  late bool _some = widget.v['plan_codes'] is List && (widget.v['plan_codes'] as List).isNotEmpty;
  late final Set<String> _plans = {if (widget.v['plan_codes'] is List) for (final c in widget.v['plan_codes'] as List) '$c'};
  String? _error;

  @override
  void dispose() {
    _occasion.dispose();
    for (final c in [_name, _message, _maxUses, _perPerson]) {
      c.dispose();
    }
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        PanelSection(fr ? 'Modifier' : 'Edit'),
        OccasionField(
          choice: _occasion,
          onChanged: () => setState(() {}),
          note: fr ? 'Pour les prochains e-mails de ce bon : ceux déjà envoyés ne changent pas.' : 'For the next emails of this voucher: those already sent do not change.',
        ),
        AdminField(label: fr ? 'Nom' : 'Name', controller: _name),
        AdminField(label: fr ? 'Message' : 'Message', controller: _message, maxLines: 3),
        OfferDateField(label: fr ? 'Fin' : 'Ends', value: _ends, emptyText: fr ? 'Sans date de fin' : 'No end date', onChanged: (d) => setState(() => _ends = d)),
        AdminField(label: fr ? 'Utilisations en tout' : 'Uses in all', controller: _maxUses, keyboardType: TextInputType.number, hint: fr ? 'Sans limite' : 'No limit'),
        AdminField(label: fr ? 'Utilisations par personne' : 'Uses per person', controller: _perPerson, keyboardType: TextInputType.number),
        AdminSelect<bool>(
          label: fr ? 'S’applique à' : 'Applies to',
          value: _some,
          options: [FilterOption(false, fr ? 'Toutes les formules à paiement unique' : 'Every one-time plan'), FilterOption(true, fr ? 'Formules choisies' : 'Chosen plans only')],
          onChanged: (v) => setState(() => _some = v ?? false),
        ),
        if (_some)
          for (final p in OfferWords.sellable(widget.plans))
            CheckboxListTile(
              dense: true,
              contentPadding: EdgeInsets.zero,
              controlAffinity: ListTileControlAffinity.leading,
              activeColor: AppColors.adminAccent,
              value: _plans.contains(J.s(p['code'])),
              title: Text(OfferWords.planName(p, fr), style: AppTypography.bodySmall.copyWith(color: AppColors.ink)),
              onChanged: (on) => setState(() => on == true ? _plans.add(J.s(p['code'])) : _plans.remove(J.s(p['code']))),
            ),
        OfferHelp(fr
            ? 'La réduction et le code ne changent pas : les paiements déjà ouverts gardent le prix affiché. Créez plutôt un nouveau bon.'
            : 'The discount and the code cannot change: payments already opened keep the price they were shown. Make a new voucher instead.'),
        if (_error != null) Padding(padding: const EdgeInsets.only(bottom: 8), child: Text(_error!, style: AppTypography.caption.copyWith(color: AppColors.bad, fontWeight: FontWeight.w600))),
        AdminButton(
          fr ? 'Enregistrer' : 'Save changes',
          busy: widget.busy,
          onPressed: () {
            final per = int.tryParse(_perPerson.text.trim()) ?? 0;
            final max = _maxUses.text.trim();
            if (_name.text.trim().isEmpty || per < 1 || per > 20 || (max.isNotEmpty && (int.tryParse(max) ?? 0) < 1) || (_some && _plans.isEmpty) || _occasion.greetingMissing) {
              setState(() => _error = fr ? 'Vérifiez le nom, le titre de l’e-mail, les limites et les formules.' : 'Check the name, the greeting, the limits and the plans.');
              return;
            }
            setState(() => _error = null);
            widget.onSave({
              'name': _name.text.trim(),
              'message': _message.text.trim(),
              ..._occasion.body,
              'ends_at': _ends?.toUtc().toIso8601String(),
              'max_uses': max.isEmpty ? null : int.parse(max),
              'per_person': per,
              'plan_codes': _some ? _plans.toList() : null,
            });
          },
        ),
        const SizedBox(height: 6),
      ],
    );
  }
}
