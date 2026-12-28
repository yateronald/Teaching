import 'package:flutter/material.dart';
import 'package:intl/intl.dart';
import '../../../../core/api/api_client.dart';
import '../../../../core/constants/app_colors.dart';
import '../../../../core/constants/app_typography.dart';
import '../../common/admin_kit.dart';

/// Special offers (Online courses → Special offers), as on the web admin:
/// vouchers that lower the price of one payment, gifts to learners (days of a
/// plan, reading and listening series of the exam), and the welcome voucher of
/// new accounts (welcome_voucher_panel.dart).
/// Server: /api/admin/offers (backend/routes/adminOffers.js). Prices in US
/// dollars, amounts in cents as the server sends them.
class OfferWords {
  OfferWords._();

  /// Why the voucher email is not sent to a person who came in through a group, as the server
  /// names it: the address is on file, the email is held back ("Not emailed: unsubscribed").
  static String noEmail(String why, bool fr) {
    final reason = switch (why) {
      'unsubscribed' => fr ? 'désabonné' : 'unsubscribed',
      'bounced' => fr ? 'adresse en erreur' : 'address bounced',
      'complaint' => fr ? 'nous a signalés comme spam' : 'marked us as spam',
      'blocked' => fr ? 'adresse bloquée' : 'address blocked',
      'stopped' => fr ? 'rappels désactivés' : 'reminders turned off',
      'locked' => fr ? 'compte verrouillé' : 'account locked',
      'unconfirmed' => fr ? 'adresse non confirmée' : 'address not confirmed',
      'address' => fr ? 'adresse invalide' : 'no valid address',
      _ => fr ? 'a arrêté ces e-mails' : 'stopped these emails',
    };
    return fr ? 'Pas d’e-mail : $reason' : 'Not emailed: $reason';
  }

  /// The code the server put on a refusal ('' when none).
  static String code(Object error) {
    if (error is ApiException && error.details is Map) return J.s((error.details as Map)['code']);
    return '';
  }

  static String money(num cents) => NumberFormat.simpleCurrency(name: 'USD', locale: 'en_US').format(cents / 100);

  static String discount(Map<String, dynamic> v, bool fr) => J.s(v['discount_type']) == 'percent'
      ? (fr ? '-${J.i(v['percent_off'])} %' : '${J.i(v['percent_off'])}% off')
      : (fr ? '-${money(J.n(v['amount_off']))}' : '${money(J.n(v['amount_off']))} off');

  static String state(String s, bool fr) => switch (s) {
    'active' => fr ? 'Actif' : 'Active',
    'scheduled' => fr ? 'Commence plus tard' : 'Starts later',
    'paused' => fr ? 'En pause' : 'Paused',
    'ended' => fr ? 'Terminé' : 'Ended',
    _ => s,
  };

  static Color stateColor(String s) => switch (s) {
    'active' => AppColors.good,
    'scheduled' => AppColors.frenchBlueLight,
    'paused' => AppColors.warn,
    _ => AppColors.textSubtle,
  };

  static String plan(String tier, bool fr) => switch (tier) {
    'free' => fr ? 'Gratuit' : 'Free',
    'trial' => fr ? 'Essai gratuit' : 'Free trial',
    'standard' => 'Standard',
    'exam' => fr ? 'Simulateur d’examen' : 'Exam Simulator',
    'premium' => 'Premium',
    'none' => fr ? 'Aucune formule' : 'No plan',
    _ => tier,
  };

  /// The part of a plan that gets more days.
  static String part(String tier, bool fr) => switch (tier) {
    'standard' => fr ? 'les cours' : 'the courses',
    'exam' => fr ? 'l’examen' : 'the exam',
    'premium' => fr ? 'les cours et l’examen' : 'the courses and the exam',
    _ => tier,
  };

  /// "Every series", in a gift (the server's own number for it).
  static const everySeries = 999;

