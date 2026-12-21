import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import '../../../core/constants/app_colors.dart';
import '../../../core/constants/app_typography.dart';
import '../../../core/localization/translations.dart';
import '../common/admin_kit.dart';

/// Where a calendar event stands: live, opening, over or still to come.
({String label, Color color, IconData? icon}) calendarEventStatus(Map<String, dynamic> ev, bool fr) {
  switch (J.s(ev['status']).toLowerCase()) {
    case 'active':
      return (label: fr ? 'En direct' : 'Live', color: AppColors.good, icon: Icons.sensors);
    case 'waiting':
      return (label: fr ? 'Ouverture' : 'Opening', color: AppColors.warn, icon: Icons.meeting_room_outlined);
    case 'ended':
      return (label: fr ? 'Terminée' : 'Ended', color: AppColors.textMuted, icon: null);
    case 'cancelled':
      return (label: fr ? 'Annulée' : 'Cancelled', color: AppColors.textMuted, icon: null);
    default:
      return (label: fr ? 'Programmée' : 'Scheduled', color: AppColors.adminAccent, icon: null);
  }
}

/// What kind of meeting an event is: a demo, a public meeting or a class.
({String label, Color color, IconData icon}) calendarEventKind(Map<String, dynamic> ev, bool fr) {
  final kind = J.s(ev['meeting_kind']);
  if (kind == 'demo') return (label: fr ? 'Démo' : 'Demo', color: const Color(0xFF7C3AED), icon: Icons.support_agent_outlined);
  if (kind == 'admin' || kind == 'public' || ev['is_public'] == true) {
    return (label: fr ? 'Publique' : 'Public', color: AppColors.good, icon: Icons.public);
  }
  return (label: fr ? 'Cours' : 'Class', color: AppColors.adminAccent, icon: Icons.groups_outlined);
}

/// "14:00 – 15:00", or the start alone when the end is unknown.
String calendarEventHours(BuildContext context, Map<String, dynamic> ev) {
  final start = J.date(ev['scheduled_start'] ?? ev['started_at']);
  final end = J.date(ev['scheduled_end']);
  if (start == null) return '';
  return end == null ? AdminFmt.time(context, start) : '${AdminFmt.time(context, start)} – ${AdminFmt.time(context, end)}';
}

/// One event of the admin calendar: who hosts it, how to get in, who was
/// invited, and the way into the room.
class CalendarEventDetail extends StatefulWidget {
  final Map<String, dynamic> event;
  final VoidCallback onJoin;
  final VoidCallback? onShare;
  final VoidCallback? onFilterHost;

  const CalendarEventDetail({super.key, required this.event, required this.onJoin, this.onShare, this.onFilterHost});

  @override
  State<CalendarEventDetail> createState() => _CalendarEventDetailState();
}

class _CalendarEventDetailState extends State<CalendarEventDetail> {
  bool _showPasscode = false;

  void _copy(String text, String done) {
    Clipboard.setData(ClipboardData(text: text));
    adminToast(context, done);
  }

