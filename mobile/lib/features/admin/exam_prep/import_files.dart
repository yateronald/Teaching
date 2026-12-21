import 'dart:convert';
import 'dart:io';
import 'package:dio/dio.dart';
import 'package:file_picker/file_picker.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import '../../../core/api/api_error.dart';
import '../common/admin_kit.dart';

// ════════════════════════════════════════════════════════════════════════
// What the import screens share: choosing JSON files on the device, the
// time a long import may take, and the reasons the server gives for
// refusing one.
// ════════════════════════════════════════════════════════════════════════

/// A JSON file chosen on the device: its name and what it holds.
/// [unreadable] is true when the file is not valid JSON.
class PickedJson {
  final String name;
  final dynamic data;
  final bool unreadable;
  const PickedJson(this.name, this.data, {this.unreadable = false});
}

/// Lets the administrator choose one or several `.json` files and reads
/// them. Answers null when nothing was chosen.
Future<List<PickedJson>?> pickJsonFiles({bool multiple = false}) async {
  final res = await FilePicker.platform.pickFiles(
    type: FileType.custom,
    allowedExtensions: const ['json'],
    allowMultiple: multiple,
    withData: true,
  );
  if (res == null || res.files.isEmpty) return null;
  final out = <PickedJson>[];
  for (final f in res.files) {
    try {
      var bytes = f.bytes;
      if (bytes == null && !kIsWeb && f.path != null) bytes = await File(f.path!).readAsBytes();
      if (bytes == null) throw const FormatException('empty');
      var text = utf8.decode(bytes, allowMalformed: true);
      if (text.startsWith('\uFEFF')) text = text.substring(1);
      out.add(PickedJson(f.name, jsonDecode(text)));
    } catch (_) {
      out.add(PickedJson(f.name, null, unreadable: true));
    }
  }
  return out;
}

/// An import writes many rows in one request: it gets more time than the
/// usual 25 seconds.
final importOptions = Options(sendTimeout: const Duration(seconds: 90), receiveTimeout: const Duration(seconds: 180));

/// Why an import was refused: the server's message, followed by its first
/// three reasons when it lists them.
String importErrorText(BuildContext context, Object error) {
  final base = apiErrorText(context, error);
  if (error is ApiException && error.details is Map && (error.details as Map)['details'] is List) {
    final reasons = ((error.details as Map)['details'] as List).map((d) => '$d').where((d) => d.isNotEmpty).toList();
    if (reasons.isNotEmpty) return '$base : ${reasons.take(3).join(' ; ')}${reasons.length > 3 ? '…' : ''}';
  }
  return base;
}
