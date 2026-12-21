import 'package:flutter/material.dart';
import '../../../core/constants/app_colors.dart';
import '../../../core/constants/app_typography.dart';
import '../../../core/localization/translations.dart';
import '../common/admin_kit.dart';

/// « #1d4577 » from what was typed (« 1D4577 », « #abc »), or nothing when it is not a colour.
String? emailHex(String text) {
  var t = text.trim().toLowerCase();
  if (t.startsWith('#')) t = t.substring(1);
  if (RegExp(r'^[0-9a-f]{3}$').hasMatch(t)) t = t.split('').map((c) => '$c$c').join();
  return RegExp(r'^[0-9a-f]{6}$').hasMatch(t) ? '#$t' : null;
}

Color? emailHexColor(String text) {
  final hex = emailHex(text);
  return hex == null ? null : Color(int.parse('ff${hex.substring(1)}', radix: 16));
}

/// Chooses one colour: a tap on one of the colours already in use, or its
/// code typed by hand. Answers « #rrggbb », or nothing when the admin gave up.
Future<String?> pickEmailColor(BuildContext context, {required String title, required String current, required List<String> presets}) =>
    showDialog<String>(context: context, builder: (_) => _ColorDialog(title: title, current: current, presets: presets));

class _ColorDialog extends StatefulWidget {
  final String title;
  final String current;
  final List<String> presets;
  const _ColorDialog({required this.title, required this.current, required this.presets});

  @override
  State<_ColorDialog> createState() => _ColorDialogState();
}

class _ColorDialogState extends State<_ColorDialog> {
  late final _code = TextEditingController(text: emailHex(widget.current) ?? widget.current);

  @override
  void initState() {
    super.initState();
    _code.addListener(() => setState(() {}));
  }

  @override
  void dispose() {
    _code.dispose();
    super.dispose();
  }

  Widget _square(Color? color, double size) => Container(
    width: size,
    height: size,
    decoration: BoxDecoration(color: color ?? AppColors.surfaceSoft, borderRadius: BorderRadius.circular(8), border: Border.all(color: AppColors.border)),
    child: color == null ? const Icon(Icons.question_mark, size: 16, color: AppColors.textSubtle) : null,
  );

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final hex = emailHex(_code.text);
    return AlertDialog(
      scrollable: true,
      insetPadding: const EdgeInsets.symmetric(horizontal: 20, vertical: 24),
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(16)),
      title: Text(widget.title, style: AppTypography.titleMedium.copyWith(fontWeight: FontWeight.w800)),
      content: SizedBox(
        width: 380,
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Padding(padding: const EdgeInsets.only(top: 2), child: _square(hex == null ? null : emailHexColor(hex), 46)),
                const SizedBox(width: 10),
                Expanded(
                  child: AdminField(key: const Key('email-color-code'), label: fr ? 'Code de la couleur' : 'Colour code', controller: _code, hint: '#1d4577'),
                ),
              ],
            ),
            if (hex == null)
              Text(
                fr ? 'Un code de six caractères, comme #1d4577.' : 'A six-character code, such as #1d4577.',
                style: AppTypography.caption.copyWith(color: AppColors.bad, height: 1.4),
              ),
            const SizedBox(height: 8),
            Text(fr ? 'Couleurs déjà utilisées' : 'Colours already in use', style: AppTypography.caption.copyWith(color: AppColors.textMuted, fontWeight: FontWeight.w700)),
            const SizedBox(height: 6),
            Wrap(
              children: [
                for (final p in widget.presets)
                  Semantics(
                    button: true,
                    label: p,
                    selected: p == hex,
                    child: InkWell(
                      key: Key('email-color-preset-${p.substring(1)}'),
                      onTap: () => _code.text = p,
                      borderRadius: BorderRadius.circular(10),
                      child: Container(
                        width: 46,
                        height: 46,
                        alignment: Alignment.center,
                        decoration: BoxDecoration(
                          borderRadius: BorderRadius.circular(10),
                          border: Border.all(color: p == hex ? AppColors.adminAccent : Colors.transparent, width: 2),
                        ),
                        child: _square(emailHexColor(p), 32),
                      ),
                    ),
                  ),
              ],
            ),
          ],
        ),
      ),
      actions: [
        TextButton(onPressed: () => Navigator.pop(context), child: Text(fr ? 'Annuler' : 'Cancel')),
        FilledButton(
          key: const Key('email-color-use'),
          onPressed: hex == null ? null : () => Navigator.pop(context, hex),
          style: FilledButton.styleFrom(backgroundColor: AppColors.adminAccent),
          child: Text(fr ? 'Utiliser cette couleur' : 'Use this colour'),
        ),
      ],
    );
  }
}