  String _demoStatus(String s, bool fr) {
    switch (s) {
      case 'new':
        return fr ? 'Nouvelle demande' : 'New request';
      case 'contacted':
        return fr ? 'Contacté' : 'Contacted';
      case 'demo_scheduled':
        return fr ? 'Démo planifiée' : 'Demo scheduled';
      case 'completed':
        return fr ? 'Démo faite' : 'Demo completed';
      case 'cancelled':
        return fr ? 'Annulée' : 'Cancelled';
      default:
        return s;
    }
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final event = widget.event;
    final st = J.s(event['status']).toLowerCase();
    final code = J.s(event['code']).isNotEmpty ? J.s(event['code']) : J.s(event['room_name']);
    final pass = J.s(event['passcode']);
    final link = J.s(event['public_link']);
    final hostName = J.name(event, first: 'teacher_first_name', last: 'teacher_last_name');
    final hostRole = J.s(event['teacher_role']);
    final invitees = event['invitees'] is List ? (event['invitees'] as List).whereType<Map>().toList() : <Map>[];
    final over = st == 'ended' || st == 'cancelled';
    final isPublic = event['is_public'] == true;
    final approval = event['require_approval'] != false;
    final status = calendarEventStatus(event, fr);
    final kind = calendarEventKind(event, fr);
    final start = J.date(event['scheduled_start'] ?? event['started_at']);
    final end = J.date(event['scheduled_end']);
    final minutes = start != null && end != null && end.isAfter(start) ? end.difference(start).inMinutes : 0;
    final description = J.s(event['description']).trim();
    final batch = J.s(event['batch_name']);
    final isClass = !isPublic && J.s(event['meeting_kind']) != 'demo';

    final String joinLabel;
    if (st == 'active') {
      joinLabel = fr ? 'Rejoindre' : 'Rejoin';
    } else if (st == 'waiting') {
      joinLabel = fr ? 'Continuer' : 'Continue';
    } else {
      joinLabel = isClass ? (fr ? 'Démarrer le cours' : 'Start class') : (fr ? 'Démarrer la réunion' : 'Start meeting');
    }

    return AdminPanel(
      title: J.s(event['title']),
      subtitle: start == null
          ? null
          : '${AdminFmt.weekdayDay(context, start)} · ${calendarEventHours(context, event)}${minutes > 0 ? ' · $minutes min' : ''}',
      actions: [
        if (!over && widget.onShare != null) AdminButton(fr ? 'Inviter' : 'Invite', icon: Icons.link, primary: false, onPressed: widget.onShare),
        if (!over) AdminButton(joinLabel, icon: Icons.videocam, onPressed: widget.onJoin),
      ],
      children: [
        const SizedBox(height: 4),
        Wrap(
          spacing: 6,
          runSpacing: 6,
          children: [
            Pill(status.label, color: status.color, icon: status.icon),
            Pill(kind.label, color: kind.color, icon: kind.icon),
            if (isPublic)
              Pill(
                approval ? (fr ? 'Admission par l’hôte' : 'Host approval required') : (fr ? 'Entrée directe par le lien' : 'Direct link entry'),
                color: approval ? AppColors.warn : const Color(0xFF0284C7),
              ),
            if (batch.isNotEmpty) Pill(batch, color: AppColors.textMuted, icon: Icons.groups_outlined),
          ],
        ),
        if (hostName.isNotEmpty) ...[
          PanelSection(fr ? 'Hôte' : 'Host'),
          AdminCard(
            padding: const EdgeInsets.all(12),
            child: Row(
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
                          Text(hostName, style: AppTypography.bodyMedium.copyWith(fontWeight: FontWeight.w700)),
                          if (hostRole.isNotEmpty)
                            Pill(
                              hostRole == 'admin' ? 'Admin' : (fr ? 'Prof' : 'Teacher'),
                              color: hostRole == 'admin' ? AppColors.adminAccent : const Color(0xFF0284C7),
                            ),
                        ],
                      ),
                      if (J.s(event['teacher_email']).isNotEmpty)
                        Text(J.s(event['teacher_email']), style: AppTypography.caption.copyWith(color: AppColors.textMuted)),
                    ],
                  ),
                ),
                if (widget.onFilterHost != null)
                  TextButton(
                    onPressed: widget.onFilterHost,
                    style: TextButton.styleFrom(foregroundColor: AppColors.adminAccent, minimumSize: const Size(0, 44)),
                    child: Text(fr ? 'Son calendrier' : 'Their calendar'),
                  ),
              ],
            ),
          ),
        ],
        if (J.s(event['demo_full_name']).isNotEmpty) ...[
          PanelSection(fr ? 'Prospect de la démo' : 'Demo prospect'),
          AdminCard(
            padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 6),
            child: Column(
              children: [
                InfoRow(icon: Icons.person_outline, label: fr ? 'Nom' : 'Name', value: J.s(event['demo_full_name'])),
                if (J.s(event['demo_email']).isNotEmpty) InfoRow(icon: Icons.mail_outline, label: 'E-mail', value: J.s(event['demo_email'])),
                if (J.s(event['demo_country']).isNotEmpty) InfoRow(icon: Icons.public, label: fr ? 'Pays' : 'Country', value: J.s(event['demo_country'])),
                if (J.s(event['demo_status']).isNotEmpty)
                  InfoRow(icon: Icons.flag_outlined, label: fr ? 'Demande' : 'Request', value: _demoStatus(J.s(event['demo_status']), fr)),
              ],
            ),
          ),
        ],
        if (description.isNotEmpty) ...[
          const PanelSection('Notes'),
          AdminCard(
            padding: const EdgeInsets.all(12),
            child: Text(description, style: AppTypography.bodySmall.copyWith(color: AppColors.text, height: 1.45)),
          ),
        ],
        PanelSection(fr ? 'Accès' : 'Access'),
        AdminCard(
          padding: const EdgeInsets.fromLTRB(14, 6, 4, 6),
          child: Column(
            children: [
              InfoRow(
                icon: Icons.tag,
                label: fr ? 'ID de réunion' : 'Meeting ID',
                value: code,
                trailing: code.isEmpty
                    ? null
                    : IconButton(
                        icon: const Icon(Icons.copy, size: 18, color: AppColors.adminAccent),
                        tooltip: fr ? 'Copier l’ID' : 'Copy the ID',
                        onPressed: () => _copy(code, fr ? 'ID de réunion copié' : 'Meeting ID copied'),
                      ),
              ),
              if (pass.isNotEmpty)
                InfoRow(
                  icon: Icons.lock_outline,
                  label: fr ? 'Code d’accès' : 'Passcode',
                  value: _showPasscode ? pass : '••••••',
                  trailing: Row(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      IconButton(
                        icon: Icon(_showPasscode ? Icons.visibility_off_outlined : Icons.visibility_outlined, size: 18, color: AppColors.textMuted),
                        tooltip: _showPasscode ? (fr ? 'Masquer' : 'Hide') : (fr ? 'Afficher' : 'Show'),
                        onPressed: () => setState(() => _showPasscode = !_showPasscode),
                      ),
                      IconButton(
                        icon: const Icon(Icons.copy, size: 18, color: AppColors.adminAccent),
                        tooltip: fr ? 'Copier le code' : 'Copy the passcode',
                        onPressed: () => _copy(pass, fr ? 'Code copié' : 'Passcode copied'),
                      ),
                    ],
                  ),
                ),
              if (link.isNotEmpty)
                InfoRow(
                  icon: Icons.link,
                  label: fr ? 'Lien d’invitation' : 'Invitation link',
                  // The link carries the passcode: it is shown only with it.
                  value: _showPasscode ? link : link.replaceFirst(RegExp(r'pwd=.*$'), 'pwd=••••••'),
                  trailing: IconButton(
                    icon: const Icon(Icons.copy, size: 18, color: AppColors.adminAccent),
                    tooltip: fr ? 'Copier le lien' : 'Copy the link',
                    onPressed: () => _copy(link, fr ? 'Lien copié' : 'Link copied'),
                  ),
                ),
            ],
          ),
        ),
        if (invitees.isNotEmpty) ...[
          PanelSection('${fr ? 'Invités par e-mail' : 'Invited by email'} (${invitees.length})'),
          Wrap(
            spacing: 6,
            runSpacing: 6,
            children: [
              for (final inv in invitees)
                Pill(
                  J.s(inv['email']),
                  color: inv['notified_at'] != null ? AppColors.good : AppColors.adminAccent,
                  icon: inv['notified_at'] != null ? Icons.mark_email_read_outlined : Icons.mail_outline,
                ),
            ],
          ),
        ],
      ],
    );
  }
}
