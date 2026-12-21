import 'dart:async';

import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../core/api/api_client.dart';
import '../../../core/constants/app_colors.dart';
import '../../../core/constants/app_typography.dart';
import '../../../core/localization/translations.dart';
import '../common/admin_export.dart';
import '../common/admin_kit.dart';
import 'company_model.dart';

/// One change "before → after" of a history entry.
class HistoryChange {
  final String label;
  final String from;
  final String to;
  const HistoryChange(this.label, this.from, this.to);
}

/// A history entry in words.
class HistoryText {
  String title;
  final List<HistoryChange> changes = [];
  final List<String> facts = [];
  String? note;
  /// up (extension, addition), down (shortening, withdrawal), bad (disabled), neutral.
  String tone = 'neutral';
  HistoryText(this.title);
}

String _kinds(dynamic v, [String sign = '']) {
  final m = J.map(v);
  return [for (final t in const ['ee', 'eo']) if (J.i(m[t]) > 0) '$sign${J.i(m[t])} ${t.toUpperCase()}'].join(', ');
}

String _plural(int n, String one, String many) => '$n ${n == 1 ? one : many}';

String _show(dynamic v) => J.s(v).isEmpty ? '—' : J.s(v);

/// The fields whose change an entry can record, by their name in words.
const _fieldLabels = {
  'name': ['Nom officiel', 'Official name'],
  'display_name': ['Nom affiché', 'Displayed name'],
  'slug': ['Adresse du portail', 'Portal URL'],
  'default_language': ['Langue', 'Language'],
  'notes': ['Notes internes', 'Internal notes'],
  'email': ['E-mail', 'Email'],
  'first_name': ['Prénom', 'First name'],
  'last_name': ['Nom', 'Last name'],
};

/// Who did something, by role.
String historyRoleLabel(String role, bool fr) {
  switch (role) {
    case 'admin':
      return fr ? 'Administrateur' : 'Administrator';
    case 'org_admin':
      return fr ? 'Responsable de l’entreprise' : 'Company manager';
    case 'candidate':
      return fr ? 'Apprenant' : 'Learner';
    case 'teacher':
      return fr ? 'Enseignant' : 'Teacher';
    case 'student':
      return fr ? 'Élève' : 'Student';
    default:
      return role;
  }
}

