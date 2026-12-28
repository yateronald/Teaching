import 'package:flutter_riverpod/flutter_riverpod.dart';

/// Position of each screen in the admin menu (see AdminShell).
class AdminTab {
  AdminTab._();
  static const dashboard = 0;
  static const users = 1;
  static const companies = 2;
  static const onlineCourses = 3;
  static const support = 4;
  static const feedback = 5;
  static const specialOffers = 6;
  static const onlineConfig = 7;
  static const batches = 8;
  static const demoRequests = 9;
  static const meetings = 10;
  static const calendar = 11;
  static const marketing = 12;
  static const emails = 13;
  static const timetable = 14;
  static const attendance = 15;
  static const resources = 16;
  static const examPrep = 17;
  static const monitoring = 18;
  static const aiEngine = 19;
  static const settings = 20;
  static const profile = 21;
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
