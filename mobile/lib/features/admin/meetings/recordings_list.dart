import 'dart:async';

import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:url_launcher/url_launcher.dart';
import '../../../core/api/api_client.dart';
import '../../../core/constants/app_colors.dart';
import '../../../core/constants/app_typography.dart';
import '../../../core/localization/translations.dart';
import '../common/admin_kit.dart';

/// The recordings of the meetings: their state, how long they are kept, and
/// the way to get or delete each one.
///
/// A recording is fetched through a link that works for one minute and for
/// that one file only; the admin's own session never leaves the app.
class AdminRecordingsList extends ConsumerStatefulWidget {
  /// Changes when the page is refreshed, so that the list reloads with it.
  final int refreshTick;

  /// Told how many recordings there are (for the count on the tab).
  final ValueChanged<int>? onCount;

  const AdminRecordingsList({super.key, this.refreshTick = 0, this.onCount});

  @override
  ConsumerState<AdminRecordingsList> createState() => _AdminRecordingsListState();
}

class _AdminRecordingsListState extends ConsumerState<AdminRecordingsList> {
  List<Map<String, dynamic>> _items = [];
  bool _loading = true;
  String? _error;
  Timer? _poll;
  final Set<int> _busy = {};

  @override
  void initState() {
    super.initState();
    _load();
  }

  @override
  void didUpdateWidget(AdminRecordingsList old) {
    super.didUpdateWidget(old);
    if (old.refreshTick != widget.refreshTick) _load(silent: true);
  }

  @override
  void dispose() {
    _poll?.cancel();
    super.dispose();
  }

  Future<void> _load({bool silent = false}) async {
    if (!silent) {
      setState(() {
        _loading = _items.isEmpty;
        _error = null;
      });
    }
    try {
      final res = await ref.read(apiClientProvider).get('/meetings/recordings/list');
      if (!mounted) return;
      setState(() {
        _items = J.list(res.data, ['recordings']);
        _loading = false;
        _error = null;
      });
      widget.onCount?.call(_items.length);
      _schedulePoll();
    } catch (e) {
      if (!mounted || silent) return;
      setState(() {
        _error = apiErrorText(context, e);
        _loading = false;
      });
    }
  }

  bool _unfinished(Map<String, dynamic> r) {
    final st = J.s(r['status']).toLowerCase();
    return st == 'recording' || st == 'finalizing';
  }

  /// While a recording is still being made or prepared, look again every
  /// ten seconds; stop as soon as none is.
  void _schedulePoll() {
    final needed = _items.any(_unfinished);
    if (!needed) {
      _poll?.cancel();
      _poll = null;
      return;
    }
    _poll ??= Timer.periodic(const Duration(seconds: 10), (_) {
      if (mounted) _load(silent: true);
    });
  }

  Future<void> _download(Map<String, dynamic> r) async {
    final fr = context.isFrench;
    final id = J.i(r['id']);
    if (_busy.contains(id)) return;
    setState(() => _busy.add(id));
    try {
      final res = await ref.read(apiClientProvider).post('/meetings/recordings/$id/download-token');
      final uri = Uri.tryParse(J.s(J.map(res.data)['url']));
      if (uri == null || !uri.hasScheme) throw const FormatException('no link');
      final opened = await launchUrl(uri, mode: LaunchMode.externalApplication);
      if (!mounted) return;
      if (!opened) {
        adminToast(context, fr ? 'Aucun navigateur n’a pu s’ouvrir pour télécharger la vidéo.' : 'No browser could be opened to download the video.', error: true);
      }
    } on ApiException catch (e) {
      if (!mounted) return;
      adminToast(
        context,
        e.statusCode == 409
            ? (fr ? 'Cet enregistrement n’est pas encore prêt.' : 'This recording is not ready yet.')
            : apiErrorText(context, e),
        error: true,
      );
      if (e.statusCode == 409) _load(silent: true);
    } catch (_) {
      if (mounted) adminToast(context, fr ? 'Le lien de téléchargement n’a pas pu être créé.' : 'The download link could not be created.', error: true);
    } finally {
      if (mounted) setState(() => _busy.remove(id));
    }
  }