/// Describes one entry of GET /admin/organizations/:id/history.
HistoryText describeHistory(BuildContext context, Map<String, dynamic> item) {
  final fr = context.isFrench;
  final d = J.map(item['details']);
  String day(dynamic v) => AdminFmt.day(context, J.date(v));
  final out = HistoryText(J.s(item['action']).replaceAll('_', ' '));
  // The reason typed with the change ("notes" is also a company field, whose change is a map).
  for (final v in [d['note'], d['notes']]) {
    if (v is String && v.trim().isNotEmpty) {
      out.note = v;
      break;
    }
  }
  final via = d['via'] == 'users_page' ? (fr ? ' (depuis la page Utilisateurs)' : ' (from the Users page)') : '';
  final email = J.s(d['email']);
  String returned() => fr ? '${_kinds(d['credits_returned'])} rendus à la réserve' : '${_kinds(d['credits_returned'])} returned to the reserve';

  switch (J.s(item['action'])) {
    case 'company_created':
      final initial = _kinds({'ee': d['ee_credits'], 'eo': d['eo_credits']});
      out.title = fr ? 'Entreprise créée' : 'Company created';
      out.facts.addAll([
        fr ? 'Accès jusqu’au ${day(d['access_ends_at'])}' : 'Access until ${day(d['access_ends_at'])}',
        if (J.i(d['seat_limit']) > 0)
          fr ? 'Forfait de ${_plural(J.i(d['seat_limit']), 'compte apprenant', 'comptes apprenants')}' : 'Package of ${_plural(J.i(d['seat_limit']), 'learner account', 'learner accounts')}',
        initial.isNotEmpty ? (fr ? 'Crédits initiaux : $initial' : 'Initial credits: $initial') : (fr ? 'Aucun crédit initial' : 'No initial credits'),
        if (J.i(d['content']) > 0)
          fr ? _plural(J.i(d['content']), 'contenu d’examen autorisé', 'contenus d’examen autorisés') : '${_plural(J.i(d['content']), 'exam item', 'exam items')} allowed',
      ]);
    case 'dates_changed':
      final end = J.map(d['access_ends_at']);
      final start = J.map(d['access_starts_at']);
      final endFrom = J.date(end['from']), endTo = J.date(end['to']);
      if (endFrom != null && endTo != null) {
        final days = (endTo.difference(endFrom).inHours / 24).round();
        out.tone = days >= 0 ? 'up' : 'down';
        out.title = days >= 0
            ? (fr ? 'Accès prolongé de ${_plural(days, 'jour', 'jours')}' : 'Access extended by ${_plural(days, 'day', 'days')}')
            : (fr ? 'Accès raccourci de ${_plural(-days, 'jour', 'jours')}' : 'Access shortened by ${_plural(-days, 'day', 'days')}');
        out.changes.add(HistoryChange(fr ? 'Fin de l’accès' : 'End of access', day(end['from']), day(end['to'])));
      } else {
        out.title = fr ? 'Début de l’accès déplacé' : 'Access start moved';
      }
      if (start.isNotEmpty) out.changes.add(HistoryChange(fr ? 'Début de l’accès' : 'Start of access', day(start['from']), day(start['to'])));
    case 'expiry_notice_sent':
      out.title = fr ? 'Avertissement d’expiration envoyé par e-mail' : 'Expiry warning emailed';
      out.facts.add(fr ? '${_plural(J.i(d['days_left']), 'jour', 'jours')} avant la fin' : '${_plural(J.i(d['days_left']), 'day', 'days')} before the end');
      if (d['recipients'] != null) out.facts.add(_plural(J.i(d['recipients']), fr ? 'destinataire' : 'recipient', fr ? 'destinataires' : 'recipients'));
    case 'credits_granted':
    case 'credits_revoked':
      final add = item['action'] == 'credits_granted';
      out.tone = add ? 'up' : 'down';
      if (d['amounts'] is Map) {
        final a = _kinds(d['amounts'], add ? '+' : '−');
        out.title = add ? (fr ? 'Crédits ajoutés : $a' : 'Credits added: $a') : (fr ? 'Crédits retirés : $a' : 'Credits taken back: $a');
        final before = J.map(d['before']), after = J.map(d['reserve']), amounts = J.map(d['amounts']);
        for (final t in const ['ee', 'eo']) {
          if (J.i(amounts[t]) > 0) {
            out.changes.add(HistoryChange(fr ? 'Réserve ${t.toUpperCase()}' : '${t.toUpperCase()} reserve',
                before.containsKey(t) ? '${J.i(before[t])}' : '?', after.containsKey(t) ? '${J.i(after[t])}' : '?'));
          }
        }
      } else {
        // Entries written before both kinds could move at once.
        final a = '${add ? '+' : '−'}${J.i(d['amount'])} ${J.s(d['type']).toUpperCase()}';
        out.title = add ? (fr ? 'Crédits ajoutés : $a' : 'Credits added: $a') : (fr ? 'Crédits retirés : $a' : 'Credits taken back: $a');
        if (d['reserve'] != null && d['reserve'] is! Map) out.facts.add(fr ? 'Réserve ensuite : ${J.i(d['reserve'])}' : 'Reserve after: ${J.i(d['reserve'])}');
      }
    case 'credits_distributed':
      final a = d['amounts'] is Map ? _kinds(d['amounts']) : _plural(J.i(d['each']), fr ? 'crédit' : 'credit', fr ? 'crédits' : 'credits');
      final n = J.i(d['learners']);
      out.title = fr
          ? 'L’entreprise a donné $a à ${n == 1 ? '1 apprenant' : 'chacun de ses $n apprenants'}'
          : 'The company gave $a to ${n == 1 ? '1 learner' : 'each of $n learners'}';
      if (d['mode'] == 'split') out.facts.add(fr ? 'Répartis à partir d’un total' : 'Shared from a total');
      if (_kinds(d['kept_in_reserve']).isNotEmpty) out.facts.add(fr ? '${_kinds(d['kept_in_reserve'])} gardés en réserve' : '${_kinds(d['kept_in_reserve'])} kept in the reserve');
      if (J.s(d['assignment']).isNotEmpty) out.facts.add(fr ? 'Avec l’attribution « ${d['assignment']} »' : 'With the assignment “${d['assignment']}”');
      if (d['reserve'] is Map) {
        final r = J.map(d['reserve']);
        final ee = r.containsKey('ee') ? '${J.i(r['ee'])}' : '?', eo = r.containsKey('eo') ? '${J.i(r['eo'])}' : '?';
        out.facts.add(fr ? 'Réserve ensuite : $ee EE, $eo EO' : 'Reserve after: $ee EE, $eo EO');
      }
    case 'credits_reclaimed':
      final a = d['returned'] is Map ? _kinds(d['returned']) : _plural(J.i(d['returned']), fr ? 'crédit' : 'credit', fr ? 'crédits' : 'credits');
      out.title = a.isEmpty
          ? (fr ? 'L’entreprise n’a repris aucun crédit' : 'The company took back no credits')
          : (fr ? 'L’entreprise a repris $a' : 'The company took back $a');
      if (J.i(d['learners']) > 0) out.facts.add(fr ? 'Auprès de ${_plural(J.i(d['learners']), 'apprenant', 'apprenants')}' : 'From ${_plural(J.i(d['learners']), 'learner', 'learners')}');
    case 'package_changed':
    case 'company_updated':
      final seat = J.map(d['seat_limit']);
      if (seat.isNotEmpty) {
        final up = J.i(seat['to']) >= J.i(seat['from']);
        out.tone = up ? 'up' : 'down';
        out.title = up
            ? (fr ? 'Forfait porté à ${J.i(seat['to'])} comptes' : 'Package raised to ${J.i(seat['to'])} accounts')
            : (fr ? 'Forfait ramené à ${J.i(seat['to'])} comptes' : 'Package lowered to ${J.i(seat['to'])} accounts');
        out.changes.add(HistoryChange(fr ? 'Comptes apprenants' : 'Learner accounts', '${J.i(seat['from'])}', '${J.i(seat['to'])}'));
      } else {
        out.title = fr ? 'Informations de l’entreprise modifiées' : 'Company details changed';
      }
      for (final e in _fieldLabels.entries) {
        final c = J.map(d[e.key]);
        if (c.isNotEmpty) out.changes.add(HistoryChange(fr ? e.value[0] : e.value[1], _show(c['from']), _show(c['to'])));
      }
    case 'company_suspended':
      out.title = fr ? 'Entreprise désactivée' : 'Company disabled';
      out.tone = 'bad';
      out.facts.add(fr
          ? _plural(J.i(d['sessions_ended']), 'session fermée', 'sessions fermées')
          : '${_plural(J.i(d['sessions_ended']), 'session', 'sessions')} ended');
    case 'company_reactivated':
      out.title = fr ? 'Entreprise réactivée' : 'Company reactivated';
      out.tone = 'up';
    case 'content_changed':
      final added = J.list(d['added']), removed = J.list(d['removed']);
      final counts = [if (added.isNotEmpty) '+${added.length}', if (removed.isNotEmpty) '−${removed.length}'].join(', ');
      out.title = '${fr ? 'Examens autorisés modifiés' : 'Allowed exams changed'}${counts.isEmpty ? '' : ' : $counts'}';
      if (added.isNotEmpty) out.facts.add('${fr ? 'Ajoutés' : 'Added'} : ${added.map((a) => _show(a['name'])).join(', ')}');
      if (removed.isNotEmpty) out.facts.add('${fr ? 'Retirés' : 'Removed'} : ${removed.map((a) => _show(a['name'])).join(', ')}');
      // Older entries only kept the counts; newer ones name what changed.
      if (added.isEmpty && removed.isEmpty && d['from'] != null) {
        out.changes.add(HistoryChange(fr ? 'Contenus d’examen' : 'Exam items', '${J.i(d['from'])}', '${J.i(d['to'])}'));
      }
    case 'manager_added':
      out.title = '${fr ? 'Responsable ajouté' : 'Manager added'}${email.isEmpty ? '' : ' : $email'}';
      out.tone = 'up';
    case 'learner_added':
      out.title = '${fr ? 'Apprenant ajouté' : 'Learner added'}${email.isEmpty ? '' : ' : $email'}';
      out.tone = 'up';
    case 'invitation_resent':
      out.title = email.isEmpty
          ? (fr ? 'Nouvelle invitation envoyée' : 'New invitation sent')
          : (fr ? 'Nouvelle invitation envoyée à $email' : 'New invitation sent to $email');
    case 'account_deactivated':
    case 'account_reactivated':
      final on = item['action'] == 'account_reactivated';
      final manager = d['role'] == 'org_admin';
      out.tone = on ? 'up' : 'down';
      final what = manager
          ? (on ? (fr ? 'Responsable réactivé' : 'Manager reactivated') : (fr ? 'Responsable désactivé' : 'Manager deactivated'))
          : (on ? (fr ? 'Compte réactivé' : 'Account reactivated') : (fr ? 'Compte désactivé' : 'Account deactivated'));
      out.title = '$what${email.isEmpty ? '' : ' : $email'}$via';
      if (_kinds(d['credits_returned']).isNotEmpty) out.facts.add(returned());
    case 'account_deleted':
      final unused = d['reason'] == 'never_used';
      out.tone = 'down';
      out.title = '${unused ? (fr ? 'Compte jamais utilisé supprimé' : 'Unused account deleted') : (fr ? 'Compte supprimé par un administrateur' : 'Account deleted by an administrator')}${email.isEmpty ? '' : ' : $email'}$via';
      out.facts.add(unused
          ? (fr ? 'Jamais connecté, aucun examen : sa place dans le forfait a été libérée' : 'Never signed in, no exam: its place in the package was freed')
          : (fr ? 'Sa place dans le forfait a été libérée' : 'Its place in the package was freed'));
      if (J.s(d['name']).isNotEmpty) out.facts.add(J.s(d['name']));
      if (_kinds(d['credits_returned']).isNotEmpty) out.facts.add(returned());
    case 'account_updated':
    case 'learner_updated':
      out.title = '${fr ? 'Compte modifié' : 'Account details changed'}${email.isEmpty ? '' : ' : $email'}$via';
      for (final e in J.map(d['changes']).entries) {
        final c = J.map(e.value);
        final label = _fieldLabels[e.key];
        out.changes.add(HistoryChange(label == null ? e.key : (fr ? label[0] : label[1]), _show(c['from']), _show(c['to'])));
      }
    case 'group_created':
      out.title = '${fr ? 'Groupe créé' : 'Group created'} : ${_show(d['name'])}';
    case 'group_updated':
      out.title = '${fr ? 'Groupe modifié' : 'Group changed'}${J.s(d['name']).isEmpty ? '' : ' : ${d['name']}'}';
    case 'group_deleted':
      out.title = '${fr ? 'Groupe supprimé' : 'Group deleted'} : ${_show(d['name'])}';
      out.tone = 'down';
    case 'assigned':
      final learners = J.i(d['learners']), groups = J.i(d['groups']);
      out.title = fr ? 'Examens attribués : « ${_show(d['name'])} »' : 'Exams assigned: “${_show(d['name'])}”';
      out.facts.addAll([
        if (J.i(d['items']) > 0) _plural(J.i(d['items']), fr ? 'contenu d’examen' : 'exam item', fr ? 'contenus d’examen' : 'exam items'),
        if (learners > 0 || groups > 0)
          [
            if (learners > 0) _plural(learners, fr ? 'apprenant' : 'learner', fr ? 'apprenants' : 'learners'),
            if (groups > 0) _plural(groups, fr ? 'groupe' : 'group', fr ? 'groupes' : 'groups'),
          ].join(' + '),
        if (d['expires_at'] != null) fr ? 'Jusqu’au ${day(d['expires_at'])}' : 'Until ${day(d['expires_at'])}',
        if (_kinds(d['credits']).isNotEmpty) fr ? 'Avec ${_kinds(d['credits'])} chacun' : 'With ${_kinds(d['credits'])} each',
      ]);
    case 'settings_changed':
      out.title = fr ? 'Paramètres modifiés par l’entreprise' : 'Company settings changed (by the company)';
    default:
      out.title = auditLineText(item, fr);
  }
  return out;
}

