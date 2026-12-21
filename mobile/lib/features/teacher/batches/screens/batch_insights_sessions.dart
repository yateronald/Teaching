import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:intl/intl.dart';
import 'package:url_launcher/url_launcher.dart';
import '../../../../core/constants/app_colors.dart';
import '../../../../core/constants/app_typography.dart';
import '../../../../core/localization/translations.dart';
import '../../../admin/common/admin_kit.dart';

// The Sessions tab of the batch insights: every class planned for the batch
// (GET /schedules/batch/:id), what was held, what comes next.

String _typeLabel(String type, bool fr) {
  switch (type) {
    case 'class':
      return fr ? 'Cours' : 'Class';
    case 'quiz':
      return 'Quiz';
    case 'exam':
      return fr ? 'Examen' : 'Exam';
    case 'meeting':
      return fr ? 'Réunion' : 'Meeting';
    default:
      return type.isEmpty ? (fr ? 'Séance' : 'Session') : type;
  }
}

Color _typeColor(String type, Color accent) {
  switch (type) {
    case 'quiz':
      return AppColors.warn;
    case 'exam':
      return AppColors.bad;
    case 'meeting':
      return const Color(0xFF0891B2);
    default:
      return accent;
  }
}

bool _cancelled(Map<String, dynamic> s) => J.s(s['status']) == 'cancelled';

bool _done(Map<String, dynamic> s) {
  final end = J.date(s['end_time']);
  return end != null && !end.isAfter(DateTime.now());
}

String _statusLabel(Map<String, dynamic> s, bool fr) {
  if (_cancelled(s)) return fr ? 'Annulée' : 'Cancelled';
  return _done(s) ? (fr ? 'Passée' : 'Held') : (fr ? 'À venir' : 'Upcoming');
}

Color _statusColor(Map<String, dynamic> s, Color accent) {
  if (_cancelled(s)) return AppColors.bad;
  return _done(s) ? AppColors.textMuted : accent;
}

String _place(Map<String, dynamic> s, bool fr) {
  if (J.s(s['location_mode']) == 'physical') return J.s(s['location']).isEmpty ? (fr ? 'En présentiel' : 'In person') : J.s(s['location']);
  return fr ? 'En ligne' : 'Online';
}

String _hours(BuildContext context, Map<String, dynamic> s) =>
    '${AdminFmt.time(context, J.date(s['start_time']))} – ${AdminFmt.time(context, J.date(s['end_time']))}';

String _capital(String text) => text.isEmpty ? text : text[0].toUpperCase() + text.substring(1);

class InsightsSessionsTab extends StatelessWidget {
  /// Null while the schedule is loading.
  final List<Map<String, dynamic>>? sessions;
  final bool failed;
  final Color accent;
  final VoidCallback onRetry;
  const InsightsSessionsTab({super.key, required this.sessions, required this.failed, required this.accent, required this.onRetry});

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final locale = fr ? 'fr_FR' : 'en_US';
    if (sessions == null) {
      return const Padding(padding: EdgeInsets.symmetric(vertical: 40), child: AdminLoading());
    }
    if (failed) {
      return AdminCard(
        child: Column(
          children: [
            AdminEmpty(icon: Icons.cloud_off_outlined, title: fr ? 'Le planning n’a pas pu être chargé' : 'The schedule couldn’t be loaded'),
            AdminButton(fr ? 'Réessayer' : 'Try again', icon: Icons.refresh, primary: false, onPressed: onRetry),
          ],
        ),
      );
    }

    final list = [...sessions!]..sort((a, b) => (J.date(a['start_time']) ?? DateTime(0)).compareTo(J.date(b['start_time']) ?? DateTime(0)));
    final upcoming = [for (final s in list) if (!_cancelled(s) && !_done(s)) s];
    final past = [for (final s in list) if (!_cancelled(s) && _done(s)) s];
    final cancelled = list.where(_cancelled).length;
    final next = upcoming.isEmpty ? null : upcoming.first;

    final months = <String, List<Map<String, dynamic>>>{};
    for (final s in list) {
      final d = J.date(s['start_time']);
      if (d == null) continue;
      months.putIfAbsent(_capital(DateFormat('MMMM yyyy', locale).format(d)), () => []).add(s);
    }

