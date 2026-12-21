import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:intl/intl.dart';
import '../../../core/api/api_client.dart';
import '../../../core/auth/auth_notifier.dart';
import '../../../core/constants/app_colors.dart';
import '../../../core/constants/app_typography.dart';
import '../../../core/localization/translations.dart';
import '../../../core/utils/schedule_timezone.dart';
import '../../../core/widgets/timezone_picker_field.dart';
import '../common/admin_kit.dart';
import 'meeting_people.dart';
import 'meeting_requests.dart';

/// The addresses typed in an invitation field, one per entry, in small
/// letters and without repeats.
List<String> splitInviteEmails(String text) =>
    text.split(RegExp(r'[\s,;]+')).map((e) => e.trim().toLowerCase()).where((e) => e.isNotEmpty).toSet().toList();

final _emailPattern = RegExp(r'^[^\s@]+@[^\s@]+\.[^\s@]{2,}$');

/// The first address that cannot be an email address, or null.
String? firstWrongEmail(List<String> emails) {
  for (final e in emails) {
    if (!_emailPattern.hasMatch(e)) return e;
  }
  return null;
}

/// Schedules a meeting: a public one (guests by link or by email, learners
/// and students of the school by name) or the class of a batch, with the
/// person who will host it.
///
/// Pops with the created meeting.
class AdminCreateMeetingPanel extends ConsumerStatefulWidget {
  /// The batches a class can be scheduled for. Empty: public meetings only.
  final List<Map<String, dynamic>> batches;

  /// The people who can host, when the screen already has them.
  final List<Map<String, dynamic>>? hosts;

  /// The day to propose (the calendar's selected day).
  final DateTime? initialDay;

  /// The host to propose; without it, the administrator signed in.
  final int? initialHostId;

  /// The learner's meeting request this meeting answers: its subject, message,
  /// time and person fill the form, and the request is marked as scheduled.
  final Map<String, dynamic>? request;

  /// The time chosen for that request (one the learner offered or confirmed).
  final DateTime? requestStart;

  const AdminCreateMeetingPanel({
    super.key,
    this.batches = const [],
    this.hosts,
    this.initialDay,
    this.initialHostId,
    this.request,
    this.requestStart,
  });

  @override
  ConsumerState<AdminCreateMeetingPanel> createState() => _AdminCreateMeetingPanelState();
}

class _AdminCreateMeetingPanelState extends ConsumerState<AdminCreateMeetingPanel> {
  static const _maxTitle = 160;
  static const _maxNotes = 1000;
  static const _maxInvitees = 50;

  final _title = TextEditingController();
  final _desc = TextEditingController();
  final _emails = TextEditingController();
  bool _isPublic = true;
  bool _requireApproval = true;
  int? _batchId;
  int? _hostId;
  List<Map<String, dynamic>> _hosts = [];
  bool _hostsLoading = false;
  late String _tz;
  late DateTime _start;
  late DateTime _end;
  bool _saving = false;
  String? _error;

  /// Learners and students added by name (the requester first, when answering a request).
  final List<Map<String, dynamic>> _people = [];

  /// The id of the person who asked for this meeting (cannot be taken out).
  int? _requesterId;

  int? get _myId => ref.exists(authNotifierProvider) ? ref.read(authNotifierProvider).user?.id : null;

  String? get _profileTz {
    if (!ref.exists(authNotifierProvider)) return null;
    final raw = J.s(ref.read(authNotifierProvider).user?.timezone).trim();
    return ScheduleTz.isValid(raw) ? raw : null;
  }

  @override
  void initState() {
    super.initState();
    _tz = ScheduleTz.defaultZone(_profileTz);
    // The next full hour, on the proposed day when one was given.
    final nowWall = ScheduleTz.utcToWallClock(DateTime.now().toUtc(), _tz);
    final nextHour = DateTime(nowWall.year, nowWall.month, nowWall.day, nowWall.hour + 1);
    final day = widget.initialDay;
    if (day != null && DateTime(day.year, day.month, day.day).isAfter(DateTime(nowWall.year, nowWall.month, nowWall.day))) {
      _start = DateTime(day.year, day.month, day.day, 9);
    } else {
      _start = nextHour;
    }
    _end = _start.add(const Duration(hours: 1));
    final request = widget.request;
    if (request != null) _fillFrom(request);
    _hostId = widget.initialHostId ?? _myId;
    if (widget.hosts != null) {
      _hosts = _usable(widget.hosts!);
    } else {
      _loadHosts();
    }
  }