  static String _seriesOf(int n, String skill, bool fr) {
    final name = skill == 'ce' ? (fr ? 'compréhension écrite' : 'reading') : (fr ? 'compréhension orale' : 'listening');
    if (n >= everySeries) return fr ? 'toutes les séries de $name' : 'every $name series';
    return fr ? '$n ${n > 1 ? 'séries' : 'série'} de $name' : '$n $name series';
  }

  /// "5 reading series and every listening series" ('' when there are none).
  static String series(int ce, int co, bool fr) => [
        if (ce > 0) _seriesOf(ce, 'ce', fr),
        if (co > 0) _seriesOf(co, 'co', fr),
      ].join(fr ? ' et ' : ' and ');

  static String days(int n, bool fr) => fr ? '$n ${n > 1 ? 'jours' : 'jour'}' : '$n ${n == 1 ? 'day' : 'days'}';

  static String capital(String s) => s.isEmpty ? s : s[0].toUpperCase() + s.substring(1);

  static String audience(String a, bool fr) => switch (a) {
    'people' => fr ? 'Personnes choisies' : 'Chosen people',
    'free' => fr ? 'Tous les apprenants gratuits' : 'Every free learner',
    'paid' => fr ? 'Tous les apprenants avec une formule' : 'Every learner with a plan',
    'everyone' => fr ? 'Tous les apprenants' : 'Every learner',
    _ => a,
  };

  static String skip(String reason, bool fr) => switch (reason) {
    'no_end' => fr ? 'Formule sans date de fin' : 'Plan with no end date',
    'nothing' => fr ? 'Rien de choisi pour ce compte' : 'Nothing chosen for this account',
    'has_series' => fr ? 'A déjà toutes les séries' : 'Already has every series',
    'portal' => fr ? 'Examens donnés par l’école' : 'Exams set up by the school',
    'company' => fr ? 'Géré par une entreprise' : 'Managed by a company',
    'staff' => fr ? 'Compte de l’équipe' : 'Team account',
    'role' => fr ? 'Pas un apprenant' : 'Not a learner',
    'inactive' => fr ? 'Compte suspendu' : 'Suspended account',
    'gone' => fr ? 'Compte supprimé' : 'Account deleted',
    _ => fr ? 'Non attribué' : 'Not given',
  };

  static String scope(String s, bool fr) => switch (s) {
    'courses' => fr ? 'Les cours seulement' : 'The courses only',
    'exam' => fr ? 'L’examen seulement' : 'The exam only',
    _ => fr ? 'Les cours et l’examen' : 'Both the courses and the exam',
  };

  /// The one-time plans a voucher can lower (a plan that renews by itself keeps its price).
  static List<Map<String, dynamic>> sellable(List<Map<String, dynamic>> plans) =>
      plans.where((p) => p['recurring'] != true && p['active'] == true).toList();

  static String planName(Map<String, dynamic> p, bool fr) {
    final n = J.map(p['name']);
    final s = J.s(fr ? n['fr'] : n['en']);
    return s.isEmpty ? J.s(p['code']) : s;
  }

  static String plans(dynamic codes, List<Map<String, dynamic>> plans, bool fr) {
    final list = codes is List ? codes.map((c) => '$c').toList() : const <String>[];
    if (list.isEmpty) return fr ? 'Toutes les formules à paiement unique' : 'Every one-time plan';
    final names = [
      for (final c in list) plans.where((p) => J.s(p['code']) == c).map((p) => planName(p, fr)).firstOrNull ?? c,
    ];
    return names.length > 2 ? '${names.take(2).join(', ')} +${names.length - 2}' : names.join(', ');
  }

  static String count(num n, String one, String many) => '${n.toInt()} ${n == 1 ? one : many}';

