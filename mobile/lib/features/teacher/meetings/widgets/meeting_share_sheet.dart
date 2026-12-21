import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:intl/intl.dart';
import 'package:url_launcher/url_launcher.dart';
import '../../../../core/api/api_client.dart';
import '../../../../core/api/api_endpoints.dart';
import '../../../../core/constants/app_colors.dart';
import '../../../../core/constants/app_typography.dart';
import '../../../../core/localization/translations.dart';
import '../../../../core/widgets/custom_button.dart';

/// Everything needed to invite someone to a meeting: its ID, its passcode,
/// its link and a ready invitation.
///
/// With [manageAccess] (the administrator's screens) a public meeting also
/// shows who was invited by email, lets more people be invited, and lets the
/// host choose whether guests wait to be admitted.
class MeetingShareSheet extends ConsumerStatefulWidget {
  final Map<String, dynamic> meeting;
  final bool isCreated;
  final Function(String newPasscode)? onPasscodeChanged;

  /// Shows the joining rule and the email invitations of a public meeting.
  final bool manageAccess;

  /// Told what changed (`require_approval`, `invitees`, `is_public`) so the
  /// list behind the sheet can follow.
  final void Function(Map<String, dynamic> patch)? onSettingsChanged;

  const MeetingShareSheet({
    super.key,
    required this.meeting,
    this.isCreated = false,
    this.onPasscodeChanged,
    this.manageAccess = false,
    this.onSettingsChanged,
  });

  @override
  ConsumerState<MeetingShareSheet> createState() => _MeetingShareSheetState();
}

class _MeetingShareSheetState extends ConsumerState<MeetingShareSheet> {
  static final _emailPattern = RegExp(r'^[^\s@]+@[^\s@]+\.[^\s@]{2,}$');

  late String _roomCode;
  String? _passcode;
  bool _revealPasscode = false;
  bool _isResetting = false;

  late bool _isPublic;
  late bool _requireApproval;
  List<Map<String, dynamic>> _invitees = [];
  final _emails = TextEditingController();
  bool _savingApproval = false;
  bool _sendingInvites = false;
  String? _inviteError;

  @override
  void initState() {
    super.initState();
    final m = widget.meeting;
    _roomCode = (m['code'] ?? m['room_name'] ?? m['id'] ?? '').toString();
    _passcode = m['passcode'] as String?;
    _revealPasscode = widget.isCreated;
    _isPublic = m['is_public'] == true;
    _requireApproval = m['require_approval'] != false;
    _invitees = _inviteesOf(m['invitees']);
    // The list a screen holds can be a little old: ask for the passcode when
    // it is missing, and for the current invitations when they can be managed.
    if (_passcode == null || widget.manageAccess) {
      _fetchMeetingDetails();
    }
  }

  @override
  void dispose() {
    _emails.dispose();
    super.dispose();
  }

  List<Map<String, dynamic>> _inviteesOf(dynamic raw) =>
      raw is List ? raw.whereType<Map>().map((e) => Map<String, dynamic>.from(e)).toList() : [];

  Future<void> _fetchMeetingDetails() async {
    final meetingId = widget.meeting['id'];
    if (meetingId == null) return;
    try {
      final client = ref.read(apiClientProvider);
      final res = await client.get('/meetings/$meetingId');
      final data = res.data is Map ? Map<String, dynamic>.from(res.data as Map) : null;
      if (mounted && data != null) {
        setState(() {
          _passcode = data['passcode'] as String? ?? _passcode;
          _roomCode = (data['code'] ?? data['room_name'] ?? _roomCode).toString();
          if (data.containsKey('is_public')) _isPublic = data['is_public'] == true;
          if (data.containsKey('require_approval')) _requireApproval = data['require_approval'] != false;
          if (data['invitees'] is List) _invitees = _inviteesOf(data['invitees']);
        });
      }
    } catch (_) {}
  }

