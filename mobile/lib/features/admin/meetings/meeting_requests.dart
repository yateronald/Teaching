import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../core/api/api_client.dart';
import '../../../core/auth/auth_notifier.dart';
import '../../../core/constants/app_colors.dart';
import '../../../core/constants/app_typography.dart';
import '../../../core/localization/translations.dart';
import '../../../core/utils/schedule_timezone.dart';
import '../common/admin_kit.dart';
import '../common/admin_state.dart';
import '../online_courses/help_words.dart';
import 'meeting_create_panel.dart';
import 'meeting_people.dart';

/// Words, colours and times of the meetings learners ask for.
///
/// A request goes: pending (the team answers) → proposed (the team suggested
/// other times, the learner confirms one) → confirmed (the team schedules it)
/// → scheduled. It can be declined by the team or cancelled by the learner
/// while it is open.
class MeetingRequestWords {
  MeetingRequestWords._();

  /// The filters of the list: the requests to answer first.
  static const filters = ['todo', 'proposed', 'scheduled', 'declined', 'cancelled', 'all'];

  /// Still open: the team can schedule it, suggest other times or decline it.
  static const open = ['pending', 'proposed', 'confirmed'];

  static String topic(String topic, bool fr) => switch (topic) {
    'speaking' => fr ? 'Pratique de l’oral' : 'Speaking practice',
    'course' => fr ? 'Question sur un cours' : 'Course question',
    'exam' => fr ? 'Préparation au TCF' : 'TCF preparation',
    'student' => fr ? 'Devenir étudiant' : 'Becoming a student',
    _ => fr ? 'Autre' : 'Other',
  };

  /// The state of one request, as a word.
  static String status(String status, bool fr) => switch (status) {
    'pending' => fr ? 'À traiter' : 'To answer',
    'confirmed' => fr ? 'Créneau confirmé' : 'Time confirmed',
    'proposed' => fr ? 'En attente de l’apprenant' : 'Waiting for the learner',
    'scheduled' => fr ? 'Programmée' : 'Scheduled',
    'declined' => fr ? 'Refusée' : 'Declined',
    'cancelled' => fr ? 'Annulée par l’apprenant' : 'Cancelled by the learner',
    _ => status,
  };

  static Color statusColor(String status) => switch (status) {
    'pending' => AppColors.warn,
    'confirmed' => AppColors.adminAccent,
    'proposed' => AppColors.textMuted,
    'scheduled' => AppColors.good,
    'declined' => AppColors.bad,
    _ => AppColors.textSubtle,
  };

  /// The name of a filter (several requests).
  static String filter(String filter, bool fr) => switch (filter) {
    'todo' => fr ? 'À traiter' : 'To answer',
    'proposed' => fr ? 'Créneaux proposés' : 'Waiting for learner',
    'scheduled' => fr ? 'Programmées' : 'Scheduled',
    'declined' => fr ? 'Refusées' : 'Declined',
    'cancelled' => fr ? 'Annulées' : 'Cancelled',
    _ => fr ? 'Toutes' : 'All',
  };

  static String firstName(Map<String, dynamic> person) {
    final first = J.s(person['first_name']).trim();
    if (first.isNotEmpty) return first;
    final name = MeetingPeople.name(person).trim();
    return name.split(RegExp(r'\s+')).first;
  }

  /// "30 min", "1 h", "1 h 30" ("1h 30m" in English).
  static String length(int minutes, bool fr) {
    if (minutes <= 0) return '—';
    final h = minutes ~/ 60, m = minutes % 60;
    if (h == 0) return '$m min';
    if (m == 0) return fr ? '$h h' : '${h}h';
    return fr ? '$h h ${m.toString().padLeft(2, '0')}' : '${h}h ${m.toString().padLeft(2, '0')}m';
  }

  static String zoneName(String tz) => tz.replaceAll('_', ' ');

  /// The times the learner offered, in order (older requests: their one preferred time).
  static List<DateTime> slots(Map<String, dynamic> r) {
    final raw = r['slots'];
    final out = <DateTime>[
      if (raw is List)
        for (final v in raw)
          if (DateTime.tryParse('$v') case final d?) d.toUtc(),
    ];
    if (out.isEmpty) {
      final one = J.date(r['preferred_start']);
      if (one != null) out.add(one.toUtc());
    }
    out.sort();
    return out;
  }

  /// The times the team suggested, in order.
  static List<DateTime> suggested(Map<String, dynamic> r) {
    final raw = J.map(r['proposed'])['slots'];
    final out = <DateTime>[
      if (raw is List)
        for (final v in raw)
          if (DateTime.tryParse('$v') case final d?) d.toUtc(),
    ];
    out.sort();
    return out;
  }

  /// The clock of [tz] at [at] (the phone's clock when the zone is unknown).
  static DateTime wall(DateTime at, String tz) {
    if (ScheduleTz.isValid(tz)) return ScheduleTz.utcToWallClock(at.toUtc(), tz);
    final l = at.toLocal();
    return DateTime(l.year, l.month, l.day, l.hour, l.minute);
  }

  /// "Thu 24 Dec, 16:00" on the clock of [tz].
  static String when(BuildContext context, DateTime at, String tz) {
    final w = wall(at, tz);
    return '${AdminFmt.weekdayDay(context, w)}, ${AdminFmt.time(context, w)}';
  }

  /// The moment as a clock shows it in [tz]: "mar. 22 déc., 14:00 (Africa/Abidjan)".
  static String inZone(BuildContext context, DateTime at, String tz) {
    if (!ScheduleTz.isValid(tz)) return when(context, at, tz);
    return '${when(context, at, tz)} (${zoneName(tz)})';
  }

  /// "Thu 24 Dec, 16:00 – 16:30" on the clock of [tz].
  static String span(BuildContext context, DateTime at, int minutes, String tz) {
    final from = wall(at, tz);
    final to = wall(at.add(Duration(minutes: minutes > 0 ? minutes : 60)), tz);
    return '${AdminFmt.weekdayDay(context, from)}, ${AdminFmt.time(context, from)} – ${AdminFmt.time(context, to)}';
  }

