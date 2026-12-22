import 'package:flutter/material.dart';
import '../../../core/api/api_error.dart';
import '../../../core/constants/app_colors.dart';
import '../../../core/constants/app_typography.dart';
import '../../../core/localization/translations.dart';
import '../common/admin_kit.dart';

/// Words shared by the support desk and the feedback inbox, in the two
/// languages of the interface.
class HelpWords {
  HelpWords._();

  /// The short code the server sends with an error (`NOT_READY`…).
  static String code(Object error) {
    if (error is ApiException && error.details is Map) return J.s((error.details as Map)['code']);
    return '';
  }

  static String ticketStatus(String status, bool fr) {
    switch (status) {
      case 'open':
        return fr ? 'En attente' : 'Waiting';
      case 'received':
        return fr ? 'Reçu' : 'Received';
      case 'in_progress':
        return fr ? 'En cours' : 'In progress';
      case 'resolved':
        return fr ? 'Résolu' : 'Resolved';
      case 'closed':
        return fr ? 'Fermé' : 'Closed';
    }
    return status;
  }

  static Color ticketStatusColor(String status) {
    switch (status) {
      case 'open':
        return AppColors.warn;
      case 'received':
        return AppColors.frenchBlueLight;
      case 'in_progress':
        return AppColors.adminAccent;
      case 'resolved':
        return AppColors.good;
    }
    return AppColors.textMuted;
  }

  static String topic(String topic, bool fr) {
    switch (topic) {
      case 'question':
        return 'Question';
      case 'technical':
        return fr ? 'Problème technique' : 'Technical problem';
      case 'billing':
        return fr ? 'Paiement et forfait' : 'Payment & plan';
      case 'course':
        return fr ? 'Cours' : 'Courses';
      case 'exam':
        return fr ? 'Entraînement à l’examen' : 'Exam practice';
      case 'account':
        return fr ? 'Compte' : 'Account';
      case 'other':
        return fr ? 'Autre' : 'Other';
    }
    return topic;
  }

  static String priority(String priority, bool fr) {
    switch (priority) {
      case 'low':
        return fr ? 'Basse' : 'Low';
      case 'high':
        return fr ? 'Haute' : 'High';
    }
    return fr ? 'Normale' : 'Normal';
  }

  static String plan(String plan, bool fr) {
    switch (plan) {
      case 'free':
        return fr ? 'Gratuit' : 'Free';
      case 'visitor':
        return fr ? 'Visiteur' : 'Visitor';
      case 'trial':
        return fr ? 'Essai gratuit' : 'Free trial';
      case 'standard':
        return 'Standard';
      case 'exam':
        return fr ? 'Simulateur d’examen' : 'Exam Simulator';
      case 'premium':
        return 'Premium';
    }
    return plan;
  }

  static String role(String role, bool fr) {
    switch (role) {
      case 'learner':
        return fr ? 'Apprenant du site' : 'Website learner';
      case 'student':
        return fr ? 'Étudiant' : 'Student';
      case 'candidate':
        return fr ? 'Candidat d’entreprise' : 'Company candidate';
      case 'org_admin':
        return fr ? 'Responsable d’entreprise' : 'Company manager';
      case 'teacher':
        return fr ? 'Enseignant' : 'Teacher';
      case 'admin':
        return fr ? 'Administrateur' : 'Administrator';
    }
    return role;
  }

  /// "Chrome on Windows", from what the browser said about itself.
  static String? device(String? agent, bool fr) {
    if (agent == null || agent.isEmpty) return null;
    final browser = agent.contains('Edg/')
        ? 'Edge'
        : agent.contains('OPR/')
            ? 'Opera'
            : agent.contains('Firefox/')
                ? 'Firefox'
                : agent.contains('Chrome/')
                    ? 'Chrome'
                    : agent.contains('Safari/')
                        ? 'Safari'
                        : (fr ? 'Navigateur' : 'Browser');
    final system = agent.contains('Android')
        ? 'Android'
        : (agent.contains('iPhone') || agent.contains('iPad'))
            ? 'iOS'
            : agent.contains('Windows')
                ? 'Windows'
                : agent.contains('Mac OS X')
                    ? 'macOS'
                    : agent.contains('Linux')
                        ? 'Linux'
                        : '';
    if (system.isEmpty) return browser;
    return fr ? '$browser sur $system' : '$browser on $system';
  }

  /// "12 min", "3 h", "2 d", then the day: short enough for the corner of a row.
  static String ago(BuildContext context, DateTime? at) {
    if (at == null) return '';
    final fr = context.isFrench;
    final gap = DateTime.now().difference(at);
    if (gap.inMinutes < 1) return fr ? 'à l’instant' : 'now';
    if (gap.inMinutes < 60) return '${gap.inMinutes} min';
    if (gap.inHours < 24) return '${gap.inHours} h';
    if (gap.inDays < 7) return fr ? '${gap.inDays} j' : '${gap.inDays} d';
    return AdminFmt.dayShort(context, at);
  }
}

/// The notice shown where a part of the platform has not been installed on
/// the server yet.
class HelpNotInstalled extends StatelessWidget {
  final String title;
  final String message;
  const HelpNotInstalled({super.key, required this.title, required this.message});

  @override
  Widget build(BuildContext context) {
    return AdminCard(
      child: AdminEmpty(icon: Icons.build_circle_outlined, title: title, message: message),
    );
  }
}

/// A small "Label: value ▾" control that opens a menu.
class HelpMenuField<T> extends StatelessWidget {
  final String label;
  final String value;
  final Color? valueColor;
  final List<PopupMenuEntry<T>> items;
  final ValueChanged<T> onSelected;
  final bool enabled;

  const HelpMenuField({
    super.key,
    required this.label,
    required this.value,
    this.valueColor,
    required this.items,
    required this.onSelected,
    this.enabled = true,
  });

  @override
  Widget build(BuildContext context) {
    return PopupMenuButton<T>(
      enabled: enabled,
      onSelected: onSelected,
      itemBuilder: (_) => items,
      position: PopupMenuPosition.under,
      tooltip: label,
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
      child: Container(
        constraints: const BoxConstraints(minHeight: 40),
        padding: const EdgeInsets.only(left: 12, right: 6),
        decoration: BoxDecoration(
          color: AppColors.pureWhite,
          borderRadius: BorderRadius.circular(8),
          border: Border.all(color: AppColors.border),
        ),
        child: Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            Text('$label ', style: AppTypography.caption.copyWith(color: AppColors.textMuted)),
            Flexible(
              child: Text(
                value,
                maxLines: 1,
                overflow: TextOverflow.ellipsis,
                style: AppTypography.caption.copyWith(fontWeight: FontWeight.w700, color: valueColor ?? AppColors.ink),
              ),
            ),
            Icon(Icons.expand_more, size: 18, color: enabled ? AppColors.textMuted : AppColors.textSubtle),
          ],
        ),
      ),
    );
  }
}
