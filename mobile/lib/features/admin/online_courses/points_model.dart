import 'dart:convert';
import 'package:flutter/material.dart';
import '../../../core/constants/app_colors.dart';
import '../../../core/constants/app_typography.dart';
import '../../../core/localization/translations.dart';
import '../common/admin_kit.dart';

/// Words and small parts shared by the points screens of the admin
/// (/api/admin/learn-points): the tab, the "People" list, one person's
/// panel and the rules editor.
class PointsText {
  PointsText._();

  /// Why a line of points exists.
  static String kind(String kind, bool fr) => switch (kind) {
        'invite_signup' => fr ? 'Ami inscrit' : 'Friend joined',
        'invite_lessons' => fr ? 'Ami qui apprend' : 'Friend learning',
        'invite_module' => fr ? 'Module réussi par un ami' : 'Friend passed a module',
        'invite_paid' => fr ? 'Paiement d’un ami' : 'Friend paid',
        'invite_renewal' => fr ? 'Renouvellement d’un ami' : 'Friend renewed',
        'invite_bonus' => fr ? 'Bonus ambassadeur' : 'Ambassador bonus',
        'welcome' => fr ? 'Bienvenue (ami invité)' : 'Welcome (invited friend)',
        'learn_goal' => fr ? 'Objectif du jour' : 'Daily goal',
        'learn_streak' => fr ? 'Série de 7 jours' : '7-day streak',
        'learn_module' => fr ? 'Module réussi' : 'Module passed',
        'learn_certificate' => fr ? 'Certificat' : 'Certificate',
        'redeem' => fr ? 'Échange contre du Premium' : 'Exchanged for Premium',
        'redeem_refund' => fr ? 'Échange remboursé' : 'Exchange refunded',
        'reversal' => fr ? 'Points repris' : 'Taken back',
        'adjust' => fr ? 'Correction par un administrateur' : 'Admin adjustment',
        'expiry' => fr ? 'Points expirés' : 'Expired',
        _ => kind,
      };

  /// Where a line of points stands.
  static String status(String status, bool fr) => switch (status) {
        'pending' => fr ? 'En attente' : 'On hold',
        'review' => fr ? 'En vérification' : 'In review',
        'available' => fr ? 'Compté' : 'Counted',
        'cancelled' => fr ? 'Annulé' : 'Cancelled',
        _ => status,
      };

  static Color statusColor(String status) => switch (status) {
        'pending' => const Color(0xFFB45309),
        'review' => const Color(0xFFEA580C),
        'available' => AppColors.good,
        _ => AppColors.textMuted,
      };

  /// Why the program held an invitation.
  static String flag(String flag, bool fr) => switch (flag) {
        'same_network' => fr ? 'Même réseau que le parrain' : 'Same network as the inviter',
        'burst' => fr ? 'Beaucoup d’inscriptions le même jour' : 'Many sign-ups in one day',
        _ => flag,
      };

  /// The state of an invitation itself (the steps say how far the friend went).
  static String referral(String status, bool fr) => switch (status) {
        'pending' => fr ? 'N’apprend pas encore' : 'Not yet learning',
        'qualified' || 'rewarded' => fr ? 'Vrai apprenant' : 'Real learner',
        'rejected' => fr ? 'Invitation refusée' : 'Rejected',
        _ => status,
      };

  static Color referralColor(String status) => switch (status) {
        'pending' => const Color(0xFF2563EB),
        'qualified' || 'rewarded' => AppColors.good,
        'rejected' => AppColors.bad,
        _ => AppColors.textMuted,
      };

  /// The steps of an invited friend, in order.
  static const steps = ['signup', 'lessons', 'module', 'paid'];

  static String step(String key, bool fr) => switch (key) {
        'signup' => fr ? 'Inscrit' : 'Joined',
        'lessons' => fr ? 'Apprend' : 'Learning',
        'module' => 'Module',
        'paid' => fr ? 'A payé' : 'Paid',
        _ => key,
      };

  /// "+1 200" or "−300".
  static String signed(BuildContext context, num v) {
    final abs = AdminFmt.number(context, v.abs());
    return v > 0 ? '+$abs' : (v < 0 ? '−$abs' : abs);
  }

  static String level(int index, bool fr) => switch (index) {
        0 => fr ? 'Argent' : 'Silver',
        1 => fr ? 'Or' : 'Gold',
        2 => fr ? 'Ambassadeur' : 'Ambassador',
        _ => fr ? 'Niveau' : 'Level',
      };

