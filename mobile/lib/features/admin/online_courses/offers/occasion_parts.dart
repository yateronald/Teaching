import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:intl/intl.dart';
import '../../../../core/api/api_client.dart';
import '../../../../core/api/api_endpoints.dart';
import '../../../../core/constants/app_colors.dart';
import '../../../../core/constants/app_typography.dart';
import '../../../../core/localization/translations.dart';
import '../../common/admin_kit.dart';
import 'offers_model.dart';
import 'voucher_panels.dart' show OfferHelp;

/// The occasion an offer is sent for (New Year, Christmas, Eid…): its email then
/// opens with the wishes of the day. No occasion: the standard email.
/// Server: backend/services/learnOccasions.js, as on the web admin (OccasionParts.tsx).
class OccasionWords {
  OccasionWords._();

  static const _standard = 'standard';

  /// The emails are in English; the names of the list follow the language of the app.
  static const _fr = {
    'new_year': 'Nouvel An',
    'lunar_new_year': 'Nouvel An lunaire',
    'valentines_day': 'Saint-Valentin',
    'womens_day': 'Journée des droits des femmes',
    'holi': 'Holi',
    'francophonie_day': 'Journée de la Francophonie',
    'easter': 'Pâques',
    'eid_al_fitr': 'Aïd el-Fitr',
    'vaisakhi': 'Vaisakhi',
    'mothers_day': 'Fête des Mères',
    'eid_al_adha': 'Aïd el-Adha',
    'fathers_day': 'Fête des Pères',
    'summer': 'Été',
    'quebec_day': 'Fête nationale du Québec',
    'canada_day': 'Fête du Canada',
    'bastille_day': 'Fête nationale française',
    'back_to_school': 'Rentrée',
    'languages_day': 'Journée européenne des langues',
    'thanksgiving_canada': 'Action de grâce (Canada)',
    'diwali': 'Diwali',
    'halloween': 'Halloween',
    'thanksgiving_us': 'Thanksgiving (États-Unis)',
    'black_friday': 'Black Friday',
    'cyber_monday': 'Cyber Monday',
    'christmas': 'Noël',
    'end_of_year': 'Fêtes de fin d’année',
    'custom': 'Autre occasion, avec votre message',
  };

  static String name(Map<String, dynamic> o, bool fr) {
    if (o['custom'] == true) return fr ? _fr['custom']! : 'Another occasion, with your own greeting';
    return (fr ? _fr[J.s(o['key'])] : null) ?? J.s(o['name']);
  }

  /// "25 Dec", or "around 9 Mar 2027" for a day that moves or depends on the country.
  static String day(Map<String, dynamic> o, bool fr) {
    final d = DateTime.tryParse(J.s(o['date']));
    if (d == null) return '';
    final text = DateFormat(d.year == DateTime.now().year ? 'd MMM' : 'd MMM y', fr ? 'fr' : 'en').format(d);
    return o['around'] == true ? '${fr ? 'vers le' : 'around'} $text' : text;
  }

  /// The occasion of a saved offer, for its details ('' when it has none).
  static String of(Map<String, dynamic> offer, List<Map<String, dynamic>>? list, bool fr) {
    final key = J.s(offer['occasion']);
    if (key.isEmpty) return '';
    if (key == 'custom') return J.s(offer['occasion_greeting']);
    final o = list?.where((x) => J.s(x['key']) == key).firstOrNull;
    return o != null ? name(o, fr) : ((fr ? _fr[key] : null) ?? key);
  }

  /// "Christmas gift", "New Year offer": the name written for the admin, in the language of the email.
  static String title(Map<String, dynamic>? o, String what) =>
      o == null || o['custom'] == true ? '' : '${J.s(o['name']).replaceFirst(RegExp(r'\s*\([^)]*\)'), '')} $what';
}

/// What the admin chose: a key of the list and, for "another occasion", its greeting.
class OccasionChoice {
  /// null: the database update has not been run yet, only the standard email exists.
  final List<Map<String, dynamic>>? list;
  final greeting = TextEditingController();
  String? key;
  String _suggested = '';

  OccasionChoice(this.list, {Map<String, dynamic>? of}) {
    final saved = J.s(of?['occasion']);
    key = saved.isEmpty ? null : saved;
    greeting.text = J.s(of?['occasion_greeting']);
  }

