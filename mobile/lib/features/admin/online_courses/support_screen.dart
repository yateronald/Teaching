import 'dart:async';
import 'package:dio/dio.dart';
import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../core/api/api_client.dart';
import '../../../core/constants/app_colors.dart';
import '../../../core/constants/app_typography.dart';
import '../../../core/localization/translations.dart';
import '../common/admin_kit.dart';
import '../common/admin_state.dart';
import 'help_words.dart';

/// The support desk: every ticket the learners opened from the website, as an
/// inbox. A ticket opens as a conversation where the administrator answers,
/// leaves a note for the team, and moves the ticket along its life
/// (waiting → received → in progress → resolved → closed → archived).
class SupportScreen extends ConsumerStatefulWidget {
  const SupportScreen({super.key});

  @override
  ConsumerState<SupportScreen> createState() => _SupportScreenState();
}

class _SupportScreenState extends ConsumerState<SupportScreen> {
  static const _views = ['active', 'unread', 'resolved', 'closed', 'archived', 'all'];
  static const _defaultTopics = ['question', 'technical', 'billing', 'course', 'exam', 'account', 'other'];

  String _view = 'active';
  String _topic = '';
  String _query = '';
  final _searchCtrl = TextEditingController();
  Timer? _debounce;

  List<Map<String, dynamic>> _tickets = [];
  Map<String, dynamic> _counts = {};
  List<String> _topics = _defaultTopics;
  int _total = 0;
  int _page = 1;
  int _request = 0;
  bool _loading = true;
  bool _loadingMore = false;
  bool _notReady = false;
  String? _error;

  @override
  void initState() {
    super.initState();
    _load();
  }

  @override
  void dispose() {
    _debounce?.cancel();
    _searchCtrl.dispose();
    super.dispose();
  }

  /// [quiet] keeps what is on screen while the answer comes (a live update or
  /// a pull to refresh); [next] adds the following page under the list.
  Future<void> _load({bool quiet = false, bool next = false}) async {
    final request = ++_request;
    final page = next ? _page + 1 : 1;
    if (!quiet) {
      setState(() {
        if (next) {
          _loadingMore = true;
        } else {
          _loading = true;
          _error = null;
        }
      });
    }
    try {
      final res = await ref.read(apiClientProvider).get(
        '/admin/learn-support/tickets',
        queryParameters: {
          'view': _view,
          'page': page,
          if (_query.isNotEmpty) 'q': _query,
          if (_topic.isNotEmpty) 'category': _topic,
        },
      );
      if (!mounted || request != _request) return;
      final data = J.map(res.data);
      final rows = J.list(data, const ['tickets']);
      setState(() {
        if (next) {
          final known = {for (final t in _tickets) J.i(t['id'])};
          _tickets = [..._tickets, ...rows.where((t) => !known.contains(J.i(t['id'])))];
          _page = page;
        } else if (quiet && _page > 1) {
          // Several pages are on screen: their rows are brought up to date and
          // the tickets that just arrived go on top.
          final fresh = {for (final t in rows) J.i(t['id']): t};
          final known = {for (final t in _tickets) J.i(t['id'])};
          _tickets = [
            ...rows.where((t) => !known.contains(J.i(t['id']))),
            ..._tickets.map((t) => fresh[J.i(t['id'])] ?? t),
          ];
        } else {
          _tickets = rows;
          _page = 1;
        }
        _total = J.i(data['total']);
        _counts = J.map(data['counts']);
        final topics = data['categories'];
        if (topics is List && topics.isNotEmpty) _topics = [for (final t in topics) '$t'];
        _loading = false;
        _loadingMore = false;
        _notReady = false;
        _error = null;
      });
      final alerts = J.map(data['alerts']);
      if (alerts.containsKey('unread')) {
        ref.read(supportUnreadProvider.notifier).state = J.i(alerts['unread']);
      }
    } catch (e) {
      if (!mounted || request != _request) return;
      final notReady = HelpWords.code(e) == 'NOT_READY';
      setState(() {
        _loading = false;
        _loadingMore = false;
        _notReady = notReady;
        if (notReady) {
          _error = null;
        } else if (!quiet || _tickets.isEmpty) {
          _error = apiErrorText(context, e);
        }
      });
    }
  }

  Future<void> _open(Map<String, dynamic> ticket) async {
    await showAdminPanel<void>(
      context,
      tabletWidth: 620,
      builder: (_) => SupportTicketPanel(ticket: J.i(ticket['id'])),
    );
    if (mounted) _load(quiet: true);
  }

  String _viewLabel(String view, bool fr) {
    switch (view) {
      case 'active':
        return fr ? 'À traiter' : 'Active';
      case 'unread':
        return fr ? 'Non lus' : 'Unread';
      case 'resolved':
        return fr ? 'Résolus' : 'Resolved';
      case 'closed':
        return fr ? 'Fermés' : 'Closed';
      case 'archived':
        return fr ? 'Archivés' : 'Archived';
    }
    return fr ? 'Tous' : 'All';
  }

