import 'dart:async';
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../core/api/api_client.dart';
import '../../../core/constants/app_colors.dart';
import '../../../core/constants/app_typography.dart';
import '../../../core/localization/translations.dart';
import '../common/admin_kit.dart';
import '../common/admin_state.dart';
import 'help_words.dart';
import 'online_parts.dart';

/// The feedback inbox: ratings, feature requests and course requests the
/// learners send from the website, with the figures that tell what to
/// improve next. Each entry can be marked read, planned, done or declined
/// and carry a note for the team.
class FeedbackScreen extends ConsumerStatefulWidget {
  const FeedbackScreen({super.key});

  @override
  ConsumerState<FeedbackScreen> createState() => _FeedbackScreenState();
}

class _FeedbackScreenState extends ConsumerState<FeedbackScreen> {
  static const _statuses = ['new', 'read', 'planned', 'done', 'declined'];
  static const _kinds = ['feedback', 'feature', 'course'];

  String _status = '';
  String _kind = '';
  String _stars = '';
  String _query = '';
  final _searchCtrl = TextEditingController();
  Timer? _debounce;

  List<Map<String, dynamic>> _items = [];
  Map<String, dynamic> _summary = {};
  int _total = 0;
  int _page = 1;
  int _request = 0;
  bool _loading = true;
  bool _loadingMore = false;
  bool _notReady = false;
  String? _error;

  /// The entry opened in the list, and the one being saved.
  int? _open;
  int? _saving;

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

