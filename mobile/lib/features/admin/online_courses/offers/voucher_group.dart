import 'dart:async';
import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../../core/api/api_client.dart';
import '../../../../core/constants/app_colors.dart';
import '../../../../core/constants/app_typography.dart';
import '../../../../core/localization/translations.dart';
import '../../common/admin_kit.dart';
import 'offers_model.dart';
import 'voucher_panels.dart' show OfferHelp;

/// A voucher for a group of learners, as on the web admin: the administrator
/// describes the group (what the accounts hold, when they signed up, how
/// lately they came) and sees how many learners are in it today. The server
/// finds the people itself when the voucher is created: this form only sends
/// the description (POST /admin/offers/groups/preview counts it).
class VoucherGroupWords {
  VoucherGroupWords._();

  /// What an account can hold, in the order the server keeps.
  static const plans = ['free', 'trial', 'standard', 'exam', 'premium'];
  static const days = [7, 14, 30, 60, 90];

  static String plan(String p, bool fr) => switch (p) {
    'free' => fr ? 'Formule gratuite' : 'Free plan',
    'trial' => fr ? 'Essai gratuit' : 'Free trial',
    'standard' => 'Standard',
    'exam' => fr ? 'Simulateur d’examen' : 'Exam Simulator',
    'premium' => 'Premium',
    _ => p,
  };

  static String learners(int n, bool fr) => OfferWords.count(n, fr ? 'apprenant' : 'learner', fr ? 'apprenants' : 'learners');

  static String _list(List<String> parts, bool fr) =>
      parts.length < 2 ? parts.join() : '${parts.sublist(0, parts.length - 1).join(', ')} ${fr ? 'et' : 'and'} ${parts.last}';

  /// A group in words: "Free plan and Free trial · signed up from 1 Dec 2026 · seen in the last 30 days".
  static String text(BuildContext context, Map<String, dynamic> g, bool fr) {
    final held = g['plans'] is List ? [for (final p in g['plans'] as List) '$p'] : const <String>[];
    final from = J.date(g['signed_from']);
    final to = J.date(g['signed_to']);
    final seen = J.s(g['seen']);
    final n = J.i(g['seen_days']);
    String day(DateTime d) => AdminFmt.day(context, d.toLocal());
    return [
      held.length == plans.length ? (fr ? 'Tous les apprenants' : 'Every learner') : _list([for (final p in plans) if (held.contains(p)) plan(p, fr)], fr),
      if (from != null && to != null)
        fr ? 'inscrits du ${day(from)} au ${day(to)}' : 'signed up ${day(from)} – ${day(to)}'
      else if (from != null)
        fr ? 'inscrits depuis le ${day(from)}' : 'signed up from ${day(from)}'
      else if (to != null)
        fr ? 'inscrits jusqu’au ${day(to)}' : 'signed up until ${day(to)}',
      if (seen == 'active') fr ? 'venus ces $n derniers jours' : 'seen in the last $n days',
      if (seen == 'quiet') fr ? 'pas venus depuis $n jours' : 'not seen for $n days',
    ].join(' · ');
  }
}

/// What the form holds.
class VoucherGroupDraft {
  final Set<String> plans = {'free'};
  DateTime? signedFrom;
  DateTime? signedTo;
  String seen = 'any';
  int days = 30;

  /// What is sent: whole days of the administrator's own clock, from their first second to their last.
  Map<String, dynamic> get body => {
    'plans': [for (final p in VoucherGroupWords.plans) if (plans.contains(p)) p],
    'signed_from': signedFrom == null ? null : DateTime(signedFrom!.year, signedFrom!.month, signedFrom!.day).toUtc().toIso8601String(),
    'signed_to': signedTo == null ? null : DateTime(signedTo!.year, signedTo!.month, signedTo!.day, 23, 59, 59, 999).toUtc().toIso8601String(),
    'seen': seen,
    'seen_days': seen == 'any' ? null : days,
  };

  /// How many people of a counted group get the voucher (the members whose welcome voucher is still
  /// running are left out, unless asked otherwise).
  static int receives(Map<String, dynamic> count) => count['receive'] == null ? J.i(count['total']) : J.i(count['receive']);