    void open(Map<String, dynamic> s) => showAdminPanel<void>(context, builder: (_) => SessionDetailPanel(session: s, accent: accent));

    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        AdminGrid(
          minTileWidth: 150,
          maxColumns: 4,
          spacing: 10,
          children: [
            StatTile(label: fr ? 'Séances' : 'Sessions', value: '${list.length}', sub: fr ? 'Prévues pour cette promotion' : 'Scheduled for this batch', icon: Icons.event_note_outlined, color: accent),
            StatTile(label: fr ? 'Passées' : 'Held', value: '${past.length}', sub: fr ? 'Ont déjà eu lieu' : 'Already took place', icon: Icons.event_available_outlined, color: AppColors.good),
            StatTile(
              label: fr ? 'À venir' : 'Upcoming',
              value: '${upcoming.length}',
              sub: next == null ? (fr ? 'Rien de prévu' : 'Nothing planned') : (fr ? 'Prochaine le ${AdminFmt.dayShort(context, J.date(next['start_time']))}' : 'Next ${AdminFmt.dayShort(context, J.date(next['start_time']))}'),
              icon: Icons.schedule,
              color: const Color(0xFF0891B2),
            ),
            StatTile(
              label: fr ? 'Annulées' : 'Cancelled',
              value: '$cancelled',
              sub: fr ? 'Horaires dans votre fuseau' : 'Times in your time zone',
              icon: Icons.event_busy_outlined,
              color: cancelled > 0 ? AppColors.bad : AppColors.textMuted,
            ),
          ],
        ),
        if (next != null) ...[
          const SizedBox(height: 14),
          AdminCard(
            padding: EdgeInsets.zero,
            child: InkWell(
              onTap: () => open(next),
              borderRadius: BorderRadius.circular(14),
              child: Padding(
                padding: const EdgeInsets.all(14),
                child: Row(
                  children: [
                    _DateBlock(date: J.date(next['start_time']), color: accent, monthFirst: true),
                    const SizedBox(width: 12),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            fr ? 'PROCHAINE SÉANCE' : 'NEXT SESSION',
                            style: AppTypography.caption.copyWith(color: accent, fontWeight: FontWeight.w800, fontSize: 10.5, letterSpacing: 0.6),
                          ),
                          const SizedBox(height: 2),
                          Text(J.s(next['title']), maxLines: 2, overflow: TextOverflow.ellipsis, style: AppTypography.bodyMedium.copyWith(fontWeight: FontWeight.w800, color: AppColors.ink)),
                          Text(
                            '${_capital(DateFormat('EEEE', locale).format(J.date(next['start_time']) ?? DateTime.now()))} · ${_hours(context, next)}',
                            style: AppTypography.caption.copyWith(color: AppColors.textMuted),
                          ),
                        ],
                      ),
                    ),
                    const SizedBox(width: 8),
                    Pill(_typeLabel(J.s(next['type']), fr), color: _typeColor(J.s(next['type']), accent)),
                  ],
                ),
              ),
            ),
          ),
        ],
        const SizedBox(height: 14),
        AdminCard(
          title: fr ? 'Toutes les séances' : 'All sessions',
          icon: Icons.calendar_month_outlined,
          accent: accent,
          padding: const EdgeInsets.fromLTRB(6, 0, 6, 8),
          child: list.isEmpty
              ? Padding(
                  padding: const EdgeInsets.all(12),
                  child: Text(
                    fr ? 'Aucune séance n’est encore prévue pour cette promotion.' : 'No sessions scheduled for this batch yet.',
                    style: AppTypography.bodySmall.copyWith(color: AppColors.textMuted),
                  ),
                )
              : Column(
                  crossAxisAlignment: CrossAxisAlignment.stretch,
                  children: [
                    for (final m in months.entries) ...[
                      Padding(
                        padding: const EdgeInsets.fromLTRB(10, 12, 10, 4),
                        child: Text(
                          '${m.key} · ${m.value.length}',
                          style: AppTypography.caption.copyWith(fontWeight: FontWeight.w800, color: AppColors.textMuted),
                        ),
                      ),
                      for (final s in m.value)
                        InkWell(
                          onTap: () => open(s),
                          borderRadius: BorderRadius.circular(10),
                          child: ConstrainedBox(
                            constraints: const BoxConstraints(minHeight: 56),
                            child: Padding(
                              padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 8),
                              child: Opacity(
                                opacity: _cancelled(s) || _done(s) ? 0.72 : 1,
                                child: Row(
                                  children: [
                                    _DateBlock(date: J.date(s['start_time']), color: AppColors.ink, locale: locale),
                                    const SizedBox(width: 10),
                                    Container(width: 3, height: 34, decoration: BoxDecoration(color: _typeColor(J.s(s['type']), accent), borderRadius: BorderRadius.circular(2))),
                                    const SizedBox(width: 10),
                                    Expanded(
                                      child: Column(
                                        crossAxisAlignment: CrossAxisAlignment.start,
                                        children: [
                                          Text(
                                            J.s(s['title']),
                                            maxLines: 1,
                                            overflow: TextOverflow.ellipsis,
                                            style: AppTypography.bodySmall.copyWith(
                                              fontWeight: FontWeight.w700,
                                              color: AppColors.ink,
                                              decoration: _cancelled(s) ? TextDecoration.lineThrough : null,
                                            ),
                                          ),
                                          Text('${_hours(context, s)} · ${_place(s, fr)}', maxLines: 1, overflow: TextOverflow.ellipsis, style: AppTypography.caption.copyWith(color: AppColors.textMuted)),
                                        ],
                                      ),
                                    ),
                                    const SizedBox(width: 8),
                                    Pill(_statusLabel(s, fr), color: _statusColor(s, accent)),
                                  ],
                                ),
                              ),
                            ),
                          ),
                        ),
                    ],
                  ],
                ),
        ),
      ],
    );
  }
}

