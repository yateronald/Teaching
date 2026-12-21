import 'dart:async';

import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../core/api/api_client.dart';
import '../../../core/constants/app_colors.dart';
import '../../../core/constants/app_typography.dart';
import '../../../core/localization/translations.dart';
import '../common/admin_kit.dart';

/// Words and colours shared by the screens that add learners and students of
/// the school to a meeting by name.
class MeetingPeople {
  MeetingPeople._();

  /// How many people one meeting can take by name.
  static const max = 100;

  /// The code the server put on a refusal ('' when none).
  static String code(Object error) {
    if (error is ApiException && error.details is Map) return J.s((error.details as Map)['code']);
    return '';
  }

  static String role(String role, bool fr) => switch (role) {
    'student' => fr ? 'Étudiant' : 'Student',
    'learner' => fr ? 'Apprenant' : 'Learner',
    _ => role,
  };

  static Color roleColor(String role) => role == 'student' ? const Color(0xFF1D4ED8) : const Color(0xFF4F46E5);

  /// The full name, else the name the server wrote, else the address.
  static String name(Map<String, dynamic> p) {
    final full = J.name(p);
    if (full.isNotEmpty) return full;
    final written = J.s(p['name']).trim();
    return written.isNotEmpty ? written : J.s(p['email']);
  }

  /// "Awa Koné, Jean Dupont +2".
  static String names(List<Map<String, dynamic>> people, {int shown = 2}) {
    final head = people.take(shown).map(name).where((n) => n.isNotEmpty).join(', ');
    final more = people.length - shown;
    return more > 0 ? '$head +$more' : head;
  }
}

/// One person: initials, name, role, and a line or two under them.
class MeetingPersonLine extends StatelessWidget {
  final Map<String, dynamic> person;
  final List<String> lines;
  final Widget? trailing;
  final bool muted;

  const MeetingPersonLine({super.key, required this.person, this.lines = const [], this.trailing, this.muted = false});

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final name = MeetingPeople.name(person);
    final role = J.s(person['role']);
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 8),
      child: Row(
        children: [
          InitialsAvatar(name.isEmpty ? '?' : name, size: 34, color: muted ? AppColors.textSubtle : null),
          const SizedBox(width: 10),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    Flexible(
                      child: Text(
                        name,
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: AppTypography.bodyMedium.copyWith(fontWeight: FontWeight.w700, color: muted ? AppColors.textMuted : AppColors.ink),
                      ),
                    ),
                    if (role.isNotEmpty) ...[const SizedBox(width: 6), Pill(MeetingPeople.role(role, fr), color: muted ? AppColors.textMuted : MeetingPeople.roleColor(role))],
                  ],
                ),
                for (final line in lines)
                  if (line.isNotEmpty)
                    Padding(
                      padding: const EdgeInsets.only(top: 2),
                      child: Text(
                        line,
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: AppTypography.caption.copyWith(color: AppColors.textMuted),
                      ),
                    ),
              ],
            ),
          ),
          if (trailing != null) ...[const SizedBox(width: 6), trailing!],
        ],
      ),
    );
  }
}

/// Finds learners and students of the school by name or address, to add them
/// to a meeting. The people already chosen are marked, not offered again.
class MeetingPeoplePicker extends ConsumerStatefulWidget {
  final Set<int> chosen;
  final ValueChanged<Map<String, dynamic>> onPick;

  /// Told when the server cannot add people by name yet (database not updated).
  final VoidCallback? onNotReady;

  const MeetingPeoplePicker({super.key, required this.chosen, required this.onPick, this.onNotReady});

  @override
  ConsumerState<MeetingPeoplePicker> createState() => _MeetingPeoplePickerState();
}

class _MeetingPeoplePickerState extends ConsumerState<MeetingPeoplePicker> {
  final _ctrl = TextEditingController();
  Timer? _debounce;
  List<Map<String, dynamic>> _found = [];
  String _query = '';
  bool _searching = false;
  bool _notReady = false;
  String? _error;
  int _request = 0;