  /// Whether the learner's clock shows another time than the administrator's.
  static bool otherClock(DateTime at, String theirs, String mine) => ScheduleTz.isValid(theirs) && wall(at, theirs) != wall(at, mine);

  /// The time a request is about, for the list: a main line and a smaller one.
  static ({String main, String sub, bool late}) summary(BuildContext context, Map<String, dynamic> r, String zone, DateTime now) {
    final fr = context.isFrench;
    final first = firstName(J.map(r['person']));
    final offered = slots(r);
    final future = offered.where((d) => d.isAfter(now)).toList();
    switch (J.s(r['status'])) {
      case 'confirmed':
        final at = J.date(r['confirmed_start']);
        return (main: at == null ? '—' : when(context, at, zone), sub: fr ? 'Choisi par $first' : 'Chosen by $first', late: false);
      case 'scheduled':
        final m = r['meeting'] is Map ? J.map(r['meeting']) : null;
        final at = m == null ? null : J.date(m['scheduled_start']);
        if (m == null || at == null) return (main: '—', sub: '', late: false);
        final host = J.s(m['host_name']).trim();
        return (main: when(context, at, zone), sub: host.isEmpty ? (fr ? 'Réunion prévue' : 'Meeting planned') : (fr ? 'Hôte : $host' : 'Host: $host'), late: false);
      case 'proposed':
        final n = suggested(r).length;
        final at = J.date(J.map(r['proposed'])['at']);
        return (
          main: fr ? (n == 1 ? '1 créneau proposé' : '$n créneaux proposés') : (n == 1 ? '1 time suggested' : '$n times suggested'),
          sub: at == null ? '' : (fr ? 'Envoyé ${AdminFmt.relative(context, at)}' : 'Sent ${AdminFmt.relative(context, at)}'),
          late: false,
        );
      case 'pending':
        if (offered.isEmpty) return (main: '—', sub: '', late: false);
        if (future.isEmpty) {
          return (main: when(context, offered.first, zone), sub: fr ? 'Tous les créneaux proposés sont passés' : 'All offered times have passed', late: true);
        }
        final more = future.length - 1;
        final sub = more == 0
            ? (fr ? 'Un seul créneau proposé' : 'The only time offered')
            : fr
                ? (more == 1 ? 'et 1 autre créneau' : 'et $more autres créneaux')
                : (more == 1 ? 'and 1 other time' : 'and $more other times');
        return (main: when(context, future.first, zone), sub: sub, late: false);
      default:
        return (main: offered.isEmpty ? '—' : when(context, offered.first, zone), sub: '', late: false);
    }
  }
}

/// The zone the administrator's times are shown and typed in: their
/// profile's, else one matching this phone (as in the meeting form).
String adminMeetingZone(WidgetRef ref) {
  String? profile;
  if (ref.exists(authNotifierProvider)) {
    final raw = J.s(ref.read(authNotifierProvider).user?.timezone).trim();
    if (ScheduleTz.isValid(raw)) profile = raw;
  }
  return ScheduleTz.defaultZone(profile);
}

/// The server's limits for suggesting times (its defaults until the list says otherwise).
class RequestLimits {
  final int proposeMax;
  final int noteMax;
  final int leadMinutes;
  final int daysAhead;
  const RequestLimits({this.proposeMax = 4, this.noteMax = 500, this.leadMinutes = 30, this.daysAhead = 180});

  factory RequestLimits.from(Map<String, dynamic> m) {
    int pick(String key, int fallback) => J.i(m[key]) > 0 ? J.i(m[key]) : fallback;
    return RequestLimits(proposeMax: pick('proposeMax', 4), noteMax: pick('noteMax', 500), leadMinutes: pick('proposeLeadMinutes', 30));
  }
}

/// What the administrator did in a request's panel.
class RequestAnswer {
  /// Schedule the meeting at this time: the meeting form opens.
  final DateTime? scheduleAt;

  /// The request was answered here (times suggested, declined): what to say.
  final String? done;

  const RequestAnswer.schedule(DateTime this.scheduleAt) : done = null;
  const RequestAnswer.done(String this.done) : scheduleAt = null;
}

/// A request's state: a small dot and the word.
class RequestStatusLabel extends StatelessWidget {
  final String status;
  final double size;
  const RequestStatusLabel(this.status, {super.key, this.size = 12.5});

  @override
  Widget build(BuildContext context) {
    final color = MeetingRequestWords.statusColor(status);
    final hollow = status == 'proposed';
    return Row(
      mainAxisSize: MainAxisSize.min,
      children: [
        Container(
          width: 8,
          height: 8,
          decoration: BoxDecoration(
            shape: BoxShape.circle,
            color: hollow ? null : color,
            border: hollow ? Border.all(color: color, width: 1.6) : null,
          ),
        ),
        const SizedBox(width: 7),
        Flexible(
          child: Text(
            MeetingRequestWords.status(status, context.isFrench),
            style: AppTypography.caption.copyWith(color: AppColors.text, fontWeight: FontWeight.w600, fontSize: size),
          ),
        ),
      ],
    );
  }
}

/// The meetings learners asked for, under one filter. Opening one shows the
/// times the learner offered: the administrator schedules one, suggests
/// other times, or declines the request.
class MeetingRequestsList extends ConsumerStatefulWidget {
  final String status;

  /// Changes when the page is refreshed, so that the list reloads with it.
  final int refreshTick;

  /// Told the number of requests under each filter.
  final ValueChanged<Map<String, int>>? onCounts;

  /// Told when a meeting was created from a request.
  final VoidCallback? onScheduled;

  const MeetingRequestsList({super.key, this.status = 'todo', this.refreshTick = 0, this.onCounts, this.onScheduled});

  @override
  ConsumerState<MeetingRequestsList> createState() => _MeetingRequestsListState();
}