  /// What stops the group from being used, or null. [count]: the server's count of the group as it is now.
  String? problem(Map<String, dynamic>? count, bool fr) {
    if (plans.isEmpty) return fr ? 'Choisissez au moins un type de compte pour le groupe.' : 'Choose at least one kind of account for the group.';
    if (signedFrom != null && signedTo != null && signedTo!.isBefore(signedFrom!)) {
      return fr ? 'Le dernier jour d’inscription doit venir après le premier.' : 'The last sign-up day must come after the first.';
    }
    if (count == null) return fr ? 'Le groupe est en train d’être compté. Réessayez dans un instant.' : 'The group is still being counted. Try again in a moment.';
    if (count['over_limit'] == true) {
      return fr
          ? 'Ce groupe compte plus de ${J.i(count['limit'])} personnes. Réduisez-le avec les dates d’inscription ou les visites.'
          : 'This group has more than ${J.i(count['limit'])} people. Make it smaller with the sign-up dates or the visits.';
    }
    if (J.i(count['total']) == 0) return fr ? 'Personne ne fait partie de ce groupe pour l’instant.' : 'Nobody is in this group right now.';
    if (receives(count) == 0) {
      return fr
          ? 'Tous les apprenants de ce groupe ont encore leur bon de bienvenue : personne ne recevrait celui-ci.'
          : 'Everyone in this group still has their welcome voucher, so nobody would receive this one.';
    }
    return null;
  }
}

class VoucherGroupField extends ConsumerStatefulWidget {
  final VoucherGroupDraft draft;

  /// The form changed: the panel draws itself again.
  final VoidCallback onChanged;

  /// The count of the group as it is described now; null while it is being counted, or when it cannot be.
  final ValueChanged<Map<String, dynamic>?> onCount;

  /// Members whose welcome voucher is still running are left out. When it changes, the panel has
  /// already forgotten the old count: the group is counted again.
  final bool skipWelcome;
  const VoucherGroupField({super.key, required this.draft, required this.onChanged, required this.onCount, this.skipWelcome = true});

  @override
  ConsumerState<VoucherGroupField> createState() => _VoucherGroupFieldState();
}

class _VoucherGroupFieldState extends ConsumerState<VoucherGroupField> {
  Map<String, dynamic>? _count;
  bool _busy = false;
  String? _error;
  String _asked = '';
  int _request = 0;
  Timer? _debounce;

  @override
  void initState() {
    super.initState();
    // The group the form opens with is counted too (nothing to tell the panel yet: it holds no count).
    _debounce = Timer(const Duration(milliseconds: 350), _ask);
  }

  @override
  void didUpdateWidget(VoucherGroupField old) {
    super.didUpdateWidget(old);
    if (old.skipWelcome == widget.skipWelcome) return;
    // The rule moved: the old count no longer says who receives the voucher.
    _debounce?.cancel();
    _request++;
    _count = null;
    _error = null;
    _busy = widget.draft.plans.isNotEmpty;
    if (widget.draft.plans.isNotEmpty) _debounce = Timer(const Duration(milliseconds: 350), _ask);
  }

  @override
  void dispose() {
    _debounce?.cancel();
    super.dispose();
  }

  /// What the server is asked: the group, and the rule on welcome vouchers.
  Map<String, dynamic> get _question => {'group': widget.draft.body, 'skip_welcome': widget.skipWelcome};

  /// A choice moved: the count is asked again a moment later.
  void _set(VoidCallback change) {
    change();
    widget.onChanged();
    final key = jsonEncode(_question);
    if (key == _asked && _count != null) return;
    _debounce?.cancel();
    _request++;
    widget.onCount(null);
    setState(() {
      _error = null;
      _busy = widget.draft.plans.isNotEmpty;
      if (widget.draft.plans.isEmpty) _count = null;
    });
    if (widget.draft.plans.isNotEmpty) _debounce = Timer(const Duration(milliseconds: 350), _ask);
  }