  @override
  void dispose() {
    _debounce?.cancel();
    _ctrl.dispose();
    super.dispose();
  }

  void _typed(String text) {
    _debounce?.cancel();
    _debounce = Timer(const Duration(milliseconds: 300), () {
      if (mounted) _search(text.trim());
    });
  }

  Future<void> _search(String q) async {
    final request = ++_request;
    if (q.isEmpty) {
      setState(() {
        _query = '';
        _found = [];
        _searching = false;
        _error = null;
      });
      return;
    }
    setState(() {
      _query = q;
      _searching = true;
      _error = null;
    });
    try {
      final res = await ref.read(apiClientProvider).get('/meetings/people', queryParameters: {'q': q});
      if (!mounted || request != _request) return;
      setState(() {
        _found = J.list(res.data, ['people']);
        _searching = false;
      });
    } catch (e) {
      if (!mounted || request != _request) return;
      final notReady = MeetingPeople.code(e) == 'NOT_READY';
      setState(() {
        _searching = false;
        _notReady = notReady;
        _error = notReady ? null : apiErrorText(context, e);
      });
      if (notReady) widget.onNotReady?.call();
    }
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    if (_notReady) {
      return Text(
        fr
            ? 'L’ajout de personnes par leur nom sera possible après la mise à jour de la base de données sur ce serveur.'
            : 'People can be added by name once the database update has been applied on this server.',
        style: AppTypography.caption.copyWith(color: AppColors.textMuted, height: 1.4),
      );
    }
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        AdminSearchField(key: const Key('meeting-people-search'), controller: _ctrl, hint: fr ? 'Chercher par nom ou e-mail' : 'Search by name or email', onChanged: _typed),
        if (_searching)
          const Padding(
            padding: EdgeInsets.only(top: 8),
            child: LinearProgressIndicator(minHeight: 2, color: AppColors.adminAccent, backgroundColor: AppColors.borderSoft),
          )
        else if (_error != null)
          Padding(
            padding: const EdgeInsets.only(top: 8),
            child: Text(
              _error!,
              style: AppTypography.caption.copyWith(color: AppColors.bad, fontWeight: FontWeight.w600),
            ),
          )
        else if (_query.isNotEmpty && _found.isEmpty)
          Padding(
            padding: const EdgeInsets.only(top: 8),
            child: Text(fr ? 'Personne ne correspond à cette recherche.' : 'Nobody matches this search.', style: AppTypography.caption.copyWith(color: AppColors.textMuted)),
          )
        else if (_found.isNotEmpty) ...[
          const SizedBox(height: 8),
          Container(
            decoration: BoxDecoration(
              color: AppColors.pureWhite,
              borderRadius: BorderRadius.circular(10),
              border: Border.all(color: AppColors.border),
            ),
            padding: const EdgeInsets.symmetric(horizontal: 12),
            child: Column(
              children: [
                for (var i = 0; i < _found.length; i++) ...[if (i > 0) const Divider(height: 1, color: AppColors.borderSoft), _result(_found[i], fr)],
              ],
            ),
          ),
        ],
      ],
    );
  }

  Widget _result(Map<String, dynamic> p, bool fr) {
    final taken = widget.chosen.contains(J.i(p['id']));
    return InkWell(
      onTap: taken ? null : () => widget.onPick(p),
      child: MeetingPersonLine(
        person: p,
        lines: [J.s(p['email'])],
        trailing: taken
            ? Text(
                fr ? 'Ajouté' : 'Added',
                style: AppTypography.caption.copyWith(color: AppColors.good, fontWeight: FontWeight.w700),
              )
            : Icon(Icons.add_circle_outline, color: AppColors.adminAccent, size: 22, semanticLabel: fr ? 'Ajouter' : 'Add'),
      ),
    );
  }
}

/// The learners and students added to a meeting by name: who they are, whether
/// they were told and came in, and the way to add or take someone out.
class MeetingParticipantsPanel extends ConsumerStatefulWidget {
  final Map<String, dynamic> meeting;
  const MeetingParticipantsPanel({super.key, required this.meeting});