class _MeetingRequestsListState extends ConsumerState<MeetingRequestsList> {
  List<Map<String, dynamic>> _requests = [];
  RequestLimits _limits = const RequestLimits();
  bool _loading = true;
  bool _notReady = false;
  String? _error;
  int _request = 0;

  @override
  void initState() {
    super.initState();
    _load();
  }

  @override
  void didUpdateWidget(MeetingRequestsList old) {
    super.didUpdateWidget(old);
    if (old.status != widget.status) {
      _load();
    } else if (old.refreshTick != widget.refreshTick) {
      _load(quiet: true);
    }
  }

  Future<void> _load({bool quiet = false}) async {
    final request = ++_request;
    if (!quiet) {
      setState(() {
        _loading = true;
        _error = null;
      });
    }
    try {
      final res = await ref.read(apiClientProvider).get('/meetings/requests', queryParameters: {'status': widget.status});
      if (!mounted || request != _request) return;
      final data = J.map(res.data);
      final counts = J.map(data['counts']);
      setState(() {
        _requests = J.list(data, ['requests']);
        _limits = RequestLimits.from(J.map(data['limits']));
        _loading = false;
        _notReady = false;
        _error = null;
      });
      widget.onCounts?.call({for (final s in MeetingRequestWords.filters) s: J.i(counts[s])});
      if (counts.containsKey('todo')) ref.read(meetingRequestsPendingProvider.notifier).state = J.i(counts['todo']);
    } catch (e) {
      if (!mounted || request != _request) return;
      final notReady = HelpWords.code(e) == 'NOT_READY';
      setState(() {
        _loading = false;
        _notReady = notReady;
        if (notReady) {
          _error = null;
        } else if (!quiet || _requests.isEmpty) {
          _error = apiErrorText(context, e);
        }
      });
    }
  }

  Future<void> _open(Map<String, dynamic> r) async {
    final zone = adminMeetingZone(ref);
    final answer = await showAdminPanel<RequestAnswer>(context, builder: (_) => MeetingRequestPanel(request: r, limits: _limits, zone: zone));
    if (!mounted) return;
    final at = answer?.scheduleAt;
    if (at != null) {
      await _schedule(r, at);
      return;
    }
    final done = answer?.done;
    if (done != null) adminToast(context, done);
    // Answered here, or changed meanwhile: the list follows either way.
    await _load(quiet: true);
  }

  Future<void> _schedule(Map<String, dynamic> r, DateTime at) async {
    final fr = context.isFrench;
    final created = await showAdminPanel<Map<String, dynamic>>(context, builder: (_) => AdminCreateMeetingPanel(request: r, requestStart: at));
    if (!mounted) return;
    if (created != null) {
      final first = MeetingRequestWords.firstName(J.map(r['person']));
      adminToast(context, fr ? 'Réunion programmée : $first reçoit l’invitation par e-mail.' : 'Meeting scheduled: $first receives the invitation by email.');
      widget.onScheduled?.call();
    }
    await _load(quiet: true);
  }

  ({String title, String message}) _empty(bool fr) => switch (widget.status) {
    'todo' => (
      title: fr ? 'Rien à traiter' : 'Nothing to answer',
      message: fr
          ? 'Quand un apprenant demande une réunion, ou confirme un créneau que vous avez proposé, la demande arrive ici.'
          : 'When a learner asks for a meeting, or confirms a time you suggested, the request lands here.',
    ),
    'proposed' => (
      title: fr ? 'Aucun créneau en attente' : 'No suggestion waiting',
      message: fr
          ? 'Quand vous proposez d’autres créneaux, la demande attend ici que l’apprenant en confirme un.'
          : 'When you suggest other times, the request waits here until the learner confirms one.',
    ),
    'scheduled' => (
      title: fr ? 'Aucune demande programmée' : 'No scheduled request',
      message: fr ? 'Les demandes pour lesquelles une réunion a été programmée s’affichent ici.' : 'Requests answered with a meeting show here.',
    ),
    'declined' => (
      title: fr ? 'Aucune demande refusée' : 'No declined request',
      message: fr ? 'Les demandes refusées s’affichent ici, avec le mot envoyé.' : 'Declined requests show here, with the note sent.',
    ),
    'cancelled' => (
      title: fr ? 'Aucune demande annulée' : 'No cancelled request',
      message: fr ? 'Les demandes que les apprenants annulent eux-mêmes s’affichent ici.' : 'Requests the learners cancel themselves show here.',
    ),
    _ => (
      title: fr ? 'Aucune demande pour l’instant' : 'No request yet',
      message: fr ? 'Quand un apprenant demande une réunion depuis le site, sa demande arrive ici.' : 'When a learner asks for a meeting on the website, the request lands here.',
    ),
  };

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    // The server says when a request arrives or changes: the list follows.
    ref.listen<int>(meetingRequestsPulseProvider, (_, _) => _load(quiet: true));
    if (_loading && _requests.isEmpty) return const AdminLoading();
    if (_notReady) {
      return HelpNotInstalled(
        title: fr ? 'Les demandes de réunion ne sont pas encore installées' : 'Meeting requests are not installed yet',
        message: fr
            ? 'La mise à jour de la base de données qui crée les demandes n’a pas encore été appliquée sur ce serveur.'
            : 'The database update that creates the requests has not been applied on this server yet.',
      );
    }
    if (_error != null && _requests.isEmpty) return AdminError(message: _error!, onRetry: _load);
    if (_requests.isEmpty) {
      final e = _empty(fr);
      return AdminCard(
        child: AdminEmpty(icon: Icons.event_note_outlined, title: e.title, message: e.message),
      );
    }
    final zone = adminMeetingZone(ref);
    final now = DateTime.now();
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Padding(
          padding: const EdgeInsets.fromLTRB(2, 0, 2, 8),
          child: Text(
            fr
                ? 'Heures dans votre fuseau (${MeetingRequestWords.zoneName(zone)}). Ouvrez une demande pour voir les heures de l’apprenant.'
                : 'Times in your time zone (${MeetingRequestWords.zoneName(zone)}). Open a request to see the learner’s own times.',
            style: AppTypography.caption.copyWith(color: AppColors.textMuted, height: 1.35),
          ),
        ),
        AdminCard(
          padding: EdgeInsets.zero,
          child: Column(
            children: [
              for (var i = 0; i < _requests.length; i++) ...[
                if (i > 0) const Divider(height: 1, color: AppColors.borderSoft),
                _RequestRow(request: _requests[i], zone: zone, now: now, onTap: () => _open(_requests[i])),
              ],
            ],
          ),
        ),
      ],
    );
  }
}

