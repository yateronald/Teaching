import 'package:flutter_riverpod/flutter_riverpod.dart';

/// Position of each screen in the admin menu (see AdminShell).
class AdminTab {
  AdminTab._();
  static const dashboard = 0;
  static const users = 1;
  static const companies = 2;
  static const onlineCourses = 3;
  static const onlineBooks = 4;
  static const support = 5;
  static const feedback = 6;
  static const specialOffers = 7;
  static const onlineConfig = 8;
  static const batches = 9;
  static const demoRequests = 10;
  static const meetings = 11;
  static const calendar = 12;
  static const marketing = 13;
  static const emails = 14;
  static const timetable = 15;
  static const attendance = 16;
  static const resources = 17;
  static const examPrep = 18;
  static const monitoring = 19;
  static const aiEngine = 20;
  static const settings = 21;
  static const profile = 22;
}

/// Something another screen asked to open once its tab is shown, e.g. the
/// dashboard's "New batch" opens the batch editor on the Batches screen.
enum AdminIntent { newUser, newBatch, meetingRequests }

final adminIntentProvider = StateProvider<AdminIntent?>((ref) => null);

/// A tab of the Online courses screen (`payments`, `certificates`, `points`)
/// that the Configuration screen asked to open; taken by that screen as it shows.
final onlineTabRequestProvider = StateProvider<String?>((ref) => null);

/// Moves each time the Configuration screen changes how the academy works
/// (free or plans, store open or closed): the Online courses screen reads it again.
final learnModePulseProvider = StateProvider<int>((ref) => 0);
