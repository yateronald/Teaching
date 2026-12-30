import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../core/api/api_client.dart';
import '../../../core/constants/app_colors.dart';
import '../../../core/constants/app_typography.dart';
import '../../../core/localization/translations.dart';
import '../common/admin_kit.dart';

/// The books are not on the website yet (`src/learn/books/sample.ts` there): their
/// line is in the menu of a test build only, or with `--dart-define=BOOKS_SAMPLE=true`.
const booksSample = kDebugMode || bool.fromEnvironment('BOOKS_SAMPLE');

const _path = '/admin/learners/books';

/// In the lists: the book has no setting of its own.
const _usual = -1;

/// Above this many books, a field finds them.
const _many = 8;

/// "Books" under Online courses in the menu, as on the website: every book, and
/// what can be read in it without a plan. A book follows the usual setting until
/// it is given its own. The server applies it to every reader.
class OnlineBooksScreen extends ConsumerStatefulWidget {
  const OnlineBooksScreen({super.key});

  @override
  ConsumerState<OnlineBooksScreen> createState() => _OnlineBooksScreenState();
}

class _OnlineBooksScreenState extends ConsumerState<OnlineBooksScreen> {
  Map<String, dynamic>? _data;
  String? _error;
  String _find = '';

  /// The choices not saved yet, by book (`''`: the usual setting).
  final Map<String, int> _drafts = {};

  /// The one being saved, and how many times a list was put back as it was.
  String? _busy;
  int _asked = 0;

  @override
  void initState() {
    super.initState();
    _load();
  }

  Future<void> _load() async {
    try {
      final res = await ref.read(apiClientProvider).get(_path);
      if (!mounted) return;
      setState(() {
        _data = J.map(res.data);
        _error = null;
      });
    } catch (e) {
      if (!mounted) return;
      setState(() => _error = apiErrorText(context, e));
    }
  }

  Future<void> _save(String id, int n) async {
    if (_busy != null) return;
    setState(() => _busy = id);
    try {
      final res = await ref.read(apiClientProvider).put(id.isEmpty ? _path : '$_path/$id', data: {'free': n == _usual ? null : n});
      if (!mounted) return;
      setState(() {
        _data = J.map(res.data);
        _drafts.remove(id);
      });
      adminToast(context, context.isFrench ? 'Réglage enregistré' : 'Setting saved');
    } catch (e) {
      if (mounted) adminToast(context, apiErrorText(context, e), error: true);
    } finally {
      if (mounted) setState(() => _busy = null);
    }
  }

  /// `all`: how many chapters there are.
  String _named(int n, int all, bool fr) {
    if (n == 0) return fr ? 'Avec un forfait seulement' : 'With a plan only';
    if (n >= all) return fr ? 'Livre entier gratuit' : 'Whole book free';
    if (n == 1) return fr ? 'Premier chapitre gratuit' : 'First chapter free';
    return fr ? '$n premiers chapitres gratuits' : 'First $n chapters free';
  }

  /// What a reader without a plan can open in a book.
  String _result(List<Map<String, dynamic>> chapters, int free, bool fr) {
    final all = chapters.length;
    if (free >= all) return fr ? 'Les $all chapitres sont ouverts à tous les comptes, sans forfait.' : 'Every account can read all $all chapters, without a plan.';
    if (free == 0) return fr ? 'Les $all chapitres demandent un forfait.' : 'All $all chapters need a plan.';
    final names = chapters.take(free).map((c) => J.s(c['name'])).toList();
    final shown = names.length > 3 ? '${names.first} ${fr ? 'à' : 'to'} ${names.last}' : names.join(', ');
    final left = all - free;
    return fr
        ? 'Gratuit : $shown. $left ${left == 1 ? 'chapitre' : 'chapitres'} avec un forfait.'
        : 'Free: $shown. $left ${left == 1 ? 'chapter' : 'chapters'} with a plan.';
  }

  String? _change(Map<String, dynamic> from, bool fr) {
    final at = J.date(from['updated_at']);
    if (at == null) return null;
    final by = J.s(from['updated_by']);
    final who = by.isEmpty ? '' : (fr ? ' par $by' : ' by $by');
    return fr ? 'Modifié le ${AdminFmt.day(context, at)}$who' : 'Changed ${AdminFmt.day(context, at)}$who';
  }

  /// One list, and under it what sends the choice or takes it back.
  List<Widget> _choice(String id, String label, int saved, List<FilterOption<int>> options, bool fr) {
    final draft = _drafts[id] ?? saved;
    return [
      AdminSelect<int>(
        key: ValueKey('$id $saved $_asked'),
        label: label,
        value: draft,
        options: options,
        onChanged: (n) {
          if (n == null || _busy != null) return;
          setState(() => n == saved ? _drafts.remove(id) : _drafts[id] = n);
        },
      ),
      if (draft != saved)
        Wrap(
          alignment: WrapAlignment.end,
          spacing: 8,
          runSpacing: 8,
          children: [
            AdminButton(
              fr ? 'Annuler' : 'Cancel',
              primary: false,
              onPressed: _busy != null
                  ? null
                  : () => setState(() {
                        _drafts.remove(id);
                        _asked++;
                      }),
            ),
            AdminButton(fr ? 'Enregistrer' : 'Save', busy: _busy == id, onPressed: _busy != null ? null : () => _save(id, draft)),
          ],
        ),
    ];
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final muted = AppTypography.bodySmall.copyWith(color: AppColors.textMuted, height: 1.45, fontSize: 12.5);
    final strong = AppTypography.bodyMedium.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink);
    final data = _data;
    final header = AdminHeader(
      title: fr ? 'Livres' : 'Books',
      subtitle: fr
          ? 'Les livres du site, et ce que l’on peut lire dans chacun sans forfait. Un changement s’applique tout de suite.'
          : 'The books of the website, and what can be read in each one without a plan. A change applies at once.',
    );

