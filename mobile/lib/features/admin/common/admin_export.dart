import 'dart:convert';
import 'dart:io';
import 'package:file_picker/file_picker.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:intl/intl.dart';
import '../../../core/localization/translations.dart';
import 'admin_kit.dart';

// ════════════════════════════════════════════════════════════════════════
// Files an administrator takes out of the app (lists as CSV, invoices and
// certificates as PDF). One place, so every export is written the same way
// as the website's and saved the same way on a phone, a tablet or a computer.
// ════════════════════════════════════════════════════════════════════════

/// Today as `2026-12-20`, for file names.
String adminFileDay([DateTime? day]) => DateFormat('yyyy-MM-dd').format(day ?? DateTime.now());

/// A name that is safe as a file name: runs of other characters become `-`.
String adminFileSlug(String text, {String fallback = 'export'}) {
  final slug = text.trim().toLowerCase().replaceAll(RegExp(r'[^a-z0-9àâäçéèêëîïôöùûüÿœ]+'), '-').replaceAll(RegExp(r'^-+|-+$'), '');
  return slug.isEmpty ? fallback : slug;
}

/// The text of a CSV file, as the website writes it: UTF-8 with a byte-order
/// mark (so Excel reads the accents), lines ended by CR LF, quotes doubled.
///
/// A text cell that starts with `=`, `+`, `-` or `@` gets a leading `'`, so a
/// spreadsheet never runs it as a formula. Numbers are left as they are.
String adminCsv(List<List<Object?>> rows, {bool quoteAll = false}) {
  String cell(Object? value) {
    if (value == null) return quoteAll ? '""' : '';
    var text = value is DateTime ? value.toIso8601String() : '$value';
    if (value is String && text.isNotEmpty && '=+-@\t\r'.contains(text[0])) text = "'$text";
    final needsQuotes = quoteAll || text.contains(RegExp(r'[",;\r\n]'));
    return needsQuotes ? '"${text.replaceAll('"', '""')}"' : text;
  }

  return '\uFEFF${rows.map((r) => r.map(cell).join(',')).join('\r\n')}';
}

/// Saves a file where the administrator chooses. Says what happened in a
/// short message, and answers true when the file was saved.
Future<bool> saveAdminFile(
  BuildContext context, {
  required String fileName,
  required Uint8List bytes,
}) async {
  final fr = context.isFrench;
  final dot = fileName.lastIndexOf('.');
  final extension = dot > 0 ? fileName.substring(dot + 1).toLowerCase() : '';
  try {
    final path = await FilePicker.platform.saveFile(
      dialogTitle: fr ? 'Enregistrer le fichier' : 'Save the file',
      fileName: fileName,
      type: extension.isEmpty ? FileType.any : FileType.custom,
      allowedExtensions: extension.isEmpty ? null : [extension],
      bytes: bytes,
    );
    // On a computer the dialog only gives a path: the file is written here.
    if (!kIsWeb && path != null && !(Platform.isAndroid || Platform.isIOS)) await File(path).writeAsBytes(bytes);
    final saved = path != null || kIsWeb;
    if (saved && context.mounted) adminToast(context, fr ? 'Fichier enregistré : $fileName' : 'File saved: $fileName');
    return saved;
  } catch (_) {
    if (context.mounted) {
      adminToast(context, fr ? 'Le fichier n’a pas pu être enregistré.' : 'The file could not be saved.', error: true);
    }
    return false;
  }
}

/// Saves a list as a CSV file. [rows] starts with the line of column names.
/// When the list is empty ([rows] holds the names only) it says so instead.
Future<bool> saveAdminCsv(
  BuildContext context, {
  required String fileName,
  required List<List<Object?>> rows,
  bool quoteAll = false,
  String? emptyMessage,
}) async {
  if (rows.length <= 1) {
    adminToast(context, emptyMessage ?? (context.isFrench ? 'Rien à exporter.' : 'There is nothing to export.'), error: true);
    return false;
  }
  return saveAdminFile(
    context,
    fileName: fileName,
    bytes: Uint8List.fromList(utf8.encode(adminCsv(rows, quoteAll: quoteAll))),
  );
}