  Future<void> _ask() async {
    if (!mounted) return;
    final request = ++_request;
    final question = _question;
    final key = jsonEncode(question);
    setState(() => _busy = true);
    try {
      final res = await ref.read(apiClientProvider).post('/admin/offers/groups/preview', data: question);
      // An older answer never replaces a newer one.
      if (!mounted || request != _request) return;
      final count = J.map(res.data);
      setState(() {
        _count = count;
        _asked = key;
        _busy = false;
        _error = null;
      });
      widget.onCount(count);
    } catch (e) {
      if (!mounted || request != _request) return;
      setState(() {
        _count = null;
        _busy = false;
        _error = OfferWords.code(e) == 'GROUPS_NOT_READY'
            ? (context.isFrench ? 'La mise à jour 059 de la base de données (groupes) n’a pas encore été faite.' : 'The database update for voucher groups (059) has not been run yet.')
            : apiErrorText(context, e);
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final d = widget.draft;
    final count = _count;
    final byPlan = J.map(count?['by_plan']);
    final total = J.i(count?['total']);
    final over = count?['over_limit'] == true;
    final names = count?['names'] is List ? [for (final n in count!['names'] as List) '$n'] : const <String>[];
    // Members whose welcome voucher is still running, and how many people the voucher goes to.
    final held = J.i(count?['welcome']);
    final receive = count == null ? 0 : VoucherGroupDraft.receives(count);
    final today = DateTime.now();
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Padding(
          padding: const EdgeInsets.only(bottom: 2),
          child: Text(fr ? 'Comptes' : 'Accounts on', style: AppTypography.caption.copyWith(color: AppColors.textMuted, fontWeight: FontWeight.w600)),
        ),
        for (final p in VoucherGroupWords.plans)
          CheckboxListTile(
            key: Key('group-plan-$p'),
            dense: true,
            contentPadding: EdgeInsets.zero,
            controlAffinity: ListTileControlAffinity.leading,
            activeColor: AppColors.adminAccent,
            value: d.plans.contains(p),
            title: Text(VoucherGroupWords.plan(p, fr), style: AppTypography.bodySmall.copyWith(color: AppColors.ink)),
            onChanged: (on) => _set(() => on == true ? d.plans.add(p) : d.plans.remove(p)),
          ),
        const SizedBox(height: 10),
        _SignedDay(
          label: fr ? 'Inscrits à partir du' : 'Signed up from',
          value: d.signedFrom,
          emptyText: fr ? 'N’importe quelle date' : 'Any date',
          last: d.signedTo ?? today,
          onChanged: (v) => _set(() => d.signedFrom = v),
        ),
        _SignedDay(
          label: fr ? 'Inscrits jusqu’au' : 'Signed up until',
          value: d.signedTo,
          emptyText: fr ? 'Jusqu’à aujourd’hui' : 'Until today',
          first: d.signedFrom,
          last: today,
          onChanged: (v) => _set(() => d.signedTo = v),
        ),
        Wrap(
          spacing: 2,
          children: [
            for (final n in const [7, 30, 90])
              TextButton(
                onPressed: () => _set(() {
                  d.signedFrom = today.subtract(Duration(days: n));
                  d.signedTo = null;
                }),
                child: Text(fr ? '$n derniers jours' : 'Last $n days'),
              ),
          ],
        ),
        const SizedBox(height: 6),
        AdminSelect<String>(
          label: fr ? 'Visites sur le site' : 'Visits to the website',
          value: d.seen,
          options: [
            FilterOption('any', fr ? 'Tout le monde' : 'Everyone, whenever they last came'),
            FilterOption('active', fr ? 'Actifs : venus ces derniers jours' : 'Active: came in the last days'),
            FilterOption('quiet', fr ? 'Absents : pas venus ces derniers jours' : 'Away: have not come in the last days'),
          ],
          onChanged: (v) => _set(() => d.seen = v ?? 'any'),
        ),
        if (d.seen != 'any')
          AdminSelect<int>(
            label: fr ? 'Nombre de jours' : 'Number of days',
            value: d.days,
            options: [for (final n in VoucherGroupWords.days) FilterOption(n, fr ? '$n jours' : '$n days')],
            onChanged: (v) => _set(() => d.days = v ?? 30),
          ),
        Padding(
          padding: const EdgeInsets.only(top: 4, bottom: 6),
          child: Row(
            children: [
              Expanded(child: Text(fr ? 'Dans ce groupe aujourd’hui' : 'In this group today', style: AppTypography.caption.copyWith(color: AppColors.textMuted, fontWeight: FontWeight.w600))),
              if (_busy && count != null) Text(fr ? 'Mise à jour…' : 'Updating…', style: AppTypography.caption.copyWith(color: AppColors.textMuted)),
            ],
          ),
        ),
        if (_error != null)
          Text(_error!, key: const Key('group-error'), style: AppTypography.bodySmall.copyWith(color: AppColors.bad, fontWeight: FontWeight.w600))
        else if (d.plans.isEmpty)
          Text(fr ? 'Choisissez au moins un type de compte.' : 'Choose at least one kind of account.', style: AppTypography.bodySmall.copyWith(color: AppColors.textMuted))
        else if (count == null)
          const LinearProgressIndicator(minHeight: 2, color: AppColors.adminAccent, backgroundColor: AppColors.borderSoft)
        else ...[
          OfferFact(
            fr ? 'Apprenants' : 'Learners',
            over ? (fr ? 'Plus de ${J.i(count['limit'])}' : 'More than ${J.i(count['limit'])}') : '$total',
            valueColor: total == 0 || over ? AppColors.bad : AppColors.good,
          ),
          if (total > 0)
            for (final p in VoucherGroupWords.plans)
              if (d.plans.contains(p)) OfferFact(VoucherGroupWords.plan(p, fr), '${J.i(byPlan[p])}'),
          if (held > 0)
            OfferHelp(
              widget.skipWelcome
                  ? (fr
                        ? '$held ${held > 1 ? 'ont encore leur bon de bienvenue et sont exclus' : 'a encore son bon de bienvenue et est exclu'} : ${VoucherGroupWords.learners(receive, true)} ${receive > 1 ? 'reçoivent' : 'reçoit'} ce bon.'
                        : '$held of them still ${held == 1 ? 'has' : 'have'} a welcome voucher running and ${held == 1 ? 'is' : 'are'} left out: ${VoucherGroupWords.learners(receive, false)} ${receive == 1 ? 'receives' : 'receive'} this voucher.')
                  : (fr
                        ? '$held ${held > 1 ? 'ont encore leur bon de bienvenue et reçoivent' : 'a encore son bon de bienvenue et reçoit'} celui-ci aussi.'
                        : '$held of them still ${held == 1 ? 'has' : 'have'} a welcome voucher running and ${held == 1 ? 'receives' : 'receive'} this one as well.'),
              key: const Key('group-welcome'),
            ),
          if (names.isNotEmpty)
            OfferHelp('${names.join(', ')}${receive > names.length ? ' ${fr ? 'et' : 'and'} ${OfferWords.count(receive - names.length, fr ? 'autre' : 'other', fr ? 'autres' : 'others')}' : ''}.'),
          if (receive > 0 && J.i(count['emailable']) < receive)
            OfferHelp(fr
                ? '${J.i(count['emailable'])} peuvent recevoir l’e-mail : les autres ont arrêté ces e-mails ou ont une adresse à laquelle on ne peut pas écrire. Ils trouvent quand même le code sur leur page des formules.'
                : '${J.i(count['emailable'])} of them can be emailed: the others stopped these emails or have an address that cannot be written to. They still find the code on their plans page.'),
        ],
      ],
    );
  }
}

/// A day of sign-up chosen with the system picker (in the past), or none.
class _SignedDay extends StatelessWidget {
  final String label;
  final DateTime? value;
  final String emptyText;
  final DateTime? first;
  final DateTime last;
  final ValueChanged<DateTime?> onChanged;
  const _SignedDay({required this.label, required this.value, required this.emptyText, required this.last, required this.onChanged, this.first});

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    return Padding(
      padding: const EdgeInsets.only(bottom: 14),
      child: InkWell(
        borderRadius: BorderRadius.circular(10),
        onTap: () async {
          final from = first ?? DateTime(2015);
          final start = value ?? last;
          final picked = await showDatePicker(
            context: context,
            initialDate: start.isBefore(from) ? from : (start.isAfter(last) ? last : start),
            firstDate: from,
            lastDate: last,
          );
          if (picked != null) onChanged(DateTime(picked.year, picked.month, picked.day));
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