  void _snack(String text, {bool error = false}) {
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: Text(text),
        backgroundColor: error ? AppColors.bad : AppColors.frenchNavy,
        duration: const Duration(seconds: 2),
      ),
    );
  }

  Future<void> _resetPasscode() async {
    final fr = context.isFrench;
    final meetingId = widget.meeting['id'];
    if (meetingId == null || _isResetting) return;

    final confirm = await showDialog<bool>(
      context: context,
      builder: (context) => AlertDialog(
        title: Text(fr ? 'Créer un nouveau code ?' : 'Create a new passcode?'),
        content: Text(
          fr
              ? 'Le code actuel cesse de fonctionner tout de suite. Les personnes déjà admises gardent leur accès ; les autres auront besoin du nouveau code.'
              : 'The current passcode stops working immediately. People already admitted keep their access; anyone new will need the new passcode.',
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(context, false),
            child: Text(fr ? 'Annuler' : 'Cancel'),
          ),
          ElevatedButton(
            style: ElevatedButton.styleFrom(
              backgroundColor: AppColors.frenchNavy,
              foregroundColor: AppColors.pureWhite,
            ),
            onPressed: () => Navigator.pop(context, true),
            child: Text(fr ? 'Créer le code' : 'Create passcode'),
          ),
        ],
      ),
    );

    if (confirm != true || !mounted) return;

    setState(() => _isResetting = true);
    try {
      final client = ref.read(apiClientProvider);
      final res = await client.post('/meetings/$meetingId/passcode');
      final newPass = (res.data as Map<String, dynamic>?)?['passcode'] as String?;

      if (!mounted) return;
      if (newPass != null) {
        setState(() {
          _passcode = newPass;
          _revealPasscode = true;
          _isResetting = false;
        });
        widget.onPasscodeChanged?.call(newPass);
        _snack(fr ? 'Nouveau code prêt. Transmettez-le à vos invités.' : 'New passcode ready. Share it with your invitees.');
      } else {
        setState(() => _isResetting = false);
      }
    } catch (_) {
      if (mounted) {
        setState(() => _isResetting = false);
        _snack(fr ? 'Le code n’a pas pu être changé. Réessayez.' : 'The passcode could not be changed. Try again.', error: true);
      }
    }
  }

  Future<void> _setApproval(bool next) async {
    final fr = context.isFrench;
    final meetingId = widget.meeting['id'];
    if (meetingId == null || _savingApproval) return;
    setState(() => _savingApproval = true);
    try {
      await ref.read(apiClientProvider).patch('/meetings/$meetingId/settings', data: {'require_approval': next});
      if (!mounted) return;
      setState(() => _requireApproval = next);
      widget.onSettingsChanged?.call({'require_approval': next});
      _snack(next
          ? (fr ? 'Les invités attendront que l’hôte les admette.' : 'Guests will wait until the host admits them.')
          : (fr ? 'Toute personne qui a le lien ou les identifiants entre directement.' : 'Anyone with the link or the ID and passcode joins directly.'));
    } catch (_) {
      if (mounted) _snack(fr ? 'La règle d’entrée n’a pas pu être changée.' : 'The joining rule could not be changed.', error: true);
    } finally {
      if (mounted) setState(() => _savingApproval = false);
    }
  }

  Future<void> _sendInvites() async {
    final fr = context.isFrench;
    final meetingId = widget.meeting['id'];
    final typed = _emails.text.split(RegExp(r'[\s,;]+')).map((e) => e.trim().toLowerCase()).where((e) => e.isNotEmpty).toSet().toList();
    if (meetingId == null || typed.isEmpty || _sendingInvites) return;
    final wrong = typed.where((e) => !_emailPattern.hasMatch(e)).toList();
    if (wrong.isNotEmpty) {
      setState(() => _inviteError = fr ? 'Adresse incorrecte : ${wrong.first}' : 'This address is not valid: ${wrong.first}');
      return;
    }
    setState(() {
      _sendingInvites = true;
      _inviteError = null;
    });
    try {
      final res = await ref.read(apiClientProvider).patch('/meetings/$meetingId/settings', data: {'invitee_emails': typed});
      if (!mounted) return;
      final data = res.data is Map ? Map<String, dynamic>.from(res.data as Map) : <String, dynamic>{};
      final sent = data['newly_invited'] is num ? (data['newly_invited'] as num).toInt() : 0;
      setState(() {
        _invitees = _inviteesOf(data['invitees']);
        if (data.containsKey('is_public')) _isPublic = data['is_public'] == true;
        _emails.clear();
      });
      widget.onSettingsChanged?.call({'invitees': _invitees, 'is_public': _isPublic});
      _snack(sent > 0
          ? (fr ? 'Invitation envoyée à $sent personne${sent > 1 ? 's' : ''}.' : 'Invitation sent to $sent ${sent == 1 ? 'person' : 'people'}.')
          : (fr ? 'Ces personnes étaient déjà invitées.' : 'These people were already invited.'));
    } catch (_) {
      if (mounted) _snack(fr ? 'Les invitations n’ont pas pu être envoyées.' : 'The invitations could not be sent.', error: true);
    } finally {
      if (mounted) setState(() => _sendingInvites = false);
    }
  }

  String get _link {
    final base = ApiEndpoints.siteUrl.replaceFirst(RegExp(r'/+$'), '');
    return '$base${_isPublic ? '' : '/app'}/meeting/$_roomCode${_passcode != null ? '#pwd=$_passcode' : ''}';
  }

  String get _hostName => '${widget.meeting['teacher_first_name'] ?? ''} ${widget.meeting['teacher_last_name'] ?? ''}'.trim();

  String? _when(bool fr) {
    final start = DateTime.tryParse('${widget.meeting['scheduled_start'] ?? ''}')?.toLocal();
    if (start == null) return null;
    final end = DateTime.tryParse('${widget.meeting['scheduled_end'] ?? ''}')?.toLocal();
    final locale = fr ? 'fr_FR' : 'en_US';
    final hour = DateFormat(fr ? 'HH:mm' : 'h:mm a', locale);
    final day = DateFormat('EEEE d MMMM', locale).format(start);
    return '$day · ${hour.format(start)}${end != null ? ' – ${hour.format(end)}' : ''}';
  }

  String _rule(bool fr) {
    final batch = (widget.meeting['batch_name'] ?? '').toString();
    if (_isPublic) {
      return _requireApproval
          ? (fr
              ? 'Ouvrez le lien (ou saisissez l’ID et le code sur la page de la réunion) puis patientez : l’hôte vous fera entrer.'
              : 'Open the link (or enter the meeting ID and passcode on the meeting page) and wait briefly until the host lets you in.')
          : (fr
              ? 'Toute personne qui a le lien, ou l’ID et le code, peut entrer dès que l’hôte a démarré la réunion.'
              : 'Anyone with the link, or the meeting ID and passcode, can join once the host starts the meeting.');
    }
    return batch.isNotEmpty
        ? (fr
            ? 'Les apprenants du groupe $batch entrent directement. Les autres se connectent, saisissent le code et attendent que l’hôte les admette.'
            : 'Students of $batch join directly. Everyone else signs in, enters the passcode and waits until the host lets them in.')
        : (fr
            ? 'Connectez-vous, saisissez le code et attendez que l’hôte vous admette.'
            : 'Sign in, enter the passcode and wait until the host lets you in.');
  }

  String _invitation(bool fr) {
    final title = (widget.meeting['title'] ?? (fr ? 'Réunion' : 'Meeting')).toString();
    final host = _hostName;
    final when = _when(fr);
    return [
      host.isNotEmpty
          ? (fr ? '$host vous invite à une réunion sur Learn French with Natives.' : '$host invites you to a meeting on Learn French with Natives.')
          : (fr ? 'Vous êtes invité(e) à une réunion sur Learn French with Natives.' : 'You are invited to a meeting on Learn French with Natives.'),
      '',
      title,
      ?when,
      '',
      '${fr ? 'Rejoindre' : 'Join'} : $_link',
      '${fr ? 'ID de réunion' : 'Meeting ID'} : $_roomCode',
      if (_passcode != null) '${fr ? 'Code' : 'Passcode'} : $_passcode',
      '',
      _rule(fr),
    ].join('\n');
  }

  void _copy(String text, String done) {
    Clipboard.setData(ClipboardData(text: text));
    _snack(done);
  }

  Future<void> _emailIt(bool fr) async {
    final title = (widget.meeting['title'] ?? '').toString();
    final subject = fr ? 'Invitation à la réunion : $title' : 'Meeting invitation: $title';
    final uri = Uri.parse('mailto:?subject=${Uri.encodeComponent(subject)}&body=${Uri.encodeComponent(_invitation(fr))}');
    var opened = false;
    try {
      opened = await launchUrl(uri, mode: LaunchMode.externalApplication);
    } catch (_) {}
    if (!opened && mounted) {
      _snack(fr ? 'Aucune application de messagerie n’a pu s’ouvrir. L’invitation peut être copiée.' : 'No mail app could be opened. You can copy the invitation instead.', error: true);
    }
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final title = (widget.meeting['title'] ?? (fr ? 'Réunion' : 'Meeting')).toString();
    final batchName = (widget.meeting['batch_name'] ?? '').toString();
    final when = _when(fr);
    final shownLink = _link.replaceFirst(RegExp(r'^https?://'), '');
    final maskedLink = _revealPasscode ? shownLink : shownLink.replaceFirst(RegExp(r'pwd=.*$'), 'pwd=••••••');

    return Container(
      height: MediaQuery.of(context).size.height * 0.88,
      padding: EdgeInsets.only(top: 16, bottom: MediaQuery.viewInsetsOf(context).bottom),
      decoration: const BoxDecoration(
        color: AppColors.pureWhite,
        borderRadius: BorderRadius.vertical(top: Radius.circular(24)),
      ),
      child: Column(
        children: [
          // Handle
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
          const SizedBox(height: 12),

          // Header
          Padding(
            padding: const EdgeInsets.only(left: 24, right: 12),
            child: Row(
              children: [
                Container(
                  padding: const EdgeInsets.all(10),
                  decoration: BoxDecoration(
                    color: widget.isCreated ? AppColors.goodBg : AppColors.frenchNavy.withValues(alpha: 0.08),
                    borderRadius: BorderRadius.circular(12),
                  ),
                  child: Icon(
                    widget.isCreated ? Icons.check_circle_outline : Icons.share_outlined,
                    color: widget.isCreated ? AppColors.good : AppColors.frenchNavy,
                    size: 24,
                  ),
                ),
                const SizedBox(width: 14),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        widget.isCreated ? (fr ? 'RÉUNION CRÉÉE' : 'MEETING CREATED') : (fr ? 'ACCÈS ET PARTAGE' : 'SHARE & ACCESS'),
                        style: AppTypography.caption.copyWith(
                          color: widget.isCreated ? AppColors.good : AppColors.frenchNavy,
                          fontWeight: FontWeight.w700,
                          letterSpacing: 1.1,
                        ),
                      ),
                      Text(
                        fr ? 'Inviter à la réunion' : 'Invite to the meeting',
                        style: AppTypography.titleMedium.copyWith(fontWeight: FontWeight.w700),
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
          ),
          const Divider(height: 24, color: AppColors.borderSoft),

          // Content
          Expanded(
            child: SingleChildScrollView(
              padding: const EdgeInsets.symmetric(horizontal: 24, vertical: 8),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  // The meeting
                  Container(
                    width: double.infinity,
                    padding: const EdgeInsets.all(16),
                    decoration: BoxDecoration(
                      color: AppColors.surfaceSoft,
                      borderRadius: BorderRadius.circular(14),
                      border: Border.all(color: AppColors.borderSoft),
                    ),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          title,
                          style: AppTypography.titleMedium.copyWith(
                            fontWeight: FontWeight.w700,
                            color: AppColors.frenchNavy,
                          ),
                        ),
                        if (when != null) ...[
                          const SizedBox(height: 4),
                          _metaLine(Icons.schedule, when),
                        ],
                        const SizedBox(height: 4),
                        _metaLine(
                          _isPublic ? Icons.public : Icons.groups_outlined,
                          _isPublic
                              ? (fr ? 'Réunion publique : ouverte aux invités externes' : 'Public meeting: open to external guests')
                              : (batchName.isNotEmpty ? batchName : (fr ? 'Classe de groupe' : 'Batch class')),
                        ),
                      ],
                    ),
                  ),
                  const SizedBox(height: 20),

                  // Meeting ID
                  Text(
                    fr ? 'ID de réunion' : 'Meeting ID',
                    style: AppTypography.label.copyWith(fontWeight: FontWeight.w700),
                  ),
                  const SizedBox(height: 8),
                  _box(
                    child: Row(
                      children: [
                        const Icon(Icons.tag, color: AppColors.frenchNavy, size: 20),
                        const SizedBox(width: 12),
                        Expanded(
                          child: SelectableText(
                            _roomCode,
                            style: AppTypography.bodyMedium.copyWith(
                              fontWeight: FontWeight.w700,
                              fontFamily: 'monospace',
                              letterSpacing: 1.2,
                              color: AppColors.ink,
                            ),
                          ),
                        ),
                        IconButton(
                          icon: const Icon(Icons.copy, size: 18, color: AppColors.frenchNavy),
                          tooltip: fr ? 'Copier l’ID' : 'Copy the ID',
                          onPressed: () => _copy(_roomCode, fr ? 'ID de réunion copié' : 'Meeting ID copied'),
                        ),
                      ],
                    ),
                  ),
                  const SizedBox(height: 18),

                  // Passcode
                  Row(
                    children: [
                      Expanded(
                        child: Text(
                          fr ? 'Code d’accès' : 'Passcode',
                          style: AppTypography.label.copyWith(fontWeight: FontWeight.w700),
                        ),
                      ),
                      if (_isResetting)
                        const Padding(
                          padding: EdgeInsets.symmetric(horizontal: 12, vertical: 12),
                          child: SizedBox(
                            width: 14,
                            height: 14,
                            child: CircularProgressIndicator(strokeWidth: 2, color: AppColors.frenchNavy),
                          ),
                        )
                      else
                        TextButton.icon(
                          onPressed: _resetPasscode,
                          style: TextButton.styleFrom(
                            foregroundColor: AppColors.frenchNavy,
                            minimumSize: const Size(0, 44),
                            padding: const EdgeInsets.symmetric(horizontal: 8),
                          ),
                          icon: const Icon(Icons.refresh, size: 16),
                          label: Text(
                            fr ? 'Nouveau code' : 'New passcode',
                            style: AppTypography.caption.copyWith(color: AppColors.frenchNavy, fontWeight: FontWeight.w700),
                          ),
                        ),
                    ],
                  ),
                  _box(
                    child: Row(
                      children: [
                        const Icon(Icons.lock_outline, color: AppColors.frenchNavy, size: 20),
                        const SizedBox(width: 12),
                        Expanded(
                          child: Text(
                            _passcode != null ? (_revealPasscode ? _passcode! : '••••••') : (fr ? 'Aucun code' : 'No passcode'),
                            style: AppTypography.bodyMedium.copyWith(
                              fontWeight: FontWeight.w700,
                              fontFamily: 'monospace',
                              letterSpacing: 2.0,
                              color: AppColors.ink,
                            ),
                          ),
                        ),
                        if (_passcode != null) ...[
                          IconButton(
                            icon: Icon(
                              _revealPasscode ? Icons.visibility_off : Icons.visibility,
                              size: 18,
                              color: AppColors.textMuted,
                            ),
                            tooltip: _revealPasscode ? (fr ? 'Masquer' : 'Hide') : (fr ? 'Afficher' : 'Show'),
                            onPressed: () => setState(() => _revealPasscode = !_revealPasscode),
                          ),
                          IconButton(
                            icon: const Icon(Icons.copy, size: 18, color: AppColors.frenchNavy),
                            tooltip: fr ? 'Copier le code' : 'Copy the passcode',
                            onPressed: () => _copy(_passcode!, fr ? 'Code copié' : 'Passcode copied'),
                          ),
                        ],
                      ],
                    ),
                  ),
                  const SizedBox(height: 18),

                  // Link
                  Text(
                    fr ? 'Lien de la réunion' : 'Meeting link',
                    style: AppTypography.label.copyWith(fontWeight: FontWeight.w700),
                  ),
                  const SizedBox(height: 8),
                  _box(
                    child: Row(
                      children: [
                        const Icon(Icons.link, color: AppColors.frenchNavy, size: 20),
                        const SizedBox(width: 12),
                        Expanded(
                          child: Text(
                            maskedLink,
                            maxLines: 2,
                            overflow: TextOverflow.ellipsis,
                            style: AppTypography.caption.copyWith(color: AppColors.text),
                          ),
                        ),
                        IconButton(
                          icon: const Icon(Icons.copy, size: 18, color: AppColors.frenchNavy),
                          tooltip: fr ? 'Copier le lien' : 'Copy the link',
                          onPressed: () => _copy(_link, fr ? 'Lien copié' : 'Link copied'),
                        ),
                      ],
                    ),
                  ),
                  if (_passcode != null) ...[
                    const SizedBox(height: 6),
                    Text(
                      _isPublic
                          ? (fr
                              ? 'Le lien contient le code : un invité externe entre sans compte.'
                              : 'The link carries the passcode: an external guest joins without an account.')
                          : (fr
                              ? 'Le lien contient le code : la personne n’a plus qu’à se connecter et demander à entrer.'
                              : 'The link carries the passcode: people only need to sign in and ask to join.'),
                      style: AppTypography.caption.copyWith(color: AppColors.textMuted, height: 1.35),
                    ),
                  ],
                  const SizedBox(height: 20),

                  if (widget.manageAccess && _isPublic) ...[
                    _accessSection(fr),
                    const SizedBox(height: 20),
                  ],

                  // Who can join
                  Container(
                    padding: const EdgeInsets.all(14),
                    decoration: BoxDecoration(
                      color: AppColors.frenchGoldBg.withValues(alpha: 0.6),
                      borderRadius: BorderRadius.circular(12),
                      border: Border.all(color: AppColors.frenchGold.withValues(alpha: 0.3)),
                    ),
                    child: Row(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        const Icon(Icons.info_outline, color: AppColors.frenchGold, size: 20),
                        const SizedBox(width: 10),
                        Expanded(
                          child: Text(
                            _rule(fr),
                            style: AppTypography.caption.copyWith(
                              color: AppColors.ink,
                              height: 1.35,
                            ),
                          ),
                        ),
                      ],
                    ),
                  ),
                  const SizedBox(height: 24),

                  CustomButton(
                    width: double.infinity,
                    text: fr ? 'Copier l’invitation' : 'Copy the invitation',
                    icon: Icons.content_copy,
                    onPressed: () => _copy(_invitation(fr), fr ? 'Invitation copiée' : 'Invitation copied'),
                  ),
                  const SizedBox(height: 12),
                  CustomButton(
                    width: double.infinity,
                    text: fr ? 'Envoyer par e-mail' : 'Email it',
                    icon: Icons.mail_outline,
                    variant: ButtonVariant.secondary,
                    onPressed: () => _emailIt(fr),
                  ),
                  const SizedBox(height: 12),
                  CustomButton(
                    width: double.infinity,
                    text: widget.isCreated ? (fr ? 'Terminé' : 'Done') : (fr ? 'Fermer' : 'Close'),
                    variant: ButtonVariant.ghost,
                    onPressed: () => Navigator.pop(context),
                  ),
                  const SizedBox(height: 12),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }

  /// The joining rule and the email invitations of a public meeting.
  Widget _accessSection(bool fr) {
    return Container(
      width: double.infinity,
      padding: const EdgeInsets.fromLTRB(14, 6, 14, 14),
      decoration: BoxDecoration(
        color: AppColors.surfaceSoft,
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: AppColors.border),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          SwitchListTile.adaptive(
            contentPadding: EdgeInsets.zero,
            value: _requireApproval,
            onChanged: _savingApproval ? null : _setApproval,
            title: Text(
              fr ? 'L’hôte admet chaque invité' : 'The host admits each guest',
              style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink),
            ),
            subtitle: Text(
              _requireApproval
                  ? (fr ? 'Les invités patientent dans la salle d’attente.' : 'Guests wait in the lobby until admitted.')
                  : (fr ? 'Avec le lien ou les identifiants, on entre directement.' : 'With the link or the ID and passcode, people join directly.'),
              style: AppTypography.caption.copyWith(color: AppColors.textMuted),
            ),
          ),
          const Divider(height: 16, color: AppColors.border),
          Text(
            '${fr ? 'Invitations par e-mail' : 'Email invitations'} (${_invitees.length})',
            style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink),
          ),
          if (_invitees.isNotEmpty) ...[
            const SizedBox(height: 8),
            Wrap(
              spacing: 6,
              runSpacing: 6,
              children: [
                for (final inv in _invitees)
                  Container(
                    padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                    decoration: BoxDecoration(
                      color: AppColors.pureWhite,
                      borderRadius: BorderRadius.circular(6),
                      border: Border.all(color: AppColors.border),
                    ),
                    child: Row(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        Icon(
                          inv['notified_at'] != null ? Icons.mark_email_read_outlined : Icons.mail_outline,
                          size: 13,
                          color: inv['notified_at'] != null ? AppColors.good : AppColors.textMuted,
                        ),
                        const SizedBox(width: 5),
                        Flexible(
                          child: Text(
                            (inv['email'] ?? '').toString(),
                            overflow: TextOverflow.ellipsis,
                            style: AppTypography.caption.copyWith(color: AppColors.text, fontSize: 11.5),
                          ),
                        ),
                      ],
                    ),
                  ),
              ],
            ),
          ],
          const SizedBox(height: 10),
          TextField(
            controller: _emails,
            keyboardType: TextInputType.emailAddress,
            minLines: 1,
            maxLines: 3,
            style: AppTypography.bodySmall,
            onChanged: (_) {
              if (_inviteError != null) setState(() => _inviteError = null);
            },
            decoration: InputDecoration(
              isDense: true,
              filled: true,
              fillColor: AppColors.pureWhite,
              hintText: fr ? 'Adresses séparées par une virgule' : 'Addresses separated by a comma',
              hintStyle: AppTypography.caption.copyWith(color: AppColors.textMuted),
              errorText: _inviteError,
              contentPadding: const EdgeInsets.symmetric(horizontal: 12, vertical: 12),
              border: OutlineInputBorder(borderRadius: BorderRadius.circular(8), borderSide: const BorderSide(color: AppColors.border)),
              enabledBorder: OutlineInputBorder(borderRadius: BorderRadius.circular(8), borderSide: const BorderSide(color: AppColors.border)),
            ),
          ),
          const SizedBox(height: 8),
          Align(
            alignment: Alignment.centerRight,
            child: CustomButton(
              text: fr ? 'Envoyer l’invitation' : 'Send the invitation',
              icon: Icons.send_outlined,
              height: 44,
              isLoading: _sendingInvites,
              onPressed: _sendingInvites ? null : _sendInvites,
            ),
          ),
          const SizedBox(height: 4),
          Text(
            fr
                ? 'Chaque personne reçoit le lien, l’ID et le code de la réunion.'
                : 'Each person receives the link, the meeting ID and the passcode.',
            style: AppTypography.caption.copyWith(color: AppColors.textMuted),
          ),
        ],
      ),
    );
  }

  Widget _metaLine(IconData icon, String text) => Row(
        children: [
          Icon(icon, size: 16, color: AppColors.textMuted),
          const SizedBox(width: 6),
          Expanded(
            child: Text(text, style: AppTypography.caption.copyWith(color: AppColors.textMuted)),
          ),
        ],
      );

  Widget _box({required Widget child}) => Container(
        padding: const EdgeInsets.only(left: 16, right: 4, top: 4, bottom: 4),
        constraints: const BoxConstraints(minHeight: 48),
        decoration: BoxDecoration(
          color: AppColors.frenchPaper,
          borderRadius: BorderRadius.circular(12),
          border: Border.all(color: AppColors.border),
        ),
        child: child,
      );
}