  bool get _filtered => _status.isNotEmpty || _kind.isNotEmpty || _stars.isNotEmpty || _query.isNotEmpty;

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
        '/admin/learn-feedback',
        queryParameters: {
          'page': page,
          if (_kind.isNotEmpty) 'kind': _kind,
          if (_stars.isNotEmpty) 'rating': _stars,
          if (_status.isNotEmpty) 'status': _status,
          if (_query.isNotEmpty) 'q': _query,
        },
      );
      if (!mounted || request != _request) return;
      final data = J.map(res.data);
      final rows = J.list(data, const ['items']);
      setState(() {
        if (next) {
          final known = {for (final x in _items) J.i(x['id'])};
          _items = [..._items, ...rows.where((x) => !known.contains(J.i(x['id'])))];
          _page = page;
        } else if (quiet && _page > 1) {
          final fresh = {for (final x in rows) J.i(x['id']): x};
          final known = {for (final x in _items) J.i(x['id'])};
          _items = [
            ...rows.where((x) => !known.contains(J.i(x['id']))),
            ..._items.map((x) => fresh[J.i(x['id'])] ?? x),
          ];
        } else {
          _items = rows;
          _page = 1;
        }
        _total = J.i(data['total']);
        _summary = J.map(data['summary']);
        _loading = false;
        _loadingMore = false;
        _notReady = false;
        _error = null;
      });
      ref.read(feedbackWaitingProvider.notifier).state = J.i(_summary['fresh']);
    } catch (e) {
      if (!mounted || request != _request) return;
      final notReady = HelpWords.code(e) == 'NOT_READY';
      setState(() {
        _loading = false;
        _loadingMore = false;
        _notReady = notReady;
        if (notReady) {
          _error = null;
        } else if (!quiet || _items.isEmpty) {
          _error = apiErrorText(context, e);
        }
      });
    }
  }

  /// Changes the status or the team note of one entry.
  Future<bool> _review(Map<String, dynamic> item, {String? status, String? note}) async {
    if (_saving != null) return false;
    final fr = context.isFrench;
    final id = J.i(item['id']);
    setState(() => _saving = id);
    try {
      final res = await ref.read(apiClientProvider).post(
        '/admin/learn-feedback/$id',
        data: {'status': ?status, 'note': ?note},
      );
      if (!mounted) return false;
      final data = J.map(res.data);
      setState(() {
        _items = [
          for (final x in _items)
            if (J.i(x['id']) == id) {...x, 'status': J.s(data['status']), 'note': J.s(data['note'])} else x,
        ];
      });
      final alerts = J.map(data['alerts']);
      if (alerts.containsKey('waiting')) {
        ref.read(feedbackWaitingProvider.notifier).state = J.i(alerts['waiting']);
      }
      adminToast(context, fr ? 'Enregistré' : 'Saved');
      // The figures at the top follow.
      _load(quiet: true);
      return true;
    } catch (e) {
      if (mounted) adminToast(context, apiErrorText(context, e), error: true);
      return false;
    } finally {
      if (mounted) setState(() => _saving = null);
    }
  }

  void _pickStatus(String status) {
    setState(() => _status = _status == status ? '' : status);
    _load();
  }

  void _pickKind(String kind) {
    setState(() => _kind = _kind == kind ? '' : kind);
    _load();
  }

  static String statusLabel(String status, bool fr) {
    switch (status) {
      case 'new':
        return fr ? 'Nouveau' : 'New';
      case 'read':
        return fr ? 'Lu' : 'Read';
      case 'planned':
        return fr ? 'Prévu' : 'Planned';
      case 'done':
        return fr ? 'Fait' : 'Done';
      case 'declined':
        return fr ? 'Refusé' : 'Declined';
    }
    return status;
  }

  static Color statusColor(String status) {
    switch (status) {
      case 'new':
        return AppColors.frenchRed;
      case 'planned':
        return AppColors.adminAccent;
      case 'done':
        return AppColors.good;
    }
    return AppColors.textMuted;
  }

  static String kindLabel(String kind, bool fr) {
    switch (kind) {
      case 'feature':
        return fr ? 'Demande de fonctionnalité' : 'Feature request';
      case 'course':
        return fr ? 'Demande de cours' : 'Course request';
    }
    return fr ? 'Note' : 'Rating';
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    ref.listen<int>(feedbackPulseProvider, (_, _) => _load(quiet: true));
    final s = _summary;
    final kinds = J.map(s['kinds']);
    final fresh = J.i(s['fresh']);

    return AdminPage(
      onRefresh: () => _load(quiet: _items.isNotEmpty),
      toolbar: _notReady
          ? null
          : Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                AdminSearchField(
                  controller: _searchCtrl,
                  hint: fr ? 'Mot du commentaire, nom ou e-mail' : 'Word of the comment, name or email',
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
                  selected: _status,
                  options: [
                    FilterOption('', fr ? 'Tous' : 'All'),
                    for (final x in _statuses)
                      FilterOption(x, statusLabel(x, fr), count: x == 'new' && fresh > 0 ? fresh : null),
                  ],
                  onSelected: (v) {
                    setState(() => _status = v);
                    _load();
                  },
                ),
              ],
            ),
      children: [
        AdminHeader(
          title: fr ? 'Avis des apprenants' : 'Learner feedback',
          subtitle: fr
              ? 'Notes, demandes de fonctionnalités et de cours : de quoi décider ce qu’il faut améliorer.'
              : 'Ratings, feature requests and course requests, to decide what to improve next.',
        ),
        if (_notReady)
          HelpNotInstalled(
            title: fr ? 'Les avis ne sont pas encore installés' : 'Feedback is not installed yet',
            message: fr
                ? 'La mise à jour de la base de données qui crée les avis n’a pas encore été appliquée sur ce serveur.'
                : 'The database update that creates the feedback has not been applied on this server yet.',
          )
        else if (_loading && _items.isEmpty && s.isEmpty)
          const AdminLoading()
        else if (_error != null && _items.isEmpty && s.isEmpty)
          AdminError(message: _error!, onRetry: _load)
        else ...[
          AdminGrid(
            minTileWidth: 150,
            maxColumns: 5,
            spacing: 10,
            children: [
              StatTile(
                label: fr ? 'Note moyenne' : 'Average rating',
                value: s['average'] == null ? '—' : '${AdminFmt.number(context, (J.n(s['average']) * 10).round() / 10)} / 5',
                sub: _averageSub(s, fr),
                icon: Icons.star_outline,
                color: AppColors.frenchGold,
              ),
              StatTile(
                label: fr ? 'Pas encore lus' : 'Not read yet',
                value: AdminFmt.number(context, fresh),
                sub: fr ? '${J.i(s['last30'])} reçus en 30 jours' : '${J.i(s['last30'])} received in 30 days',
                icon: Icons.mark_email_unread_outlined,
                color: fresh > 0 ? AppColors.frenchRed : AppColors.textMuted,
                onTap: () => _pickStatus('new'),
              ),
              StatTile(
                label: fr ? 'Notes' : 'Ratings',
                value: AdminFmt.number(context, J.i(kinds['feedback'])),
                sub: fr ? 'Étoiles et commentaires' : 'Stars and comments',
                icon: Icons.chat_bubble_outline,
                onTap: () => _pickKind('feedback'),
              ),
              StatTile(
                label: fr ? 'Fonctionnalités' : 'Feature requests',
                value: AdminFmt.number(context, J.i(kinds['feature'])),
                sub: fr ? 'Idées pour la plateforme' : 'Ideas for the platform',
                icon: Icons.lightbulb_outline,
                onTap: () => _pickKind('feature'),
              ),
              StatTile(
                label: fr ? 'Demandes de cours' : 'Course requests',
                value: AdminFmt.number(context, J.i(kinds['course'])),
                sub: fr ? 'Sujets à ajouter' : 'Subjects to add',
                icon: Icons.menu_book_outlined,
                color: AppColors.good,
                onTap: () => _pickKind('course'),
              ),
            ],
          ),
          const SizedBox(height: 14),
          AdminGrid(
            minTileWidth: 300,
            maxColumns: 2,
            children: [
              AdminCard(
                title: fr ? 'Notes par étoiles' : 'Ratings by stars',
                icon: Icons.star_outline,
                child: _StarMeters(stars: J.list(s['stars']), fr: fr),
              ),
              AdminCard(
                title: fr ? 'La fenêtre qui demande un avis' : 'The window that asks for feedback',
                icon: Icons.forum_outlined,
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.stretch,
                  children: [
                    FactLine(fr ? 'Affichée' : 'Times shown', AdminFmt.number(context, J.i(J.map(s['prompt'])['shown']))),
                    FactLine(fr ? 'Apprenants qui ont répondu' : 'Learners who answered', AdminFmt.number(context, J.i(J.map(s['prompt'])['answered']))),
                    FactLine(
                      fr ? 'Ont demandé à ne plus la voir' : 'Asked not to be asked again',
                      AdminFmt.number(context, J.i(J.map(s['prompt'])['opted_out'])),
                    ),
                    const SizedBox(height: 8),
                    Text(
                      fr
                          ? 'Elle apparaît de temps en temps aux apprenants qui utilisent la plateforme depuis un moment, jamais plus d’une fois par visite.'
                          : 'It appears now and then to learners who have used the platform for a while, never more than once per visit.',
                      style: AppTypography.caption.copyWith(color: AppColors.textMuted, height: 1.4),
                    ),
                  ],
                ),
              ),
            ],
          ),
          const SizedBox(height: 16),
          Wrap(
            spacing: 8,
            runSpacing: 8,
            crossAxisAlignment: WrapCrossAlignment.center,
            children: [
              HelpMenuField<String>(
                label: 'Type',
                value: _kind.isEmpty ? (fr ? 'Tous' : 'All') : kindLabel(_kind, fr),
                items: [
                  PopupMenuItem(value: '', child: Text(fr ? 'Tous les types' : 'All types')),
                  for (final k in _kinds) PopupMenuItem(value: k, child: Text(kindLabel(k, fr))),
                ],
                onSelected: (v) {
                  setState(() => _kind = v);
                  _load();
                },
              ),
              HelpMenuField<String>(
                label: fr ? 'Étoiles' : 'Stars',
                value: _stars.isEmpty ? (fr ? 'Toutes' : 'Any') : _stars,
                items: [
                  PopupMenuItem(value: '', child: Text(fr ? 'Toutes' : 'Any')),
                  for (final n in const ['5', '4', '3', '2', '1'])
                    PopupMenuItem(value: n, child: Text(fr ? '$n étoile${n == '1' ? '' : 's'}' : '$n ${n == '1' ? 'star' : 'stars'}')),
                ],
                onSelected: (v) {
                  setState(() => _stars = v);
                  _load();
                },
              ),
              Text(
                fr ? '$_total avis' : '$_total ${_total == 1 ? 'entry' : 'entries'}',
                style: AppTypography.caption.copyWith(color: AppColors.textMuted, fontWeight: FontWeight.w600),
              ),
            ],
          ),
          const SizedBox(height: 10),
          if (_loading && _items.isEmpty)
            const AdminLoading()
          else if (_items.isEmpty)
            AdminCard(
              child: AdminEmpty(
                icon: Icons.rate_review_outlined,
                title: _filtered
                    ? (fr ? 'Rien ne correspond à ces filtres' : 'Nothing matches these filters')
                    : (fr ? 'Pas encore d’avis' : 'No feedback yet'),
                message: _filtered
                    ? (fr ? 'Essayez de retirer un des filtres.' : 'Try removing one of the filters.')
                    : (fr ? 'Ils apparaissent ici dès qu’un apprenant en envoie un.' : 'It appears here the moment a learner sends some.'),
              ),
            )
          else ...[
            AdminCard(
              padding: EdgeInsets.zero,
              child: Column(
                children: [
                  for (var i = 0; i < _items.length; i++) ...[
                    if (i > 0) const Divider(height: 1, color: AppColors.borderSoft),
                    _FeedbackRow(
                      key: ValueKey(J.i(_items[i]['id'])),
                      item: _items[i],
                      fr: fr,
                      open: _open == J.i(_items[i]['id']),
                      saving: _saving == J.i(_items[i]['id']),
                      onToggle: () => setState(() {
                        final id = J.i(_items[i]['id']);
                        _open = _open == id ? null : id;
                      }),
                      onStatus: (status) => _review(_items[i], status: status),
                      onNote: (note) => _review(_items[i], note: note),
                    ),
                  ],
                ],
              ),
            ),
            if (_items.length < _total) ...[
              const SizedBox(height: 12),
              Center(
                child: AdminButton(
                  fr ? 'Afficher plus (${_items.length}/$_total)' : 'Show more (${_items.length}/$_total)',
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

  String _averageSub(Map<String, dynamic> s, bool fr) {
    final rated = J.i(s['rated']);
    final base = fr ? '$rated note${rated > 1 ? 's' : ''}' : '$rated ${rated == 1 ? 'rating' : 'ratings'}';
    if (s['average30'] == null) return base;
    final recent = AdminFmt.number(context, (J.n(s['average30']) * 10).round() / 10);
    return fr ? '$base · $recent sur 30 jours' : '$base · $recent over 30 days';
  }
}

/// How many ratings each number of stars received, as five thin bars on the
/// same scale.
class _StarMeters extends StatelessWidget {
  final List<Map<String, dynamic>> stars;
  final bool fr;
  const _StarMeters({required this.stars, required this.fr});

  @override
  Widget build(BuildContext context) {
    final byStars = {for (final x in stars) J.i(x['stars']): J.i(x['n'])};
    final most = byStars.values.fold<int>(0, (a, b) => b > a ? b : a);
    return Column(
      children: [
        for (final n in const [5, 4, 3, 2, 1])
          MeterLine(
            label: fr ? '$n étoile${n == 1 ? '' : 's'}' : '$n ${n == 1 ? 'star' : 'stars'}',
            share: most == 0 ? 0 : (byStars[n] ?? 0) / most,
            figure: AdminFmt.number(context, byStars[n] ?? 0),
            color: AppColors.frenchGold,
            labelWidth: 68,
          ),
      ],
    );
  }
}

/// One entry of the inbox. A tap opens it in place: the whole comment, where
/// it came from, its status and the team note.
class _FeedbackRow extends StatefulWidget {
  final Map<String, dynamic> item;
  final bool fr;
  final bool open;
  final bool saving;
  final VoidCallback onToggle;
  final Future<bool> Function(String status) onStatus;
  final Future<bool> Function(String note) onNote;

  const _FeedbackRow({
    super.key,
    required this.item,
    required this.fr,
    required this.open,
    required this.saving,
    required this.onToggle,
    required this.onStatus,
    required this.onNote,
  });

  @override
  State<_FeedbackRow> createState() => _FeedbackRowState();
}

class _FeedbackRowState extends State<_FeedbackRow> {
  late final _note = TextEditingController(text: J.s(widget.item['note']));

  @override
  void didUpdateWidget(_FeedbackRow old) {
    super.didUpdateWidget(old);
    // A note saved elsewhere (another administrator) replaces what is shown,
    // unless something is being typed here.
    final saved = J.s(widget.item['note']);
    if (saved != J.s(old.item['note']) && _note.text.trim() == J.s(old.item['note'])) _note.text = saved;
  }

  @override
  void dispose() {
    _note.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final fr = widget.fr;
    final item = widget.item;
    final learner = J.map(item['learner']);
    final kind = J.s(item['kind']);
    final status = J.s(item['status']);
    final comment = J.s(item['comment']);
    final rating = item['rating'] == null ? 0 : J.i(item['rating']);
    final fresh = status == 'new';
    final details = J.map(item['context']);

    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        InkWell(
          onTap: widget.onToggle,
          child: Padding(
            padding: const EdgeInsets.fromLTRB(14, 12, 10, 12),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    if (fresh) ...[
                      Container(width: 8, height: 8, decoration: const BoxDecoration(color: AppColors.frenchRed, shape: BoxShape.circle)),
                      const SizedBox(width: 7),
                    ],
                    if (rating > 0)
                      _Stars(rating)
                    else
                      Pill(
                        _FeedbackScreenState.kindLabel(kind, fr),
                        color: kind == 'course' ? AppColors.good : AppColors.adminAccent,
                      ),
                    const SizedBox(width: 8),
                    Pill(_FeedbackScreenState.statusLabel(status, fr), color: _FeedbackScreenState.statusColor(status)),
                    const Spacer(),
                    Text(
                      HelpWords.ago(context, J.date(item['created_at'])),
                      style: AppTypography.caption.copyWith(color: AppColors.textSubtle, fontSize: 11.5),
                    ),
                    Icon(widget.open ? Icons.expand_less : Icons.expand_more, size: 20, color: AppColors.textSubtle),
                  ],
                ),
                const SizedBox(height: 7),
                Text(
                  comment.isEmpty ? (fr ? 'Sans commentaire' : 'No comment') : comment,
                  maxLines: widget.open ? null : 2,
                  overflow: widget.open ? TextOverflow.visible : TextOverflow.ellipsis,
                  style: AppTypography.bodyMedium.copyWith(
                    color: comment.isEmpty ? AppColors.textSubtle : AppColors.ink,
                    fontWeight: fresh && comment.isNotEmpty ? FontWeight.w600 : FontWeight.w400,
                    height: 1.4,
                  ),
                ),
                const SizedBox(height: 5),
                Text(
                  J.s(learner['name']),
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: AppTypography.caption.copyWith(color: AppColors.textMuted),
                ),
              ],
            ),
          ),
        ),
        if (widget.open)
          Container(
            color: AppColors.surfaceSoft,
            padding: const EdgeInsets.fromLTRB(14, 12, 14, 14),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                Text(
                  [
                    J.s(learner['email']),
                    J.s(item['source']) == 'prompt'
                        ? (fr ? 'Réponse à la fenêtre' : 'Answer to the window')
                        : (fr ? 'Envoyé depuis la page Avis' : 'Sent from the Feedback page'),
                    if (J.s(details['plan']).isNotEmpty) HelpWords.plan(J.s(details['plan']), fr),
                    AdminFmt.dateTime(context, J.date(item['created_at'])),
                  ].where((x) => x.isNotEmpty).join(' · '),
                  style: AppTypography.caption.copyWith(color: AppColors.textMuted, height: 1.4),
                ),
                if (J.s(details['page']).isNotEmpty)
                  Padding(
                    padding: const EdgeInsets.only(top: 2),
                    child: Text(
                      '${fr ? 'Page' : 'Page'} : ${J.s(details['page'])}',
                      style: AppTypography.caption.copyWith(color: AppColors.textMuted),
                    ),
                  ),
                const SizedBox(height: 12),
                Wrap(
                  spacing: 8,
                  runSpacing: 8,
                  crossAxisAlignment: WrapCrossAlignment.center,
                  children: [
                    HelpMenuField<String>(
                      label: fr ? 'Statut' : 'Status',
                      value: _FeedbackScreenState.statusLabel(status, fr),
                      valueColor: _FeedbackScreenState.statusColor(status),
                      enabled: !widget.saving,
                      items: [
                        for (final x in _FeedbackScreenState._statuses)
                          CheckedPopupMenuItem(value: x, checked: x == status, child: Text(_FeedbackScreenState.statusLabel(x, fr))),
                      ],
                      onSelected: (v) {
                        if (v != status) widget.onStatus(v);
                      },
                    ),
                    if (fresh)
                      AdminButton(
                        fr ? 'Marquer comme lu' : 'Mark as read',
                        icon: Icons.done,
                        primary: false,
                        busy: widget.saving,
                        onPressed: () => widget.onStatus('read'),
                      ),
                  ],
                ),
                const SizedBox(height: 8),
                Text(
                  fr
                      ? 'L’apprenant voit « Reçu », « Prévu » ou « Fait », jamais « Refusé » ni votre note.'
                      : 'The learner sees “Received”, “Planned” or “Done”, never “Declined” nor your note.',
                  style: AppTypography.caption.copyWith(color: AppColors.textMuted, fontSize: 11.5, height: 1.4),
                ),
                const SizedBox(height: 12),
                TextField(
                  controller: _note,
                  minLines: 2,
                  maxLines: 5,
                  maxLength: 2000,
                  enabled: !widget.saving,
                  textCapitalization: TextCapitalization.sentences,
                  style: AppTypography.bodyMedium,
                  decoration: adminInputDecoration(fr ? 'Note de l’équipe' : 'Team note').copyWith(counterText: ''),
                ),
                const SizedBox(height: 8),
                Align(
                  alignment: Alignment.centerRight,
                  child: ValueListenableBuilder<TextEditingValue>(
                    valueListenable: _note,
                    builder: (context, value, _) => AdminButton(
                      fr ? 'Enregistrer la note' : 'Save note',
                      primary: false,
                      busy: widget.saving,
                      onPressed: value.text.trim() == J.s(item['note']) ? null : () => widget.onNote(value.text.trim()),
                    ),
                  ),
                ),
              ],
            ),
          ),
      ],
    );
  }
}

/// Five small stars, the first [rating] filled.
class _Stars extends StatelessWidget {
  final int rating;
  const _Stars(this.rating);

  @override
  Widget build(BuildContext context) {
    return Semantics(
      label: '$rating / 5',
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          for (var i = 1; i <= 5; i++)
            Icon(
              i <= rating ? Icons.star_rounded : Icons.star_outline_rounded,
              size: 17,
              color: i <= rating ? AppColors.frenchGold : AppColors.textSubtle,
            ),
        ],
      ),
    );
  }
}