  /// Who did not get a voucher because their welcome voucher is still running, as the server says it
  /// after a creation or after people were added ({count, names}); empty when nobody was left out.
  static String leftOut(dynamic leftOut, bool fr) {
    final l = J.map(leftOut);
    final n = J.i(l['count']);
    if (n < 1) return '';
    final names = l['names'] is List ? [for (final x in l['names'] as List) '$x'] : const <String>[];
    final more = n - names.length;
    final who = names.isEmpty
        ? ''
        : ' : ${names.join(', ')}${more > 0 ? ' ${fr ? 'et' : 'and'} ${count(more, fr ? 'autre' : 'other', fr ? 'autres' : 'others')}' : ''}';
    return fr
        ? '${count(n, 'personne exclue', 'personnes exclues')}, bon de bienvenue encore valable$who.'
        : '${count(n, 'person', 'people')} left out, welcome voucher still running${who.replaceFirst(' :', ':')}.';
  }

  /// Nobody would receive the voucher: every person asked for still has a welcome voucher running.
  static String? welcomeOnly(Object error, bool fr, {required bool group}) {
    if (code(error) != 'WELCOME_ONLY') return null;
    if (group) {
      return fr
          ? 'Tous les apprenants de ce groupe ont encore leur bon de bienvenue : personne ne recevrait celui-ci.'
          : 'Everyone in this group still has their welcome voucher, so nobody would receive this one.';
    }
    return fr
        ? 'Toutes les personnes choisies ont encore leur bon de bienvenue : personne ne recevrait celui-ci.'
        : 'Everyone you chose still has their welcome voucher, so nobody would receive this one.';
  }

  /// What one person received from a gift, one line for each part, with its last day (or why nothing).
  static String received(BuildContext context, Map<String, dynamic> x, int count, bool fr, {required dynamic planEnd}) {
    final o = J.s(x['outcome']);
    if (o == 'skipped') return skip(J.s(x['reason']), fr);
    if (o == 'pending') return fr ? 'En attente' : 'Waiting';
    String until(dynamic d) => d == null ? '' : '${fr ? ', jusqu’au' : ', until'} ${AdminFmt.day(context, J.date(d))}';
    final tiers = x['tiers'] is List ? (x['tiers'] as List).map((t) => '$t').toList() : const <String>[];
    final s = J.map(x['series']);
    return [
      if (tiers.isNotEmpty && o == 'granted') '${days(count, fr)} ${fr ? 'de' : 'of'} ${tiers.map((t) => plan(t, fr)).join(' + ')}${until(planEnd)}',
      if (tiers.isNotEmpty && o != 'granted') '+${days(count, fr)} ${fr ? 'sur' : 'on'} ${tiers.map((t) => part(t, fr)).join(fr ? ' et ' : ' and ')}${until(planEnd)}',
      if (s.isNotEmpty) '${capital(series(J.i(s['ce']), J.i(s['co']), fr))}${until(s['until'])}',
    ].join('\n');
  }
}

/// Letters, digits and dashes, in capitals: what a code is made of.
String cleanOfferCode(String v) => v.toUpperCase().replaceAll(RegExp(r'[^A-Z0-9-]'), '');

/// A code in a fixed-width face, so 0 and O, 1 and I read apart.
const offerCodeStyle = TextStyle(fontFamily: 'monospace', fontFamilyFallback: ['Courier', 'Roboto Mono'], letterSpacing: 0.8, fontWeight: FontWeight.w700);

/// "Label ........ value" on one line, like the other online-courses panels,
/// but a long value wraps under itself (at most 60% of the width) instead of
/// running off a small phone.
class OfferFact extends StatelessWidget {
  final String label;
  final String value;
  final Color? valueColor;
  const OfferFact(this.label, this.value, {super.key, this.valueColor});

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 5),
      child: LayoutBuilder(
        builder: (context, c) => Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Expanded(child: Text(label, style: AppTypography.bodySmall.copyWith(color: AppColors.text))),
            const SizedBox(width: 12),
            ConstrainedBox(
              constraints: BoxConstraints(maxWidth: c.maxWidth * 0.6),
              child: Text(
                value,
                textAlign: TextAlign.right,
                style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700, color: valueColor ?? AppColors.ink, fontFeatures: const [FontFeature.tabularFigures()]),
              ),
            ),
          ],
        ),
      ),
    );
  }
}