  Future<void> _delete(Map<String, dynamic> r) async {
    final fr = context.isFrench;
    final title = J.s(r['meeting_title']).isEmpty ? J.s(r['file_name']) : J.s(r['meeting_title']);
    final ok = await confirmAdmin(
      context,
      title: fr ? 'Supprimer cet enregistrement ?' : 'Delete this recording?',
      message: fr
          ? '« $title » sera supprimé pour tout le monde. Cette action est définitive.'
          : '“$title” will be deleted for everyone. This cannot be undone.',
      confirmLabel: fr ? 'Supprimer' : 'Delete',
    );
    if (!ok || !mounted) return;
    try {
      await ref.read(apiClientProvider).delete('/meetings/recordings/${J.i(r['id'])}');
      if (!mounted) return;
      adminToast(context, fr ? 'Enregistrement supprimé' : 'Recording deleted');
      await _load(silent: true);
    } catch (e) {
      if (mounted) adminToast(context, apiErrorText(context, e), error: true);
    }
  }

  static String _length(int seconds) {
    if (seconds <= 0) return '';
    final h = seconds ~/ 3600, m = (seconds % 3600) ~/ 60, s = seconds % 60;
    final ss = s.toString().padLeft(2, '0');
    return h > 0 ? '$h:${m.toString().padLeft(2, '0')}:$ss' : '$m:$ss';
  }