    if (data == null) {
      return AdminPage(
        onRefresh: _load,
        children: [header, if (_error != null) AdminError(message: _error!, onRetry: _load) else const AdminLoading()],
      );
    }

    final books = J.list(data['books']);
    if (books.isEmpty) {
      return AdminPage(
        onRefresh: _load,
        children: [
          header,
          AdminEmpty(
            icon: Icons.menu_book_outlined,
            title: fr ? 'Aucun livre sur ce serveur' : 'No book on this server',
            message: fr ? 'Les livres arrivent avec la prochaine mise en ligne du site.' : 'The books come with the next release of the website.',
          ),
        ],
      );
    }

    final max = J.i(data['max']);
    final usual = J.map(data['usual']);
    final usualFree = J.i(usual['free']);
    final longest = books.fold<int>(1, (n, b) => J.list(b['chapters']).length > n ? J.list(b['chapters']).length : n);
    final following = books.where((b) => b['own'] == null).length;
    final usualChange = _change(usual, fr);
    final words = _find.trim().toLowerCase();
    final shown = books.where((b) => J.s(b['title']).toLowerCase().contains(words)).toList();

    return AdminPage(
      onRefresh: _load,
      toolbar: books.length > _many ? AdminSearchField(hint: fr ? 'Chercher un livre' : 'Find a book', onChanged: (v) => setState(() => _find = v)) : null,
      children: [
        header,
        if (J.s(data['mode']) == 'free') ...[
          Text(
            fr
                ? 'Les cours sont gratuits pour tous en ce moment : tous les chapitres sont ouverts aussi, à toute personne qui a un compte. Ces réglages s’appliqueront dès que les forfaits seront actifs.'
                : 'The courses are free for everyone at the moment, so every chapter of every book is open too, to anyone with an account. These settings apply as soon as paid plans are on.',
            style: muted,
          ),
          const SizedBox(height: 14),
        ],
        AdminCard(
          padding: const EdgeInsets.fromLTRB(16, 14, 16, 14),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              Text(fr ? 'Réglage habituel' : 'Usual setting', style: strong),
              const SizedBox(height: 4),
              Text(
                fr
                    ? 'Pour chaque livre qui n’a pas son propre réglage ($following sur ${books.length} en ce moment), et pour chaque nouveau livre. Les chapitres gratuits s’ouvrent avec un compte gratuit, à partir du premier ; les autres demandent Standard, Premium ou un essai gratuit. Les visiteurs voient tous les livres et leur description, mais il leur faut un compte pour lire.'
                    : 'For every book that has no setting of its own ($following of ${books.length} now), and for each new book. Free chapters open with a free account, counted from the first one; the others need Standard, Premium or a free trial. Visitors see every book and its description, and need an account to read.',
                style: muted,
              ),
              const SizedBox(height: 14),
              ..._choice('', fr ? 'Chapitres gratuits' : 'Free chapters', usualFree >= longest ? max : usualFree, [
                for (var n = 0; n < longest; n++) FilterOption(n, _named(n, longest, fr)),
                FilterOption(max, _named(longest, longest, fr)),
              ], fr),
              if (usualChange != null) Text(usualChange, style: muted),
            ],
          ),
        ),
        for (final b in shown) ...[const SizedBox(height: 12), _book(b, usualFree, max, strong, muted, fr)],
        if (shown.isEmpty) AdminEmpty(icon: Icons.menu_book_outlined, title: fr ? 'Aucun livre ne porte ce titre.' : 'No book has these words in its title.'),
      ],
    );
  }

  Widget _book(Map<String, dynamic> b, int usualFree, int max, TextStyle strong, TextStyle muted, bool fr) {
    final id = J.s(b['id']);
    final chapters = J.list(b['chapters']);
    final all = chapters.length;
    final own = b['own'] == null ? null : J.i(b['own']);
    final saved = own == null ? _usual : (own >= all ? max : own);
    final draft = _drafts[id] ?? saved;
    final change = _change(b, fr);
    final usualName = _named(usualFree, all, fr);
    return AdminCard(
      padding: const EdgeInsets.fromLTRB(16, 14, 16, 14),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Text(J.s(b['title']), style: strong),
          const SizedBox(height: 2),
          Text(fr ? '$all chapitres, ${J.i(b['exercises'])} exercices' : '$all chapters, ${J.i(b['exercises'])} exercises', style: muted),
          const SizedBox(height: 6),
          Text(_result(chapters, draft == _usual ? usualFree : draft, fr), style: AppTypography.bodySmall.copyWith(color: AppColors.ink, height: 1.45)),
          const SizedBox(height: 14),
          ..._choice(id, fr ? 'Ce qu’un compte gratuit peut lire' : 'What a free account can read', saved, [
            FilterOption(_usual, '${fr ? 'Habituel' : 'Usual setting'} (${usualName[0].toLowerCase()}${usualName.substring(1)})'),
            for (var n = 0; n < all; n++) FilterOption(n, _named(n, all, fr)),
            FilterOption(max, _named(all, all, fr)),
          ], fr),
          if (change != null) Text(change, style: muted),
        ],
      ),
    );
  }
}