  Map<String, dynamic>? get chosen => key == null ? null : list?.where((o) => J.s(o['key']) == key).firstOrNull;
  bool get custom => chosen?['custom'] == true;
  bool get greetingMissing => custom && greeting.text.trim().isEmpty;

  /// Sent only where occasions exist.
  Map<String, dynamic> get body => list == null ? const {} : {'occasion': key, 'occasion_greeting': custom ? greeting.text.trim() : null};

  /// The name follows the occasion until the admin writes their own.
  void suggest(TextEditingController name, String what) {
    if (name.text.trim().isNotEmpty && name.text != _suggested) return;
    _suggested = OccasionWords.title(chosen, what);
    name.text = _suggested;
  }

  void dispose() => greeting.dispose();
}

/// The list of occasions, nearest first, then the picture and the greeting of the one chosen.
class OccasionField extends StatelessWidget {
  final OccasionChoice choice;
  final VoidCallback onChanged;
  final String? note;
  const OccasionField({super.key, required this.choice, required this.onChanged, this.note});

  @override
  Widget build(BuildContext context) {
    final list = choice.list;
    if (list == null) return const SizedBox.shrink();
    final fr = context.isFrench;
    final chosen = choice.chosen;
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        AdminSelect<String>(
          key: const Key('offer-occasion'),
          label: 'Occasion',
          value: choice.key ?? OccasionWords._standard,
          options: [
            FilterOption(OccasionWords._standard, fr ? 'E-mail habituel' : 'Standard email'),
            for (final o in list) FilterOption(J.s(o['key']), [OccasionWords.name(o, fr), OccasionWords.day(o, fr)].where((s) => s.isNotEmpty).join(' · ')),
          ],
          onChanged: (v) {
            choice.key = v == OccasionWords._standard ? null : v;
            onChanged();
          },
        ),
        if (choice.custom)
          Padding(
            padding: const EdgeInsets.only(bottom: 14),
            child: TextField(
              key: const Key('offer-greeting'),
              controller: choice.greeting,
              inputFormatters: [LengthLimitingTextInputFormatter(60)],
              style: AppTypography.bodyMedium,
              decoration: adminInputDecoration(fr ? 'Titre de l’e-mail (en anglais)' : 'Greeting (title of the email)', hint: 'Happy World Teachers’ Day'),
              onChanged: (_) => onChanged(),
            ),
          ),
        if (chosen != null)
          OccasionPicture(
            picture: J.s(chosen['picture']),
            greeting: choice.custom ? (choice.greeting.text.trim().isEmpty ? (fr ? 'Votre titre' : 'Your greeting') : choice.greeting.text.trim()) : J.s(chosen['greeting']),
          ),
        OfferHelp(note ??
            (fr
                ? 'Avec une occasion, l’e-mail s’ouvre sur les vœux du jour et dit que l’offre est faite pour cette occasion. L’e-mail habituel ne change pas.'
                : 'With an occasion, the email opens with the wishes of the day and says the offer is made for it. The standard email stays as it is.')),
      ],
    );
  }
}

/// The picture at the top of the email, with its greeting.
class OccasionPicture extends StatelessWidget {
  final String picture;
  final String greeting;
  const OccasionPicture({super.key, required this.picture, required this.greeting});

  @override
  Widget build(BuildContext context) => Container(
        margin: const EdgeInsets.only(bottom: 12),
        clipBehavior: Clip.antiAlias,
        decoration: BoxDecoration(color: AppColors.pureWhite, borderRadius: BorderRadius.circular(10), border: Border.all(color: AppColors.borderSoft)),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            AspectRatio(
              aspectRatio: 1160 / 380,
              child: Image.network(
                '${ApiEndpoints.siteUrl}/assets/email/$picture.png',
                fit: BoxFit.cover,
                excludeFromSemantics: true,
                errorBuilder: (_, _, _) => const ColoredBox(color: AppColors.frenchPaper),
              ),
            ),
            Padding(
              padding: const EdgeInsets.fromLTRB(14, 10, 14, 12),
              child: Text(greeting, style: AppTypography.bodyMedium.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink)),
            ),
          ],
        ),
      );
}

/// Opens the email as the person receives it, made by the server that sends it.
class EmailPreviewLink extends StatelessWidget {
  final OccasionChoice choice;
  final Map<String, dynamic> Function() body;
  const EmailPreviewLink({super.key, required this.choice, required this.body});