/// The company's history for the administrator: summary, search, filters,
/// before → after, day by day, and a CSV export.
class CompanyHistorySection extends ConsumerStatefulWidget {
  final Company company;
  const CompanyHistorySection({super.key, required this.company});

  @override
  ConsumerState<CompanyHistorySection> createState() => _CompanyHistorySectionState();
}

class _CompanyHistorySectionState extends ConsumerState<CompanyHistorySection> {
  static const _exportPage = 200;
  static const _exportMax = 10000;

  Map<String, dynamic>? _summary;
  List<Map<String, dynamic>> _items = [];
  int? _next;
  String _category = 'all';
  String _query = '';
  DateTime? _from;
  DateTime? _to;
  bool _loading = true;
  bool _more = false;
  bool _exporting = false;
  String? _error;
  Timer? _debounce;
  int _request = 0;

  @override
  void initState() {
    super.initState();
    _load();
  }

  @override
  void didUpdateWidget(covariant CompanyHistorySection old) {
    super.didUpdateWidget(old);
    // The company changed (extension, credits…): its history did too.
    if (!identical(old.company, widget.company)) _load();
  }

  @override
  void dispose() {
    _debounce?.cancel();
    super.dispose();
  }

  bool get _filtered => _category != 'all' || _query.trim().isNotEmpty || (_from != null && _to != null);

