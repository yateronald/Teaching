import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../core/api/api_client.dart';
import '../../../core/constants/app_colors.dart';
import '../../../core/constants/app_typography.dart';
import '../../../core/localization/translations.dart';
import '../common/admin_kit.dart';
import 'user_model.dart';

/// Asks, then e-mails a new temporary password to the account. The profile
/// and the edit form share it. Answers true once the password was sent.
Future<bool> resetUserPassword(BuildContext context, WidgetRef ref, AdminUser user) async {
  final fr = context.isFrench;
  var mustChange = true;
  final ok = await showDialog<bool>(
    context: context,
    builder: (ctx) => StatefulBuilder(
      builder: (ctx, setD) => AlertDialog(
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
        title: Text(fr ? 'Réinitialiser le mot de passe ?' : 'Reset the password?', style: AppTypography.titleMedium.copyWith(fontWeight: FontWeight.w800)),
        content: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(
              fr
                  ? 'Un nouveau mot de passe temporaire est envoyé à ${user.email}. L’ancien cesse de fonctionner immédiatement.'
                  : 'A new temporary password is emailed to ${user.email}. The current one stops working right away.',
              style: AppTypography.bodyMedium.copyWith(height: 1.45),
            ),
            const SizedBox(height: 10),
            CheckboxListTile(
              value: mustChange,
              onChanged: (v) => setD(() => mustChange = v ?? true),
              contentPadding: EdgeInsets.zero,
              controlAffinity: ListTileControlAffinity.leading,
              activeColor: AppColors.adminAccent,
              title: Text(
                fr ? 'Demander un nouveau mot de passe à la prochaine connexion' : 'Ask for a new password at next sign-in',
                style: AppTypography.bodySmall,
              ),
            ),
          ],
        ),
        actions: [
          TextButton(onPressed: () => Navigator.pop(ctx, false), child: Text(fr ? 'Annuler' : 'Cancel')),
          FilledButton.icon(
            onPressed: () => Navigator.pop(ctx, true),
            style: FilledButton.styleFrom(backgroundColor: AppColors.adminAccent),
            icon: const Icon(Icons.mail_outline, size: 18),
            label: Text(fr ? 'Réinitialiser et envoyer' : 'Reset and email'),
          ),
        ],
      ),
    ),
  );
  if (ok != true || !context.mounted) return false;
  try {
    await ref.read(apiClientProvider).put('/users/${user.id}/reset-password', data: {'mustChange': mustChange});
    if (context.mounted) adminToast(context, fr ? 'Mot de passe temporaire envoyé à ${user.email}' : 'Temporary password sent to ${user.email}');
    return true;
  } catch (e) {
    if (context.mounted) adminToast(context, apiErrorText(context, e), error: true);
    return false;
  }
}

/// What a level opens in Canada, for the levels a candidate can aim for.
String nclcNote(int level, bool fr) {
  switch (level) {
    case 4:
      return fr ? 'Citoyenneté canadienne (expression et compréhension orales)' : 'Canadian citizenship (speaking and listening)';
    case 5:
      return fr
          ? 'Catégorie de l’expérience canadienne pour les emplois FEER 2 et 3, plusieurs programmes provinciaux'
          : 'Canadian Experience Class for TEER 2–3 jobs, several provincial programmes';
    case 6:
      return fr ? 'Exigé par certains volets des programmes des candidats des provinces' : 'Required by some provincial nominee streams';
    case 7:
      return fr
          ? 'Entrée express : minimum des travailleurs qualifiés (fédéral) et points supplémentaires pour le français'
          : 'Express Entry: Federal Skilled Worker minimum and French bonus points';
    case 8:
      return fr ? 'Un bon score linguistique pour Entrée express' : 'A strong Express Entry language score';
    case 9:
      return fr ? 'Le haut de la grille linguistique des travailleurs qualifiés (fédéral)' : 'Top of the Federal Skilled Worker language grid';
    case 10:
      return fr ? 'Le maximum de points linguistiques d’Entrée express' : 'Highest Express Entry language points';
    default:
      return '';
  }
}
