import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../../core/api/api_client.dart';
import '../../../../core/constants/app_colors.dart';
import '../../../../core/constants/app_typography.dart';
import '../../../../core/localization/translations.dart';
import '../../../../core/widgets/custom_button.dart';
import '../../../../core/widgets/custom_text_field.dart';
import '../screens/pre_join_screen.dart';

/// Joins a meeting from its ID (or its invitation link) and its passcode.
class JoinWithIdSheet extends ConsumerStatefulWidget {
  const JoinWithIdSheet({super.key});

  @override
  ConsumerState<JoinWithIdSheet> createState() => _JoinWithIdSheetState();
}

class _JoinWithIdSheetState extends ConsumerState<JoinWithIdSheet> {
  final _idCtrl = TextEditingController();
  final _passcodeCtrl = TextEditingController();
  bool _isLoading = false;
  String? _errorMessage;

  @override
  void dispose() {
    _idCtrl.dispose();
    _passcodeCtrl.dispose();
    super.dispose();
  }

  void _onIdChanged(String raw) {
    // Check if the user pasted a complete invite link with passcode
    final pwdMatch = RegExp(r'[#&?]pwd=([A-Za-z0-9]{4,12})').firstMatch(raw);
    if (pwdMatch != null) {
      final extractedPass = pwdMatch.group(1)?.toUpperCase() ?? '';
      _passcodeCtrl.text = extractedPass;
    }

    // Extract meeting ID from full URL if pasted
    String cleaned = raw.trim();
    if (cleaned.contains('/meeting/')) {
      final parts = cleaned.split('/meeting/');
      if (parts.length > 1) {
        cleaned = parts[1].split(RegExp(r'[#&?]')).first;
      }
    } else if (cleaned.contains('#')) {
      cleaned = cleaned.split('#').first;
    }

    if (cleaned != raw) {
      _idCtrl.text = cleaned;
      _idCtrl.selection = TextSelection.fromPosition(TextPosition(offset: cleaned.length));
    }

    if (_errorMessage != null) {
      setState(() => _errorMessage = null);
    }
  }

  /// What the server answered, in the reader's language.
  String _problem(ApiException e, bool fr) {
    final said = e.message.toLowerCase();
    switch (e.statusCode) {
      case 404:
        return fr
            ? 'Aucune réunion ne correspond à cet ID. Vérifiez-le sur l’invitation.'
            : 'No meeting matches this ID. Check it on the invitation.';
      case 403:
        if (said.contains('removed') || said.contains('kicked')) {
          return fr ? 'L’hôte vous a retiré de cette réunion.' : 'The host removed you from this meeting.';
        }
        return fr
            ? 'Le code d’accès n’est pas le bon. Vérifiez-le sur l’invitation.'
            : 'The passcode is not right. Check it on the invitation.';
      case 410:
        return fr ? 'Cette réunion est terminée.' : 'This meeting has ended.';
      case 429:
        return fr
            ? 'Trop d’essais. Réessayez dans quelques minutes.'
            : 'Too many attempts. Try again in a few minutes.';
      default:
        return fr
            ? 'La réunion n’a pas pu être vérifiée. Réessayez.'
            : 'The meeting could not be checked. Try again.';
    }
  }