  @override
  Widget build(BuildContext context) => Align(
        alignment: Alignment.centerLeft,
        child: TextButton.icon(
          key: const Key('offer-see-email'),
          onPressed: () {
            final chosen = choice.chosen;
            showAdminPanel<void>(context, tabletWidth: 560, builder: (_) => _EmailPreviewPanel(body: body(), picture: chosen == null ? '' : J.s(chosen['picture'])));
          },
          icon: const Icon(Icons.visibility_outlined, size: 18),
          label: Text(context.isFrench ? 'Voir l’e-mail' : 'See the email'),
        ),
      );
}

class _EmailPreviewPanel extends ConsumerStatefulWidget {
  final Map<String, dynamic> body;
  final String picture;
  const _EmailPreviewPanel({required this.body, required this.picture});

  @override
  ConsumerState<_EmailPreviewPanel> createState() => _EmailPreviewPanelState();
}

class _EmailPreviewPanelState extends ConsumerState<_EmailPreviewPanel> {
  List<Map<String, dynamic>>? _emails;
  String _key = '';
  String? _error;

  @override
  void initState() {
    super.initState();
    _load();
  }

  Future<void> _load() async {
    setState(() => _error = null);
    try {
      final res = await ref.read(apiClientProvider).post('/admin/offers/email-preview', data: widget.body);
      if (!mounted) return;
      final emails = J.list(J.map(res.data)['emails']);
      setState(() {
        _emails = emails;
        _key = emails.isEmpty ? '' : J.s(emails.first['key']);
      });
    } catch (e) {
      if (mounted) setState(() => _error = apiErrorText(context, e));
    }
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final emails = _emails;
    final shown = emails?.where((e) => J.s(e['key']) == _key).firstOrNull;
    return AdminPanel(
      title: fr ? 'L’e-mail' : 'The email',
      children: [
        const SizedBox(height: 12),
        if (_error != null)
          AdminError(message: _error!, onRetry: _load)
        else if (emails == null)
          const AdminLoading()
        else if (shown == null)
          Text(fr ? 'Personne ne recevrait d’e-mail avec ces choix.' : 'Nobody would receive an email with these choices.', style: AppTypography.bodySmall.copyWith(color: AppColors.textMuted))
        else ...[
          if (emails.length > 1)
            AdminSelect<String>(
              label: fr ? 'Pour une personne avec' : 'For somebody with',
              value: _key,
              options: [for (final e in emails) FilterOption(J.s(e['key']), J.s(e['key']) == 'free' ? (fr ? 'Compte gratuit' : 'Free account') : OfferWords.plan(J.s(e['key']), fr))],
              onChanged: (v) => setState(() => _key = v ?? _key),
            ),
          Text(fr ? 'Objet' : 'Subject', style: AppTypography.caption.copyWith(color: AppColors.textMuted)),
          const SizedBox(height: 2),
          Text(J.s(shown['subject']), key: const Key('email-subject'), style: AppTypography.bodyMedium.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink)),
          const SizedBox(height: 12),
          Container(
            clipBehavior: Clip.antiAlias,
            decoration: BoxDecoration(color: AppColors.pureWhite, borderRadius: BorderRadius.circular(10), border: Border.all(color: AppColors.borderSoft)),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                if (widget.picture.isNotEmpty)
                  AspectRatio(
                    aspectRatio: 1160 / 380,
                    child: Image.network(
                      '${ApiEndpoints.siteUrl}/assets/email/${widget.picture}.png',
                      fit: BoxFit.cover,
                      excludeFromSemantics: true,
                      errorBuilder: (_, _, _) => const ColoredBox(color: AppColors.frenchPaper),
                    ),
                  ),
                Padding(
                  padding: const EdgeInsets.all(16),
                  child: Text(J.s(shown['text']), style: AppTypography.bodySmall.copyWith(color: AppColors.text, height: 1.55)),
                ),
              ],
            ),
          ),
          const SizedBox(height: 10),
          OfferHelp(fr
              ? 'Exemple avec une personne inventée : le nom, les dates et le code sont ceux de chacun dans le vrai e-mail. La mise en page complète se voit dans l’administration sur le web.'
              : 'An example with a made-up person: the name, the dates and the code are theirs in the real email. The full layout is shown in the web admin.'),
        ],
      ],
    );
  }
}