  String _emptyText(bool fr) {
    switch (_view) {
      case 'active':
        return fr
            ? 'Aucun ticket en attente. Les nouveaux tickets arrivent ici dès qu’un apprenant écrit.'
            : 'No ticket is waiting. New tickets appear here the moment a learner writes.';
      case 'unread':
        return fr ? 'Tout a été lu.' : 'Everything has been read.';
      case 'resolved':
        return fr
            ? 'Aucun ticket résolu. Ils restent ici jusqu’à leur archivage.'
            : 'No resolved ticket here. Resolved tickets stay here until you archive them.';
      case 'closed':
        return fr ? 'Aucun ticket fermé.' : 'No closed ticket here.';
      case 'archived':
        return fr
            ? 'Les archives sont vides. Les tickets résolus ou fermés peuvent y être rangés.'
            : 'The archive is empty. Resolved and closed tickets can be moved here.';
    }
    return fr ? 'Aucun ticket pour le moment.' : 'No ticket yet.';
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    // The server says when a ticket changed: the list follows without a tap.
    ref.listen<int>(supportPulseProvider, (_, _) => _load(quiet: true));
    final filtered = _query.isNotEmpty || _topic.isNotEmpty;

    return AdminPage(
      onRefresh: () => _load(quiet: _tickets.isNotEmpty),
      toolbar: _notReady
          ? null
          : Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                AdminSearchField(
                  controller: _searchCtrl,
                  hint: fr ? 'Numéro, sujet, nom ou e-mail' : 'Ticket number, subject, name or email',
                  onChanged: (v) {
                    _debounce?.cancel();
                    _debounce = Timer(const Duration(milliseconds: 320), () {
                      if (!mounted) return;
                      setState(() => _query = v.trim());
                      _load();
                    });
                  },
                ),
                const SizedBox(height: 10),
                AdminFilterChips<String>(
                  selected: _view,
                  options: [
                    for (final v in _views)
                      FilterOption(v, _viewLabel(v, fr), count: J.i(_counts[v]) > 0 ? J.i(_counts[v]) : null),
                  ],
                  onSelected: (v) {
                    setState(() => _view = v);
                    _load();
                  },
                ),
              ],
            ),
      children: [
        AdminHeader(
          title: fr ? 'Support apprenants' : 'Learner support',
          subtitle: fr
              ? 'Les demandes envoyées par les apprenants depuis le site.'
              : 'The requests the learners send from the website.',
        ),
        if (_notReady)
          HelpNotInstalled(
            title: fr ? 'Le support n’est pas encore installé' : 'Support is not installed yet',
            message: fr
                ? 'La mise à jour de la base de données qui crée les tickets n’a pas encore été appliquée sur ce serveur.'
                : 'The database update that creates the tickets has not been applied on this server yet.',
          )
        else ...[
          Row(
            children: [
              HelpMenuField<String>(
                label: fr ? 'Sujet' : 'Topic',
                value: _topic.isEmpty ? (fr ? 'Tous' : 'All') : HelpWords.topic(_topic, fr),
                items: [
                  PopupMenuItem(value: '', child: Text(fr ? 'Tous les sujets' : 'All topics')),
                  for (final t in _topics) PopupMenuItem(value: t, child: Text(HelpWords.topic(t, fr))),
                ],
                onSelected: (v) {
                  setState(() => _topic = v);
                  _load();
                },
              ),
              const Spacer(),
              if (!_loading)
                Text(
                  fr ? '$_total ticket${_total > 1 ? 's' : ''}' : '$_total ${_total == 1 ? 'ticket' : 'tickets'}',
                  style: AppTypography.caption.copyWith(color: AppColors.textMuted, fontWeight: FontWeight.w600),
                ),
            ],
          ),
          const SizedBox(height: 10),
          if (_loading && _tickets.isEmpty)
            const AdminLoading()
          else if (_error != null && _tickets.isEmpty)
            AdminError(message: _error!, onRetry: _load)
          else if (_tickets.isEmpty)
            AdminCard(
              child: AdminEmpty(
                icon: Icons.inbox_outlined,
                title: filtered
                    ? (fr ? 'Aucun ticket ne correspond' : 'No ticket matches this search')
                    : (fr ? 'Rien ici' : 'Nothing here'),
                message: filtered ? (fr ? 'Essayez un autre mot, ou tous les sujets.' : 'Try another word, or all topics.') : _emptyText(fr),
              ),
            )
          else ...[
            AdminCard(
              padding: EdgeInsets.zero,
              child: Column(
                children: [
                  for (var i = 0; i < _tickets.length; i++) ...[
                    if (i > 0) const Divider(height: 1, color: AppColors.borderSoft),
                    _TicketRow(ticket: _tickets[i], fr: fr, onTap: () => _open(_tickets[i])),
                  ],
                ],
              ),
            ),
            if (_tickets.length < _total) ...[
              const SizedBox(height: 12),
              Center(
                child: AdminButton(
                  fr ? 'Afficher plus (${_tickets.length}/$_total)' : 'Show more (${_tickets.length}/$_total)',
                  primary: false,
                  busy: _loadingMore,
                  onPressed: () => _load(next: true),
                ),
              ),
            ],
          ],
        ],
      ],
    );
  }
}

/// One ticket of the inbox.
class _TicketRow extends StatelessWidget {
  final Map<String, dynamic> ticket;
  final bool fr;
  final VoidCallback onTap;