  Future<void> _submit() async {
    final fr = context.isFrench;
    final meetingId = _idCtrl.text.trim().toLowerCase();
    final passcode = _passcodeCtrl.text.trim().toUpperCase();

    if (meetingId.isEmpty) {
      setState(() => _errorMessage = fr ? 'Saisissez l’ID de la réunion.' : 'Enter the meeting ID.');
      return;
    }

    setState(() {
      _isLoading = true;
      _errorMessage = null;
    });

    try {
      final client = ref.read(apiClientProvider);

      // Verify the ID and passcode against backend
      final verifyRes = await client.post('/meetings/verify', data: {
        'meetingId': meetingId,
        if (passcode.isNotEmpty) 'passcode': passcode,
      });

      final verifiedData = verifyRes.data is Map ? Map<String, dynamic>.from(verifyRes.data as Map) : null;
      final roomCode = verifiedData?['code'] ?? meetingId;

      // Fetch meeting details using room code
      Map<String, dynamic> meetingDetails;
      try {
        final detailsRes = await client.get('/meetings/$roomCode');
        meetingDetails = Map<String, dynamic>.from(detailsRes.data as Map);
      } catch (_) {
        meetingDetails = {
          'id': roomCode,
          'room_name': roomCode,
          'title': verifiedData?['title'] ?? (fr ? 'Réunion' : 'Meeting'),
          'status': verifiedData?['status'] ?? 'active',
        };
      }

      if (!mounted) return;
      Navigator.pop(context); // Close sheet

      Navigator.push(
        context,
        MaterialPageRoute(
          builder: (context) => PreJoinScreen(
            meeting: meetingDetails,
            passcode: passcode.isNotEmpty ? passcode : null,
          ),
        ),
      );
    } on ApiException catch (e) {
      if (mounted) {
        setState(() {
          _errorMessage = _problem(e, fr);
          _isLoading = false;
        });
      }
    } catch (e) {
      if (mounted) {
        setState(() {
          _errorMessage = fr
              ? 'La réunion n’a pas pu être vérifiée. Vérifiez votre connexion.'
              : 'The meeting could not be checked. Check your connection.';
          _isLoading = false;
        });
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    return Container(
      padding: EdgeInsets.only(
        left: 24,
        right: 24,
        top: 20,
        bottom: MediaQuery.of(context).viewInsets.bottom + 28,
      ),
      decoration: const BoxDecoration(
        color: AppColors.pureWhite,
        borderRadius: BorderRadius.vertical(top: Radius.circular(24)),
      ),
      child: SingleChildScrollView(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            // Handle bar
            Center(
              child: Container(
                width: 44,
                height: 4,
                decoration: BoxDecoration(
                  color: AppColors.border,
                  borderRadius: BorderRadius.circular(2),
                ),
              ),
            ),
            const SizedBox(height: 16),

            // Header with icon
            Row(
              children: [
                Container(
                  padding: const EdgeInsets.all(10),
                  decoration: BoxDecoration(
                    color: AppColors.frenchNavy.withValues(alpha: 0.08),
                    borderRadius: BorderRadius.circular(12),
                  ),
                  child: const Icon(Icons.tag, color: AppColors.frenchNavy, size: 24),
                ),
                const SizedBox(width: 14),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        fr ? 'REJOINDRE UNE RÉUNION' : 'JOIN A MEETING',
                        style: AppTypography.caption.copyWith(
                          color: AppColors.frenchNavy,
                          fontWeight: FontWeight.w700,
                          letterSpacing: 1.1,
                        ),
                      ),
                      Text(
                        fr ? 'Rejoindre avec un ID' : 'Join with an ID',
                        style: AppTypography.titleMedium.copyWith(
                          fontWeight: FontWeight.w700,
                          color: AppColors.ink,
                        ),
                      ),
                    ],
                  ),
                ),
                IconButton(
                  icon: const Icon(Icons.close),
                  tooltip: MaterialLocalizations.of(context).closeButtonTooltip,
                  onPressed: () => Navigator.pop(context),
                ),
              ],
            ),
            const SizedBox(height: 12),
            Text(
              fr
                  ? 'Saisissez l’ID de la réunion, ou collez le lien d’invitation que vous avez reçu.'
                  : 'Enter the meeting ID, or paste the invitation link you received.',
              style: AppTypography.bodySmall.copyWith(color: AppColors.textMuted),
            ),
            const SizedBox(height: 20),

            // Error banner
            if (_errorMessage != null) ...[
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
                decoration: BoxDecoration(
                  color: AppColors.badBg,
                  borderRadius: BorderRadius.circular(10),
                  border: Border.all(color: AppColors.bad.withValues(alpha: 0.3)),
                ),
                child: Row(
                  children: [
                    const Icon(Icons.error_outline, color: AppColors.bad, size: 20),
                    const SizedBox(width: 10),
                    Expanded(
                      child: Text(
                        _errorMessage!,
                        style: AppTypography.caption.copyWith(
                          color: AppColors.bad,
                          fontWeight: FontWeight.w600,
                        ),
                      ),
                    ),
                  ],
                ),
              ),
              const SizedBox(height: 16),
            ],

            // Meeting ID Input
            CustomTextField(
              label: fr ? 'ID de réunion' : 'Meeting ID',
              hintText: fr ? 'abc-defg-hij, ou le lien' : 'abc-defg-hij, or the link',
              controller: _idCtrl,
              prefixIcon: Icons.videocam_outlined,
              onChanged: _onIdChanged,
            ),
            const SizedBox(height: 4),
            Text(
              fr
                  ? 'Il s’écrit en trois groupes de lettres, par exemple xyz-abcd-efg.'
                  : 'It is written as three groups of letters, for example xyz-abcd-efg.',
              style: AppTypography.caption.copyWith(
                fontSize: 11,
                color: AppColors.textMuted,
              ),
            ),
            const SizedBox(height: 16),

            // Passcode Input
            CustomTextField(
              label: fr ? 'Code d’accès' : 'Passcode',
              hintText: fr ? '6 caractères, par exemple W8K2P9' : '6 characters, for example W8K2P9',
              controller: _passcodeCtrl,
              prefixIcon: Icons.lock_outline,
            ),
            const SizedBox(height: 4),
            Text(
              fr
                  ? 'Nécessaire si vous ne faites pas partie du groupe. Majuscules ou minuscules, peu importe.'
                  : 'Needed if you are not in the batch. Capital or small letters both work.',
              style: AppTypography.caption.copyWith(
                fontSize: 11,
                color: AppColors.textMuted,
              ),
            ),
            const SizedBox(height: 24),

            // Submit Button
            CustomButton(
              width: double.infinity,
              text: fr ? 'Vérifier et rejoindre' : 'Check and join',
              icon: Icons.login,
              isLoading: _isLoading,
              onPressed: _submit,
            ),
          ],
        ),
      ),
    );
  }
}
