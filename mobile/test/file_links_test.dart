import 'package:dio/dio.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:mobile/core/api/api_client.dart';
import 'package:mobile/core/api/file_links.dart';

/// Answers POST /file-links like the server, and records what is asked.
class _FakeLinksApi extends ApiClient {
  _FakeLinksApi(this.answer) : super(customBaseUrl: 'http://test.invalid/api/');

  final dynamic answer;
  String? path;
  dynamic sent;

  @override
  Future<Response<T>> post<T>(String path, {dynamic data, Map<String, dynamic>? queryParameters, Options? options, ProgressCallback? onSendProgress}) async {
    this.path = path;
    sent = data;
    return Response<T>(requestOptions: RequestOptions(path: path), statusCode: 200, data: answer as T);
  }
}

void main() {
  test('file links are asked for in one request and put on the app\'s own API address', () async {
    final api = _FakeLinksApi({
      'links': [
        {'url': '/resources/12/preview?ft=abc', 'expires_in': 900},
        null,
        {'url': 'https://elsewhere.example/steal?ft=abc'},
      ],
    });
    final links = await api.fileLinks(['/resources/12/preview', '/users/1', 'https://elsewhere.example/x']);

    expect(api.path, '/file-links');
    expect(api.sent, {
      'paths': ['/resources/12/preview', '/users/1', 'https://elsewhere.example/x'],
    });
    expect(links, ['http://test.invalid/api/resources/12/preview?ft=abc', null, null]);
    // The session token is never part of a file address.
    expect(links.whereType<String>().any((l) => l.contains('token=')), isFalse);
  });

  test('one file link: the link, or an error when the server makes none', () async {
    expect(
      await _FakeLinksApi({
        'links': [
          {'url': '/tcf/co/questions/4/audio?ft=t'},
        ],
      }).fileLink('/tcf/co/questions/4/audio'),
      'http://test.invalid/api/tcf/co/questions/4/audio?ft=t',
    );
    await expectLater(
      _FakeLinksApi({'links': [null]}).fileLink('/users/1'),
      throwsA(isA<ApiException>()),
    );
    await expectLater(
      _FakeLinksApi({'ok': true}).fileLink('/resources/1/download'),
      throwsA(isA<ApiException>()),
    );
  });
}
