import 'package:flutter/material.dart';
import '../../../core/constants/app_colors.dart';
import '../common/admin_kit.dart';

/// Helpers around a demo request (the JSON map the API returns).
class Demo {
  Demo._();

  static const statuses = ['new', 'contacted', 'demo_scheduled', 'completed', 'cancelled'];

  /// The counter of each status in the API statistics.
  static const statKey = {
    'new': 'new_requests',
    'contacted': 'contacted',
    'demo_scheduled': 'demo_scheduled',
    'completed': 'completed',
    'cancelled': 'cancelled',
  };

  static String statusLabel(String s, bool fr) {
    switch (s) {
      case 'new':
        return fr ? 'Nouvelle' : 'New';
      case 'contacted':
        return fr ? 'Contactée' : 'Contacted';
      case 'demo_scheduled':
        return fr ? 'Planifiée' : 'Scheduled';
      case 'completed':
        return fr ? 'Terminée' : 'Completed';
      case 'cancelled':
        return fr ? 'Annulée' : 'Cancelled';
      default:
        return s;
    }
  }

  static Color statusColor(String s) {
    switch (s) {
      case 'new':
        return AppColors.warn;
      case 'contacted':
        return const Color(0xFF2563EB);
      case 'demo_scheduled':
        return const Color(0xFF7C3AED);
      case 'completed':
        return AppColors.good;
      default:
        return AppColors.textMuted;
    }
  }

  static IconData statusIcon(String s) {
    switch (s) {
      case 'new':
        return Icons.fiber_new_outlined;
      case 'contacted':
        return Icons.phone_in_talk_outlined;
      case 'demo_scheduled':
        return Icons.event_available_outlined;
      case 'completed':
        return Icons.check_circle_outline;
      default:
        return Icons.cancel_outlined;
    }
  }

  static String interestLabel(String? i, bool fr) {
    if (i == 'exam') return fr ? 'Examen seulement' : 'Exam only';
    if (i == 'classes') return fr ? 'Cours en direct' : 'Live classes';
    return '';
  }

  static String skillsLabel(String? skills, bool fr) {
    const names = {'ce': 'CE', 'co': 'CO', 'ee': 'EE', 'eo': 'EO'};
    final parts = (skills ?? '').split(',').map((s) => names[s.trim()]).whereType<String>().toList();
    return parts.join(' · ');
  }

  /// The levels a visitor can declare on the form.
  static const levels = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

  /// The exam a visitor prepares, by the code the form stores.
  static String examLabel(String? code, bool fr) {
    switch ((code ?? '').trim().toLowerCase()) {
      case 'tcf_canada':
        return 'TCF Canada';
      case 'tef_canada':
        return 'TEF Canada';
      case 'tcf_quebec':
        return fr ? 'TCF Québec' : 'TCF Quebec';
      case 'tefaq':
        return 'TEFAQ';
      case 'tcf_tp':
        return 'TCF Tout public';
      case 'delf':
        return 'DELF';
      case 'dalf':
        return 'DALF';
      case 'other':
        return fr ? 'Un autre examen' : 'Another exam';
      case '':
        return '';
      default:
        return (code ?? '').trim();
    }
  }

  /// The papers of the exam the visitor wants to work on, by name.
  static List<String> skillNames(String? skills, bool fr) {
    const en = {'co': 'Listening', 'ce': 'Reading', 'ee': 'Writing', 'eo': 'Speaking'};
    const frNames = {'co': 'Compréhension orale', 'ce': 'Compréhension écrite', 'ee': 'Expression écrite', 'eo': 'Expression orale'};
    final names = fr ? frNames : en;
    return (skills ?? '').split(',').map((s) => names[s.trim().toLowerCase()]).whereType<String>().toList();
  }