  /// The form as the learner asked: "subject · first name", their message,
  /// the time chosen (shown in the administrator's zone) and the person in it.
  void _fillFrom(Map<String, dynamic> r) {
    final person = J.map(r['person']);
    final first = MeetingRequestWords.firstName(person);
    final subject = J.s(r['subject']).trim();
    final title = [subject, first].where((s) => s.isNotEmpty).join(' · ');
    _title.text = title.length > _maxTitle ? title.substring(0, _maxTitle) : title;
    final message = J.s(r['message']).trim();
    _desc.text = message.length > _maxNotes ? message.substring(0, _maxNotes) : message;
    final soon = DateTime.now().add(const Duration(minutes: 5));
    final at = widget.requestStart ??
        J.date(r['confirmed_start']) ??
        MeetingRequestWords.slots(r).where((d) => d.isAfter(soon)).firstOrNull ??
        J.date(r['preferred_start']);
    if (at != null) {
      _start = ScheduleTz.utcToWallClock(at.toUtc(), _tz);
      final minutes = J.i(r['duration_minutes']);
      _end = _start.add(Duration(minutes: minutes > 0 ? minutes : 60));
    }
    final id = J.i(person['id']);
    if (id > 0) {
      _requesterId = id;
      _people.add({'id': id, 'name': J.s(person['name']), 'email': J.s(person['email']), 'role': J.s(person['role'])});
    }
  }

  @override
  void dispose() {
    _title.dispose();
    _desc.dispose();
    _emails.dispose();
    super.dispose();
  }

  /// Active administrators and teachers, each once, in name order.
  List<Map<String, dynamic>> _usable(List<Map<String, dynamic>> people) {
    final seen = <int>{};
    final out = <Map<String, dynamic>>[];
    for (final p in people) {
      final role = J.s(p['role']).toLowerCase();
      if (role != 'admin' && role != 'teacher') continue;
      if (p['is_active'] == false) continue;
      if (seen.add(J.i(p['id']))) out.add(p);
    }
    out.sort((a, b) => J.name(a).toLowerCase().compareTo(J.name(b).toLowerCase()));
    return out;
  }

  Future<void> _loadHosts() async {
    setState(() => _hostsLoading = true);
    final client = ref.read(apiClientProvider);
    final found = <Map<String, dynamic>>[];
    try {
      final res = await client.get('/users', queryParameters: {'limit': 200});
      found.addAll(J.list(res.data, ['users', 'data']));
    } catch (_) {}
    try {
      final res = await client.get('/users/role/teachers');
      found.addAll(J.list(res.data, ['users', 'data', 'teachers']));
    } catch (_) {}
    if (!mounted) return;
    setState(() {
      _hosts = _usable(found);
      _hostsLoading = false;
    });
  }

  Future<void> _pick(bool isStart) async {
    final base = isStart ? _start : _end;
    final nowWall = ScheduleTz.utcToWallClock(DateTime.now().toUtc(), _tz);
    final first = nowWall.subtract(const Duration(days: 1));
    final d = await showDatePicker(
      context: context,
      initialDate: base.isBefore(first) ? first : base,
      firstDate: first,
      lastDate: nowWall.add(const Duration(days: 365)),
    );
    if (d == null || !mounted) return;
    final t = await showTimePicker(context: context, initialTime: TimeOfDay.fromDateTime(base));
    if (t == null || !mounted) return;
    setState(() {
      final picked = DateTime(d.year, d.month, d.day, t.hour, t.minute);
      if (isStart) {
        final length = _end.difference(_start);
        _start = picked;
        _end = _start.add(length > Duration.zero ? length : const Duration(hours: 1));
      } else {
        _end = picked;
      }
    });
  }

  /// The server's refusals, in the reader's language.
  String _problem(Object e, bool fr) {
    switch (MeetingPeople.code(e)) {
      case 'NOT_PENDING':
        return fr ? 'Cette demande a déjà reçu une réponse, ou l’apprenant l’a annulée.' : 'This request was already answered, or the learner cancelled it.';
      case 'PERSON_UNAVAILABLE':
        return fr
            ? 'Le compte de la personne qui a fait la demande a été désactivé : la réunion ne peut pas lui être proposée.'
            : 'The account of the person who asked was disabled: the meeting cannot be offered to them.';
      case 'NOT_READY':
        return fr
            ? 'L’ajout de personnes par leur nom sera possible après la mise à jour de la base de données sur ce serveur.'
            : 'People can be added by name once the database update has been applied on this server.';
      case 'BATCH_MEETING':
        return fr ? 'Le cours d’un groupe se fait avec les étudiants du groupe : retirez les personnes ajoutées.' : 'A batch class is for the students of the batch: take out the people added.';
    }
    if (e is ApiException && fr) {
      switch (e.message) {
        case 'Title is required':
          return 'Donnez un titre à la réunion.';
        case 'The end time must be after the start time':
          return 'La fin doit être après le début.';
        case 'Invalid host selected':
          return 'Cet hôte ne peut pas animer de réunion (compte inactif ou rôle différent).';
        case 'Batch not found':
          return 'Ce groupe n’existe plus.';
      }
    }
    return apiErrorText(context, e);
  }