  static String _iso(DateTime d) =>
      '${d.year.toString().padLeft(4, '0')}-${d.month.toString().padLeft(2, '0')}-${d.day.toString().padLeft(2, '0')}';

  Future<Map<String, dynamic>> _get({int? before, int limit = 30}) async {
    final q = _query.trim();
    final res = await ref.read(apiClientProvider).get('/admin/organizations/${widget.company.id}/history', queryParameters: {
      'limit': limit,
      if (_category != 'all') 'category': _category,
      if (q.isNotEmpty) 'q': q.length > 100 ? q.substring(0, 100) : q,
      if (_from != null && _to != null) ...{'from': _iso(_from!), 'to': _iso(_to!)},
      'before': ?before,
    });
    return J.map(res.data);
  }

  Future<void> _load() async {
    final id = ++_request;
    setState(() {
      _loading = _items.isEmpty;
      _error = null;
    });
    try {
      final d = await _get();
      if (!mounted || id != _request) return;
      setState(() {
        _summary = J.map(d['summary']);
        _items = J.list(d['items']);
        _next = d['next_before'] == null ? null : J.i(d['next_before']);
        _loading = false;
      });
    } catch (e) {
      if (mounted && id == _request) {
        setState(() {
          _error = apiErrorText(context, e);
          _loading = false;
        });
      }
    }
  }

