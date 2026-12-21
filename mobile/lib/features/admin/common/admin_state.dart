import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../core/api/api_client.dart';
import 'admin_kit.dart';

/// New demo requests waiting to be contacted: the number beside "Demo
/// requests" in the admin menu. Refreshed by the admin screens that load
/// the requests, and when the admin space opens.
final newDemoRequestsProvider = StateProvider<int>((ref) => 0);

/// Asks the server for the current count (the statistics come with any page).
Future<void> refreshDemoBadge(WidgetRef ref) async {
  try {
    final res = await ref.read(apiClientProvider).get('/demo-requests', queryParameters: {'limit': 1});
    final stats = J.map(J.map(res.data)['statistics']);
    ref.read(newDemoRequestsProvider.notifier).state = J.i(stats['new_requests']);
  } catch (_) {
    // The badge is a convenience: it keeps its last value when offline.
  }
}

/// Registrations to marketing campaigns that nobody has answered yet: the
/// number beside "Marketing" in the admin menu.
final newPromoRegistrationsProvider = StateProvider<int>((ref) => 0);

/// Asks the server for that count. Silent before marketing is installed.
Future<void> refreshMarketingBadge(WidgetRef ref) async {
  try {
    final res = await ref.read(apiClientProvider).get('/admin/promotions/alerts');
    ref.read(newPromoRegistrationsProvider.notifier).state = J.i(J.map(res.data)['waiting']);
  } catch (_) {
    // A convenience only: keeps its last value.
  }
}

/// Open Premium / Online course requests waiting for an administrator's review.
final openOnlineRequestsProvider = StateProvider<int>((ref) => 0);

/// Refreshes the open Online courses request count for the AdminShell badge.
Future<void> refreshOnlineRequestsBadge(WidgetRef ref) async {
  try {
    final res = await ref.read(apiClientProvider).get('/admin/learners', queryParameters: {'limit': 1});
    final stats = J.map(J.map(res.data)['stats']);
    ref.read(openOnlineRequestsProvider.notifier).state = J.i(stats['open_requests']);
  } catch (_) {
    // Keeps its last value when offline or before migration runs.
  }
}

/// Support tickets with a message from a learner that no administrator has
/// read yet: the number beside "Support" in the admin menu.
final supportUnreadProvider = StateProvider<int>((ref) => 0);

/// Feedback entries nobody has read yet: the number beside "Feedback".
final feedbackWaitingProvider = StateProvider<int>((ref) => 0);

/// Asks the server for both counts. Each stays silent before its part of the
/// platform is installed (the server then answers `ready: false`).
Future<void> refreshHelpBadges(WidgetRef ref) async {
  final api = ref.read(apiClientProvider);
  try {
    final res = await api.get('/admin/learn-support/alerts');
    ref.read(supportUnreadProvider.notifier).state = J.i(J.map(res.data)['unread']);
  } catch (_) {
    // A convenience only: keeps its last value.
  }
  try {
    final res = await api.get('/admin/learn-feedback/alerts');
    ref.read(feedbackWaitingProvider.notifier).state = J.i(J.map(res.data)['waiting']);
  } catch (_) {
    // A convenience only: keeps its last value.
  }
}

/// Meetings asked for by learners that no administrator has answered yet: the
/// number beside "Live meetings" in the admin menu.
final meetingRequestsPendingProvider = StateProvider<int>((ref) => 0);

/// Counts up each time the server says a meeting request changed: the
/// requests list, when it is open, listens and reloads.
final meetingRequestsPulseProvider = StateProvider<int>((ref) => 0);

/// Asks the server for that count. Silent before meeting requests are
/// installed (the server then answers 0).
Future<void> refreshMeetingRequestsBadge(WidgetRef ref) async {
  try {
    final res = await ref.read(apiClientProvider).get('/meetings/requests/summary');
    ref.read(meetingRequestsPendingProvider.notifier).state = J.i(J.map(res.data)['pending']);
  } catch (_) {
    // A convenience only: keeps its last value.
  }
}

/// Counts up each time the server says a support ticket changed: the Support
/// screen, when it is open, listens and reloads.
final supportPulseProvider = StateProvider<int>((ref) => 0);

/// The same for the feedback inbox.
final feedbackPulseProvider = StateProvider<int>((ref) => 0);