  @override
  ConsumerState<MeetingParticipantsPanel> createState() => _MeetingParticipantsPanelState();
}

class _MeetingParticipantsPanelState extends ConsumerState<MeetingParticipantsPanel> {
  List<Map<String, dynamic>> _people = [];
  bool _loading = true;
  bool _notReady = false;
  String? _error;
  final Set<int> _busy = {};

  int get _id => J.i(widget.meeting['id']);

  bool get _over {
    final st = J.s(widget.meeting['status']).toLowerCase();
    return st == 'ended' || st == 'cancelled';
  }

  @override
  void initState() {
    super.initState();
    _load();
  }

  Future<void> _load() async {
    try {
      final res = await ref.read(apiClientProvider).get('/meetings/$_id/participants');
      if (!mounted) return;
      setState(() {
        _people = J.list(res.data, ['participants']);
        _loading = false;
        _error = null;
      });
    } catch (e) {
      if (!mounted) return;
      setState(() {
        _loading = false;
        _notReady = MeetingPeople.code(e) == 'NOT_READY';
        _error = _notReady ? null : apiErrorText(context, e);
      });
    }
  }

  String _refusal(Object e, bool fr) {
    switch (MeetingPeople.code(e)) {
      case 'NOBODY':
        return fr ? 'Cette personne ne peut pas être ajoutée (compte désactivé ou compte d’entreprise).' : 'This person cannot be added (disabled or company account).';
      case 'ENDED':
        return fr ? 'Cette réunion est terminée.' : 'This meeting has ended.';
      case 'BATCH_MEETING':
        return fr ? 'Le cours d’un groupe se fait avec les étudiants du groupe.' : 'A batch class is for the students of the batch.';
    }
    return apiErrorText(context, e);
  }

  Future<void> _add(Map<String, dynamic> p) async {
    final fr = context.isFrench;
    final id = J.i(p['id']);
    if (_busy.contains(id)) return;
    setState(() => _busy.add(id));
    try {
      await ref
          .read(apiClientProvider)
          .post(
            '/meetings/$_id/participants',
            data: {
              'user_ids': [id],
            },
          );
      if (!mounted) return;
      adminToast(context, fr ? 'Invitation envoyée à ${MeetingPeople.name(p)}' : '${MeetingPeople.name(p)} added and emailed');
      await _load();
    } catch (e) {
      if (!mounted) return;
      if (MeetingPeople.code(e) == 'NOT_READY') {
        setState(() => _notReady = true);
      } else {
        adminToast(context, _refusal(e, fr), error: true);
      }
    } finally {
      if (mounted) setState(() => _busy.remove(id));
    }
  }

  Future<void> _remove(Map<String, dynamic> p) async {
    final fr = context.isFrench;
    final id = J.i(p['id']);
    final name = MeetingPeople.name(p);
    final ok = await confirmAdmin(
      context,
      title: fr ? 'Retirer $name ?' : 'Remove $name?',
      message: fr
          ? 'Son accès à cette réunion s’arrête tout de suite. Si cette personne est dans la salle, elle en sort.'
          : 'Their access to this meeting stops at once. If they are in the room, they are taken out.',
      confirmLabel: fr ? 'Retirer' : 'Remove',
    );
    if (!ok || !mounted) return;
    setState(() => _busy.add(id));
    try {
      await ref.read(apiClientProvider).delete('/meetings/$_id/participants/$id');
      if (!mounted) return;
      adminToast(context, fr ? 'Accès retiré à $name' : '$name removed');
      await _load();
    } catch (e) {
      if (mounted) adminToast(context, _refusal(e, fr), error: true);
    } finally {
      if (mounted) setState(() => _busy.remove(id));
    }
  }

