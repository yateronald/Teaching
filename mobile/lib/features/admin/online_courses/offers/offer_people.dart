import 'dart:async';

import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../../core/api/api_client.dart';
import '../../../../core/constants/app_colors.dart';
import '../../../../core/constants/app_typography.dart';
import '../../../../core/localization/translations.dart';
import '../../common/admin_kit.dart';
import 'offers_model.dart';

/// The plan a person holds today, in a few words ("Premium until 3 Feb 2027").
String offerPlanLine(BuildContext context, Map<String, dynamic> p) {
  final fr = context.isFrench;
  final plan = J.s(p['plan']);
  if (plan.isEmpty || plan == 'free') return OfferWords.plan('free', fr);
  if (p['no_end'] == true) return '${OfferWords.plan(plan, fr)}, ${fr ? 'sans date de fin' : 'no end date'}';
  final until = J.date(p['until']);
  return until == null ? OfferWords.plan(plan, fr) : '${OfferWords.plan(plan, fr)} ${fr ? 'jusqu’au' : 'until'} ${AdminFmt.day(context, until)}';
}

/// " · welcome voucher until 3 Jan" for a person whose welcome voucher is still running (a voucher
/// given to people leaves them out unless asked otherwise); empty for everybody else.
String offerWelcomeNote(BuildContext context, Map<String, dynamic> p) {
  final until = J.date(p['welcome_until']);
  if (until == null) return '';
  return ' · ${context.isFrench ? 'bon de bienvenue jusqu’au' : 'welcome voucher until'} ${AdminFmt.day(context, until)}';
}

/// One person of an offer: initials, name, and a line under it.
class OfferPersonLine extends StatelessWidget {
  final String name;
  final String line;
  final Widget? trailing;
  final bool muted;

  /// A second small line under [line] (what happened to this person), in [noteColor] when given.
  final String? note;
  final Color? noteColor;
  const OfferPersonLine({super.key, required this.name, required this.line, this.trailing, this.muted = false, this.note, this.noteColor});

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 8),
      child: Row(
        children: [
          InitialsAvatar(name.isEmpty ? '?' : name, size: 32, color: muted ? AppColors.textSubtle : null),
          const SizedBox(width: 10),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  name,
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: AppTypography.bodyMedium.copyWith(fontWeight: FontWeight.w700, color: muted ? AppColors.textMuted : AppColors.ink),
                ),
                if (line.isNotEmpty)
                  Padding(
                    padding: const EdgeInsets.only(top: 2),
                    child: Text(line, maxLines: line.contains('\n') ? 8 : 2, overflow: TextOverflow.ellipsis, style: AppTypography.caption.copyWith(color: AppColors.textMuted)),
                  ),
                if (note != null && note!.isNotEmpty)
                  Padding(
                    padding: const EdgeInsets.only(top: 2),
                    child: Text(note!, maxLines: 2, overflow: TextOverflow.ellipsis, style: AppTypography.caption.copyWith(color: noteColor ?? AppColors.textMuted, fontWeight: noteColor == null ? null : FontWeight.w600)),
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

/// Finds website learners and students of the school (not company accounts,
/// not the team) by name or email, with the plan each one holds today.
class OfferPeoplePicker extends ConsumerStatefulWidget {
  final Set<int> chosen;
  final ValueChanged<Map<String, dynamic>> onPick;

  /// For a voucher: says who still has a welcome voucher running.
  final bool welcomeNote;
  const OfferPeoplePicker({super.key, required this.chosen, required this.onPick, this.welcomeNote = false});

  @override
  ConsumerState<OfferPeoplePicker> createState() => _OfferPeoplePickerState();
}

class _OfferPeoplePickerState extends ConsumerState<OfferPeoplePicker> {
  final _ctrl = TextEditingController();
  Timer? _debounce;
  List<Map<String, dynamic>> _found = [];
  String _query = '';
  bool _searching = false;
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
      final res = await ref.read(apiClientProvider).get('/admin/offers/people', queryParameters: {'q': q});
      if (!mounted || request != _request) return;
      setState(() {
        _found = J.list(res.data, ['people']);
        _searching = false;
      });
    } catch (e) {
      if (!mounted || request != _request) return;
      setState(() {
        _searching = false;
        _error = apiErrorText(context, e);
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        AdminSearchField(key: const Key('offer-people-search'), controller: _ctrl, hint: fr ? 'Chercher par nom ou e-mail' : 'Search by name or email', onChanged: _typed),
        if (_searching)
          const Padding(
            padding: EdgeInsets.only(top: 8),
            child: LinearProgressIndicator(minHeight: 2, color: AppColors.adminAccent, backgroundColor: AppColors.borderSoft),
          )
        else if (_error != null)
          Padding(
            padding: const EdgeInsets.only(top: 8),
            child: Text(_error!, style: AppTypography.caption.copyWith(color: AppColors.bad, fontWeight: FontWeight.w600)),
          )
        else if (_query.isNotEmpty && _found.isEmpty)
          Padding(
            padding: const EdgeInsets.only(top: 8),
            child: Text(fr ? 'Personne ne correspond à cette recherche.' : 'Nobody matches this search.', style: AppTypography.caption.copyWith(color: AppColors.textMuted)),
          )
        else if (_found.isNotEmpty) ...[
          const SizedBox(height: 8),
          Container(
            decoration: BoxDecoration(color: AppColors.pureWhite, borderRadius: BorderRadius.circular(10), border: Border.all(color: AppColors.border)),
            padding: const EdgeInsets.symmetric(horizontal: 12),
            child: Column(
              children: [
                for (var i = 0; i < _found.length; i++) ...[
                  if (i > 0) const Divider(height: 1, color: AppColors.borderSoft),
                  _result(_found[i], fr),
                ],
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
      child: OfferPersonLine(
        name: J.s(p['name']),
        line: '${J.s(p['email'])} · ${offerPlanLine(context, p)}${widget.welcomeNote ? offerWelcomeNote(context, p) : ''}',
        trailing: taken
            ? Text(fr ? 'Ajouté' : 'Added', style: AppTypography.caption.copyWith(color: AppColors.good, fontWeight: FontWeight.w700))
            : Icon(Icons.add_circle_outline, color: AppColors.adminAccent, size: 22, semanticLabel: fr ? 'Ajouter' : 'Add'),
      ),
    );
  }
}
