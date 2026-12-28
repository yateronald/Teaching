import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../common/admin_nav.dart';
import 'online_config_panel.dart';

/// "Configuration" under Online courses in the menu, as on the website: how
/// the academy works (free or plans, the store, the learning emails), and the
/// way to the other settings, which live in tabs of the Online courses screen.
class OnlineConfigScreen extends ConsumerWidget {
  final void Function(int index) onNavigate;
  const OnlineConfigScreen({super.key, required this.onNavigate});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    return OnlineConfigPanel(
      asPage: true,
      info: null,
      onChanged: (_) => ref.read(learnModePulseProvider.notifier).state++,
      onOpenTab: (tab) {
        ref.read(onlineTabRequestProvider.notifier).state = tab;
        onNavigate(AdminTab.onlineCourses);
      },
    );
  }
}