  Future<void> _submit() async {
    final fr = context.isFrench;
    final title = _title.text.trim();
    final notes = _desc.text.trim();
    if (title.isEmpty) {
      setState(() => _error = fr ? 'Donnez un titre à la réunion.' : 'Give the meeting a title.');
      return;
    }
    if (title.length > _maxTitle) {
      setState(() => _error = fr ? 'Le titre est trop long ($_maxTitle caractères au plus).' : 'The title is too long ($_maxTitle characters at most).');
      return;
    }
    if (notes.length > _maxNotes) {
      setState(() => _error = fr ? 'Les notes sont trop longues ($_maxNotes caractères au plus).' : 'The notes are too long ($_maxNotes characters at most).');
      return;
    }
    if (!_isPublic && _batchId == null) {
      setState(() => _error = fr ? 'Choisissez un groupe.' : 'Choose a batch.');
      return;
    }
    final emails = _isPublic ? splitInviteEmails(_emails.text) : <String>[];
    final wrong = firstWrongEmail(emails);
    if (wrong != null) {
      setState(() => _error = fr ? 'Cette adresse n’est pas valide : $wrong' : 'This address is not valid: $wrong');
      return;
    }
    if (emails.length > _maxInvitees) {
      setState(() => _error = fr ? 'Pas plus de $_maxInvitees adresses par réunion.' : 'No more than $_maxInvitees addresses per meeting.');
      return;
    }
    final named = _isPublic ? [for (final p in _people) J.i(p['id'])] : <int>[];
    final startUtc = ScheduleTz.wallClockToUtc(_start, _tz);
    final endUtc = ScheduleTz.wallClockToUtc(_end, _tz);
    if (!endUtc.isAfter(startUtc)) {
      setState(() => _error = fr ? 'La fin doit être après le début.' : 'The end must be after the start.');
      return;
    }
    setState(() {
      _saving = true;
      _error = null;
    });
    try {
      final res = await ref.read(apiClientProvider).post('/meetings', data: {
        'title': title,
        'description': notes.isEmpty ? null : notes,
        'scheduled_start': startUtc.toIso8601String(),
        'scheduled_end': endUtc.toIso8601String(),
        'host_timezone': _tz,
        if (_hostId != null && _hostId != _myId) 'host_id': _hostId,
        if (_isPublic) ...{
          'is_public': true,
          'meeting_kind': 'admin',
          'require_approval': _requireApproval,
          if (emails.isNotEmpty) 'invitee_emails': emails,
          if (named.isNotEmpty) 'participant_ids': named,
          if (widget.request != null) 'request_id': J.i(widget.request!['id']),
        } else
          'batch_id': _batchId,
      });
      if (!mounted) return;
      Navigator.of(context).pop(J.map(res.data));
    } catch (e) {
      if (mounted) {
        setState(() {
          _error = _problem(e, fr);
          _saving = false;
        });
      }
    }
  }

