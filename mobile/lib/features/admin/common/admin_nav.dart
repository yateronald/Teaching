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
  static const batches = 7;
  static const demoRequests = 8;
  static const meetings = 9;
  static const calendar = 10;
  static const marketing = 11;
  static const emails = 12;
  static const timetable = 13;
  static const attendance = 14;
  static const resources = 15;
  static const examPrep = 16;
  static const monitoring = 17;
  static const aiEngine = 18;
  static const settings = 19;
  static const profile = 20;
}

/// Something another screen asked to open once its tab is shown, e.g. the
/// dashboard's "New batch" opens the batch editor on the Batches screen.
enum AdminIntent { newUser, newBatch, meetingRequests }

final adminIntentProvider = StateProvider<AdminIntent?>((ref) => null);