/// One request of the list.
class _RequestRow extends StatelessWidget {
  final Map<String, dynamic> request;
  final String zone;
  final DateTime now;
  final VoidCallback onTap;

  const _RequestRow({required this.request, required this.zone, required this.now, required this.onTap});

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final person = J.map(request['person']);
    final name = MeetingPeople.name(person);
    final role = J.s(person['role']);
    final status = J.s(request['status']);
    final topic = MeetingRequestWords.topic(J.s(request['topic']), fr);
    final subject = J.s(request['subject']).trim();
    final time = MeetingRequestWords.summary(context, request, zone, now);
    final updated = J.date(request['updated_at']) ?? J.date(request['created_at']);
    final who = [name, if (role.isNotEmpty) MeetingPeople.role(role, fr), topic].where((s) => s.isNotEmpty).join(' · ');

    return InkWell(
      onTap: onTap,
      child: Padding(
        padding: const EdgeInsets.fromLTRB(14, 13, 14, 13),
        child: Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            InitialsAvatar(name.isEmpty ? '?' : name, size: 36),
            const SizedBox(width: 11),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Row(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Expanded(
                        child: Text(
                          subject.isEmpty ? topic : subject,
                          maxLines: 2,
                          overflow: TextOverflow.ellipsis,
                          style: AppTypography.bodyMedium.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink, height: 1.3),
                        ),
                      ),
                      const SizedBox(width: 8),
                      Text(HelpWords.ago(context, updated), style: AppTypography.caption.copyWith(color: AppColors.textSubtle, fontSize: 11.5)),
                    ],
                  ),
                  const SizedBox(height: 2),
                  Text(who, maxLines: 1, overflow: TextOverflow.ellipsis, style: AppTypography.caption.copyWith(color: AppColors.textMuted)),
                  const SizedBox(height: 8),
                  Text.rich(
                    TextSpan(
                      children: [
                        TextSpan(text: time.main, style: const TextStyle(fontWeight: FontWeight.w600, color: AppColors.ink)),
                        if (time.sub.isNotEmpty)
                          TextSpan(text: ' · ${time.sub}', style: TextStyle(color: time.late ? AppColors.warn : AppColors.textMuted)),
                      ],
                    ),
                    style: AppTypography.caption.copyWith(height: 1.4, fontSize: 12.5),
                  ),
                  const SizedBox(height: 7),
                  RequestStatusLabel(status),
                  if (person['active'] == false) ...[
                    const SizedBox(height: 4),
                    Text(fr ? 'Compte désactivé' : 'Account disabled', style: AppTypography.caption.copyWith(color: AppColors.bad, fontWeight: FontWeight.w600)),
                  ],
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}

/// One request: the person, their message, the times they offered and those
/// the team suggested, and what was done with it.
///
/// Open requests are answered here: schedule a time (pops with it, for the
/// meeting form), suggest other times, or decline with a note.
class MeetingRequestPanel extends ConsumerStatefulWidget {
  final Map<String, dynamic> request;
  final RequestLimits limits;

  /// The administrator's time zone (the meeting form's).
  final String zone;

  const MeetingRequestPanel({super.key, required this.request, this.limits = const RequestLimits(), required this.zone});

  @override
  ConsumerState<MeetingRequestPanel> createState() => _MeetingRequestPanelState();
}

enum _Mode { view, propose, decline }

class _MeetingRequestPanelState extends ConsumerState<MeetingRequestPanel> {
  _Mode _mode = _Mode.view;
  DateTime? _picked;

  /// The times being suggested, on the administrator's clock (null: not chosen yet).
  final List<DateTime?> _times = [null];
  final _note = TextEditingController();
  bool _busy = false;
  String? _error;

  Map<String, dynamic> get _r => widget.request;
  String get _status => J.s(_r['status']);
  bool get _isOpen => MeetingRequestWords.open.contains(_status);
  String get _first => MeetingRequestWords.firstName(J.map(_r['person']));
  String get _theirZone => J.s(_r['timezone']);
  int get _minutes => J.i(_r['duration_minutes']);

  @override
  void initState() {
    super.initState();
    final soon = DateTime.now().add(const Duration(minutes: 5));
    final future = MeetingRequestWords.slots(_r).where((d) => d.isAfter(soon));
    _picked = _status == 'confirmed' ? J.date(_r['confirmed_start'])?.toUtc() : future.firstOrNull;
  }

  @override
  void dispose() {
    _note.dispose();
    super.dispose();
  }

  void _setMode(_Mode mode) => setState(() {
    _mode = mode;
    _error = null;
    _note.clear();
    if (mode == _Mode.propose) {
      _times
        ..clear()
        ..add(null);
    }
  });

  /// The server's refusals, in the reader's language.
  String _problem(Object e, bool fr) {
    final lead = widget.limits.leadMinutes;
    switch (HelpWords.code(e)) {
      case 'NOT_PENDING':
        return fr ? 'Cette demande a déjà reçu une réponse, ou l’apprenant l’a annulée.' : 'This request was already answered, or the learner cancelled it.';
      case 'TIME_TOO_SOON':
        return fr ? 'Choisissez des créneaux à au moins $lead minutes d’ici.' : 'Choose times at least $lead minutes from now.';
      case 'TIME_TOO_FAR':
        return fr ? 'Choisissez des créneaux dans les ${widget.limits.daysAhead} prochains jours.' : 'Choose times within the next ${widget.limits.daysAhead} days.';
      case 'TIME_INVALID':
        return fr ? 'Choisissez des heures pile ou toutes les 5 minutes.' : 'Choose times on the hour, or every 5 minutes.';
      case 'TOO_MANY_TIMES':
        return fr ? 'Proposez au plus ${widget.limits.proposeMax} créneaux.' : 'Suggest at most ${widget.limits.proposeMax} times.';
      case 'TIME_REQUIRED':
        return fr ? 'Choisissez au moins un jour et une heure.' : 'Choose at least one day and time.';
    }
    return apiErrorText(context, e);
  }