  String _hostLabel(Map<String, dynamic> h, bool fr) {
    final name = J.name(h).isEmpty ? J.s(h['email']) : J.name(h);
    final role = J.s(h['role']).toLowerCase() == 'admin' ? (fr ? 'Administrateur' : 'Admin') : (fr ? 'Enseignant' : 'Teacher');
    final me = J.i(h['id']) == _myId ? (fr ? ' (moi)' : ' (me)') : '';
    return '$name$me · $role';
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final fmt = DateFormat(fr ? 'EEE d MMM · HH:mm' : 'EEE d MMM · h:mm a', fr ? 'fr_FR' : 'en_US');
    final offset = ScheduleTz.offsetLabel(_tz);
    final request = widget.request;
    final requester = request == null ? null : J.map(request['person']);
    final canBatch = widget.batches.isNotEmpty && request == null;
    final minutes = _end.difference(_start).inMinutes;
    final host = _hosts.where((h) => J.i(h['id']) == _hostId).firstOrNull;
    // What the person who asked sees, on their own clock, when it differs.
    final theirZone = request == null ? '' : J.s(request['timezone']);
    final startUtc = ScheduleTz.wallClockToUtc(_start, _tz);
    final theirTime = request != null && MeetingRequestWords.otherClock(startUtc, theirZone, _tz)
        ? MeetingRequestWords.inZone(context, startUtc, theirZone)
        : null;
    return AdminPanel(
      title: request != null ? (fr ? 'Programmer la réunion' : 'Schedule the meeting') : (fr ? 'Nouvelle réunion' : 'New meeting'),
      subtitle: request != null
          ? (fr ? 'En réponse à ${MeetingPeople.name(requester!)}' : 'Answering ${MeetingPeople.name(requester!)}’s request')
          : canBatch
              ? (fr ? 'Une réunion ouverte aux invités, ou le cours d’un groupe.' : 'A meeting open to guests, or the class of a batch.')
              : (fr ? 'Une réunion ouverte aux invités, par lien ou par e-mail.' : 'A meeting open to guests, by link or by email.'),
      actions: [
        AdminButton(fr ? 'Annuler' : 'Cancel', primary: false, onPressed: _saving ? null : () => Navigator.of(context).pop()),
        AdminButton(fr ? 'Créer la réunion' : 'Create meeting', icon: Icons.video_call, busy: _saving, onPressed: _submit),
      ],
      children: [
        const SizedBox(height: 8),
        if (canBatch) ...[
          SizedBox(
            width: double.infinity,
            child: SegmentedButton<bool>(
              showSelectedIcon: false,
              segments: [
                ButtonSegment(value: true, label: Text(fr ? 'Réunion publique' : 'Public meeting')),
                ButtonSegment(value: false, label: Text(fr ? 'Cours d’un groupe' : 'Batch class')),
              ],
              selected: {_isPublic},
              onSelectionChanged: (s) => setState(() {
                _isPublic = s.first;
                _error = null;
              }),
            ),
          ),
          const SizedBox(height: 14),
        ],
        AdminField(label: fr ? 'Titre' : 'Title', controller: _title),
        if (!_isPublic)
          AdminSelect<int?>(
            label: fr ? 'Groupe' : 'Batch',
            value: _batchId,
            options: [for (final b in widget.batches) FilterOption<int?>(J.i(b['id']), J.s(b['name']))],
            onChanged: (v) => setState(() => _batchId = v),
          ),
        if (_hostsLoading)
          Padding(
            padding: const EdgeInsets.only(bottom: 14),
            child: Text(
              fr ? 'Chargement des hôtes…' : 'Loading the hosts…',
              style: AppTypography.caption.copyWith(color: AppColors.textMuted),
            ),
          )
        else if (_hosts.isNotEmpty)
          AdminSelect<int?>(
            key: ValueKey('host-${_hosts.length}'),
            label: fr ? 'Hôte' : 'Host',
            value: _hostId,
            options: [for (final h in _hosts) FilterOption<int?>(J.i(h['id']), _hostLabel(h, fr))],
            onChanged: (v) => setState(() => _hostId = v),
          ),
        if (host != null && J.i(host['id']) != _myId)
          Padding(
            padding: const EdgeInsets.only(bottom: 14),
            child: Text(
              fr
                  ? '${J.name(host).isEmpty ? J.s(host['email']) : J.name(host)} recevra un e-mail et une notification sur la plateforme.'
                  : '${J.name(host).isEmpty ? J.s(host['email']) : J.name(host)} will get an email and a notification in the platform.',
              style: AppTypography.caption.copyWith(color: AppColors.textMuted, height: 1.35),
            ),
          ),
        TimezonePickerField(
          value: _tz,
          label: fr ? 'Fuseau horaire' : 'Time zone',
          profileZone: _profileTz,
          onChanged: (v) => setState(() => _tz = v),
        ),
        const SizedBox(height: 6),
        ListTile(
          contentPadding: EdgeInsets.zero,
          title: Text(fr ? 'Début' : 'Start', style: AppTypography.caption.copyWith(color: AppColors.textMuted)),
          subtitle: Text('${fmt.format(_start)} ($offset)', style: AppTypography.bodyMedium.copyWith(color: AppColors.ink, fontWeight: FontWeight.w600)),
          trailing: const Icon(Icons.edit_calendar_outlined, color: AppColors.adminAccent),
          onTap: () => _pick(true),
        ),
        ListTile(
          contentPadding: EdgeInsets.zero,
          title: Text(fr ? 'Fin' : 'End', style: AppTypography.caption.copyWith(color: AppColors.textMuted)),
          subtitle: Text(
            '${fmt.format(_end)}${minutes > 0 ? ' · $minutes min' : ''}',
            style: AppTypography.bodyMedium.copyWith(color: minutes > 0 ? AppColors.ink : AppColors.bad, fontWeight: FontWeight.w600),
          ),
          trailing: const Icon(Icons.edit_calendar_outlined, color: AppColors.adminAccent),
          onTap: () => _pick(false),
        ),
        if (theirTime != null)
          Text(
            fr
                ? 'Pour ${MeetingRequestWords.firstName(requester!)} : $theirTime.'
                : '${MeetingRequestWords.firstName(requester!)} sees $theirTime.',
            style: AppTypography.caption.copyWith(color: AppColors.textMuted, height: 1.35),
          ),
        const SizedBox(height: 8),
        if (_isPublic) ...[
          PanelSection(
            fr ? 'Apprenants et étudiants' : 'Learners and students',
            trailing: _people.isEmpty
                ? null
                : Text('${_people.length}', style: AppTypography.caption.copyWith(color: AppColors.textMuted, fontWeight: FontWeight.w700)),
          ),
          Text(
            fr
                ? 'Chaque personne ajoutée reçoit un e-mail et voit la réunion dans son espace.'
                : 'Each person added gets an email and sees the meeting in their space.',
            style: AppTypography.caption.copyWith(color: AppColors.textMuted, height: 1.35),
          ),
          const SizedBox(height: 8),
          for (final p in _people)
            MeetingPersonLine(
              key: ValueKey('meeting-person-${J.i(p['id'])}'),
              person: p,
              lines: [
                J.i(p['id']) == _requesterId ? (fr ? 'A demandé cette réunion' : 'Asked for this meeting') : J.s(p['email']),
              ],
              trailing: J.i(p['id']) == _requesterId
                  ? null
                  : IconButton(
                      icon: const Icon(Icons.close, size: 20, color: AppColors.textMuted),
                      tooltip: fr ? 'Retirer' : 'Remove',
                      onPressed: () => setState(() => _people.removeWhere((x) => J.i(x['id']) == J.i(p['id']))),
                    ),
            ),
          if (_people.length < MeetingPeople.max) ...[
            const SizedBox(height: 4),
            MeetingPeoplePicker(
              // Keeps its search and results while people are added above it.
              key: const ValueKey('meeting-people-picker'),
              chosen: {for (final p in _people) J.i(p['id'])},
              onPick: (p) => setState(() {
                if (!_people.any((x) => J.i(x['id']) == J.i(p['id']))) _people.add(p);
              }),
            ),
          ],
          const SizedBox(height: 18),
          AdminField(
            label: fr ? 'Inviter par e-mail (facultatif)' : 'Invite by email (optional)',
            hint: fr ? 'Adresses séparées par une virgule' : 'Addresses separated by a comma',
            controller: _emails,
            keyboardType: TextInputType.emailAddress,
            maxLines: 3,
          ),
          SwitchListTile.adaptive(
            contentPadding: EdgeInsets.zero,
            title: Text(
              fr ? 'L’hôte admet chaque invité' : 'The host admits each guest',
              style: AppTypography.bodyMedium.copyWith(fontWeight: FontWeight.w600),
            ),
            subtitle: Text(
              _requireApproval
                  ? (fr ? 'Les invités patientent dans la salle d’attente.' : 'Guests wait in the lobby until admitted.')
                  : (fr ? 'Avec le lien ou les identifiants, on entre directement.' : 'With the link or the ID and passcode, people join directly.'),
              style: AppTypography.caption.copyWith(color: AppColors.textMuted),
            ),
            value: _requireApproval,
            onChanged: (v) => setState(() => _requireApproval = v),
          ),
          const SizedBox(height: 8),
        ],
        AdminField(label: fr ? 'Notes (facultatif)' : 'Notes (optional)', controller: _desc, maxLines: 3),
        if (_error != null)
          Padding(
            padding: const EdgeInsets.only(bottom: 8),
            child: Text(_error!, style: AppTypography.bodySmall.copyWith(color: AppColors.bad, fontWeight: FontWeight.w600)),
          ),
      ],
    );
  }
}