  static String period(String period, bool fr) => switch (period) {
        'monthly' => fr ? '1 mois' : '1 month',
        'quarterly' => fr ? '3 mois' : '3 months',
        'yearly' => fr ? '1 an' : '1 year',
        _ => period,
      };

  /// A rule of the program, from its place in the rules ("paid.premium.yearly").
  static String pathLabel(String path, bool fr) {
    final known = switch (path) {
      'enabled' => fr ? 'Programme activé' : 'Program on',
      'invite.signup' => fr ? 'Inscription d’un ami' : 'Friend joins',
      'invite.lessons' => fr ? 'Ami qui apprend' : 'Friend learning',
      'invite.module' => fr ? 'Module réussi par un ami' : 'Friend passes a module',
      'invite.welcome' => fr ? 'Points de bienvenue (ami)' : 'Welcome points (friend)',
      'qualify.lessons' => fr ? 'Leçons exigées' : 'Lessons to qualify',
      'qualify.days' => fr ? 'Jours différents' : 'Different days',
      'qualify.minutes' => fr ? 'Minutes d’étude' : 'Study minutes',
      'qualify.expireDays' => fr ? 'Expiration de l’invitation (jours)' : 'Invitation expiry (days)',
      'renewal.enabled' => fr ? 'Points pour les renouvellements' : 'Renewals on',
      'renewal.points' => fr ? 'Points par mois renouvelé' : 'Points per month renewed',
      'renewal.months' => fr ? 'Mois de renouvellement comptés' : 'Renewal months counted',
      'premiumMultiplier' => fr ? 'Multiplicateur Premium' : 'Premium multiplier',
      'learning.enabled' => fr ? 'Points d’apprentissage activés' : 'Learning points on',
      'learning.monthlyCap' => fr ? 'Plafond mensuel d’apprentissage' : 'Learning monthly cap',
      'learning.dailyGoal' => fr ? 'Objectif du jour' : 'Daily goal',
      'learning.streak7' => fr ? 'Série de 7 jours' : '7-day streak',
      'learning.module' => fr ? 'Module réussi' : 'Module passed',
      'learning.certificate' => fr ? 'Certificat' : 'Certificate',
      'holdDays' => fr ? 'Attente (jours)' : 'Hold (days)',
      'paymentHoldDays' => fr ? 'Attente des paiements (jours)' : 'Payment hold (days)',
      'inviteMonthlyCap' => fr ? 'Plafond mensuel des invitations' : 'Invitation monthly cap',
      'shop.mode' => fr ? 'Boutique' : 'Shop',
      'shop.tier' => fr ? 'Forfait offert' : 'Plan given',
      'shop.maxDaysPerYear' => fr ? 'Jours maximum par an' : 'Max days per year',
      'shop.rewards' => fr ? 'Récompenses' : 'Rewards',
      'fraud.sameNetwork' => fr ? 'Contrôle du même réseau' : 'Same-network check',
      'fraud.burstPerDay' => fr ? 'Inscriptions par jour avant vérification' : 'Sign-ups per day before review',
      'expiryMonths' => fr ? 'Expiration (mois)' : 'Expiry (months)',
      _ => '',
    };
    if (known.isNotEmpty) return known;
    final paid = RegExp(r'^paid\.(standard|premium)\.(monthly|quarterly|yearly)$').firstMatch(path);
    if (paid != null) {
      return '${fr ? 'Paiement' : 'Payment'} · ${paid.group(1) == 'premium' ? 'Premium' : 'Standard'} · ${period(paid.group(2)!, fr)}';
    }
    final bonus = RegExp(r'^bonuses\.(\d)\.(friends|points)$').firstMatch(path);
    if (bonus != null) {
      final what = bonus.group(2) == 'friends' ? (fr ? 'amis' : 'friends') : 'points';
      return '${level(int.parse(bonus.group(1)!), fr)} · $what';
    }
    if (path.startsWith('shop.rewards')) return fr ? 'Récompenses' : 'Rewards';
    return path;
  }
}

/// Reading and changing the rules of the program by their place ("a.b.0.c").
class PointsRules {
  PointsRules._();

  /// A copy that shares nothing with the original.
  static Map<String, dynamic> copy(Map<String, dynamic> policy) => jsonDecode(jsonEncode(policy)) as Map<String, dynamic>;

  static dynamic _child(dynamic node, String key) {
    if (node is Map) return node[key];
    if (node is List) {
      final i = int.tryParse(key);
      return i != null && i >= 0 && i < node.length ? node[i] : null;
    }
    return null;
  }