  Future<void> _loadMore() async {
    if (_next == null) return;
    setState(() => _more = true);
    try {
      final d = await _get(before: _next);
      if (!mounted) return;
      setState(() {
        _items = [..._items, ...J.list(d['items'])];
        _next = d['next_before'] == null ? null : J.i(d['next_before']);
      });
    } catch (e) {
      if (mounted) adminToast(context, apiErrorText(context, e), error: true);
    } finally {
      if (mounted) setState(() => _more = false);
    }
  }

  void _reset() {
    setState(() => _items = []);
    _load();
  }

  void _onSearch(String v) {
    _query = v;
    _debounce?.cancel();
    _debounce = Timer(const Duration(milliseconds: 400), _reset);
  }

  Future<void> _pickDates() async {
    final now = DateTime.now();
    final picked = await showDateRangePicker(
      context: context,
      firstDate: DateTime(now.year - 10),
      lastDate: DateTime(now.year, now.month, now.day),
      initialDateRange: _from != null && _to != null ? DateTimeRange(start: _from!, end: _to!) : null,
    );
    if (picked == null || !mounted) return;
    _from = picked.start;
    _to = picked.end;
    _reset();
  }

  void _clearDates() {
    _from = null;
    _to = null;
    _reset();
  }

  String _categoryLabel(String category, bool fr) {
    switch (category) {
      case 'created':
        return fr ? 'Création' : 'Creation';
      case 'access':
        return fr ? 'Accès' : 'Access';
      case 'credits':
        return fr ? 'Crédits (admin)' : 'Credits (admin)';
      case 'handouts':
        return fr ? 'Crédits (entreprise)' : 'Credits (company)';
      case 'package':
        return fr ? 'Forfait' : 'Package';
      case 'status':
        return fr ? 'Statut' : 'Status';
      case 'exams':
        return fr ? 'Examens' : 'Exams';
      case 'people':
        return fr ? 'Personnes' : 'People';
      case 'activity':
        return fr ? 'Groupes et attributions' : 'Groups & assignments';
      case 'profile':
        return fr ? 'Profil et marque' : 'Profile & branding';
      default:
        return fr ? 'Autre' : 'Other';
    }
  }

  /// Saves the history that matches the filters, every page of it.
  Future<void> _export() async {
    if (_exporting) return;
    final fr = context.isFrench;
    setState(() => _exporting = true);
    try {
      final all = <Map<String, dynamic>>[];
      int? before;
      do {
        final page = await _get(before: before, limit: _exportPage);
        all.addAll(J.list(page['items']));
        before = page['next_before'] == null ? null : J.i(page['next_before']);
      } while (before != null && all.length < _exportMax);
      if (!mounted) return;
      final name = widget.company.shownName;
      await saveAdminCsv(
        context,
        fileName: '${adminFileSlug(widget.company.slug.isEmpty ? name : widget.company.slug, fallback: 'company')}-history-${adminFileDay()}.csv',
        quoteAll: true,
        emptyMessage: fr ? 'Aucune entrée à exporter avec ces filtres.' : 'No entry to export with these filters.',
        rows: [
          fr
              ? ['Entreprise', 'Date', 'Catégorie', 'Événement', 'Changements (avant → après)', 'Détails', 'Note', 'Par', 'Par (e-mail)', 'Par (rôle)']
              : ['Company', 'Date', 'Category', 'Event', 'Changes (before → after)', 'Details', 'Note', 'By', 'By (email)', 'By (role)'],
          for (final i in all) _csvLine(name, i, fr),
        ],
      );
    } catch (e) {
      if (mounted) adminToast(context, apiErrorText(context, e), error: true);
    } finally {
      if (mounted) setState(() => _exporting = false);
    }
  }