  /// How far the exam date is: "in 12 days", "today", "already passed".
  static String daysToExam(dynamic date, bool fr) {
    final at = J.date(date);
    if (at == null) return '';
    final now = DateTime.now();
    final days = DateTime(at.year, at.month, at.day).difference(DateTime(now.year, now.month, now.day)).inDays;
    if (days < 0) return fr ? 'déjà passé' : 'already passed';
    if (days == 0) return fr ? 'aujourd’hui' : 'today';
    return fr ? 'dans $days jour${days > 1 ? 's' : ''}' : 'in $days day${days > 1 ? 's' : ''}';
  }

  /// The step that moves a request forward, as on the web:
  /// `schedule`, `ask`, `complete`, `room`, `link`, or null when none.
  static String? nextStep(Map<String, dynamic> d) {
    final status = J.s(d['status']);
    final av = d['latest_availability'];
    if (av is Map && J.s(av['status']) == 'submitted' && (status == 'new' || status == 'contacted')) return 'schedule';
    switch (status) {
      case 'new':
        return 'ask';
      case 'contacted':
        return 'schedule';
      case 'demo_scheduled':
        if (passed(d)) return 'complete';
        if (d['linked_meeting'] is Map && J.s(J.map(d['linked_meeting'])['code']).isNotEmpty) return 'room';
        if (J.s(d['meeting_link']).isNotEmpty) return 'link';
    }
    return null;
  }

  static String nextStepLabel(String step, bool fr) {
    switch (step) {
      case 'schedule':
        return fr ? 'Planifier la démo' : 'Schedule demo';
      case 'ask':
        return fr ? 'Demander ses disponibilités' : 'Ask availability';
      case 'complete':
        return fr ? 'Marquer comme faite' : 'Mark completed';
      case 'room':
        return fr ? 'Ouvrir la salle' : 'Open room';
      case 'link':
        return fr ? 'Ouvrir le lien' : 'Open link';
      default:
        return step;
    }
  }

  static IconData nextStepIcon(String step) {
    switch (step) {
      case 'schedule':
        return Icons.event;
      case 'ask':
        return Icons.send_outlined;
      case 'complete':
        return Icons.check_circle_outline;
      case 'room':
        return Icons.videocam_outlined;
      default:
        return Icons.link;
    }
  }

  /// A new request left without an answer for two days or more.
  static bool isLate(Map<String, dynamic> d) {
    if (J.s(d['status']) != 'new') return false;
    final at = J.date(d['created_at']);
    return at != null && DateTime.now().difference(at) >= const Duration(days: 2);
  }

  /// A span without "ago": "3 days", "5 hours".
  static String span(Duration d, bool fr) {
    final a = d.abs();
    String unit(int v, String en, String frU) => fr ? '$v $frU${v > 1 && !frU.endsWith('s') ? 's' : ''}' : '$v $en${v > 1 ? 's' : ''}';
    if (a.inMinutes < 60) return unit(a.inMinutes < 1 ? 1 : a.inMinutes, 'minute', 'minute');
    if (a.inHours < 24) return unit(a.inHours, 'hour', 'heure');
    if (a.inDays < 30) return unit(a.inDays, 'day', 'jour');
    if (a.inDays < 365) return unit((a.inDays / 30).floor(), 'month', 'mois');
    return unit((a.inDays / 365).floor(), 'year', 'an');
  }