  /// The value at "a.b.0.c" (null when the place does not exist).
  static dynamic at(dynamic policy, String path) {
    dynamic node = policy;
    for (final key in path.split('.')) {
      node = _child(node, key);
      if (node == null) return null;
    }
    return node;
  }

  /// Puts [value] at "a.b.0.c" of [policy] itself.
  static void put(Map<String, dynamic> policy, String path, dynamic value) {
    final keys = path.split('.');
    dynamic node = policy;
    for (final key in keys.take(keys.length - 1)) {
      var next = _child(node, key);
      if (next == null && node is Map) {
        next = <String, dynamic>{};
        node[key] = next;
      }
      node = next;
      if (node == null) return;
    }
    final last = keys.last;
    if (node is Map) {
      node[last] = value;
    } else if (node is List) {
      final i = int.tryParse(last);
      if (i != null && i >= 0 && i < node.length) node[i] = value;
    }
  }

  static Iterable<String> _keys(dynamic node) {
    if (node is Map) return node.keys.map((k) => '$k');
    if (node is List) return [for (var i = 0; i < node.length; i++) '$i'];
    return const [];
  }

  static String _plain(dynamic v) => v is num && v == v.roundToDouble() ? '${v.round()}' : jsonEncode(v);

  /// The places that differ between two sets of rules (same rule as the server).
  static List<String> changed(dynamic a, dynamic b, [String prefix = '']) {
    final out = <String>[];
    final keys = <String>{..._keys(a), ..._keys(b)};
    for (final k in keys) {
      final path = prefix.isEmpty ? k : '$prefix.$k';
      final u = _child(a, k);
      final v = _child(b, k);
      if ((u is Map || u is List) && (v is Map || v is List)) {
        out.addAll(changed(u, v, path));
      } else if (_plain(u) != _plain(v)) {
        out.add(path);
      }
    }
    return out;
  }

  /// Points needed for one day with the cheapest active reward (null: no reward).
  static double? pointsPerDay(Map<String, dynamic> policy) {
    final rewards = at(policy, 'shop.rewards');
    if (rewards is! List) return null;
    double? best;
    for (final raw in rewards) {
      final r = J.map(raw);
      final days = J.n(r['days']);
      if (r['active'] != true || days <= 0) continue;
      final cost = J.n(r['points']) / days;
      if (best == null || cost < best) best = cost;
    }
    return best;
  }
}

/// A small figure with its label, used in rows of two to four.
class PointsMiniStat extends StatelessWidget {
  final String label;
  final String value;
  final String? sub;
  final Color? valueColor;
  const PointsMiniStat({super.key, required this.label, required this.value, this.sub, this.valueColor});

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: AppColors.pureWhite,
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: AppColors.border),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(label, style: AppTypography.caption.copyWith(color: AppColors.textMuted, fontWeight: FontWeight.w600), maxLines: 1, overflow: TextOverflow.ellipsis),
          const SizedBox(height: 3),
          Text(
            value,
            style: AppTypography.bodyMedium.copyWith(color: valueColor ?? AppColors.ink, fontWeight: FontWeight.w800),
            maxLines: 1,
            overflow: TextOverflow.ellipsis,
          ),
          if (sub != null)
            Text(sub!, style: AppTypography.caption.copyWith(color: AppColors.textSubtle), maxLines: 1, overflow: TextOverflow.ellipsis),
        ],
      ),
    );
  }
}

/// A coloured message inside a card: a warning, an error, a plain remark.
class PointsNotice extends StatelessWidget {
  final String text;
  final String? title;
  final IconData icon;
  final Color color;
  final Color background;
  final Color border;
  final Widget? action;

  const PointsNotice({
    super.key,
    required this.text,
    this.title,
    this.icon = Icons.info_outline,
    this.color = AppColors.warn,
    this.background = AppColors.warnBg,
    this.border = AppColors.warnBorder,
    this.action,
  });

  const PointsNotice.bad({super.key, required this.text, this.title, this.icon = Icons.error_outline, this.action})
      : color = AppColors.bad,
        background = AppColors.badBg,
        border = AppColors.badBorder;