  Future<void> _pickTime(int i) async {
    final zone = widget.zone;
    final nowWall = ScheduleTz.utcToWallClock(DateTime.now().toUtc(), zone);
    final today = DateTime(nowWall.year, nowWall.month, nowWall.day);
    final last = today.add(Duration(days: widget.limits.daysAhead));
    final previous = i > 0 ? _times[i - 1] : null;
    var base = _times[i] ?? previous?.add(const Duration(days: 1)) ?? DateTime(today.year, today.month, today.day + 1, 10);
    if (base.isBefore(today)) base = today;
    if (base.isAfter(last)) base = last;
    final d = await showDatePicker(context: context, initialDate: base, firstDate: today, lastDate: last);
    if (d == null || !mounted) return;
    final t = await showTimePicker(context: context, initialTime: TimeOfDay(hour: base.hour, minute: base.minute));
    if (t == null || !mounted) return;
    // On a 5-minute mark, as the server keeps them.
    final minute = ((t.minute + 2) ~/ 5) * 5;
    setState(() {
      _times[i] = DateTime(d.year, d.month, d.day, t.hour).add(Duration(minutes: minute));
      _error = null;
    });
  }

  Future<void> _send() async {
    final fr = context.isFrench;
    final zone = widget.zone;
    final chosen = _times.whereType<DateTime>().toList();
    String? problem;
    final utc = [for (final t in chosen) ScheduleTz.wallClockToUtc(t, zone)];
    final now = DateTime.now().toUtc();
    if (chosen.isEmpty) {
      problem = fr ? 'Choisissez au moins un jour et une heure.' : 'Choose at least one day and time.';
    } else if (chosen.length != _times.length) {
      problem = fr ? 'Choisissez un jour et une heure sur chaque ligne, ou retirez la ligne vide.' : 'Choose a day and time on each line, or remove the empty line.';
    } else if (utc.any((u) => u.isBefore(now.add(Duration(minutes: widget.limits.leadMinutes))))) {
      problem = fr
          ? 'Choisissez des créneaux à au moins ${widget.limits.leadMinutes} minutes d’ici.'
          : 'Choose times at least ${widget.limits.leadMinutes} minutes from now.';
    } else if (utc.any((u) => u.isAfter(now.add(Duration(days: widget.limits.daysAhead))))) {
      problem = fr ? 'Choisissez des créneaux dans les ${widget.limits.daysAhead} prochains jours.' : 'Choose times within the next ${widget.limits.daysAhead} days.';
    } else if (utc.map((u) => u.millisecondsSinceEpoch).toSet().length != utc.length) {
      problem = fr ? 'Le même créneau figure deux fois.' : 'The same time is there twice.';
    }
    if (problem != null) {
      setState(() => _error = problem);
      return;
    }
    setState(() {
      _busy = true;
      _error = null;
    });
    final note = _note.text.trim();
    try {
      await ref.read(apiClientProvider).post('/meetings/requests/${J.i(_r['id'])}/propose', data: {
        'slots': [for (final u in utc) u.toIso8601String()],
        if (note.isNotEmpty) 'note': note,
      });
      if (!mounted) return;
      Navigator.of(context).pop(RequestAnswer.done(
        fr
            ? 'Envoyé : $_first reçoit ${utc.length == 1 ? 'le créneau' : 'les créneaux'} par e-mail et confirme sur le site.'
            : 'Sent. $_first receives the ${utc.length == 1 ? 'time' : 'times'} by email and confirms on the website.',
      ));
    } catch (e) {
      if (!mounted) return;
      setState(() {
        _busy = false;
        _error = _problem(e, fr);
      });
    }
  }

  Future<void> _decline() async {
    final fr = context.isFrench;
    final note = _note.text.trim();
    setState(() {
      _busy = true;
      _error = null;
    });
    try {
      await ref.read(apiClientProvider).post('/meetings/requests/${J.i(_r['id'])}/decline', data: {if (note.isNotEmpty) 'note': note});
      if (!mounted) return;
      Navigator.of(context).pop(RequestAnswer.done(
        fr
            ? 'Demande refusée : $_first reçoit un e-mail${note.isEmpty ? '' : ' avec votre mot'}.'
            : 'Declined. $_first receives an email${note.isEmpty ? '' : ' with your note'}.',
      ));
    } catch (e) {
      if (!mounted) return;
      setState(() {
        _busy = false;
        _error = _problem(e, fr);
      });
    }
  }

  // ── Pieces ──

  TextStyle get _caption => AppTypography.caption.copyWith(color: AppColors.textMuted, height: 1.4);