  /// The lines of a CSV export: the column names, then one line a request.
  static List<List<Object?>> csvRows(List<Map<String, dynamic>> items, bool fr) {
    String day(dynamic v) {
      final d = J.date(v);
      if (d == null) return '';
      return '${d.year.toString().padLeft(4, '0')}-${d.month.toString().padLeft(2, '0')}-${d.day.toString().padLeft(2, '0')}';
    }

    String dayTime(dynamic v) {
      final d = J.date(v);
      if (d == null) return '';
      return '${day(v)} ${d.hour.toString().padLeft(2, '0')}:${d.minute.toString().padLeft(2, '0')}';
    }

    return [
      fr
          ? [
              'Nom', 'E-mail', 'Téléphone', 'Pays', 'Fuseau horaire', 'Besoin', 'Examen', 'Date d’examen', 'Score visé', 'Épreuves',
              'Niveau actuel', 'Niveau visé', 'Expérience', 'Objectifs', 'Début souhaité', 'Horaires préférés', 'Statut',
              'Date de la démo', 'Enseignant', 'Notes', 'Reçue le',
            ]
          : [
              'Name', 'Email', 'Phone', 'Country', 'Timezone', 'Looking for', 'Exam', 'Exam date', 'Score needed', 'Papers',
              'Current level', 'Target level', 'Experience', 'Goals', 'Expected start', 'Preferred schedule', 'Status',
              'Demo date', 'Teacher', 'Notes', 'Received',
            ],
      for (final d in items)
        [
          J.s(d['full_name']),
          J.s(d['email']),
          J.s(d['phone']),
          J.s(d['country']),
          J.s(d['timezone']),
          interestLabel(J.s(d['interest']), fr),
          examLabel(J.s(d['target_exam']), fr),
          day(d['exam_date']),
          J.s(d['target_score']),
          skillNames(J.s(d['skills']), fr).join(', '),
          J.s(d['current_level']),
          J.s(d['interested_level']),
          hadExperience(d['has_previous_experience']) ? (fr ? 'Oui' : 'Yes') : (fr ? 'Non' : 'No'),
          J.s(d['learning_goals']),
          J.s(d['expected_start_time']),
          J.s(d['preferred_schedule']),
          statusLabel(J.s(d['status']), fr),
          dayTime(d['demo_scheduled_at']),
          J.name(d, first: 'teacher_first_name', last: 'teacher_last_name'),
          J.s(d['notes']),
          dayTime(d['created_at']),
        ],
    ];
  }

  static bool passed(Map<String, dynamic> d) {
    final at = J.date(d['demo_scheduled_at']);
    return at != null && at.isBefore(DateTime.now());
  }

  static bool hadExperience(dynamic v) => v == true || v == 1 || v == '1' || v == 'true' || v == 'yes';

  static String availabilityLabel(String s, bool fr) {
    switch (s) {
      case 'submitted':
        return fr ? 'Disponibilités reçues' : 'Availability received';
      case 'pending':
        return fr ? 'En attente de créneaux' : 'Availability requested';
      case 'expired':
        return fr ? 'Lien expiré' : 'Link expired';
      case 'superseded':
        return fr ? 'Lien remplacé' : 'Link superseded';
      default:
        return s;
    }
  }

  static Color availabilityColor(String s) {
    switch (s) {
      case 'submitted':
        return AppColors.good;
      case 'pending':
        return const Color(0xFF4F46E5);
      case 'expired':
      case 'superseded':
        return AppColors.warn;
      default:
        return AppColors.textMuted;
    }
  }

  static String formatSlot(Map<String, dynamic> slot, {bool fr = false}) {
    final d = J.s(slot['date']);
    final ed = J.s(slot['end_date']);
    final s = J.s(slot['start']);
    final e = J.s(slot['end']);

    String fmtIso(String iso) {
      final parsed = DateTime.tryParse(iso);
      if (parsed == null) return iso;
      const wdEn = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
      const wdFr = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'];
      const moEn = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      const moFr = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
      final wd = (fr ? wdFr : wdEn)[parsed.weekday - 1];
      final mo = (fr ? moFr : moEn)[parsed.month - 1];
      return fr ? '$wd ${parsed.day} $mo' : '$wd, $mo ${parsed.day}';
    }

    final hasRange = ed.isNotEmpty && ed != d;
    final dateLabel = hasRange
        ? '${fmtIso(d)} ${fr ? 'au' : 'to'} ${fmtIso(ed)}'
        : fmtIso(d);
    return '$dateLabel · $s - $e';
  }

  static List<Map<String, dynamic>> proposedSlots(Map<String, dynamic> av) {
    final direct = av['proposed_slots'];
    final nested = av['proposed_days'] is Map ? av['proposed_days']['slots'] : null;
    final raw = direct is List ? direct : (nested is List ? nested : null);
    if (raw == null) return const [];
    return raw.whereType<Map>().map((e) => Map<String, dynamic>.from(e)).toList();
  }
}