class _DateBlock extends StatelessWidget {
  final DateTime? date;
  final Color color;
  final bool monthFirst;
  final String? locale;
  const _DateBlock({required this.date, required this.color, this.monthFirst = false, this.locale});

  @override
  Widget build(BuildContext context) {
    final l = locale ?? (context.isFrench ? 'fr_FR' : 'en_US');
    final d = date;
    final small = d == null ? '' : DateFormat(monthFirst ? 'MMM' : 'EEE', l).format(d).replaceAll('.', '');
    final day = Text(d == null ? '–' : '${d.day}', style: AppTypography.titleMedium.copyWith(fontWeight: FontWeight.w800, color: color, height: 1.1));
    final sub = Text(small, style: AppTypography.caption.copyWith(color: AppColors.textMuted, fontSize: 11, fontWeight: FontWeight.w700));
    return SizedBox(
      width: 40,
      child: Column(children: monthFirst ? [sub, day] : [day, sub]),
    );
  }
}

/// One session: when, where, its status and its description.
class SessionDetailPanel extends StatelessWidget {
  final Map<String, dynamic> session;
  final Color accent;
  const SessionDetailPanel({super.key, required this.session, required this.accent});

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final locale = fr ? 'fr_FR' : 'en_US';
    final s = session;
    final start = J.date(s['start_time']);
    final physical = J.s(s['location_mode']) == 'physical';
    final link = J.s(s['link']);
    final description = J.s(s['description']).trim();
    return AdminPanel(
      title: J.s(s['title']).isEmpty ? (fr ? 'Séance' : 'Session') : J.s(s['title']),
      subtitle: _typeLabel(J.s(s['type']), fr),
      leading: Pill(_statusLabel(s, fr), color: _statusColor(s, accent)),
      children: [
        const SizedBox(height: 6),
        AdminCard(
          padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 6),
          child: Column(
            children: [
              InfoRow(
                icon: Icons.event_outlined,
                label: 'Date',
                value: start == null ? '—' : _capital(DateFormat(fr ? 'EEEE d MMMM yyyy' : 'EEEE, MMMM d, yyyy', locale).format(start)),
              ),
              InfoRow(icon: Icons.schedule, label: fr ? 'Horaire' : 'Time', value: _hours(context, s)),
              InfoRow(
                icon: physical ? Icons.place_outlined : Icons.videocam_outlined,
                label: physical ? (fr ? 'Lieu' : 'Location') : (fr ? 'Cours en ligne' : 'Meeting'),
                value: _place(s, fr),
              ),
              if (!physical && link.isNotEmpty)
                InfoRow(
                  icon: Icons.link,
                  label: fr ? 'Lien' : 'Link',
                  value: link,
                  trailing: Row(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      IconButton(
                        tooltip: fr ? 'Copier le lien' : 'Copy the link',
                        icon: const Icon(Icons.copy, size: 18),
                        onPressed: () {
                          Clipboard.setData(ClipboardData(text: link));
                          adminToast(context, fr ? 'Lien copié' : 'Link copied');
                        },
                      ),
                      IconButton(
                        tooltip: fr ? 'Ouvrir le lien' : 'Open the link',
                        icon: const Icon(Icons.open_in_new, size: 18),
                        onPressed: () {
                          final uri = Uri.tryParse(link);
                          if (uri != null) launchUrl(uri, mode: LaunchMode.externalApplication);
                        },
                      ),
                    ],
                  ),
                ),
            ],
          ),
        ),
        if (description.isNotEmpty) ...[
          const PanelSection('Description'),
          Text(description, style: AppTypography.bodySmall.copyWith(color: AppColors.text, height: 1.5)),
        ],
      ],
    );
  }
}
