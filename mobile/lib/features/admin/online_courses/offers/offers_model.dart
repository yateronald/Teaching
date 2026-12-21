import 'package:flutter/material.dart';
import 'package:intl/intl.dart';
import '../../../../core/api/api_client.dart';
import '../../../../core/constants/app_colors.dart';
import '../../../../core/constants/app_typography.dart';
import '../../common/admin_kit.dart';

/// Special offers (Online courses → Special offers), as on the web admin:
/// vouchers that lower the price of one payment, and days offered to learners.
/// Server: /api/admin/offers (backend/routes/adminOffers.js). Prices in US
/// dollars, amounts in cents as the server sends them.
class OfferWords {
  OfferWords._();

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
    'standard' => 'Standard',
    'exam' => fr ? 'Simulateur d’examen' : 'Exam Simulator',
    'premium' => 'Premium',
    _ => tier,
  };

  static String part(String tier, bool fr) => switch (tier) {
    'standard' => fr ? 'les cours (Standard)' : 'the courses (Standard)',
    'exam' => fr ? 'le Simulateur d’examen' : 'the Exam Simulator',
    'premium' => fr ? 'Premium (cours et examen)' : 'Premium (courses and exam)',
    _ => tier,
  };

  static String audience(String a, bool fr) => switch (a) {
    'people' => fr ? 'Personnes choisies' : 'Chosen people',
    'free' => fr ? 'Tous les apprenants gratuits' : 'Every free learner',
    'paid' => fr ? 'Tous les apprenants avec une formule' : 'Every learner with a plan',
    'everyone' => fr ? 'Tous les apprenants' : 'Every learner',
    _ => a,
  };

  static String skip(String reason, bool fr) => switch (reason) {
    'no_end' => fr ? 'Formule sans date de fin' : 'Plan with no end date',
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

  /// What one person received from a gift (or why not).
  static String outcome(Map<String, dynamic> x, int days, bool fr) {
    final o = J.s(x['outcome']);
    if (o == 'skipped') return skip(J.s(x['reason']), fr);
    if (o == 'pending') return fr ? 'En attente' : 'Waiting';
    final tiers = x['tiers'] is List ? (x['tiers'] as List).map((t) => part('$t', fr)).join(' + ') : '';
    if (o == 'granted') return fr ? '$days jours : $tiers' : '$days days of $tiers';
    return fr ? '+$days jours sur $tiers' : '+$days days on $tiers';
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