  const PointsNotice.good({super.key, required this.text, this.title, this.icon = Icons.check_circle_outline, this.action})
      : color = AppColors.good,
        background = AppColors.goodBg,
        border = AppColors.goodBorder;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: background,
        borderRadius: BorderRadius.circular(10),
        border: Border.all(color: border),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Padding(padding: const EdgeInsets.only(top: 1), child: Icon(icon, size: 17, color: color)),
              const SizedBox(width: 8),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    if (title != null)
                      Padding(
                        padding: const EdgeInsets.only(bottom: 2),
                        child: Text(title!, style: AppTypography.bodySmall.copyWith(color: AppColors.ink, fontWeight: FontWeight.w800)),
                      ),
                    Text(text, style: AppTypography.caption.copyWith(color: AppColors.text, height: 1.4)),
                  ],
                ),
              ),
            ],
          ),
          if (action != null) ...[
            const SizedBox(height: 8),
            Align(alignment: Alignment.centerLeft, child: action!),
          ],
        ],
      ),
    );
  }
}

/// What the administrator wrote in [askPointsNote].
class PointsNoteAnswer {
  final String note;

  /// The box under the note, when the question had one.
  final bool checked;
  const PointsNoteAnswer(this.note, this.checked);
}

/// Asks a short note kept in the history, before an action on points.
/// Returns null when the administrator gave up.
Future<PointsNoteAnswer?> askPointsNote(
  BuildContext context, {
  required String title,
  required String confirmLabel,
  String? message,
  String? hint,
  bool required = false,
  bool danger = true,
  String? checkLabel,
  bool checkInitial = true,
}) {
  return showDialog<PointsNoteAnswer>(
    context: context,
    builder: (_) => _PointsNoteDialog(
      title: title,
      confirmLabel: confirmLabel,
      message: message,
      hint: hint,
      required: required,
      danger: danger,
      checkLabel: checkLabel,
      checkInitial: checkInitial,
    ),
  );
}

class _PointsNoteDialog extends StatefulWidget {
  final String title;
  final String confirmLabel;
  final String? message;
  final String? hint;
  final bool required;
  final bool danger;
  final String? checkLabel;
  final bool checkInitial;

  const _PointsNoteDialog({
    required this.title,
    required this.confirmLabel,
    required this.message,
    required this.hint,
    required this.required,
    required this.danger,
    required this.checkLabel,
    required this.checkInitial,
  });

  @override
  State<_PointsNoteDialog> createState() => _PointsNoteDialogState();
}

class _PointsNoteDialogState extends State<_PointsNoteDialog> {
  final _ctrl = TextEditingController();
  late bool _checked = widget.checkInitial;
  bool _tooShort = false;

  @override
  void dispose() {
    _ctrl.dispose();
    super.dispose();
  }

  void _confirm() {
    final note = _ctrl.text.trim();
    if (widget.required && note.length < 4) {
      setState(() => _tooShort = true);
      return;
    }
    Navigator.pop(context, PointsNoteAnswer(note, _checked));
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    return AlertDialog(
      scrollable: true,
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
      title: Text(widget.title, style: AppTypography.titleMedium.copyWith(fontWeight: FontWeight.w800)),
      content: Column(
        mainAxisSize: MainAxisSize.min,
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          if (widget.message != null) ...[
            Text(widget.message!, style: AppTypography.bodySmall.copyWith(color: AppColors.textMuted, height: 1.45)),
            const SizedBox(height: 12),
          ],
          TextField(
            controller: _ctrl,
            autofocus: true,
            maxLines: 3,
            maxLength: 200,
            style: AppTypography.bodyMedium,
            decoration: adminInputDecoration(
              widget.required ? (fr ? 'Motif (obligatoire)' : 'Reason (required)') : (fr ? 'Note (facultative)' : 'Note (optional)'),
              hint: widget.hint ?? (fr ? 'Conservée dans l’historique' : 'Kept in the history'),
            ).copyWith(
              errorText: _tooShort ? (fr ? 'Écrivez un motif court (4 caractères ou plus).' : 'Write a short reason (4 characters or more).') : null,
            ),
            onChanged: (_) {
              if (_tooShort) setState(() => _tooShort = false);
            },
          ),
          if (widget.checkLabel != null)
            CheckboxListTile(
              value: _checked,
              onChanged: (v) => setState(() => _checked = v ?? false),
              contentPadding: EdgeInsets.zero,
              controlAffinity: ListTileControlAffinity.leading,
              activeColor: AppColors.adminAccent,
              title: Text(widget.checkLabel!, style: AppTypography.bodySmall.copyWith(color: AppColors.text, height: 1.35)),
            ),
        ],
      ),
      actions: [
        TextButton(onPressed: () => Navigator.pop(context), child: Text(fr ? 'Annuler' : 'Cancel')),
        FilledButton(
          onPressed: _confirm,
          style: FilledButton.styleFrom(backgroundColor: widget.danger ? AppColors.bad : AppColors.adminAccent),
          child: Text(widget.confirmLabel),
        ),
      ],
    );
  }
}