  /// "Thu 24 Dec, 16:00 – 16:30" on the administrator's clock, with the learner's under it.
  Widget _slotText(DateTime at, {bool past = false, String? mark}) {
    final fr = context.isFrench;
    final theirs = MeetingRequestWords.otherClock(at, _theirZone, widget.zone);
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          MeetingRequestWords.span(context, at, _minutes, widget.zone),
          style: AppTypography.bodyMedium.copyWith(color: past ? AppColors.textMuted : AppColors.ink, fontWeight: FontWeight.w600),
        ),
        if (past)
          Text(fr ? 'Ce créneau est passé' : 'This time has passed', style: AppTypography.caption.copyWith(color: AppColors.warn, fontWeight: FontWeight.w600))
        else if (theirs)
          Text(fr ? 'Pour $_first : ${MeetingRequestWords.when(context, at, _theirZone)}' : '$_first’s time: ${MeetingRequestWords.when(context, at, _theirZone)}', style: _caption),
        if (mark != null) ...[
          const SizedBox(height: 2),
          Text(mark, style: AppTypography.caption.copyWith(color: AppColors.good, fontWeight: FontWeight.w700)),
        ],
      ],
    );
  }

  /// A list of times inside a card, one per line.
  Widget _timeCard(List<Widget> lines) => AdminCard(
    padding: EdgeInsets.zero,
    child: Column(
      children: [
        for (var i = 0; i < lines.length; i++) ...[
          if (i > 0) const Divider(height: 1, color: AppColors.borderSoft),
          lines[i],
        ],
      ],
    ),
  );

  Widget _plainLine(Widget child) => Padding(padding: const EdgeInsets.fromLTRB(14, 11, 14, 11), child: SizedBox(width: double.infinity, child: child));

  /// A time the administrator can choose for the meeting.
  Widget _choiceLine(DateTime at, bool past) {
    final selected = _picked != null && _picked!.isAtSameMomentAs(at);
    return Semantics(
      button: true,
      selected: selected,
      enabled: !past,
      child: InkWell(
        onTap: past ? null : () => setState(() => _picked = at),
        child: Padding(
          padding: const EdgeInsets.fromLTRB(10, 10, 14, 10),
          child: Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Padding(
                padding: const EdgeInsets.only(top: 1),
                child: Icon(
                  selected ? Icons.radio_button_checked : Icons.radio_button_unchecked,
                  size: 20,
                  color: past ? AppColors.border : (selected ? AppColors.adminAccent : AppColors.textSubtle),
                ),
              ),
              const SizedBox(width: 10),
              Expanded(child: _slotText(at, past: past)),
            ],
          ),
        ),
      ),
    );
  }

  Widget _quote(String text) => AdminCard(
    padding: const EdgeInsets.all(14),
    child: SelectableText(text, style: AppTypography.bodyMedium.copyWith(color: AppColors.text, height: 1.5)),
  );

  List<Widget> _viewBody(bool fr) {
    final r = _r;
    final person = J.map(r['person']);
    final role = J.s(person['role']);
    final message = J.s(r['message']).trim();
    final soon = DateTime.now().add(const Duration(minutes: 5));
    final offered = MeetingRequestWords.slots(r);
    final suggested = MeetingRequestWords.suggested(r);
    final proposed = J.map(r['proposed']);
    final confirmed = J.date(r['confirmed_start'])?.toUtc();
    final canPick = _isOpen && _status != 'confirmed';
    final retimed = J.date(r['retimed_at']);
    final handledAt = J.date(r['handled_at']);
    final handledBy = J.s(r['handled_by_name']).trim();
    final meeting = r['meeting'] is Map ? J.map(r['meeting']) : null;
    final note = J.s(r['admin_note']).trim();
    final proposedNote = J.s(proposed['note']).trim();
    final proposedBy = J.s(proposed['by_name']).trim();
    final proposedAt = J.date(proposed['at']);
    final created = J.date(r['created_at']);
    final active = person['active'] != false;

    return [
      const SizedBox(height: 10),
      RequestStatusLabel(_status, size: 13.5),
      const SizedBox(height: 6),
      Text(
        [
          MeetingRequestWords.length(_minutes, fr),
          if (created != null) (fr ? 'envoyée ${AdminFmt.relative(context, created)}' : 'sent ${AdminFmt.relative(context, created)}'),
        ].join(' · '),
        style: _caption,
      ),
      if (_isOpen && !active) ...[
        const SizedBox(height: 8),
        Text(
          fr
              ? 'Ce compte est désactivé : la réunion ne peut pas être programmée. Vous pouvez refuser la demande.'
              : 'This account is disabled: the meeting cannot be scheduled. You can decline the request.',
          style: AppTypography.caption.copyWith(color: AppColors.bad, height: 1.4, fontWeight: FontWeight.w600),
        ),
      ],
      if (message.isNotEmpty) ...[PanelSection(fr ? 'Message' : 'Message'), _quote(message)],
      if (_status == 'confirmed' && confirmed != null) ...[
        PanelSection(fr ? 'Créneau confirmé par $_first' : 'Time confirmed by $_first'),
        _timeCard([_plainLine(_slotText(confirmed, past: !confirmed.isAfter(DateTime.now())))]),
        if (J.date(r['confirmed_at']) case final at?)
          Padding(
            padding: const EdgeInsets.only(top: 6),
            child: Text(
              fr
                  ? 'Confirmé ${AdminFmt.relative(context, at)}. Programmez-le pour envoyer l’invitation.'
                  : 'Confirmed ${AdminFmt.relative(context, at)}. Schedule it to send the invitation.',
              style: _caption,
            ),
          ),
      ],
      PanelSection(
        retimed != null ? (fr ? 'Nouveaux créneaux de $_first' : 'New times from $_first') : (fr ? 'Créneaux proposés par $_first' : 'Times $_first offered'),
        trailing: retimed == null ? null : Text(AdminFmt.relative(context, retimed), style: _caption),
      ),
      if (offered.isEmpty)
        Text('—', style: _caption)
      else
        _timeCard([
          for (final at in offered)
            canPick ? _choiceLine(at, !at.isAfter(soon)) : _plainLine(_slotText(at, past: _isOpen && !at.isAfter(soon))),
        ]),
      if (canPick && !offered.any((d) => d.isAfter(soon)))
        Padding(
          padding: const EdgeInsets.only(top: 6),
          child: Text(
            fr ? 'Tous ces créneaux sont passés : proposez-en d’autres à $_first.' : 'All these times have passed: suggest other times to $_first.',
            style: AppTypography.caption.copyWith(color: AppColors.warn, fontWeight: FontWeight.w600, height: 1.4),
          ),
        ),
      if (suggested.isNotEmpty) ...[
        PanelSection(
          fr ? 'Créneaux proposés par l’équipe' : 'Times we suggested',
          trailing: Text(
            [if (proposedBy.isNotEmpty) proposedBy, if (proposedAt != null) AdminFmt.relative(context, proposedAt)].join(', '),
            style: _caption,
          ),
        ),
        _timeCard([
          for (final at in suggested)
            _plainLine(_slotText(at, mark: confirmed != null && confirmed.isAtSameMomentAs(at) ? (fr ? 'Choisi par $_first' : 'Chosen by $_first') : null)),
        ]),
        if (proposedNote.isNotEmpty) ...[const SizedBox(height: 8), _quote(proposedNote)],
        if (_status == 'proposed')
          Padding(
            padding: const EdgeInsets.only(top: 6),
            child: Text(
              fr ? '$_first doit en confirmer un. Vous êtes prévenu dès qu’il le fait.' : 'Waiting for $_first to confirm one. You are told as soon as they do.',
              style: _caption,
            ),
          ),
      ],
      if (_status == 'scheduled') ...[
        PanelSection(fr ? 'Réunion' : 'Meeting'),
        AdminCard(
          padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 6),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              if (meeting != null) ...[
                InfoRow(icon: Icons.videocam_outlined, label: fr ? 'Titre' : 'Title', value: J.s(meeting['title'])),
                if (J.date(meeting['scheduled_start']) case final start?)
                  InfoRow(icon: Icons.event_outlined, label: fr ? 'Quand' : 'When', value: _meetingSpan(start, J.date(meeting['scheduled_end']))),
                if (J.s(meeting['host_name']).isNotEmpty) InfoRow(icon: Icons.person_outline, label: fr ? 'Hôte' : 'Host', value: J.s(meeting['host_name'])),
              ],
              Padding(
                padding: const EdgeInsets.symmetric(vertical: 8),
                child: Text(_by(fr, fr ? 'Programmée' : 'Scheduled', handledBy, handledAt), style: _caption),
              ),
            ],
          ),
        ),
      ],
      if (_status == 'declined') ...[
        PanelSection(fr ? 'Refus' : 'Declined'),
        if (note.isEmpty) Text(fr ? 'Aucun mot n’a été écrit.' : 'No note was written.', style: _caption) else _quote(note),
        Padding(padding: const EdgeInsets.only(top: 6), child: Text(_by(fr, fr ? 'Refusée' : 'Declined', handledBy, handledAt), style: _caption)),
      ],
      if (_status == 'cancelled') ...[
        PanelSection(fr ? 'Annulation' : 'Cancelled'),
        Text(
          fr
              ? '$_first a annulé cette demande ${AdminFmt.relative(context, J.date(r['updated_at']) ?? handledAt)}.'
              : '$_first cancelled this request ${AdminFmt.relative(context, J.date(r['updated_at']) ?? handledAt)}.',
          style: _caption,
        ),
      ],
      PanelSection(fr ? 'Contact' : 'Contact'),
      AdminCard(
        padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 6),
        child: Column(
          children: [
            InfoRow(icon: Icons.person_outline, label: fr ? 'Personne' : 'Person', value: [MeetingPeople.name(person), if (role.isNotEmpty) MeetingPeople.role(role, fr)].join(' · ')),
            InfoRow(icon: Icons.mail_outline, label: fr ? 'E-mail' : 'Email', value: J.s(person['email'])),
            InfoRow(
              icon: Icons.public,
              label: fr ? 'Fuseau de $_first' : '$_first’s time zone',
              value: ScheduleTz.isValid(_theirZone) ? '${MeetingRequestWords.zoneName(_theirZone)} (${ScheduleTz.offsetLabel(_theirZone)})' : _theirZone,
            ),
            InfoRow(
              icon: Icons.translate,
              label: fr ? 'Langue des e-mails' : 'Email language',
              value: J.s(person['lang']) == 'fr' ? (fr ? 'Français' : 'French') : (fr ? 'Anglais' : 'English'),
            ),
          ],
        ),
      ),
    ];
  }

  String _by(bool fr, String done, String by, DateTime? at) {
    final parts = [if (by.isNotEmpty) (fr ? 'par $by' : 'by $by'), if (at != null) AdminFmt.relative(context, at)];
    return parts.isEmpty ? '$done.' : '$done ${parts.join(', ')}.';
  }

  String _meetingSpan(DateTime start, DateTime? end) {
    final minutes = end == null ? 0 : end.difference(start).inMinutes;
    return MeetingRequestWords.span(context, start, minutes, widget.zone);
  }

  List<Widget> _proposeBody(bool fr) {
    final zone = widget.zone;
    final max = widget.limits.proposeMax;
    final lang = J.s(J.map(_r['person'])['lang']);
    return [
      PanelSection(fr ? 'Proposer d’autres créneaux' : 'Suggest other times'),
      Text(
        fr
            ? 'Jusqu’à $max créneaux, dans votre fuseau (${MeetingRequestWords.zoneName(zone)}). $_first les reçoit par e-mail, dans son propre fuseau, et en confirme un sur le site. La demande revient alors ici pour être programmée.'
            : 'Up to $max times, in your time zone (${MeetingRequestWords.zoneName(zone)}). $_first receives them by email, in their own time zone, and confirms one on the website. It then comes back here to be scheduled.',
        style: _caption,
      ),
      const SizedBox(height: 12),
      _timeCard([
        for (var i = 0; i < _times.length; i++)
          InkWell(
            key: Key('meeting-request-time-$i'),
            onTap: _busy ? null : () => _pickTime(i),
            child: Padding(
              padding: const EdgeInsets.fromLTRB(14, 8, 4, 8),
              child: Row(
                children: [
                  SizedBox(width: 20, child: Text('${i + 1}', style: _caption.copyWith(fontWeight: FontWeight.w700))),
                  Expanded(
                    child: _times[i] == null
                        ? Text(fr ? 'Choisir le jour et l’heure' : 'Choose the day and time', style: AppTypography.bodyMedium.copyWith(color: AppColors.adminAccent, fontWeight: FontWeight.w600))
                        : _slotText(ScheduleTz.wallClockToUtc(_times[i]!, zone)),
                  ),
                  if (_times.length > 1)
                    IconButton(
                      tooltip: fr ? 'Retirer le créneau ${i + 1}' : 'Remove time ${i + 1}',
                      icon: const Icon(Icons.close, size: 18, color: AppColors.textMuted),
                      onPressed: _busy ? null : () => setState(() => _times.removeAt(i)),
                    )
                  else
                    const Padding(padding: EdgeInsets.all(12), child: Icon(Icons.edit_calendar_outlined, size: 18, color: AppColors.adminAccent)),
                ],
              ),
            ),
          ),
      ]),
      if (_times.length < max)
        Align(
          alignment: Alignment.centerLeft,
          child: TextButton.icon(
            onPressed: _busy
                ? null
                : () => setState(() {
                    final last = _times.last;
                    _times.add(last?.add(const Duration(days: 1)));
                  }),
            icon: const Icon(Icons.add, size: 18),
            label: Text(fr ? 'Ajouter un créneau' : 'Add a time'),
          ),
        ),
      const SizedBox(height: 10),
      TextField(
        key: const Key('meeting-request-note'),
        controller: _note,
        maxLength: widget.limits.noteMax,
        maxLines: 4,
        minLines: 2,
        style: AppTypography.bodyMedium,
        decoration: adminInputDecoration(
          fr ? 'Mot pour $_first (facultatif)' : 'Note for $_first (optional)',
          hint: lang == 'fr' ? 'Par exemple : jeudi, notre professeure est disponible toute la matinée.' : 'For example: on Thursday our teacher is free all morning.',
        ),
      ),
      if (_error != null) _errorText(),
    ];
  }

  List<Widget> _declineBody(bool fr) {
    final lang = J.s(J.map(_r['person'])['lang']);
    final inFrench = lang == 'fr';
    return [
      PanelSection(fr ? 'Refuser cette demande' : 'Decline this request'),
      Text(
        fr
            ? '$_first reçoit un e-mail en ${inFrench ? 'français' : 'anglais'} disant que nous ne pouvons pas donner suite, avec votre mot si vous en écrivez un. Si seul l’horaire pose problème, proposez plutôt d’autres créneaux.'
            : '$_first receives an email in ${inFrench ? 'French' : 'English'} saying we can’t take the request forward, with your note if you write one. If only the time is the problem, suggest other times instead.',
        style: _caption,
      ),
      const SizedBox(height: 12),
      TextField(
        key: const Key('meeting-request-note'),
        controller: _note,
        maxLength: widget.limits.noteMax,
        maxLines: 5,
        minLines: 3,
        style: AppTypography.bodyMedium,
        decoration: adminInputDecoration(
          fr ? 'Mot pour $_first (facultatif)' : 'Note for $_first (optional)',
          hint: inFrench ? 'Par exemple : ce sujet est traité dans le cours B1, leçon 4.' : 'For example: this topic is covered in the B1 course, lesson 4.',
        ),
      ),
      if (_error != null) _errorText(),
    ];
  }

  Widget _errorText() => Padding(
    padding: const EdgeInsets.only(top: 8),
    child: Semantics(
      liveRegion: true,
      child: Text(_error!, style: AppTypography.caption.copyWith(color: AppColors.bad, fontWeight: FontWeight.w600, height: 1.4)),
    ),
  );

  List<Widget> _actions(bool fr) {
    final back = AdminButton(fr ? 'Retour' : 'Back', primary: false, onPressed: _busy ? null : () => _setMode(_Mode.view));
    switch (_mode) {
      case _Mode.propose:
        return [back, AdminButton(fr ? 'Envoyer à $_first' : 'Send to $_first', icon: Icons.send_outlined, busy: _busy, onPressed: _send)];
      case _Mode.decline:
        return [back, AdminButton(fr ? 'Refuser' : 'Decline', danger: true, busy: _busy, onPressed: _decline)];
      case _Mode.view:
        if (!_isOpen) return const [];
        final active = J.map(_r['person'])['active'] != false;
        final at = _picked;
        return [
          Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              AdminButton(
                fr ? 'Programmer ce créneau' : 'Schedule this time',
                icon: Icons.event_available_outlined,
                onPressed: at == null || !active ? null : () => Navigator.of(context).pop(RequestAnswer.schedule(at)),
              ),
              const SizedBox(height: 8),
              Row(
                children: [
                  Expanded(
                    child: AdminButton(
                      _status == 'proposed' ? (fr ? 'Autres créneaux' : 'Suggest again') : (fr ? 'Autres créneaux' : 'Suggest times'),
                      primary: false,
                      onPressed: () => _setMode(_Mode.propose),
                    ),
                  ),
                  const SizedBox(width: 10),
                  Expanded(child: AdminButton(fr ? 'Refuser' : 'Decline', primary: false, danger: true, onPressed: () => _setMode(_Mode.decline))),
                ],
              ),
            ],
          ),
        ];
    }
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final person = J.map(_r['person']);
    final name = MeetingPeople.name(person);
    final role = J.s(person['role']);
    final topic = MeetingRequestWords.topic(J.s(_r['topic']), fr);
    final subject = J.s(_r['subject']).trim();
    return AdminPanel(
      title: subject.isEmpty ? topic : subject,
      subtitle: '${fr ? 'Demande n° ' : 'Request #'}${J.i(_r['id'])} · $name · $topic',
      leading: InitialsAvatar(name.isEmpty ? '?' : name, size: 44, color: role.isEmpty ? null : MeetingPeople.roleColor(role)),
      actions: _actions(fr),
      children: switch (_mode) {
        _Mode.view => _viewBody(fr),
        _Mode.propose => _proposeBody(fr),
        _Mode.decline => _declineBody(fr),
      },
    );
  }
}