  List<String> _lines(BuildContext context, Map<String, dynamic> p, bool fr) {
    final String state;
    final joined = J.date(p['joined_at']);
    final told = J.date(p['notified_at']);
    if (p['removed'] == true) {
      state = fr ? 'Accès retiré' : 'Removed from the meeting';
    } else if (joined != null) {
      state = fr ? 'A rejoint la réunion · ${AdminFmt.dateTime(context, joined)}' : 'Joined · ${AdminFmt.dateTime(context, joined)}';
    } else if (told != null) {
      state = fr ? 'E-mail envoyé · ${AdminFmt.dateTime(context, told)}' : 'Emailed · ${AdminFmt.dateTime(context, told)}';
    } else {
      state = fr ? 'E-mail pas encore envoyé' : 'Email not sent yet';
    }
    return [J.s(p['email']), state];
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final present = _people.where((p) => p['removed'] != true).toList();
    final removed = _people.where((p) => p['removed'] == true).toList();
    final rows = [...present, ...removed];
    return AdminPanel(
      title: fr ? 'Apprenants et étudiants' : 'Learners and students',
      subtitle: J.s(widget.meeting['title']),
      children: [
        const SizedBox(height: 8),
        Text(
          fr
              ? 'Les personnes ajoutées ici reçoivent un e-mail et voient la réunion dans leur espace : les apprenants sur le site, les étudiants sur leur plateforme.'
              : 'People added here get an email and see the meeting in their space: learners on the website, students on their platform.',
          style: AppTypography.caption.copyWith(color: AppColors.textMuted, height: 1.4),
        ),
        if (_loading)
          const AdminLoading()
        else if (_notReady)
          Padding(
            padding: const EdgeInsets.only(top: 14),
            child: AdminCard(
              child: AdminEmpty(
                icon: Icons.build_circle_outlined,
                title: fr ? 'Pas encore disponible' : 'Not available yet',
                message: fr
                    ? 'La mise à jour de la base de données qui permet d’ajouter des personnes par leur nom n’a pas encore été appliquée sur ce serveur.'
                    : 'The database update that lets you add people by name has not been applied on this server yet.',
              ),
            ),
          )
        else if (_error != null)
          AdminError(message: _error!, onRetry: _load)
        else ...[
          if (!_over) ...[
            PanelSection(fr ? 'Ajouter quelqu’un' : 'Add someone'),
            MeetingPeoplePicker(key: const ValueKey('meeting-people-picker'), chosen: {for (final p in present) J.i(p['id'])}, onPick: _add, onNotReady: () => setState(() => _notReady = true)),
          ],
          PanelSection(
            fr ? 'Dans cette réunion' : 'In this meeting',
            trailing: Text(
              '${present.length}',
              style: AppTypography.caption.copyWith(color: AppColors.textMuted, fontWeight: FontWeight.w700),
            ),
          ),
          if (rows.isEmpty)
            AdminCard(
              child: AdminEmpty(
                icon: Icons.group_outlined,
                title: fr ? 'Personne pour l’instant' : 'Nobody yet',
                message: _over ? null : (fr ? 'Ajoutez des apprenants ou des étudiants : chacun reçoit un e-mail.' : 'Add learners or students: each one gets an email.'),
              ),
            )
          else
            AdminCard(
              padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 4),
              child: Column(
                children: [
                  for (var i = 0; i < rows.length; i++) ...[
                    if (i > 0) const Divider(height: 1, color: AppColors.borderSoft),
                    MeetingPersonLine(
                      person: rows[i],
                      muted: rows[i]['removed'] == true,
                      lines: _lines(context, rows[i], fr),
                      trailing: rows[i]['removed'] == true || _over
                          ? null
                          : _busy.contains(J.i(rows[i]['id']))
                          ? const SizedBox(width: 20, height: 20, child: CircularProgressIndicator(strokeWidth: 2, color: AppColors.adminAccent))
                          : IconButton(
                              icon: const Icon(Icons.person_remove_outlined, color: AppColors.bad),
                              tooltip: fr ? 'Retirer' : 'Remove',
                              onPressed: () => _remove(rows[i]),
                            ),
                    ),
                  ],
                ],
              ),
            ),
        ],
      ],
    );
  }
}