  const _TicketRow({required this.ticket, required this.fr, required this.onTap});

  @override
  Widget build(BuildContext context) {
    final learner = J.map(ticket['learner']);
    final name = J.s(learner['name']);
    final unread = J.i(ticket['unread']);
    final status = J.s(ticket['status']);
    final preview = J.s(ticket['preview']);
    final byTeam = J.s(ticket['last_by']) == 'admin';

    return InkWell(
      onTap: onTap,
      child: Padding(
        padding: const EdgeInsets.fromLTRB(14, 12, 14, 12),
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
                    children: [
                      if (unread > 0) ...[
                        Container(
                          width: 8,
                          height: 8,
                          decoration: const BoxDecoration(color: AppColors.frenchRed, shape: BoxShape.circle),
                        ),
                        const SizedBox(width: 6),
                      ],
                      Expanded(
                        child: Text(
                          J.s(ticket['subject']),
                          maxLines: 1,
                          overflow: TextOverflow.ellipsis,
                          style: AppTypography.bodyMedium.copyWith(
                            fontWeight: unread > 0 ? FontWeight.w800 : FontWeight.w600,
                            color: AppColors.ink,
                          ),
                        ),
                      ),
                      const SizedBox(width: 8),
                      Text(
                        HelpWords.ago(context, J.date(ticket['last_at'])),
                        style: AppTypography.caption.copyWith(color: AppColors.textSubtle, fontSize: 11.5),
                      ),
                    ],
                  ),
                  const SizedBox(height: 2),
                  Text(
                    '$name · ${HelpWords.topic(J.s(ticket['category']), fr)}',
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    style: AppTypography.caption.copyWith(color: AppColors.text),
                  ),
                  if (preview.isNotEmpty) ...[
                    const SizedBox(height: 3),
                    Text(
                      '${byTeam ? (fr ? 'Support : ' : 'Support: ') : ''}$preview',
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                      style: AppTypography.caption.copyWith(color: AppColors.textMuted),
                    ),
                  ],
                  const SizedBox(height: 8),
                  Row(
                    children: [
                      Expanded(
                        child: Wrap(
                          spacing: 6,
                          runSpacing: 4,
                          children: [
                            Pill(HelpWords.ticketStatus(status, fr), color: HelpWords.ticketStatusColor(status)),
                            if (J.s(ticket['priority']) == 'high')
                              Pill(fr ? 'Priorité haute' : 'High priority', color: AppColors.bad, icon: Icons.flag_outlined),
                            if (unread > 0)
                              Pill(
                                fr ? '$unread non lu${unread > 1 ? 's' : ''}' : '$unread unread',
                                color: AppColors.frenchRed,
                              ),
                            if (ticket['archived'] == true) Pill(fr ? 'Archivé' : 'Archived', color: AppColors.textMuted),
                          ],
                        ),
                      ),
                      const SizedBox(width: 8),
                      Text(
                        J.s(ticket['ref']),
                        style: AppTypography.caption.copyWith(
                          color: AppColors.textSubtle,
                          fontSize: 11.5,
                          fontFeatures: const [FontFeature.tabularFigures()],
                        ),
                      ),
                    ],
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}

// ════════════════════════════════════════════════════════════════════════
// One ticket: the learner, the conversation and the answer box.
// ════════════════════════════════════════════════════════════════════════

/// Opens with a ticket's number (`123`) or its reference (`LF-…`).
class SupportTicketPanel extends ConsumerStatefulWidget {
  final Object ticket;
  const SupportTicketPanel({super.key, required this.ticket});

  @override
  ConsumerState<SupportTicketPanel> createState() => _SupportTicketPanelState();
}

class _SupportTicketPanelState extends ConsumerState<SupportTicketPanel> {
  static const _maxReply = 4000;
  static const _maxNote = 2000;

  late Object _ticket = widget.ticket;
  Map<String, dynamic>? _thread;
  bool _loading = true;
  bool _missing = false;
  String? _error;

  /// The action being sent (`send`, `status`, `priority`…): one at a time.
  String? _busy;
  String _mode = 'reply';
  bool _details = false;
  int _seen = 0;

  final _reply = TextEditingController();
  final _note = TextEditingController();
  final _scroll = ScrollController();

  @override
  void initState() {
    super.initState();
    _load();
  }

  @override
  void dispose() {
    _reply.dispose();
    _note.dispose();
    _scroll.dispose();
    super.dispose();
  }

  Map<String, dynamic> get _t => J.map(_thread?['ticket']);

  Future<void> _load({bool quiet = false}) async {
    if (!quiet) {
      setState(() {
        _loading = true;
        _error = null;
        _missing = false;
      });
    }
    try {
      final res = await ref.read(apiClientProvider).get('/admin/learn-support/tickets/$_ticket');
      if (!mounted) return;
      _apply(res.data);
    } catch (e) {
      if (!mounted || quiet) return;
      setState(() {
        _loading = false;
        _missing = HelpWords.code(e) == 'NOT_FOUND';
        _error = apiErrorText(context, e);
      });
    }
  }

  /// The server answers every change with the conversation as it is now.
  void _apply(dynamic raw) {
    final data = J.map(raw);
    final count = J.list(data, const ['messages']).length;
    final first = _seen == 0;
    setState(() {
      _thread = data;
      _loading = false;
      _missing = false;
      _error = null;
    });
    final alerts = J.map(data['alerts']);
    if (alerts.containsKey('unread')) {
      ref.read(supportUnreadProvider.notifier).state = J.i(alerts['unread']);
    }
    // The newest message is at the bottom, where the answer is written: a long
    // conversation opens there and follows a new message.
    if (count > 0 && (first ? count > 3 : count > _seen)) {
      WidgetsBinding.instance.addPostFrameCallback((_) {
        if (mounted && _scroll.hasClients) _scroll.jumpTo(_scroll.position.maxScrollExtent);
      });
    }
    _seen = count;
  }

  Future<bool> _act(String key, Future<Response<dynamic>> Function(ApiClient api) run, {String? done}) async {
    if (_busy != null) return false;
    setState(() => _busy = key);
    try {
      final res = await run(ref.read(apiClientProvider));
      if (!mounted) return false;
      _apply(res.data);
      if (done != null) adminToast(context, done);
      return true;
    } catch (e) {
      if (mounted) adminToast(context, apiErrorText(context, e), error: true);
      return false;
    } finally {
      if (mounted) setState(() => _busy = null);
    }
  }

  String get _path => '/admin/learn-support/tickets/${J.i(_t['id'])}';

  Future<void> _send({String? status}) async {
    final fr = context.isFrench;
    final note = _mode == 'note';
    final ctrl = note ? _note : _reply;
    final body = ctrl.text.trim();
    if (body.isEmpty || _busy != null) return;
    if (status == 'closed' && !await _confirmClose()) return;
    if (!mounted) return;
    final ok = await _act(
      'send',
      (api) => api.post(
        '$_path/messages',
        data: {
          'body': body,
          if (note) 'note': true,
          if (!note && status != null) 'status': status,
        },
      ),
      done: note
          ? (fr ? 'Note enregistrée' : 'Note saved')
          : status == 'resolved'
              ? (fr ? 'Réponse envoyée, ticket résolu' : 'Answer sent, ticket resolved')
              : status == 'closed'
                  ? (fr ? 'Réponse envoyée, ticket fermé' : 'Answer sent, ticket closed')
                  : (fr ? 'Réponse envoyée' : 'Answer sent'),
    );
    if (ok) ctrl.clear();
  }

  Future<bool> _confirmClose() {
    final fr = context.isFrench;
    return confirmAdmin(
      context,
      title: fr ? 'Fermer ce ticket ?' : 'Close this ticket?',
      message: fr
          ? 'L’apprenant ne pourra plus répondre. Vous pourrez le rouvrir plus tard.'
          : 'The learner will not be able to reply any more. You can reopen it later.',
      confirmLabel: fr ? 'Fermer le ticket' : 'Close the ticket',
      danger: false,
    );
  }

  Future<void> _setStatus(String status) async {
    if (status == J.s(_t['status']) || _busy != null) return;
    final fr = context.isFrench;
    if (status == 'closed' && !await _confirmClose()) return;
    if (!mounted) return;
    await _act(
      'status',
      (api) => api.post('$_path/status', data: {'status': status}),
      done: status == 'closed'
          ? (fr ? 'Ticket fermé' : 'Ticket closed')
          : (fr ? 'Statut : ${HelpWords.ticketStatus(status, fr)}' : 'Status: ${HelpWords.ticketStatus(status, fr)}'),
    );
  }

  Future<void> _setPriority(String priority) async {
    if (priority == J.s(_t['priority'])) return;
    final fr = context.isFrench;
    await _act(
      'priority',
      (api) => api.post('$_path/priority', data: {'priority': priority}),
      done: fr ? 'Priorité : ${HelpWords.priority(priority, fr)}' : 'Priority: ${HelpWords.priority(priority, fr)}',
    );
  }

  Future<void> _archive(bool archived) async {
    final fr = context.isFrench;
    await _act(
      'archive',
      (api) => api.post('$_path/archive', data: {'archived': archived}),
      done: archived ? (fr ? 'Ticket archivé' : 'Ticket archived') : (fr ? 'Ticket sorti des archives' : 'Taken out of the archive'),
    );
  }

  Future<void> _markUnread() async {
    final fr = context.isFrench;
    final ok = await _act(
      'unread',
      (api) => api.post('$_path/unread', data: const <String, dynamic>{}),
      done: fr ? 'Marqué comme non lu' : 'Marked as unread',
    );
    // Staying on the conversation would read it again.
    if (ok && mounted) Navigator.of(context).maybePop();
  }

  Future<void> _copy(String value, String done) async {
    await Clipboard.setData(ClipboardData(text: value));
    if (mounted) adminToast(context, done);
  }

  void _openOther(String ref) {
    _reply.clear();
    _note.clear();
    _seen = 0;
    setState(() {
      _ticket = ref;
      _thread = null;
      _details = false;
      _mode = 'reply';
    });
    _load();
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    // A message that arrives while the conversation is open shows at once.
    // Nothing is reloaded while a change of ours is on its way: the answer to
    // that change carries the conversation.
    ref.listen<int>(supportPulseProvider, (_, _) {
      if (_busy == null && _thread != null) _load(quiet: true);
    });

    final t = _t;
    final ready = _thread != null;
    final status = J.s(t['status']);

    return Padding(
      // The answer box stays above the keyboard.
      padding: EdgeInsets.only(bottom: MediaQuery.viewInsetsOf(context).bottom),
      child: Column(
        children: [
          Container(
            color: AppColors.pureWhite,
            padding: const EdgeInsets.fromLTRB(18, 12, 6, 10),
            child: Row(
              children: [
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        ready ? J.s(t['subject']) : (fr ? 'Ticket' : 'Ticket'),
                        maxLines: 2,
                        overflow: TextOverflow.ellipsis,
                        style: AppTypography.titleMedium.copyWith(fontWeight: FontWeight.w800, color: AppColors.ink),
                      ),
                      if (ready)
                        Text(
                          '${J.s(t['ref'])} · ${HelpWords.topic(J.s(t['category']), fr)}',
                          style: AppTypography.caption.copyWith(color: AppColors.textMuted),
                        ),
                    ],
                  ),
                ),
                if (ready)
                  PopupMenuButton<String>(
                    tooltip: fr ? 'Autres actions' : 'More actions',
                    icon: const Icon(Icons.more_vert, color: AppColors.textMuted),
                    enabled: _busy == null,
                    shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
                    onSelected: (v) {
                      switch (v) {
                        case 'unread':
                          _markUnread();
                        case 'archive':
                          _archive(true);
                        case 'unarchive':
                          _archive(false);
                        case 'copy':
                          _copy(J.s(t['ref']), fr ? 'Numéro du ticket copié' : 'Ticket number copied');
                      }
                    },
                    itemBuilder: (_) => [
                      PopupMenuItem(value: 'unread', child: Text(fr ? 'Marquer comme non lu' : 'Mark unread')),
                      if (t['archived'] == true)
                        PopupMenuItem(value: 'unarchive', child: Text(fr ? 'Sortir des archives' : 'Unarchive'))
                      else
                        PopupMenuItem(
                          value: 'archive',
                          enabled: status == 'resolved' || status == 'closed',
                          child: Text(
                            status == 'resolved' || status == 'closed'
                                ? (fr ? 'Archiver' : 'Archive')
                                : (fr ? 'Archiver (ticket résolu ou fermé seulement)' : 'Archive (resolved or closed only)'),
                          ),
                        ),
                      PopupMenuItem(value: 'copy', child: Text(fr ? 'Copier le numéro du ticket' : 'Copy the ticket number')),
                    ],
                  ),
                IconButton(
                  tooltip: MaterialLocalizations.of(context).closeButtonTooltip,
                  icon: const Icon(Icons.close, color: AppColors.textMuted),
                  onPressed: () => Navigator.of(context).maybePop(),
                ),
              ],
            ),
          ),
          const Divider(height: 1, color: AppColors.border),
          Expanded(
            child: !ready
                ? (_loading
                    ? const AdminLoading()
                    : _missing
                        ? AdminEmpty(
                            icon: Icons.search_off_outlined,
                            title: fr ? 'Ce ticket n’existe pas' : 'This ticket does not exist',
                            message: fr ? 'Il a peut-être été ouvert depuis un ancien lien.' : 'It may have been opened from an old link.',
                          )
                        : AdminError(message: _error ?? '', onRetry: _load))
                : ListView(
                    controller: _scroll,
                    padding: const EdgeInsets.fromLTRB(16, 14, 16, 18),
                    children: [
                      _learnerCard(fr),
                      const SizedBox(height: 10),
                      _controls(fr),
                      PanelSection(fr ? 'Conversation' : 'Conversation'),
                      for (final m in J.list(_thread, const ['messages'])) _message(m, fr),
                    ],
                  ),
          ),
          if (ready) _composer(fr),
        ],
      ),
    );
  }

  // ── The learner and the facts of the ticket ──

  Widget _learnerCard(bool fr) {
    final t = _t;
    final learner = J.map(t['learner']);
    final name = J.s(learner['name']);
    final email = J.s(learner['email']);
    final plans = J.list(learner['plans']);
    final country = J.s(learner['country']);
    final context_ = J.map(t['context']);
    final device = HelpWords.device(J.s(context_['browser']), fr);
    final others = J.list(learner['others']);

    final planText = plans.isEmpty
        ? HelpWords.plan('free', fr)
        : plans.map((p) {
            final until = J.date(p['until']);
            final label = HelpWords.plan(J.s(p['tier']), fr);
            if (until == null) return label;
            return fr ? '$label jusqu’au ${AdminFmt.day(context, until)}' : '$label until ${AdminFmt.day(context, until)}';
          }).join(' · ');

    return AdminCard(
      padding: const EdgeInsets.fromLTRB(14, 12, 6, 6),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Row(
            children: [
              InitialsAvatar(name.isEmpty ? '?' : name, size: 38),
              const SizedBox(width: 11),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(name, style: AppTypography.bodyMedium.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink)),
                    Text(email, maxLines: 1, overflow: TextOverflow.ellipsis, style: AppTypography.caption.copyWith(color: AppColors.textMuted)),
                  ],
                ),
              ),
              IconButton(
                tooltip: fr ? 'Copier l’e-mail' : 'Copy the email',
                icon: const Icon(Icons.copy_outlined, size: 18, color: AppColors.textMuted),
                onPressed: () => _copy(email, fr ? 'E-mail copié' : 'Email copied'),
              ),
            ],
          ),
          Padding(
            padding: const EdgeInsets.only(top: 6, right: 8),
            child: Text(
              '${HelpWords.role(J.s(learner['role']), fr)}${country.isEmpty ? '' : ' · $country'} · $planText',
              style: AppTypography.caption.copyWith(color: AppColors.text),
            ),
          ),
          Align(
            alignment: Alignment.centerLeft,
            child: TextButton.icon(
              onPressed: () => setState(() => _details = !_details),
              style: TextButton.styleFrom(
                foregroundColor: AppColors.adminAccent,
                padding: const EdgeInsets.symmetric(horizontal: 0),
                minimumSize: const Size(0, 40),
                textStyle: AppTypography.caption.copyWith(fontWeight: FontWeight.w700),
              ),
              icon: Icon(_details ? Icons.expand_less : Icons.expand_more, size: 18),
              label: Text(_details ? (fr ? 'Masquer les détails' : 'Hide the details') : (fr ? 'Détails du ticket' : 'Ticket details')),
            ),
          ),
          if (_details)
            Padding(
              padding: const EdgeInsets.only(right: 8, bottom: 8),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  InfoRow(
                    icon: Icons.person_outline,
                    label: fr ? 'Inscrit depuis' : 'Member since',
                    value: AdminFmt.day(context, J.date(learner['since'])),
                  ),
                  InfoRow(
                    icon: Icons.schedule_outlined,
                    label: fr ? 'Ouvert le' : 'Opened',
                    value: AdminFmt.dateTime(context, J.date(t['created_at'])),
                  ),
                  InfoRow(
                    icon: Icons.reply_outlined,
                    label: fr ? 'Première réponse' : 'First answer',
                    value: t['first_reply_at'] == null
                        ? (fr ? 'Pas encore de réponse' : 'Not answered yet')
                        : AdminFmt.dateTime(context, J.date(t['first_reply_at'])),
                  ),
                  if (t['resolved_at'] != null)
                    InfoRow(
                      icon: Icons.check_circle_outline,
                      label: fr ? 'Résolu le' : 'Resolved',
                      value: AdminFmt.dateTime(context, J.date(t['resolved_at'])),
                    ),
                  if (t['closed_at'] != null)
                    InfoRow(
                      icon: Icons.lock_outline,
                      label: fr ? 'Fermé le' : 'Closed',
                      value: AdminFmt.dateTime(context, J.date(t['closed_at'])),
                    ),
                  if (J.s(context_['plan']).isNotEmpty)
                    InfoRow(
                      icon: Icons.workspace_premium_outlined,
                      label: fr ? 'Forfait à l’ouverture' : 'Plan when opened',
                      value: HelpWords.plan(J.s(context_['plan']), fr),
                    ),
                  if (J.s(context_['page']).isNotEmpty)
                    InfoRow(icon: Icons.link, label: fr ? 'Écrit depuis' : 'Written from', value: J.s(context_['page'])),
                  if (device != null) InfoRow(icon: Icons.devices_outlined, label: fr ? 'Appareil' : 'Device', value: device),
                  if (others.isNotEmpty) ...[
                    const SizedBox(height: 8),
                    Text(
                      fr ? 'Autres tickets de cet apprenant' : 'Other tickets of this learner',
                      style: AppTypography.caption.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink),
                    ),
                    for (final o in others)
                      InkWell(
                        onTap: () => _openOther(J.s(o['ref'])),
                        child: Padding(
                          padding: const EdgeInsets.symmetric(vertical: 8),
                          child: Row(
                            children: [
                              Expanded(
                                child: Column(
                                  crossAxisAlignment: CrossAxisAlignment.start,
                                  children: [
                                    Text(
                                      J.s(o['subject']),
                                      maxLines: 1,
                                      overflow: TextOverflow.ellipsis,
                                      style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w600, color: AppColors.ink),
                                    ),
                                    Text(
                                      '${J.s(o['ref'])} · ${HelpWords.ticketStatus(J.s(o['status']), fr)} · ${AdminFmt.day(context, J.date(o['created_at']))}',
                                      style: AppTypography.caption.copyWith(color: AppColors.textMuted),
                                    ),
                                  ],
                                ),
                              ),
                              const Icon(Icons.chevron_right, size: 18, color: AppColors.textSubtle),
                            ],
                          ),
                        ),
                      ),
                  ],
                ],
              ),
            ),
        ],
      ),
    );
  }

  Widget _controls(bool fr) {
    final t = _t;
    final status = J.s(t['status']);
    final priority = J.s(t['priority']);
    return Wrap(
      spacing: 8,
      runSpacing: 8,
      crossAxisAlignment: WrapCrossAlignment.center,
      children: [
        HelpMenuField<String>(
          label: fr ? 'Statut' : 'Status',
          value: HelpWords.ticketStatus(status, fr),
          valueColor: HelpWords.ticketStatusColor(status),
          enabled: _busy == null,
          items: [
            for (final s in const ['received', 'in_progress', 'resolved', 'closed'])
              CheckedPopupMenuItem(value: s, checked: s == status, child: Text(HelpWords.ticketStatus(s, fr))),
          ],
          onSelected: _setStatus,
        ),
        HelpMenuField<String>(
          label: fr ? 'Priorité' : 'Priority',
          value: HelpWords.priority(priority, fr),
          valueColor: priority == 'high' ? AppColors.bad : null,
          enabled: _busy == null,
          items: [
            for (final p in const ['low', 'normal', 'high'])
              CheckedPopupMenuItem(value: p, checked: p == priority, child: Text(HelpWords.priority(p, fr))),
          ],
          onSelected: _setPriority,
        ),
        if (t['archived'] == true) Pill(fr ? 'Archivé' : 'Archived', color: AppColors.textMuted),
      ],
    );
  }

  // ── The conversation ──

  Widget _message(Map<String, dynamic> m, bool fr) {
    final learnerName = J.s(J.map(_t['learner'])['name']);
    final fromLearner = J.s(m['role']) == 'learner';
    final author = J.s(m['author']);
    final who = fromLearner ? learnerName : (author.isEmpty ? (fr ? 'Administrateur' : 'Administrator') : author);
    final at = AdminFmt.dateTime(context, J.date(m['at']));
    final kind = J.s(m['kind']);

    if (kind == 'status') {
      final status = J.s(m['status']);
      final label = HelpWords.ticketStatus(status, fr);
      final text = fromLearner && status == 'open'
          ? (fr ? '$who (apprenant) a rouvert le ticket' : '$who (learner) reopened the ticket')
          : fr
              ? '$who${fromLearner ? ' (apprenant)' : ''} a passé le ticket à « $label »'
              : '$who${fromLearner ? ' (learner)' : ''} set the ticket to $label';
      return Padding(
        padding: const EdgeInsets.symmetric(vertical: 7),
        child: Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Padding(
              padding: const EdgeInsets.only(top: 5, left: 13, right: 13),
              child: Container(
                width: 8,
                height: 8,
                decoration: BoxDecoration(color: HelpWords.ticketStatusColor(status), shape: BoxShape.circle),
              ),
            ),
            Expanded(
              child: Text('$text · $at', style: AppTypography.caption.copyWith(color: AppColors.textMuted)),
            ),
          ],
        ),
      );
    }

    final note = kind == 'note';
    final team = !note && !fromLearner;
    final background = note ? AppColors.warnBg : (team ? AppColors.adminAccentBg : AppColors.pureWhite);
    final line = note ? AppColors.warnBorder : (team ? AppColors.adminAccentLine : AppColors.border);
    final tag = note
        ? (fr ? 'Note interne · jamais montrée à l’apprenant' : 'Internal note · never shown to the learner')
        : team
            ? 'Support'
            : (fr ? 'Apprenant' : 'Learner');

    return Padding(
      padding: const EdgeInsets.only(bottom: 10),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          if (note)
            Container(
              width: 34,
              height: 34,
              decoration: BoxDecoration(color: AppColors.warnBg, shape: BoxShape.circle, border: Border.all(color: AppColors.warnBorder)),
              child: const Icon(Icons.lock_outline, size: 16, color: AppColors.warn),
            )
          else
            InitialsAvatar(who.isEmpty ? '?' : who, size: 34, color: team ? AppColors.adminAccent : null),
          const SizedBox(width: 10),
          Expanded(
            child: Container(
              padding: const EdgeInsets.fromLTRB(12, 9, 12, 11),
              decoration: BoxDecoration(color: background, borderRadius: BorderRadius.circular(10), border: Border.all(color: line)),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Wrap(
                    spacing: 8,
                    runSpacing: 2,
                    crossAxisAlignment: WrapCrossAlignment.center,
                    children: [
                      Text(who, style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink)),
                      Text(tag, style: AppTypography.caption.copyWith(color: note ? AppColors.warn : AppColors.textMuted, fontSize: 11.5)),
                      Text(at, style: AppTypography.caption.copyWith(color: AppColors.textSubtle, fontSize: 11.5)),
                    ],
                  ),
                  const SizedBox(height: 5),
                  SelectableText(
                    J.s(m['body']),
                    style: AppTypography.bodyMedium.copyWith(color: AppColors.text, height: 1.45),
                  ),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }

  // ── The answer box ──

  Widget _composer(bool fr) {
    final t = _t;
    final closed = J.s(t['status']) == 'closed';
    final learnerName = J.s(J.map(t['learner'])['name']);
    final learnerUnread = J.i(t['learner_unread']);

    final decoration = const BoxDecoration(
      color: AppColors.pureWhite,
      border: Border(top: BorderSide(color: AppColors.border)),
    );

    if (closed) {
      return Container(
        decoration: decoration,
        padding: const EdgeInsets.fromLTRB(16, 12, 16, 12),
        child: SafeArea(
          top: false,
          child: Row(
            children: [
              const Icon(Icons.lock_outline, size: 18, color: AppColors.textMuted),
              const SizedBox(width: 10),
              Expanded(
                child: Text(
                  fr ? 'Ce ticket est fermé : l’apprenant ne peut plus répondre.' : 'This ticket is closed: the learner cannot reply any more.',
                  style: AppTypography.caption.copyWith(color: AppColors.text),
                ),
              ),
              const SizedBox(width: 10),
              AdminButton(
                fr ? 'Rouvrir' : 'Reopen',
                primary: false,
                busy: _busy == 'status',
                onPressed: _busy != null
                    ? null
                    : () => _act(
                          'status',
                          (api) => api.post('$_path/status', data: {'status': 'in_progress'}),
                          done: fr ? 'Ticket rouvert' : 'Ticket reopened',
                        ),
              ),
            ],
          ),
        ),
      );
    }

    final note = _mode == 'note';
    final ctrl = note ? _note : _reply;
    final limit = note ? _maxNote : _maxReply;

    return Container(
      decoration: decoration,
      padding: const EdgeInsets.fromLTRB(16, 10, 16, 10),
      child: SafeArea(
        top: false,
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          mainAxisSize: MainAxisSize.min,
          children: [
            AdminFilterChips<String>(
              selected: _mode,
              options: [
                FilterOption('reply', fr ? 'Répondre à l’apprenant' : 'Reply to the learner'),
                FilterOption('note', fr ? 'Note interne' : 'Internal note'),
              ],
              onSelected: (v) => setState(() => _mode = v),
            ),
            const SizedBox(height: 8),
            TextField(
              key: ValueKey(_mode),
              controller: ctrl,
              minLines: 1,
              maxLines: 5,
              maxLength: limit,
              enabled: _busy != 'send',
              textCapitalization: TextCapitalization.sentences,
              style: AppTypography.bodyMedium,
              decoration: InputDecoration(
                isDense: true,
                counterText: '',
                filled: true,
                fillColor: note ? AppColors.warnBg : AppColors.surfaceSoft,
                hintText: note
                    ? (fr ? 'Une note pour l’équipe. L’apprenant ne la voit jamais.' : 'A note for the team. The learner never sees it.')
                    : (fr ? 'Votre réponse à $learnerName…' : 'Write your answer to $learnerName…'),
                hintStyle: AppTypography.bodyMedium.copyWith(color: AppColors.textSubtle),
                contentPadding: const EdgeInsets.symmetric(horizontal: 12, vertical: 11),
                border: OutlineInputBorder(borderRadius: BorderRadius.circular(10), borderSide: const BorderSide(color: AppColors.border)),
                enabledBorder: OutlineInputBorder(
                  borderRadius: BorderRadius.circular(10),
                  borderSide: BorderSide(color: note ? AppColors.warnBorder : AppColors.border),
                ),
                focusedBorder: OutlineInputBorder(
                  borderRadius: BorderRadius.circular(10),
                  borderSide: BorderSide(color: note ? AppColors.warn : AppColors.adminAccent, width: 1.5),
                ),
              ),
            ),
            const SizedBox(height: 8),
            ValueListenableBuilder<TextEditingValue>(
              valueListenable: ctrl,
              builder: (context, value, _) {
                final length = value.text.trim().length;
                final empty = length == 0;
                final near = value.text.length > limit - 200;
                final hint = near
                    ? '${value.text.length} / $limit'
                    : note
                        ? (fr ? 'Seuls les administrateurs voient les notes.' : 'Only administrators see notes.')
                        : learnerUnread > 0
                            ? (fr
                                ? (learnerUnread > 1 ? 'L’apprenant n’a pas encore lu $learnerUnread nouveautés.' : 'L’apprenant n’a pas encore lu la dernière nouveauté.')
                                : (learnerUnread > 1 ? 'The learner has not read $learnerUnread updates yet.' : 'The learner has not read the last update yet.'))
                            : (fr
                                ? 'L’apprenant reçoit un e-mail s’il n’est pas sur le site.'
                                : 'The learner gets an email when they are not on the site.');
                return Row(
                  children: [
                    Expanded(
                      child: Text(hint, style: AppTypography.caption.copyWith(color: AppColors.textMuted, fontSize: 11.5)),
                    ),
                    if (!note)
                      PopupMenuButton<String>(
                        tooltip: fr ? 'Envoyer et…' : 'Send and…',
                        enabled: !empty && _busy == null,
                        icon: Icon(Icons.expand_less, color: empty ? AppColors.textSubtle : AppColors.adminAccent),
                        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
                        onSelected: (v) => _send(status: v),
                        itemBuilder: (_) => [
                          PopupMenuItem(
                            value: 'resolved',
                            child: Text(fr ? 'Envoyer et marquer comme résolu' : 'Send and mark as resolved'),
                          ),
                          PopupMenuItem(
                            value: 'closed',
                            child: Text(fr ? 'Envoyer et fermer le ticket' : 'Send and close the ticket'),
                          ),
                        ],
                      ),
                    const SizedBox(width: 4),
                    AdminButton(
                      note ? (fr ? 'Enregistrer' : 'Save note') : (fr ? 'Envoyer' : 'Send'),
                      icon: note ? Icons.lock_outline : Icons.send_outlined,
                      busy: _busy == 'send',
                      onPressed: empty || _busy != null ? null : () => _send(),
                    ),
                  ],
                );
              },
            ),
          ],
        ),
      ),
    );
  }
}
