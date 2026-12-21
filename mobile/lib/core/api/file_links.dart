import 'api_client.dart';

/// Short-lived links to protected files.
///
/// A file the phone opens by its address (in the browser, an audio player, a
/// picture) cannot send the Authorization header. Its address used to carry the
/// session token itself (`?token=`), valid for six months and left behind in the
/// browser's history and in server logs. It now carries a file link made by the
/// server (`POST /file-links`): one file, reading only, a few minutes, and ended
/// with the sign-in.
extension FileLinks on ApiClient {
  /// Links for these addresses (API paths such as `/resources/12/preview`, or
  /// whole URLs), in the same order; null where the server makes none.
  Future<List<String?>> fileLinks(List<String> paths) async {
    if (paths.isEmpty) return const [];
    final res = await post('/file-links', data: {'paths': paths});
    final data = res.data;
    final links = data is Map && data['links'] is List ? data['links'] as List : const [];
    final base = dio.options.baseUrl.replaceAll(RegExp(r'/+$'), '');
    return [
      for (var i = 0; i < paths.length; i++) _linkIn(base, i < links.length ? links[i] : null),
    ];
  }

  /// A link for one address. Throws when the server makes none.
  Future<String> fileLink(String path) async {
    final links = await fileLinks([path]);
    final link = links.isEmpty ? null : links.first;
    if (link == null) throw ApiException(message: 'This file cannot be opened.');
    return link;
  }
}

/// The server answers with a path under the API; the address is always the app's own API.
String? _linkIn(String base, dynamic entry) {
  final url = entry is Map ? entry['url'] : null;
  return url is String && url.startsWith('/') ? '$base$url' : null;
}