  static String _size(num bytes, bool fr) {
    if (bytes <= 0) return '';
    String cut(double v) => (v >= 100 ? v.toStringAsFixed(0) : v.toStringAsFixed(1)).replaceAll('.', fr ? ',' : '.');
    final kb = bytes / 1024;
    if (kb < 1024) return '${cut(kb)} ${fr ? 'Ko' : 'KB'}';
    final mb = kb / 1024;
    if (mb < 1024) return '${cut(mb)} ${fr ? 'Mo' : 'MB'}';
    return '${cut(mb / 1024)} ${fr ? 'Go' : 'GB'}';
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    if (_loading) return const Padding(padding: EdgeInsets.symmetric(vertical: 40), child: Center(child: CircularProgressIndicator(color: AppColors.adminAccent)));
    if (_error != null && _items.isEmpty) return AdminError(message: _error!, onRetry: _load);
    if (_items.isEmpty) {
      return AdminCard(
        child: AdminEmpty(
          icon: Icons.video_library_outlined,
          title: fr ? 'Aucun enregistrement' : 'No recordings',
          message: fr
              ? 'L’hôte lance l’enregistrement depuis la salle. Il apparaît ici à la fin de la réunion.'
              : 'The host starts a recording from the room. It shows here once the meeting has ended.',
        ),
      );
    }
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        Padding(
          padding: const EdgeInsets.only(bottom: 10),
          child: Text(
            fr
                ? 'Les enregistrements sont conservés 30 jours, puis supprimés.'
                : 'Recordings are kept for 30 days, then deleted.',
            style: AppTypography.caption.copyWith(color: AppColors.textMuted),
          ),
        ),
        for (final r in _items) ...[
          _card(context, r),
          const SizedBox(height: 10),
        ],
      ],
    );
  }

  Widget _card(BuildContext context, Map<String, dynamic> r) {
    final fr = context.isFrench;
    final st = J.s(r['status']).toLowerCase();
    final ready = st == 'ready';
    final failed = st == 'failed';
    final title = J.s(r['meeting_title']).isEmpty ? (fr ? 'Réunion' : 'Meeting') : J.s(r['meeting_title']);
    final host = J.name(r, first: 'host_first_name', last: 'host_last_name');
    final batch = J.s(r['batch_name']);
    final started = J.date(r['started_at']);
    final length = _length(J.i(r['duration_seconds']));
    final size = _size(J.n(r['file_size_bytes']), fr);
    final expires = J.date(r['expires_at']);
    final busy = _busy.contains(J.i(r['id']));

    final (label, color, icon) = switch (st) {
      'recording' => (fr ? 'Enregistrement en cours' : 'Recording', AppColors.bad, Icons.fiber_manual_record),
      'finalizing' => (fr ? 'Préparation' : 'Processing', AppColors.warn, Icons.hourglass_top),
      'ready' => (fr ? 'Prêt' : 'Ready', AppColors.good, Icons.check_circle_outline),
      'failed' => (fr ? 'Échec' : 'Failed', AppColors.bad, Icons.error_outline),
      _ => (st, AppColors.textMuted, Icons.help_outline),
    };

    String? expiry;
    var expirySoon = false;
    if (expires != null && ready) {
      final today = DateTime.now();
      final days = DateTime(expires.year, expires.month, expires.day).difference(DateTime(today.year, today.month, today.day)).inDays;
      expirySoon = days <= 3;
      if (days < 0) {
        expiry = fr ? 'Délai de conservation dépassé' : 'Past its keeping time';
      } else if (days == 0) {
        expiry = fr ? 'Supprimé aujourd’hui' : 'Deleted today';
      } else {
        expiry = fr ? 'Supprimé dans $days jour${days > 1 ? 's' : ''}' : 'Deleted in $days day${days > 1 ? 's' : ''}';
      }
    }

    return AdminCard(
      padding: const EdgeInsets.all(14),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Expanded(
                child: Text(
                  title,
                  maxLines: 2,
                  overflow: TextOverflow.ellipsis,
                  style: AppTypography.bodyLarge.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink),
                ),
              ),
              const SizedBox(width: 8),
              Pill(label, color: color, icon: icon),
            ],
          ),
          const SizedBox(height: 6),
          Text(
            [
              if (started != null) AdminFmt.dateTime(context, started),
              if (host.isNotEmpty) host,
              if (batch.isNotEmpty) batch,
            ].join(' · '),
            style: AppTypography.caption.copyWith(color: AppColors.textMuted),
          ),
          if (length.isNotEmpty || size.isNotEmpty) ...[
            const SizedBox(height: 2),
            Text(
              [
                if (length.isNotEmpty) '${fr ? 'Durée' : 'Length'} $length',
                if (size.isNotEmpty) size,
              ].join(' · '),
              style: AppTypography.caption.copyWith(color: AppColors.text, fontWeight: FontWeight.w600),
            ),
          ],
          if (expiry != null) ...[
            const SizedBox(height: 2),
            Text(
              expiry,
              style: AppTypography.caption.copyWith(color: expirySoon ? AppColors.warn : AppColors.textMuted, fontWeight: expirySoon ? FontWeight.w700 : FontWeight.w500),
            ),
          ],
          if (st == 'recording' || st == 'finalizing') ...[
            const SizedBox(height: 6),
            Text(
              st == 'recording'
                  ? (fr ? 'La réunion est encore enregistrée.' : 'The meeting is still being recorded.')
                  : (fr ? 'La vidéo est en préparation ; cette page se met à jour toute seule.' : 'The video is being prepared; this page updates by itself.'),
              style: AppTypography.caption.copyWith(color: AppColors.textMuted),
            ),
          ],
          if (failed) ...[
            const SizedBox(height: 6),
            Text(
              J.s(r['error_message']).isEmpty
                  ? (fr ? 'L’enregistrement n’a pas abouti.' : 'The recording did not complete.')
                  : J.s(r['error_message']),
              style: AppTypography.caption.copyWith(color: AppColors.bad),
            ),
          ],
          const SizedBox(height: 12),
          Row(
            children: [
              if (ready)
                Expanded(
                  child: AdminButton(
                    fr ? 'Télécharger la vidéo' : 'Download the video',
                    icon: Icons.download_outlined,
                    busy: busy,
                    onPressed: () => _download(r),
                  ),
                )
              else
                const Spacer(),
              const SizedBox(width: 4),
              if (st != 'recording')
                IconButton(
                  icon: const Icon(Icons.delete_outline, color: AppColors.bad),
                  tooltip: fr ? 'Supprimer' : 'Delete',
                  onPressed: () => _delete(r),
                ),
            ],
          ),
          if (ready)
            Padding(
              padding: const EdgeInsets.only(top: 6),
              child: Text(
                fr
                    ? 'Le navigateur du téléphone télécharge le fichier ; ouvrez-le ensuite pour le regarder.'
                    : 'The phone’s browser downloads the file; open it afterwards to watch it.',
                style: AppTypography.caption.copyWith(color: AppColors.textMuted),
              ),
            ),
        ],
      ),
    );
  }
}