  List<Object?> _csvLine(String company, Map<String, dynamic> item, bool fr) {
    final h = describeHistory(context, item);
    final actor = item['actor'] is Map ? J.map(item['actor']) : const <String, dynamic>{};
    final at = DateTime.tryParse(J.s(item['created_at']));
    return [
      company,
      at == null ? J.s(item['created_at']) : at.toUtc().toIso8601String(),
      _categoryLabel(J.s(item['category']), fr),
      h.title,
      h.changes.map((c) => '${c.label} : ${c.from} → ${c.to}').join(' | '),
      h.facts.join(' | '),
      h.note ?? '',
      actor.isEmpty ? (fr ? 'Système' : 'System') : J.s(actor['name']),
      J.s(actor['email']),
      J.s(actor['role']).isEmpty ? '' : historyRoleLabel(J.s(actor['role']), fr),
    ];
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final s = _summary;
    final hasDates = _from != null && _to != null;
    final options = [
      FilterOption('all', fr ? 'Tout' : 'All'),
      for (final c in const ['access', 'credits', 'handouts', 'package', 'status', 'exams', 'people', 'activity', 'profile'])
        FilterOption(c, _categoryLabel(c, fr)),
    ];
    return Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
      if (s != null) _summaryTiles(context, s),
      const SizedBox(height: 10),
      AdminSearchField(
        hint: fr ? 'Chercher une personne, une note, un groupe…' : 'Search a person, a note, a group…',
        onChanged: _onSearch,
      ),
      const SizedBox(height: 8),
      Row(children: [
        Expanded(
          child: Material(
            color: hasDates ? AppColors.adminAccentBg : AppColors.pureWhite,
            borderRadius: BorderRadius.circular(10),
            child: InkWell(
              borderRadius: BorderRadius.circular(10),
              onTap: _pickDates,
              child: Container(
                constraints: const BoxConstraints(minHeight: 44),
                padding: const EdgeInsets.only(left: 12, right: 2),
                decoration: BoxDecoration(
                  borderRadius: BorderRadius.circular(10),
                  border: Border.all(color: hasDates ? AppColors.adminAccent : AppColors.border),
                ),
                child: Row(children: [
                  Icon(Icons.date_range_outlined, size: 17, color: hasDates ? AppColors.adminAccent : AppColors.textMuted),
                  const SizedBox(width: 8),
                  Expanded(
                    child: Text(
                      hasDates ? '${AdminFmt.dayShort(context, _from)} – ${AdminFmt.day(context, _to)}' : (fr ? 'Toutes les dates' : 'Any date'),
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                      style: AppTypography.caption.copyWith(
                        fontWeight: hasDates ? FontWeight.w700 : FontWeight.w500,
                        color: hasDates ? AppColors.adminAccent : AppColors.ink,
                      ),
                    ),
                  ),
                  if (hasDates)
                    IconButton(
                      icon: const Icon(Icons.close, size: 17, color: AppColors.adminAccent),
                      tooltip: fr ? 'Retirer les dates' : 'Remove the dates',
                      onPressed: _clearDates,
                    )
                  else
                    const SizedBox(width: 10),
                ]),
              ),
            ),
          ),
        ),
        const SizedBox(width: 8),
        AdminButton('CSV', icon: Icons.download_outlined, primary: false, busy: _exporting, onPressed: _items.isEmpty ? null : _export),
      ]),
      const SizedBox(height: 8),
      AdminFilterChips<String>(
        options: options,
        selected: _category,
        onSelected: (v) {
          _category = v;
          _reset();
        },
      ),
      const SizedBox(height: 10),
      Container(
        decoration: BoxDecoration(color: AppColors.pureWhite, borderRadius: BorderRadius.circular(12), border: Border.all(color: AppColors.border)),
        padding: const EdgeInsets.fromLTRB(12, 10, 12, 4),
        child: _loading
            ? const Padding(padding: EdgeInsets.all(16), child: Center(child: CircularProgressIndicator(strokeWidth: 2)))
            : _error != null
                ? AdminError(message: _error!, onRetry: _load)
                : _items.isEmpty
                    ? Padding(
                        padding: const EdgeInsets.all(12),
                        child: Text(
                          _filtered ? (fr ? 'Rien ne correspond à ces filtres.' : 'Nothing matches these filters.') : (fr ? 'Aucun événement pour le moment.' : 'No event yet.'),
                          style: AppTypography.bodySmall.copyWith(color: AppColors.textMuted),
                        ),
                      )
                    : Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
                        ..._byDay(context),
                        if (_next != null)
                          Padding(
                            padding: const EdgeInsets.only(bottom: 8),
                            child: Center(child: AdminButton(fr ? 'Entrées plus anciennes' : 'Older entries', primary: false, busy: _more, onPressed: _loadMore)),
                          ),
                      ]),
      ),
    ]);
  }

  /// The entries under the day they happened.
  List<Widget> _byDay(BuildContext context) {
    final out = <Widget>[];
    String? current;
    for (final i in _items) {
      final at = J.date(i['created_at']);
      final key = at == null ? '' : '${at.year}-${at.month}-${at.day}';
      if (key != current) {
        current = key;
        out.add(Padding(
          padding: EdgeInsets.only(top: out.isEmpty ? 0 : 4, bottom: 8),
          child: Text(
            at == null ? '—' : '${AdminFmt.weekdayDay(context, at)} ${at.year}',
            style: AppTypography.caption.copyWith(color: AppColors.textMuted, fontWeight: FontWeight.w800, letterSpacing: 0.3),
          ),
        ));
      }
      out.add(_entry(context, i));
    }
    return out;
  }

  Widget _summaryTiles(BuildContext context, Map<String, dynamic> s) {
    final fr = context.isFrench;
    final access = J.map(s['access']), credits = J.map(s['credits']), pack = J.map(s['package']), status = J.map(s['status']);
    final granted = J.map(credits['granted']), revoked = J.map(credits['revoked']);
    final ext = J.i(access['extensions']), cuts = J.i(access['shortenings']);
    final moves = J.i(credits['movements']);
    final lastCredit = J.date(credits['last_at']);
    final lastStatus = J.date(J.map(status['last_change'])['at']);
    final accessSub = [
      if (ext > 0) fr ? '${_plural(ext, 'prolongation', 'prolongations')} · +${J.i(access['days_added'])} j' : '${_plural(ext, 'extension', 'extensions')} · +${J.i(access['days_added'])} d',
      if (cuts > 0) fr ? _plural(cuts, 'réduction', 'réductions') : '$cuts shortened',
      if (ext > 0 && cuts == 0) fr ? 'au départ ${AdminFmt.dayShort(context, J.date(access['original_end']))}' : 'initially ${AdminFmt.dayShort(context, J.date(access['original_end']))}',
    ].join(' · ');
    final creditSub = [
      if (J.i(revoked['ee']) + J.i(revoked['eo']) > 0) fr ? '${J.i(revoked['ee'])} EE · ${J.i(revoked['eo'])} EO retirés' : '${J.i(revoked['ee'])} EE · ${J.i(revoked['eo'])} EO taken back',
      if (moves > 0)
        fr
            ? '${_plural(moves, 'changement', 'changements')} depuis la création${lastCredit == null ? '' : ', le dernier le ${AdminFmt.dayShort(context, lastCredit)}'}'
            : '${_plural(moves, 'change', 'changes')} after creation${lastCredit == null ? '' : ' · last ${AdminFmt.dayShort(context, lastCredit)}'}'
      else
        fr ? 'Seulement les crédits initiaux' : 'Only the initial credits',
    ].join(' · ');
    return AdminGrid(minTileWidth: 150, maxColumns: 4, spacing: 8, children: [
      StatTile(
        label: fr ? 'Accès jusqu’au' : 'Access until',
        value: AdminFmt.dayShort(context, J.date(access['current_end'])),
        sub: accessSub.isEmpty ? (fr ? 'Jamais modifié' : 'Never changed') : accessSub,
        icon: Icons.event_repeat,
        onTap: () => _pick('access'),
      ),
      StatTile(
        label: fr ? 'Crédits donnés (admin)' : 'Credits given (admin)',
        value: '${J.i(granted['ee'])} EE · ${J.i(granted['eo'])} EO',
        sub: creditSub,
        icon: Icons.bolt,
        color: const Color(0xFFB45309),
        onTap: () => _pick('credits'),
      ),
      StatTile(
        label: fr ? 'Forfait' : 'Package',
        value: J.i(pack['original']) == J.i(pack['current']) ? '${J.i(pack['current'])}' : '${J.i(pack['original'])} → ${J.i(pack['current'])}',
        sub: J.i(pack['changes']) > 0
            ? (fr ? _plural(J.i(pack['changes']), 'modification', 'modifications') : _plural(J.i(pack['changes']), 'change', 'changes'))
            : (fr ? 'Inchangé' : 'Unchanged'),
        icon: Icons.groups_outlined,
        onTap: () => _pick('package'),
      ),
      StatTile(
        label: fr ? 'Statut' : 'Status',
        value: status['current'] == 'suspended' ? (fr ? 'Désactivée' : 'Disabled') : (fr ? 'Active' : 'Enabled'),
        sub: J.i(status['suspensions']) > 0
            ? (fr
                ? 'Désactivée ${J.i(status['suspensions'])} fois${lastStatus == null ? '' : ' · dernier changement le ${AdminFmt.dayShort(context, lastStatus)}'}'
                : 'Disabled ${_plural(J.i(status['suspensions']), 'time', 'times')}${lastStatus == null ? '' : ' · last change ${AdminFmt.dayShort(context, lastStatus)}'}')
            : (fr ? 'Jamais désactivée' : 'Never disabled'),
        icon: Icons.shield_outlined,
        color: status['current'] == 'suspended' ? AppColors.bad : AppColors.good,
        onTap: () => _pick('status'),
      ),
    ]);
  }

  void _pick(String category) {
    _category = _category == category ? 'all' : category;
    _reset();
  }

  Widget _entry(BuildContext context, Map<String, dynamic> item) {
    final fr = context.isFrench;
    final h = describeHistory(context, item);
    final actor = item['actor'] is Map ? J.map(item['actor']) : const <String, dynamic>{};
    final color = switch (h.tone) { 'up' => AppColors.good, 'down' => AppColors.warn, 'bad' => AppColors.bad, _ => AppColors.textMuted };
    final who = actor.isEmpty
        ? (fr ? 'Système (automatique)' : 'System (automatic)')
        : [
            J.s(actor['name']).isEmpty ? (fr ? 'Inconnu' : 'Unknown') : J.s(actor['name']),
            if (J.s(actor['role']).isNotEmpty) historyRoleLabel(J.s(actor['role']), fr),
            if (J.s(actor['email']).isNotEmpty) J.s(actor['email']),
          ].join(' · ');
    return Padding(
      padding: const EdgeInsets.only(bottom: 12),
      child: Row(crossAxisAlignment: CrossAxisAlignment.start, children: [
        Container(
          margin: const EdgeInsets.only(top: 3),
          width: 10,
          height: 10,
          decoration: BoxDecoration(color: color, shape: BoxShape.circle),
        ),
        const SizedBox(width: 10),
        Expanded(
          child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            Text(h.title, style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink)),
            for (final c in h.changes)
              Padding(
                padding: const EdgeInsets.only(top: 4),
                child: Wrap(crossAxisAlignment: WrapCrossAlignment.center, spacing: 6, runSpacing: 2, children: [
                  Text(c.label, style: AppTypography.caption.copyWith(color: AppColors.textMuted)),
                  _chip(c.from, strike: true),
                  const Icon(Icons.arrow_forward, size: 12, color: AppColors.textSubtle),
                  _chip(c.to),
                ]),
              ),
            for (final f in h.facts)
              Padding(padding: const EdgeInsets.only(top: 3), child: Text(f, style: AppTypography.caption.copyWith(color: AppColors.text))),
            if (h.note != null)
              Container(
                margin: const EdgeInsets.only(top: 5),
                padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4),
                decoration: const BoxDecoration(
                  color: AppColors.surfaceSoft,
                  border: Border(left: BorderSide(color: AppColors.adminAccentLine, width: 3)),
                ),
                child: Text(h.note!, style: AppTypography.caption.copyWith(color: AppColors.text)),
              ),
            const SizedBox(height: 4),
            Text('${AdminFmt.time(context, J.date(item['created_at']))} · $who',
                style: AppTypography.caption.copyWith(color: AppColors.textSubtle, fontSize: 11)),
          ]),
        ),
      ]),
    );
  }

  Widget _chip(String text, {bool strike = false}) => Container(
        padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 1),
        decoration: BoxDecoration(color: strike ? AppColors.surfaceSoft : AppColors.adminAccentBg, borderRadius: BorderRadius.circular(5)),
        child: Text(
          text,
          style: AppTypography.caption.copyWith(
            fontWeight: strike ? FontWeight.w500 : FontWeight.w800,
            color: strike ? AppColors.textMuted : AppColors.ink,
            decoration: strike ? TextDecoration.lineThrough : null,
          ),
        ),
      );
}
