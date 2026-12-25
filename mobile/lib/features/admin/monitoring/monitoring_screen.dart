import 'dart:async';
import 'dart:math' as math;
import 'package:dio/dio.dart';
import 'package:fl_chart/fl_chart.dart';
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:intl/intl.dart';
import 'package:url_launcher/url_launcher.dart';
import '../../../core/api/api_client.dart';
import '../../../core/api/api_endpoints.dart';
import '../../../core/auth/auth_notifier.dart';
import '../../../core/constants/app_colors.dart';
import '../../../core/constants/app_typography.dart';
import '../../../core/localization/translations.dart';
import '../common/admin_export.dart';
import '../common/admin_kit.dart';
import 'world_map.dart';

part 'monitoring_live.dart';
part 'monitoring_performance.dart';

/// Who visits the public website, from where, and how fast it is for them,
/// next to the health of the platform. Aggregates only: no visitor is stored.
class MonitoringScreen extends ConsumerStatefulWidget {
  const MonitoringScreen({super.key});

  @override
  ConsumerState<MonitoringScreen> createState() => _MonitoringScreenState();
}

class _MonitoringScreenState extends ConsumerState<MonitoringScreen> with WidgetsBindingObserver {
  /// How often the live section asks again, as on the website.
  static const _liveEvery = Duration(seconds: 5);

  String _tab = 'overview';
  String _range = '7d';
  final Map<String, Map<String, dynamic>> _data = {};
  final Map<String, DateTime> _refreshed = {};
  bool _loading = true;
  bool _denied = false;
  String? _error;
  bool _exporting = false;

  // The live section refreshes on its own while the app is in front, unless it is paused.
  bool _auto = true;
  bool _late = false;
  bool _inFront = true;
  bool _busy = false;
  Timer? _timer;
  // Only the latest request may fill the screen: an older answer arriving
  // late (another period, another tab) is dropped.
  int _latest = 0;

  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addObserver(this);
    _load();
  }

  @override
  void dispose() {
    WidgetsBinding.instance.removeObserver(this);
    _timer?.cancel();
    super.dispose();
  }

  /// Nothing is asked while the app is in the background; it catches up when it comes back.
  @override
  void didChangeAppLifecycleState(AppLifecycleState state) {
    final front = state == AppLifecycleState.resumed;
    if (front == _inFront) return;
    _inFront = front;
    _schedule();
    if (front && _tab == 'live' && _auto && !_denied) _load(silent: true);
  }

  void _schedule() {
    _timer?.cancel();
    _timer = null;
    if (!mounted || _tab != 'live' || !_auto || !_inFront || _denied) return;
    _timer = Timer.periodic(_liveEvery, (_) => _load(silent: true));
  }

  /// The zone the server cuts days and hours in: the one of the admin's
  /// profile, or the phone's offset when the profile has none.
  String get _zone {
    final profile = ref.read(authNotifierProvider).user?.timezone?.trim() ?? '';
    if (profile.contains('/') || profile == 'UTC') return profile;
    final offset = DateTime.now().timeZoneOffset;
    if (offset.inMinutes % 60 != 0) return 'UTC';
    final h = offset.inHours;
    // POSIX names are inverted: UTC+2 is "Etc/GMT-2".
    return h == 0 ? 'UTC' : 'Etc/GMT${h > 0 ? '-' : '+'}${h.abs()}';
  }

  String get _path {
    final tz = 'tz=${Uri.encodeQueryComponent(_zone)}';
    return switch (_tab) {
      'overview' => '/monitoring/overview?range=$_range&$tz',
      'geo' => '/monitoring/geo?range=$_range',
      'performance' => '/monitoring/performance?range=$_range&$tz',
      'learning' => '/monitoring/learning?range=$_range&$tz',
      _ => '/monitoring/live?$tz',
    };
  }

  Future<void> _load({bool silent = false}) async {
    // A refresh made on its own never starts while another request is on its way.
    if (silent && _busy) return;
    final tab = _tab;
    final live = tab == 'live';
    if (!silent) {
      setState(() {
        _loading = true;
        _error = null;
      });
    }
    _busy = true;
    final mine = ++_latest;
    try {
      final res = await ref.read(apiClientProvider).get(_path, options: live ? Options(receiveTimeout: const Duration(seconds: 12)) : null);
      if (!mounted || mine != _latest) return;
      setState(() {
        _data[tab] = J.map(res.data);
        _refreshed[tab] = DateTime.now();
        _loading = false;
        _error = null;
        _denied = false;
        if (live) _late = false;
      });
    } catch (e) {
      if (!mounted || mine != _latest) return;
      final shown = _data[tab];
      setState(() {
        _loading = false;
        if (e is ApiException && e.statusCode == 403) {
          _denied = true;
        } else if (live && shown != null && shown['ready'] != false) {
          // The last figures stay on screen, and the bar says they are late.
          _late = true;
        } else if (!silent || shown == null) {
          _error = apiErrorText(context, e);
        }
      });
    } finally {
      if (mine == _latest) _busy = false;
    }
    if (mounted && mine == _latest) _schedule();
  }

  void _switch(String tab) {
    if (tab == _tab) return;
    setState(() {
      _tab = tab;
      _late = false;
    });
    _load();
  }

  /// The daily summary of the period, as the website downloads it.
  Future<void> _export() async {
    final fr = context.isFrench;
    setState(() => _exporting = true);
    try {
      final res = await ref.read(apiClientProvider).get(
            '/monitoring/export',
            queryParameters: {'range': _range, 'tz': _zone},
            options: Options(responseType: ResponseType.plain),
          );
      if (!mounted) return;
      final rows = <List<Object?>>[
        for (final line in '${res.data ?? ''}'.split('\n'))
          if (line.trim().isNotEmpty) [for (final cell in line.trim().split(',')) num.tryParse(cell) ?? cell],
      ];
      await saveAdminCsv(
        context,
        fileName: 'website-monitoring-$_range-${adminFileDay()}.csv',
        rows: rows,
        emptyMessage: fr ? 'Aucune journée à exporter sur cette période.' : 'There is no day to export for this period.',
      );
    } catch (_) {
      if (mounted) adminToast(context, fr ? 'L’export n’a pas pu être préparé.' : 'The export could not be prepared.', error: true);
    } finally {
      if (mounted) setState(() => _exporting = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    if (_denied) {
      return Center(
        child: SingleChildScrollView(
          padding: const EdgeInsets.all(20),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: [
              AdminEmpty(
                icon: Icons.lock_outline,
                title: fr ? 'Le suivi du site ne vous est pas ouvert' : 'Website monitoring is not open to you',
                message: fr
                    ? 'Le suivi du site web ne fait pas partie de vos accès. Un autre administrateur peut l’activer pour votre compte : Utilisateurs, modifier le compte, puis activer « Suivi du site web ».'
                    : 'Website monitoring is not part of your access. Another administrator can turn it on for your account: Users, edit the account, then switch on “Website monitoring”.',
              ),
              const SizedBox(height: 12),
              AdminButton(fr ? 'Réessayer' : 'Try again', icon: Icons.refresh, primary: false, onPressed: _load),
            ],
          ),
        ),
      );
    }
    final d = _data[_tab];
    final live = _tab == 'live';
    final stamp = live ? (d == null || d['ready'] == false ? null : J.date(d['as_of'])) : _refreshed[_tab];
    final retention = J.i(_data['performance']?['retention_days']);
    return AdminPage(
      onRefresh: _load,
      toolbar: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          // Five sections: a row that scrolls on a small phone.
          _Tabs(
            selected: _tab,
            onSelected: _switch,
            tabs: [
              ('overview', Icons.area_chart_outlined, fr ? 'Audience' : 'Audience'),
              ('geo', Icons.public, fr ? 'Pays' : 'Countries'),
              ('learning', Icons.menu_book_outlined, fr ? 'Cours gratuits' : 'Free courses'),
              ('performance', Icons.bolt, fr ? 'Vitesse' : 'Speed'),
              ('live', Icons.sensors, fr ? 'Direct' : 'Live'),
            ],
          ),
          const SizedBox(height: 8),
          if (live)
            _LiveBar(
              state: _late ? 'late' : (_auto ? 'on' : 'paused'),
              seconds: _liveEvery.inSeconds,
              stamp: stamp,
              auto: _auto,
              onAuto: (v) {
                setState(() => _auto = v);
                _schedule();
                if (v) _load(silent: true);
              },
            )
          else
            Row(
              children: [
                Expanded(
                  child: AdminFilterChips<String>(
                    options: [
                      FilterOption('24h', fr ? '24 h' : '24h'),
                      FilterOption('7d', fr ? '7 jours' : '7 days'),
                      FilterOption('30d', fr ? '30 jours' : '30 days'),
                      FilterOption('90d', fr ? '90 jours' : '90 days'),
                    ],
                    selected: _range,
                    onSelected: (v) {
                      setState(() => _range = v);
                      _load();
                    },
                  ),
                ),
                const SizedBox(width: 4),
                IconButton(
                  key: const Key('monitoring-export'),
                  tooltip: fr ? 'Télécharger le résumé par jour (CSV)' : 'Download the daily summary (CSV)',
                  constraints: const BoxConstraints(minWidth: 44, minHeight: 44),
                  onPressed: _exporting ? null : _export,
                  icon: _exporting
                      ? const SizedBox(width: 18, height: 18, child: CircularProgressIndicator(strokeWidth: 2))
                      : const Icon(Icons.file_download_outlined, color: AppColors.adminAccent),
                ),
              ],
            ),
        ],
      ),
      children: [
        if (_loading && d == null)
          const AdminLoading()
        else if (_error != null && d == null)
          AdminError(message: _error!, onRetry: _load)
        else if (d != null && d['ready'] == false)
          const _NotSetUp()
        else if (d != null) ...[
          // A failed refresh keeps the last figures, and says so.
          if (_error != null)
            Padding(
              padding: const EdgeInsets.only(bottom: 10),
              child: Row(
                children: [
                  const Icon(Icons.cloud_off, size: 16, color: AppColors.warn),
                  const SizedBox(width: 6),
                  Expanded(
                    child: Text(
                      fr ? 'Actualisation impossible : $_error' : 'Could not refresh: $_error',
                      style: AppTypography.caption.copyWith(color: AppColors.warn),
                    ),
                  ),
                ],
              ),
            ),
          if (_tab == 'overview') _Overview(d: d),
          if (_tab == 'geo') _Geo(d: d),
          if (_tab == 'performance') _Performance(d: d),
          if (live) _Live(d: d, current: _auto && !_late),
          if (_tab == 'learning') _Learning(d: d),
          Padding(
            padding: const EdgeInsets.only(top: 16),
            child: Text(
              [
                if (!live && stamp != null) fr ? 'Mis à jour à ${DateFormat('HH:mm:ss').format(stamp)}' : 'Updated ${DateFormat('HH:mm:ss').format(stamp)}',
                fr
                    ? 'Les visites sont conservées ${retention > 0 ? retention : 180} jours, puis supprimées. Les visiteurs sont estimés avec un identifiant qui change chaque jour.'
                    : 'Visits are kept for ${retention > 0 ? retention : 180} days, then deleted. Visitors are estimated with an identifier that changes every day.',
              ].join(' · '),
              style: AppTypography.caption.copyWith(color: AppColors.textSubtle, height: 1.4),
            ),
          ),
        ],
      ],
    );
  }
}

/// The tables of the monitoring are missing on the server: what to run.
class _NotSetUp extends StatelessWidget {
  const _NotSetUp();

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    return AdminCard(
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          AdminEmpty(
            icon: Icons.build_circle_outlined,
            title: fr ? 'Pas encore installé' : 'Not set up yet',
            message: fr
                ? 'Les tables du suivi n’existent pas encore. Lancez la migration du suivi du site sur le serveur : les visites apparaîtront ici en moins d’une minute.'
                : 'The monitoring tables are missing. Run the website-monitoring migration on the server, and visits will start appearing here within a minute.',
          ),
          const SizedBox(height: 10),
          const _Command('node backend/database/run-site-monitoring-migration.js'),
        ],
      ),
    );
  }
}

/// A command to run on the server, as text that can be selected and copied.
class _Command extends StatelessWidget {
  final String text;
  const _Command(this.text);

  @override
  Widget build(BuildContext context) => Container(
        padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
        decoration: BoxDecoration(color: AppColors.surfaceSoft, borderRadius: BorderRadius.circular(8), border: Border.all(color: AppColors.border)),
        child: SelectableText(text, style: AppTypography.caption.copyWith(fontFamily: 'monospace', color: AppColors.ink, height: 1.4)),
      );
}

/// Under the sections when « Live » is open: whether the figures refresh on
/// their own, when they were last read, and the switch that pauses them.
class _LiveBar extends StatelessWidget {
  /// `on` (refreshing), `paused`, or `late` (the last refresh failed).
  final String state;
  final int seconds;
  final DateTime? stamp;
  final bool auto;
  final ValueChanged<bool> onAuto;
  const _LiveBar({required this.state, required this.seconds, required this.stamp, required this.auto, required this.onAuto});

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final color = state == 'late' ? AppColors.warn : (state == 'on' ? AppColors.good : AppColors.textSubtle);
    final label = switch (state) {
      'late' => fr ? 'Actualisation en retard' : 'Refresh delayed',
      'on' => fr ? 'En direct · toutes les $seconds s' : 'Live · every ${seconds}s',
      _ => fr ? 'En pause' : 'Paused',
    };
    final what = fr ? 'Actualisation auto' : 'Auto-refresh';
    // On a narrow phone the state on the left says it all: the name of the switch is only read aloud.
    return LayoutBuilder(
      builder: (context, box) => Row(
        children: [
          Container(width: 9, height: 9, decoration: BoxDecoration(color: color, shape: BoxShape.circle)),
          const SizedBox(width: 8),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(label, key: const Key('monitoring-live-state'), style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink)),
                if (stamp != null)
                  Text(
                    fr ? 'Mis à jour à ${DateFormat('HH:mm:ss').format(stamp!)}' : 'Updated ${DateFormat('HH:mm:ss').format(stamp!)}',
                    style: AppTypography.caption.copyWith(color: AppColors.textMuted),
                  ),
              ],
            ),
          ),
          const SizedBox(width: 8),
          if (box.maxWidth >= 340) ...[
            Text(what, style: AppTypography.caption.copyWith(color: AppColors.text)),
            const SizedBox(width: 4),
          ],
          Semantics(
            label: what,
            child: Switch.adaptive(
              key: const Key('monitoring-live-auto'),
              value: auto,
              activeTrackColor: AppColors.adminAccent,
              onChanged: onAuto,
            ),
          ),
        ],
      ),
    );
  }
}

// ── Shared bits ────────────────────────────────────────────────────────────

/// The sections of the space, as chips that scroll sideways when they do not fit.
class _Tabs extends StatelessWidget {
  final String selected;
  final ValueChanged<String> onSelected;
  final List<(String, IconData, String)> tabs;
  const _Tabs({required this.selected, required this.onSelected, required this.tabs});

  @override
  Widget build(BuildContext context) {
    return SingleChildScrollView(
      scrollDirection: Axis.horizontal,
      child: Row(
        children: [
          for (final (key, icon, label) in tabs)
            Padding(
              padding: const EdgeInsets.only(right: 6),
              child: ChoiceChip(
                key: Key('monitoring-tab-$key'),
                avatar: Icon(icon, size: 17, color: key == selected ? AppColors.pureWhite : AppColors.adminAccent),
                label: Text(label),
                selected: key == selected,
                showCheckmark: false,
                selectedColor: AppColors.adminAccent,
                backgroundColor: AppColors.pureWhite,
                side: BorderSide(color: key == selected ? AppColors.adminAccent : AppColors.border),
                labelStyle: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700, color: key == selected ? AppColors.pureWhite : AppColors.text),
                onSelected: (_) => onSelected(key),
              ),
            ),
        ],
      ),
    );
  }
}

String _flag(String? code) {
  if (code == null || code.length != 2 || code == '??') return '🌐';
  final up = code.toUpperCase();
  final a = up.codeUnitAt(0), b = up.codeUnitAt(1);
  if (a < 65 || a > 90 || b < 65 || b > 90) return '🌐';
  return String.fromCharCodes([0x1F1E6 + a - 65, 0x1F1E6 + b - 65]);
}

/// The countries by code, in both languages (the map file only carries shortened English names).
const _countries = {
  'CA': ('Canada', 'Canada'), 'FR': ('France', 'France'), 'US': ('États-Unis', 'United States'), 'GB': ('Royaume-Uni', 'United Kingdom'),
  'BE': ('Belgique', 'Belgium'), 'CH': ('Suisse', 'Switzerland'), 'IN': ('Inde', 'India'), 'PK': ('Pakistan', 'Pakistan'),
  'BD': ('Bangladesh', 'Bangladesh'), 'NP': ('Népal', 'Nepal'), 'LK': ('Sri Lanka', 'Sri Lanka'), 'PH': ('Philippines', 'Philippines'),
  'CN': ('Chine', 'China'), 'JP': ('Japon', 'Japan'), 'KR': ('Corée du Sud', 'South Korea'), 'VN': ('Viêt Nam', 'Vietnam'),
  'AE': ('Émirats arabes unis', 'United Arab Emirates'), 'SA': ('Arabie saoudite', 'Saudi Arabia'), 'QA': ('Qatar', 'Qatar'),
  'MA': ('Maroc', 'Morocco'), 'DZ': ('Algérie', 'Algeria'), 'TN': ('Tunisie', 'Tunisia'), 'EG': ('Égypte', 'Egypt'),
  'SN': ('Sénégal', 'Senegal'), 'CI': ("Côte d'Ivoire", "Côte d'Ivoire"), 'CM': ('Cameroun', 'Cameroon'), 'NG': ('Nigéria', 'Nigeria'),
  'GH': ('Ghana', 'Ghana'), 'KE': ('Kenya', 'Kenya'), 'CD': ('RD Congo', 'DR Congo'), 'CG': ('Congo', 'Congo'), 'BJ': ('Bénin', 'Benin'),
  'TG': ('Togo', 'Togo'), 'BF': ('Burkina Faso', 'Burkina Faso'), 'ML': ('Mali', 'Mali'), 'GN': ('Guinée', 'Guinea'),
  'ZA': ('Afrique du Sud', 'South Africa'), 'MU': ('Maurice', 'Mauritius'), 'MG': ('Madagascar', 'Madagascar'),
  'DE': ('Allemagne', 'Germany'), 'ES': ('Espagne', 'Spain'), 'IT': ('Italie', 'Italy'), 'PT': ('Portugal', 'Portugal'),
  'NL': ('Pays-Bas', 'Netherlands'), 'IE': ('Irlande', 'Ireland'), 'PL': ('Pologne', 'Poland'), 'RO': ('Roumanie', 'Romania'),
  'UA': ('Ukraine', 'Ukraine'), 'RU': ('Russie', 'Russia'), 'TR': ('Turquie', 'Turkey'), 'IR': ('Iran', 'Iran'), 'LB': ('Liban', 'Lebanon'),
  'BR': ('Brésil', 'Brazil'), 'MX': ('Mexique', 'Mexico'), 'CO': ('Colombie', 'Colombia'), 'AR': ('Argentine', 'Argentina'),
  'HT': ('Haïti', 'Haiti'), 'AU': ('Australie', 'Australia'), 'NZ': ('Nouvelle-Zélande', 'New Zealand'), 'SG': ('Singapour', 'Singapore'),
  'MY': ('Malaisie', 'Malaysia'), 'ID': ('Indonésie', 'Indonesia'), 'TH': ('Thaïlande', 'Thailand'), 'LU': ('Luxembourg', 'Luxembourg'),
  // The rest of the world, so that no section falls back to a bare code.
  'AT': ('Autriche', 'Austria'), 'AL': ('Albanie', 'Albania'), 'AD': ('Andorre', 'Andorra'), 'BY': ('Biélorussie', 'Belarus'),
  'BA': ('Bosnie-Herzégovine', 'Bosnia and Herzegovina'), 'BG': ('Bulgarie', 'Bulgaria'), 'HR': ('Croatie', 'Croatia'), 'CY': ('Chypre', 'Cyprus'),
  'CZ': ('Tchéquie', 'Czechia'), 'DK': ('Danemark', 'Denmark'), 'EE': ('Estonie', 'Estonia'), 'FI': ('Finlande', 'Finland'), 'GR': ('Grèce', 'Greece'),
  'HU': ('Hongrie', 'Hungary'), 'IS': ('Islande', 'Iceland'), 'LV': ('Lettonie', 'Latvia'), 'LI': ('Liechtenstein', 'Liechtenstein'),
  'LT': ('Lituanie', 'Lithuania'), 'MT': ('Malte', 'Malta'), 'MD': ('Moldavie', 'Moldova'), 'MC': ('Monaco', 'Monaco'),
  'ME': ('Monténégro', 'Montenegro'), 'MK': ('Macédoine du Nord', 'North Macedonia'), 'NO': ('Norvège', 'Norway'), 'RS': ('Serbie', 'Serbia'),
  'SK': ('Slovaquie', 'Slovakia'), 'SI': ('Slovénie', 'Slovenia'), 'SE': ('Suède', 'Sweden'), 'SM': ('Saint-Marin', 'San Marino'),
  'VA': ('Vatican', 'Vatican City'), 'XK': ('Kosovo', 'Kosovo'), 'GI': ('Gibraltar', 'Gibraltar'), 'FO': ('Îles Féroé', 'Faroe Islands'),
  'GL': ('Groenland', 'Greenland'), 'JE': ('Jersey', 'Jersey'), 'GG': ('Guernesey', 'Guernsey'), 'IM': ('Île de Man', 'Isle of Man'),
  'AF': ('Afghanistan', 'Afghanistan'), 'AM': ('Arménie', 'Armenia'), 'AZ': ('Azerbaïdjan', 'Azerbaijan'), 'BH': ('Bahreïn', 'Bahrain'),
  'BT': ('Bhoutan', 'Bhutan'), 'BN': ('Brunei', 'Brunei'), 'KH': ('Cambodge', 'Cambodia'), 'GE': ('Géorgie', 'Georgia'),
  'HK': ('Hong Kong', 'Hong Kong'), 'MO': ('Macao', 'Macao'), 'IQ': ('Irak', 'Iraq'), 'IL': ('Israël', 'Israel'), 'JO': ('Jordanie', 'Jordan'),
  'KZ': ('Kazakhstan', 'Kazakhstan'), 'KW': ('Koweït', 'Kuwait'), 'KG': ('Kirghizistan', 'Kyrgyzstan'), 'LA': ('Laos', 'Laos'),
  'MV': ('Maldives', 'Maldives'), 'MN': ('Mongolie', 'Mongolia'), 'MM': ('Myanmar', 'Myanmar'), 'KP': ('Corée du Nord', 'North Korea'),
  'OM': ('Oman', 'Oman'), 'PS': ('Palestine', 'Palestine'), 'SY': ('Syrie', 'Syria'), 'TW': ('Taïwan', 'Taiwan'), 'TJ': ('Tadjikistan', 'Tajikistan'),
  'TL': ('Timor oriental', 'Timor-Leste'), 'TM': ('Turkménistan', 'Turkmenistan'), 'UZ': ('Ouzbékistan', 'Uzbekistan'), 'YE': ('Yémen', 'Yemen'),
  'AO': ('Angola', 'Angola'), 'BW': ('Botswana', 'Botswana'), 'BI': ('Burundi', 'Burundi'), 'CV': ('Cap-Vert', 'Cabo Verde'),
  'CF': ('Centrafrique', 'Central African Republic'), 'TD': ('Tchad', 'Chad'), 'KM': ('Comores', 'Comoros'), 'DJ': ('Djibouti', 'Djibouti'),
  'GQ': ('Guinée équatoriale', 'Equatorial Guinea'), 'ER': ('Érythrée', 'Eritrea'), 'SZ': ('Eswatini', 'Eswatini'), 'ET': ('Éthiopie', 'Ethiopia'),
  'GA': ('Gabon', 'Gabon'), 'GM': ('Gambie', 'Gambia'), 'GW': ('Guinée-Bissau', 'Guinea-Bissau'), 'LS': ('Lesotho', 'Lesotho'),
  'LR': ('Libéria', 'Liberia'), 'LY': ('Libye', 'Libya'), 'MW': ('Malawi', 'Malawi'), 'MR': ('Mauritanie', 'Mauritania'),
  'MZ': ('Mozambique', 'Mozambique'), 'NA': ('Namibie', 'Namibia'), 'NE': ('Niger', 'Niger'), 'RW': ('Rwanda', 'Rwanda'),
  'ST': ('Sao Tomé-et-Principe', 'São Tomé and Príncipe'), 'SC': ('Seychelles', 'Seychelles'), 'SL': ('Sierra Leone', 'Sierra Leone'),
  'SO': ('Somalie', 'Somalia'), 'SS': ('Soudan du Sud', 'South Sudan'), 'SD': ('Soudan', 'Sudan'), 'TZ': ('Tanzanie', 'Tanzania'),
  'UG': ('Ouganda', 'Uganda'), 'EH': ('Sahara occidental', 'Western Sahara'), 'ZM': ('Zambie', 'Zambia'), 'ZW': ('Zimbabwe', 'Zimbabwe'),
  'RE': ('La Réunion', 'Réunion'), 'YT': ('Mayotte', 'Mayotte'), 'AG': ('Antigua-et-Barbuda', 'Antigua and Barbuda'), 'BS': ('Bahamas', 'Bahamas'),
  'BB': ('Barbade', 'Barbados'), 'BZ': ('Belize', 'Belize'), 'BO': ('Bolivie', 'Bolivia'), 'CL': ('Chili', 'Chile'),
  'CR': ('Costa Rica', 'Costa Rica'), 'CU': ('Cuba', 'Cuba'), 'DM': ('Dominique', 'Dominica'), 'DO': ('République dominicaine', 'Dominican Republic'),
  'EC': ('Équateur', 'Ecuador'), 'SV': ('Salvador', 'El Salvador'), 'GD': ('Grenade', 'Grenada'), 'GT': ('Guatemala', 'Guatemala'),
  'GY': ('Guyana', 'Guyana'), 'HN': ('Honduras', 'Honduras'), 'JM': ('Jamaïque', 'Jamaica'), 'NI': ('Nicaragua', 'Nicaragua'),
  'PA': ('Panama', 'Panama'), 'PY': ('Paraguay', 'Paraguay'), 'PE': ('Pérou', 'Peru'), 'KN': ('Saint-Christophe-et-Niévès', 'Saint Kitts and Nevis'),
  'LC': ('Sainte-Lucie', 'Saint Lucia'), 'VC': ('Saint-Vincent-et-les-Grenadines', 'Saint Vincent and the Grenadines'), 'SR': ('Suriname', 'Suriname'),
  'TT': ('Trinité-et-Tobago', 'Trinidad and Tobago'), 'UY': ('Uruguay', 'Uruguay'), 'VE': ('Venezuela', 'Venezuela'),
  'PR': ('Porto Rico', 'Puerto Rico'), 'GP': ('Guadeloupe', 'Guadeloupe'), 'MQ': ('Martinique', 'Martinique'), 'GF': ('Guyane', 'French Guiana'),
  'BL': ('Saint-Barthélemy', 'Saint Barthélemy'), 'MF': ('Saint-Martin', 'Saint Martin'),
  'PM': ('Saint-Pierre-et-Miquelon', 'Saint Pierre and Miquelon'), 'BM': ('Bermudes', 'Bermuda'), 'KY': ('Îles Caïmans', 'Cayman Islands'),
  'AW': ('Aruba', 'Aruba'), 'CW': ('Curaçao', 'Curaçao'), 'FK': ('Îles Malouines', 'Falkland Islands'), 'FJ': ('Fidji', 'Fiji'),
  'KI': ('Kiribati', 'Kiribati'), 'MH': ('Îles Marshall', 'Marshall Islands'), 'FM': ('Micronésie', 'Micronesia'), 'NR': ('Nauru', 'Nauru'),
  'PW': ('Palaos', 'Palau'), 'PG': ('Papouasie-Nouvelle-Guinée', 'Papua New Guinea'), 'WS': ('Samoa', 'Samoa'),
  'SB': ('Îles Salomon', 'Solomon Islands'), 'TO': ('Tonga', 'Tonga'), 'TV': ('Tuvalu', 'Tuvalu'), 'VU': ('Vanuatu', 'Vanuatu'),
  'NC': ('Nouvelle-Calédonie', 'New Caledonia'), 'PF': ('Polynésie française', 'French Polynesia'), 'WF': ('Wallis-et-Futuna', 'Wallis and Futuna'),
  'GU': ('Guam', 'Guam'), 'TF': ('Terres australes françaises', 'French Southern Territories'),
};

String _country(String? code, bool fr) {
  if (code == null || code.isEmpty || code == '??') return fr ? 'Inconnu' : 'Unknown';
  final up = code.toUpperCase();
  final n = _countries[up];
  if (n != null) return fr ? n.$1 : n.$2;
  // Not in the list above: the name the map carries once a map has been shown, then the code.
  for (final shape in WorldShapes.loaded?.countries ?? const <CountryShape>[]) {
    if (shape.code == up) return shape.name;
  }
  return up;
}

String _duration(num seconds) {
  final s = seconds.round();
  if (s < 60) return '$s s';
  return '${s ~/ 60} min ${(s % 60).toString().padLeft(2, '0')}';
}

String _uptime(int s) {
  final d = s ~/ 86400, h = (s % 86400) ~/ 3600, m = (s % 3600) ~/ 60;
  if (d > 0) return '${d}d $h h';
  if (h > 0) return '$h h $m min';
  return '$m min';
}

String _channelName(String c, bool fr) =>
    {
      'direct': fr ? 'Accès direct' : 'Direct',
      'search': fr ? 'Recherche' : 'Search',
      'social': fr ? 'Réseaux sociaux' : 'Social',
      'referral': fr ? 'Site référent' : 'Referral',
      'campaign': fr ? 'Campagne' : 'Campaign',
      'internal': fr ? 'Dans le site' : 'Inside the site',
    }[c] ??
    c;

String _deviceName(String d, bool fr) =>
    {
      'phone': fr ? 'Téléphone' : 'Phone',
      'tablet': fr ? 'Tablette' : 'Tablet',
      'desktop': fr ? 'Ordinateur' : 'Computer',
    }[d.toLowerCase()] ??
    (d.isEmpty ? (fr ? 'Inconnu' : 'Unknown') : d[0].toUpperCase() + d.substring(1));

/// A quiet sentence where a card has nothing to show.
class _Note extends StatelessWidget {
  final String text;
  const _Note(this.text);

  @override
  Widget build(BuildContext context) => Text(text, style: AppTypography.bodySmall.copyWith(color: AppColors.textMuted, height: 1.4));
}

String _ms(num? v) => v == null ? '—' : v >= 1000 ? '${(v / 1000).toStringAsFixed(1)} s' : '${v.round()} ms';

/// The change against the previous period of the same length: a percentage,
/// or points for a rate (a bounce rate going from 40 % to 50 % is +10 pts).
class _Delta extends StatelessWidget {
  final num? change;
  final bool lowerIsBetter;
  final bool points;
  const _Delta(this.change, {this.lowerIsBetter = false, this.points = false});

  @override
  Widget build(BuildContext context) {
    // Nothing to compare with: the period before has no figure.
    if (change == null) {
      return Text(context.isFrench ? 'pas de données antérieures' : 'no earlier data', style: AppTypography.caption.copyWith(color: AppColors.textSubtle));
    }
    if (change == 0) {
      return Text(context.isFrench ? '= stable' : '= no change', style: AppTypography.caption.copyWith(color: AppColors.textSubtle));
    }
    final up = change! > 0;
    final good = lowerIsBetter ? !up : up;
    final amount = change!.abs();
    final text = points ? '${amount % 1 == 0 ? amount.toInt() : amount} pts' : '${amount.round()}%';
    return Text('${up ? '▲' : '▼'} $text', style: AppTypography.caption.copyWith(fontWeight: FontWeight.w800, color: good ? AppColors.good : AppColors.bad));
  }
}

/// A list of names with a share bar: the shape every breakdown here uses.
class _Bars extends StatelessWidget {
  final List<(String, num)> rows;
  final String Function(num)? value;
  final Color color;

  /// What to say under each name, in the order of [rows].
  final List<String?>? subs;

  /// The whole the rows are a part of: each line then also says its share.
  final num? total;

  /// What to say when there is no row.
  final String? empty;
  const _Bars(this.rows, {this.value, this.color = AppColors.adminAccent, this.subs, this.total, this.empty});

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    if (rows.isEmpty) return _Note(empty ?? (fr ? 'Rien pour l’instant.' : 'Nothing yet.'));
    final max = rows.map((r) => r.$2).fold<num>(1, math.max);
    return Column(
      children: [
        for (var i = 0; i < rows.length; i++)
          Padding(
            padding: const EdgeInsets.symmetric(vertical: 5),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    Expanded(child: Text(rows[i].$1, style: AppTypography.caption.copyWith(fontWeight: FontWeight.w600, color: AppColors.text), maxLines: 1, overflow: TextOverflow.ellipsis)),
                    const SizedBox(width: 8),
                    Text(value?.call(rows[i].$2) ?? AdminFmt.number(context, rows[i].$2), style: AppTypography.caption.copyWith(fontWeight: FontWeight.w800)),
                    if (total != null)
                      SizedBox(
                        width: 42,
                        child: Text(_share(rows[i].$2, total!, fr), textAlign: TextAlign.right, style: AppTypography.caption.copyWith(fontSize: 11, color: AppColors.textMuted)),
                      ),
                  ],
                ),
                if (subs != null && i < subs!.length && subs![i] != null)
                  Text(subs![i]!, maxLines: 1, overflow: TextOverflow.ellipsis, style: AppTypography.caption.copyWith(fontSize: 11, color: AppColors.textMuted)),
                const SizedBox(height: 3),
                ClipRRect(
                  borderRadius: BorderRadius.circular(4),
                  child: LinearProgressIndicator(value: (rows[i].$2 / max).clamp(0, 1).toDouble(), minHeight: 5, color: color, backgroundColor: AppColors.borderSoft),
                ),
              ],
            ),
          ),
      ],
    );
  }
}

/// « Show all 24 » under a list cut short, and « Show fewer » once it is open.
class _More extends StatelessWidget {
  final bool all;
  final int total;
  final VoidCallback onTap;
  const _More({super.key, required this.all, required this.total, required this.onTap});

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    return Align(
      alignment: Alignment.centerLeft,
      child: TextButton(
        style: TextButton.styleFrom(minimumSize: const Size(0, 44), foregroundColor: AppColors.adminAccent),
        onPressed: onTap,
        child: Text(all ? (fr ? 'En afficher moins' : 'Show fewer') : (fr ? 'Afficher les $total' : 'Show all $total')),
      ),
    );
  }
}

const _languages = {
  'fr': ('Français', 'French'), 'en': ('Anglais', 'English'), 'es': ('Espagnol', 'Spanish'), 'pt': ('Portugais', 'Portuguese'),
  'de': ('Allemand', 'German'), 'it': ('Italien', 'Italian'), 'nl': ('Néerlandais', 'Dutch'), 'ar': ('Arabe', 'Arabic'),
  'hi': ('Hindi', 'Hindi'), 'pa': ('Pendjabi', 'Punjabi'), 'ur': ('Ourdou', 'Urdu'), 'bn': ('Bengali', 'Bengali'),
  'gu': ('Gujarati', 'Gujarati'), 'ta': ('Tamoul', 'Tamil'), 'te': ('Télougou', 'Telugu'), 'ml': ('Malayalam', 'Malayalam'),
  'mr': ('Marathi', 'Marathi'), 'kn': ('Kannada', 'Kannada'), 'ne': ('Népalais', 'Nepali'), 'si': ('Cingalais', 'Sinhala'),
  'fa': ('Persan', 'Persian'), 'tr': ('Turc', 'Turkish'), 'ru': ('Russe', 'Russian'), 'uk': ('Ukrainien', 'Ukrainian'),
  'pl': ('Polonais', 'Polish'), 'ro': ('Roumain', 'Romanian'), 'zh': ('Chinois', 'Chinese'), 'ja': ('Japonais', 'Japanese'),
  'ko': ('Coréen', 'Korean'), 'vi': ('Vietnamien', 'Vietnamese'), 'th': ('Thaï', 'Thai'), 'id': ('Indonésien', 'Indonesian'),
  'ms': ('Malais', 'Malay'), 'tl': ('Tagalog', 'Tagalog'), 'sw': ('Swahili', 'Swahili'), 'am': ('Amharique', 'Amharic'),
  'ha': ('Haoussa', 'Hausa'), 'yo': ('Yoruba', 'Yoruba'), 'ig': ('Igbo', 'Igbo'), 'wo': ('Wolof', 'Wolof'),
  'ht': ('Créole haïtien', 'Haitian Creole'), 'he': ('Hébreu', 'Hebrew'), 'el': ('Grec', 'Greek'), 'sv': ('Suédois', 'Swedish'),
  'da': ('Danois', 'Danish'), 'no': ('Norvégien', 'Norwegian'), 'nb': ('Norvégien', 'Norwegian'), 'fi': ('Finnois', 'Finnish'),
  'cs': ('Tchèque', 'Czech'), 'hu': ('Hongrois', 'Hungarian'), 'bg': ('Bulgare', 'Bulgarian'), 'sr': ('Serbe', 'Serbian'),
  'hr': ('Croate', 'Croatian'), 'ca': ('Catalan', 'Catalan'),
};

/// "pa" → "Punjabi": the language of a visitor's browser, by name.
String _languageName(String code, bool fr) {
  if (code.isEmpty || code == '??') return fr ? 'Inconnue' : 'Unknown';
  final n = _languages[code.toLowerCase()];
  return n == null ? code.toUpperCase() : (fr ? n.$1 : n.$2);
}

// ── Audience ───────────────────────────────────────────────────────────────

class _Overview extends StatelessWidget {
  final Map<String, dynamic> d;
  const _Overview({required this.d});

  /// How many lines a breakdown shows, as on the website.
  static const _top = 12;

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    String n(num v) => AdminFmt.number(context, v);
    final k = J.map(d['kpis']);
    final change = J.map(k['change']);
    final series = J.list(d['series']);
    final hourly = J.s(J.map(d['range'])['bucket']) == 'hour';
    final countries = J.list(d['countries']);
    final pages = J.list(d['pages']).take(_top).toList();
    final entries = J.list(d['entry_pages']);
    final channels = J.list(d['channels']);
    final referrers = J.list(d['referrers']);
    final campaigns = J.list(d['campaigns']);
    final devices = J.list(d['devices']);
    final browsers = J.list(d['browsers']);
    final systems = J.list(d['systems']);
    final languages = J.list(d['languages']);
    num sum(List<Map<String, dynamic>> rows) => rows.fold<num>(0, (t, r) => t + J.n(r['visits']));
    List<(String, num)> named(List<Map<String, dynamic>> rows, String Function(String) label) => [for (final r in rows) (label(J.s(r['name'])), J.n(r['visits']))];
    String other(String name) => name.isEmpty ? (fr ? 'Autre' : 'Other') : name;
    String channel(String c) => {
          'direct': fr ? 'Direct' : 'Direct',
          'search': fr ? 'Moteurs de recherche' : 'Search engines',
          'social': fr ? 'Réseaux sociaux' : 'Social',
          'referral': fr ? 'Sites référents' : 'Referrals',
          'campaign': fr ? 'Campagnes' : 'Campaigns',
          'internal': fr ? 'Dans le site' : 'Inside the site',
          'email': 'E-mail',
        }[c] ??
        c;
    final bouncePoints = change.containsKey('bounce_points');
    final perVisit = J.n(k['pages_per_session']);
    final untracked = J.i(k['anonymous_visits']);
    final visits = J.n(k['visits']);
    // Where people come from is counted on visits (their first page), so those shares are of visits.
    final arrivals = sum(channels);
    final muted = AppTypography.caption.copyWith(color: AppColors.textMuted);
    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        AdminGrid(
          minTileWidth: 150,
          maxColumns: 3,
          spacing: 10,
          children: [
            _Kpi(
              fr ? 'Visiteurs' : 'Visitors',
              n(J.n(k['visitors'])),
              _Delta(change['visitors'] as num?),
              sub: untracked > 0 ? (fr ? '${n(untracked)} pages vues sans suivi' : '${n(untracked)} pages untracked') : null,
            ),
            _Kpi(fr ? 'Pages vues' : 'Page views', n(visits), _Delta(change['visits'] as num?)),
            _Kpi(
              fr ? 'Visites' : 'Visits',
              n(J.n(k['sessions'])),
              _Delta(change['sessions'] as num?),
              sub: perVisit > 0 ? (fr ? '$perVisit pages par visite' : '$perVisit pages per visit') : null,
            ),
            _Kpi(
              fr ? 'Taux de rebond' : 'Bounce rate',
              fr ? '${J.n(k['bounce_rate']).round()} %' : '${J.n(k['bounce_rate']).round()}%',
              bouncePoints ? _Delta(change['bounce_points'] as num?, lowerIsBetter: true, points: true) : _Delta(change['bounce_rate'] as num?, lowerIsBetter: true),
            ),
            _Kpi(fr ? 'Temps par page' : 'Time on page', _duration(J.n(k['avg_seconds'])), _Delta(change['avg_seconds'] as num?)),
            _Kpi(
              fr ? 'Visiteurs estimés' : 'Estimated visitors',
              n(J.n(k['live_visitors'])),
              Text(fr ? '5 dernières minutes' : 'Last 5 minutes', style: AppTypography.caption.copyWith(color: AppColors.textSubtle)),
            ),
          ],
        ),
        const SizedBox(height: 14),
        AdminCard(
          title: fr ? 'Trafic' : 'Traffic',
          icon: Icons.show_chart,
          // The legend wraps under itself on a narrow phone instead of pushing the title out.
          action: Flexible(
            child: Wrap(alignment: WrapAlignment.end, spacing: 10, runSpacing: 4, children: [
              _Key(AppColors.adminAccent, fr ? 'Pages vues' : 'Page views'),
              _Key(AppColors.good, fr ? 'Visiteurs' : 'Visitors'),
            ]),
          ),
          child: series.isEmpty
              ? _Note(fr ? 'Aucune visite sur cette période.' : 'No visits in this period yet.')
              : Container(
                  height: 180,
                  padding: const EdgeInsets.only(right: 14),
                  child: LineChart(
                    LineChartData(
                      minY: 0,
                      gridData: FlGridData(show: true, drawVerticalLine: false, getDrawingHorizontalLine: (_) => const FlLine(color: AppColors.borderSoft, strokeWidth: 1)),
                      borderData: FlBorderData(show: false),
                      titlesData: FlTitlesData(
                        topTitles: const AxisTitles(sideTitles: SideTitles(showTitles: false)),
                        rightTitles: const AxisTitles(sideTitles: SideTitles(showTitles: false)),
                        leftTitles: AxisTitles(
                          sideTitles: SideTitles(showTitles: true, reservedSize: 32, getTitlesWidget: (v, _) => Text('${v.round()}', style: AppTypography.caption.copyWith(fontSize: 9.5, color: AppColors.textSubtle))),
                        ),
                        bottomTitles: AxisTitles(
                          sideTitles: SideTitles(
                            showTitles: true,
                            reservedSize: 20,
                            interval: math.max(1, (series.length / 5).ceilToDouble()),
                            getTitlesWidget: (v, _) {
                              final i = v.round();
                              if (i < 0 || i >= series.length) return const SizedBox.shrink();
                              final at = J.date(series[i]['at']);
                              return Text(
                                at == null ? '' : DateFormat(hourly ? 'HH:mm' : 'd MMM', fr ? 'fr_FR' : 'en_US').format(at),
                                style: AppTypography.caption.copyWith(fontSize: 9.5, color: AppColors.textSubtle),
                              );
                            },
                          ),
                        ),
                      ),
                      lineBarsData: [
                        LineChartBarData(
                          spots: [for (var i = 0; i < series.length; i++) FlSpot(i.toDouble(), J.n(series[i]['visits']).toDouble())],
                          isCurved: true,
                          preventCurveOverShooting: true,
                          color: AppColors.adminAccent,
                          barWidth: 2.5,
                          dotData: const FlDotData(show: false),
                          belowBarData: BarAreaData(show: true, color: AppColors.adminAccent.withValues(alpha: 0.08)),
                        ),
                        LineChartBarData(
                          spots: [for (var i = 0; i < series.length; i++) FlSpot(i.toDouble(), J.n(series[i]['visitors']).toDouble())],
                          isCurved: true,
                          preventCurveOverShooting: true,
                          color: AppColors.good,
                          barWidth: 2,
                          dotData: const FlDotData(show: false),
                        ),
                      ],
                    ),
                  ),
                ),
        ),
        const SizedBox(height: 14),
        AdminGrid(
          minTileWidth: 320,
          maxColumns: 2,
          children: [
            AdminCard(
              title: fr ? 'Pays' : 'Countries',
              icon: Icons.public,
              action: countries.isEmpty ? null : Text(fr ? '${countries.length} sur la période' : '${countries.length} in this period', style: muted),
              child: _Bars(
                [for (final c in countries.take(_top)) ('${_flag(J.s(c['country']))}  ${_country(J.s(c['country']), fr)}', J.n(c['visits']))],
                subs: [
                  for (final c in countries.take(_top))
                    fr ? '${n(J.n(c['visitors']))} ${J.i(c['visitors']) <= 1 ? 'visiteur' : 'visiteurs'}' : '${n(J.n(c['visitors']))} visitor${J.i(c['visitors']) == 1 ? '' : 's'}',
                ],
                total: visits,
                color: AppColors.good,
                empty: fr ? 'Aucun pays n’a encore pu être déterminé.' : 'No country could be worked out yet.',
              ),
            ),
            AdminCard(
              title: fr ? 'Pages les plus vues' : 'Top pages',
              icon: Icons.article_outlined,
              child: _Bars(
                [for (final p in pages) (J.s(p['path']), J.n(p['visits']))],
                // Under each page, the average time it stayed on screen.
                subs: [for (final p in pages) J.n(p['avg_seconds']) > 0 ? (fr ? '${_duration(J.n(p['avg_seconds']))} par page' : '${_duration(J.n(p['avg_seconds']))} on the page') : null],
                total: visits,
              ),
            ),
            if (entries.isNotEmpty)
              AdminCard(
                title: fr ? 'Pages d’entrée' : 'Entry pages',
                icon: Icons.login,
                action: Text(fr ? 'début des visites' : 'where visits begin', style: muted),
                child: _Bars([for (final p in entries.take(_top)) (J.s(p['path']), J.n(p['visits']))], total: sum(entries), color: const Color(0xFF0D9488)),
              ),
            AdminCard(
              title: fr ? 'Comment ils arrivent' : 'How people arrive',
              icon: Icons.alt_route,
              action: Text(fr ? 'visites' : 'visits', style: muted),
              child: _Bars([for (final c in channels) (channel(J.s(c['channel'])), J.n(c['visits']))], total: arrivals, color: const Color(0xFF0891B2)),
            ),
            AdminCard(
              title: fr ? 'Sites référents' : 'Referring sites',
              icon: Icons.link,
              action: Text(fr ? 'visites' : 'visits', style: muted),
              child: _Bars(
                [for (final r in referrers) (J.s(r['host']).isEmpty ? '—' : J.s(r['host']), J.n(r['visits']))],
                total: arrivals,
                color: const Color(0xFF7C3AED),
                empty: fr ? 'Aucun site n’a encore envoyé de visiteur ici.' : 'No site has linked a visitor here yet.',
              ),
            ),
            if (campaigns.isNotEmpty)
              AdminCard(
                title: fr ? 'Campagnes' : 'Campaigns',
                icon: Icons.campaign_outlined,
                child: _Bars(
                  [
                    for (final c in campaigns)
                      (J.s(c['name']).isNotEmpty ? J.s(c['name']) : (J.s(c['source']).isNotEmpty ? J.s(c['source']) : (fr ? 'Campagne' : 'Campaign')), J.n(c['visits'])),
                  ],
                  subs: [
                    for (final c in campaigns)
                      [J.s(c['source']), J.s(c['medium'])].where((s) => s.isNotEmpty).isEmpty ? null : [J.s(c['source']), J.s(c['medium'])].where((s) => s.isNotEmpty).join(' · '),
                  ],
                  total: arrivals,
                  color: AppColors.bad,
                ),
              ),
            AdminCard(
              title: fr ? 'Appareils' : 'Devices',
              icon: Icons.devices_other,
              child: _Bars(named(devices, (name) => _deviceName(name, fr)), total: sum(devices), color: AppColors.warn),
            ),
            AdminCard(title: fr ? 'Navigateurs' : 'Browsers', icon: Icons.web, child: _Bars(named(browsers, other), total: sum(browsers), color: const Color(0xFF2563EB))),
            AdminCard(title: fr ? 'Systèmes' : 'Systems', icon: Icons.computer, child: _Bars(named(systems, other), total: sum(systems), color: const Color(0xFF0D9488))),
            AdminCard(
              title: fr ? 'Langues' : 'Languages',
              icon: Icons.translate,
              child: _Bars(named(languages, (code) => _languageName(code, fr)), total: sum(languages), color: const Color(0xFFDB2777)),
            ),
          ],
        ),
      ],
    );
  }
}

class _Key extends StatelessWidget {
  final Color color;
  final String label;
  const _Key(this.color, this.label);

  @override
  Widget build(BuildContext context) => Row(mainAxisSize: MainAxisSize.min, children: [
        Container(width: 10, height: 3, decoration: BoxDecoration(color: color, borderRadius: BorderRadius.circular(2))),
        const SizedBox(width: 4),
        Flexible(child: Text(label, maxLines: 1, overflow: TextOverflow.ellipsis, style: AppTypography.caption.copyWith(fontSize: 11, color: AppColors.textMuted))),
      ]);
}

class _Kpi extends StatelessWidget {
  final String label;
  final String value;
  final Widget delta;
  final String? sub;
  const _Kpi(this.label, this.value, this.delta, {super.key, this.sub});

  @override
  Widget build(BuildContext context) => Container(
        padding: const EdgeInsets.all(14),
        decoration: BoxDecoration(color: AppColors.pureWhite, borderRadius: BorderRadius.circular(14), border: Border.all(color: AppColors.border)),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(label, style: AppTypography.caption.copyWith(color: AppColors.textMuted, fontWeight: FontWeight.w600)),
            const SizedBox(height: 4),
            FittedBox(fit: BoxFit.scaleDown, child: Text(value, style: AppTypography.headlineSmall.copyWith(fontWeight: FontWeight.w800))),
            const SizedBox(height: 2),
            delta,
            if (sub != null) ...[
              const SizedBox(height: 2),
              Text(sub!, style: AppTypography.caption.copyWith(fontSize: 11, color: AppColors.textMuted), maxLines: 2, overflow: TextOverflow.ellipsis),
            ],
          ],
        ),
      );
}

// ── Countries ──────────────────────────────────────────────────────────────

class _Geo extends StatefulWidget {
  final Map<String, dynamic> d;
  const _Geo({required this.d});

  @override
  State<_Geo> createState() => _GeoState();
}

class _GeoState extends State<_Geo> {
  MapMeasure _measure = MapMeasure.visitors;
  String? _code;
  String? _name;

  void _pick(String? code, String name) => setState(() {
        final same = code != null && code == _code;
        _code = same ? null : code;
        _name = same ? null : name;
      });

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final d = widget.d;
    final t = J.map(d['totals']);
    final list = J.list(d['countries']);
    final byCode = {for (final c in list) J.s(c['country']).toUpperCase(): c};
    final ranked = [for (final c in list) if (J.s(c['country']) != '??') c].take(10).toList();
    final unplaced = byCode['??'];
    final picked = _code == null ? null : byCode[_code];
    String nameOf(String code, [String? fallback]) => _countries.containsKey(code) ? _country(code, fr) : (fallback ?? code);

    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        AdminGrid(
          minTileWidth: 150,
          maxColumns: 4,
          spacing: 10,
          children: [
            StatTile(label: fr ? 'Pays' : 'Countries', value: '${J.i(t['countries'])}', sub: fr ? 'atteints sur la période' : 'reached in this period', icon: Icons.public),
            StatTile(
              label: fr ? 'Visiteurs' : 'Visitors',
              value: AdminFmt.number(context, J.n(t['visitors'])),
              sub: fr ? '${AdminFmt.number(context, J.n(t['visits']))} pages vues' : '${AdminFmt.number(context, J.n(t['visits']))} page views',
              icon: Icons.people_outline,
              color: const Color(0xFF0891B2),
            ),
            if (ranked.isNotEmpty)
              StatTile(
                label: fr ? 'Plus grande audience' : 'Largest audience',
                value: '${_flag(J.s(ranked.first['country']))} ${nameOf(J.s(ranked.first['country']).toUpperCase())}',
                sub: fr ? '${J.n(ranked.first['share'])} % des pages vues' : '${J.n(ranked.first['share'])}% of page views',
                icon: Icons.emoji_events_outlined,
                color: AppColors.good,
              ),
            if (unplaced != null)
              StatTile(
                label: fr ? 'Non localisées' : 'Not placed',
                value: AdminFmt.number(context, J.n(unplaced['visits'])),
                sub: fr ? '${J.n(unplaced['share'])} % des pages vues' : '${J.n(unplaced['share'])}% of page views',
                icon: Icons.help_outline,
                color: AppColors.textMuted,
              ),
          ],
        ),
        const SizedBox(height: 14),
        AdminCard(
          title: fr ? 'Où sont les visiteurs' : 'Where visitors are',
          icon: Icons.map_outlined,
          padding: const EdgeInsets.fromLTRB(12, 10, 12, 12),
          child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
            SegmentedButton<MapMeasure>(
              showSelectedIcon: false,
              style: const ButtonStyle(visualDensity: VisualDensity.compact),
              segments: [
                ButtonSegment(value: MapMeasure.visitors, label: Text(fr ? 'Visiteurs' : 'Visitors')),
                ButtonSegment(value: MapMeasure.visits, label: Text(fr ? 'Pages vues' : 'Page views')),
                ButtonSegment(value: MapMeasure.speed, label: Text(fr ? 'Vitesse' : 'Speed')),
              ],
              selected: {_measure},
              onSelectionChanged: (s) => setState(() => _measure = s.first),
            ),
            const SizedBox(height: 10),
            VisitorWorldMap(byCode: byCode, measure: _measure, selected: _code, onPick: (p) => _pick(p.code, p.name)),
            const SizedBox(height: 8),
            Row(children: [
              Expanded(
                child: Text(
                  fr ? 'Pincez pour zoomer · touchez un pays' : 'Pinch to zoom · tap a country',
                  style: AppTypography.caption.copyWith(color: AppColors.textSubtle, fontSize: 11),
                ),
              ),
              MapLegend(measure: _measure),
            ]),
          ]),
        ),
        const SizedBox(height: 12),
        AdminCard(
          title: _code == null ? (fr ? 'Choisissez un pays' : 'Pick a country') : (fr ? 'Pays' : 'Country'),
          icon: Icons.flag_outlined,
          action: _code == null ? null : AdminLink(fr ? 'Effacer' : 'Clear', onTap: () => setState(() => _code = _name = null)),
          child: _code == null
              ? Text(fr ? 'Touchez un pays sur la carte ou dans le classement.' : 'Tap a country on the map or in the ranking.',
                  style: AppTypography.bodySmall.copyWith(color: AppColors.textMuted))
              : _CountryCard(code: _code!, name: nameOf(_code!, _name), c: picked),
        ),
        const SizedBox(height: 12),
        AdminCard(
          title: fr ? 'Pays les plus actifs' : 'Top countries',
          icon: Icons.leaderboard_outlined,
          child: ranked.isEmpty
              ? Text(fr ? 'Aucune visite localisée pour l’instant.' : 'No visit has been placed yet.', style: AppTypography.bodySmall.copyWith(color: AppColors.textMuted))
              : Column(children: [
                  for (final c in ranked)
                    _RankRow(
                      flag: _flag(J.s(c['country'])),
                      name: nameOf(J.s(c['country']).toUpperCase()),
                      visits: J.n(c['visits']),
                      max: J.n(ranked.first['visits']),
                      share: J.n(c['share']),
                      speed: _ms(c['load_p75'] as num?),
                      picked: J.s(c['country']).toUpperCase() == _code,
                      onTap: () => _pick(J.s(c['country']).toUpperCase(), nameOf(J.s(c['country']).toUpperCase())),
                    ),
                ]),
        ),
        const SizedBox(height: 14),
        PanelSection(fr ? 'Tous les pays' : 'All countries'),
        for (final c in list)
          Padding(
            padding: const EdgeInsets.only(bottom: 8),
            child: AdminCard(
              padding: const EdgeInsets.all(12),
              child: Theme(
                data: Theme.of(context).copyWith(dividerColor: Colors.transparent),
                child: ExpansionTile(
                  tilePadding: EdgeInsets.zero,
                  childrenPadding: const EdgeInsets.only(bottom: 4),
                  leading: Text(_flag(J.s(c['country'])), style: const TextStyle(fontSize: 26)),
                  title: Text(_country(J.s(c['country']), fr), style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w800)),
                  subtitle: Text(
                    fr
                        ? '${AdminFmt.number(context, J.n(c['visits']))} pages vues · ${J.n(c['share']).toStringAsFixed(1)} % · ${AdminFmt.number(context, J.n(c['visitors']))} visiteurs'
                        : '${AdminFmt.number(context, J.n(c['visits']))} page views · ${J.n(c['share']).toStringAsFixed(1)}% · ${AdminFmt.number(context, J.n(c['visitors']))} visitors',
                    style: AppTypography.caption.copyWith(color: AppColors.textMuted),
                  ),
                  children: [
                    Wrap(
                      spacing: 18,
                      runSpacing: 8,
                      children: [
                        _Fact(fr ? 'Rebond' : 'Bounce', '${J.n(c['bounce_rate']).round()}%'),
                        _Fact(fr ? 'Temps par page' : 'Time on page', _duration(J.n(c['avg_seconds']))),
                        _Fact(fr ? 'Chargement (p75)' : 'Load (p75)', _ms(c['load_p75'] as num?)),
                        _Fact('LCP (p75)', _ms(c['lcp_p75'] as num?)),
                        _Fact(fr ? 'Téléphone / tablette / ordi' : 'Phone / tablet / desktop', '${J.i(c['phone'])} / ${J.i(c['tablet'])} / ${J.i(c['desktop'])}'),
                        _Fact(fr ? 'Recherche / réseaux / campagnes' : 'Search / social / campaigns', '${J.i(c['search'])} / ${J.i(c['social'])} / ${J.i(c['campaign'])}'),
                        if (J.s(c['top_page']).isNotEmpty) _Fact(fr ? 'Page favorite' : 'Top page', J.s(c['top_page'])),
                        if (c['seconds_since_last'] != null)
                          _Fact(fr ? 'Dernière visite' : 'Last visit', AdminFmt.relative(context, DateTime.now().subtract(Duration(seconds: J.i(c['seconds_since_last']))))),
                      ],
                    ),
                  ],
                ),
              ),
            ),
          ),
      ],
    );
  }
}

/// Everything known about the picked country (as the web's country card).
class _CountryCard extends StatelessWidget {
  final String code;
  final String name;
  final Map<String, dynamic>? c;
  const _CountryCard({required this.code, required this.name, required this.c});

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final c = this.c;
    final head = Row(children: [
      Text(_flag(code), style: const TextStyle(fontSize: 30)),
      const SizedBox(width: 10),
      Expanded(
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
          Text(name, style: AppTypography.titleSmall.copyWith(fontWeight: FontWeight.w800, color: AppColors.ink)),
          Text(
            c == null
                ? (fr ? 'Aucune visite depuis ce pays sur la période.' : 'No visit from here in this period.')
                : (fr ? '${J.n(c['share'])} % des pages vues de la période' : '${J.n(c['share'])}% of all page views in this period'),
            style: AppTypography.caption.copyWith(color: AppColors.textMuted),
          ),
        ]),
      ),
    ]);
    if (c == null) return head;
    final devices = J.n(c['visits']) == 0 ? 0 : ((J.n(c['phone']) + J.n(c['tablet'])) / J.n(c['visits']) * 100).round();
    return Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
      head,
      const SizedBox(height: 12),
      Wrap(spacing: 18, runSpacing: 10, children: [
        _Fact(fr ? 'Visiteurs' : 'Visitors', AdminFmt.number(context, J.n(c['visitors']))),
        _Fact(fr ? 'Pages vues' : 'Page views', AdminFmt.number(context, J.n(c['visits']))),
        _Fact(fr ? 'Visites' : 'Visits', AdminFmt.number(context, J.n(c['sessions']))),
        _Fact(fr ? 'Rebond' : 'Bounce rate', '${J.n(c['bounce_rate']).round()}%'),
        _Fact(fr ? 'Temps sur la page' : 'Time on page', _duration(J.n(c['avg_seconds']))),
        _Fact(fr ? 'Chargement' : 'Page load', _ms(c['load_p75'] as num?)),
        _Fact(fr ? 'Plus grand rendu' : 'Largest paint', _ms(c['lcp_p75'] as num?)),
        _Fact(fr ? 'Premier octet' : 'First byte', _ms(c['ttfb_p75'] as num?)),
      ]),
      const SizedBox(height: 10),
      Text(
        fr ? '$devices % téléphone ou tablette · ${100 - devices} % ordinateur' : '$devices% phone or tablet · ${100 - devices}% computer',
        style: AppTypography.caption.copyWith(color: AppColors.text),
      ),
      if (J.s(c['top_page']).isNotEmpty) ...[
        const SizedBox(height: 4),
        Text('${fr ? 'Page la plus lue' : 'Most read'} : ${J.s(c['top_page'])}', style: AppTypography.caption.copyWith(color: AppColors.textMuted)),
      ],
    ]);
  }
}

class _RankRow extends StatelessWidget {
  final String flag;
  final String name;
  final num visits;
  final num max;
  final num share;
  final String speed;
  final bool picked;
  final VoidCallback onTap;
  const _RankRow({required this.flag, required this.name, required this.visits, required this.max, required this.share, required this.speed, required this.picked, required this.onTap});

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(8),
      child: Container(
        margin: const EdgeInsets.symmetric(vertical: 2),
        padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 7),
        decoration: BoxDecoration(
          borderRadius: BorderRadius.circular(8),
          border: Border.all(color: picked ? const Color(0xFF4338CA) : Colors.transparent),
        ),
        child: Stack(children: [
          Positioned.fill(
            child: FractionallySizedBox(
              alignment: Alignment.centerLeft,
              widthFactor: max == 0 ? 0 : (visits / max).clamp(0.0, 1.0).toDouble(),
              child: Container(decoration: BoxDecoration(color: const Color(0xFFE8EAFF), borderRadius: BorderRadius.circular(6))),
            ),
          ),
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
            child: Row(children: [
              Text(flag, style: const TextStyle(fontSize: 18)),
              const SizedBox(width: 8),
              Expanded(child: Text(name, style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink), overflow: TextOverflow.ellipsis)),
              Text(speed, style: AppTypography.caption.copyWith(color: AppColors.textMuted, fontSize: 11)),
              const SizedBox(width: 10),
              Text(AdminFmt.number(context, visits), style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w800)),
              const SizedBox(width: 6),
              SizedBox(width: 38, child: Text('$share%', textAlign: TextAlign.right, style: AppTypography.caption.copyWith(color: AppColors.textMuted))),
            ]),
          ),
        ]),
      ),
    );
  }
}

class _Fact extends StatelessWidget {
  final String label;
  final String value;

  /// Red for a figure that needs attention; the usual ink otherwise.
  final Color? color;
  const _Fact(this.label, this.value, {this.color});

  @override
  Widget build(BuildContext context) => Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        mainAxisSize: MainAxisSize.min,
        children: [
          Text(label, style: AppTypography.caption.copyWith(color: AppColors.textMuted, fontSize: 11)),
          Text(value, style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700, color: color)),
        ],
      );
}

// ── Free courses ───────────────────────────────────────────────────────────

const _categoryNames = {
  'beginner': ('Français débutant', 'Beginner French'),
  'grammar': ('Grammaire', 'French Grammar'),
  'conjugation': ('Conjugaison', 'Conjugation'),
  'verbs': ('Verbes français', 'French Verbs'),
  'spelling': ('Orthographe', 'Spelling'),
  'listening': ('Compréhension orale', 'Listening'),
  'reading': ('Compréhension écrite', 'Reading'),
  'pronunciation': ('Prononciation', 'Pronunciation'),
  'conversation': ('Conversation', 'Conversation'),
  'expressions': ('Expressions idiomatiques', 'Expressions & Idioms'),
  'tcf': ('TCF Canada', 'TCF Canada'),
  'tef-quebec': ('TEF Canada et Québec', 'TEF Canada & Québec'),
  'delf-dalf': ('DELF et DALF', 'DELF & DALF'),
  'france': ('Vivre en France', 'Living in France'),
  'canada': ('Travail et citoyenneté au Canada', 'Work & Citizenship in Canada'),
  'france-work': ('Études et travail en France', 'Study & Work in France'),
  'schools': ('Examens scolaires et internationaux', 'School & International Exams'),
  'business': ('Français professionnel', 'Business French'),
  'other': ('Autres', 'Other'),
};

String _categoryName(String c, bool fr) {
  final n = _categoryNames[c];
  return n == null ? _fromId(c) : (fr ? n.$1 : n.$2);
}

String _pageKindName(String k, bool fr) =>
    {
      'hub': fr ? 'Accueil des cours' : 'Free courses home',
      'category': fr ? 'Catégories' : 'Category pages',
      'level': fr ? 'Pages de niveau' : 'Level pages',
      'course': fr ? 'Pages de cours' : 'Course pages',
      'lesson': fr ? 'Leçons' : 'Lessons',
      'final': fr ? 'Évaluations finales' : 'Final assessments',
      'games': fr ? 'Accueil des jeux' : 'Games home',
      'game': fr ? 'Jeux' : 'Games',
      'placement': fr ? 'Test de niveau' : 'Level test',
      'progress': fr ? 'Ma progression' : 'My progress',
      'practice': fr ? 'Accueil de la pratique' : 'Practice home',
      'reading': fr ? 'Bibliothèque de lecture' : 'Reading library',
      'text': fr ? 'Textes de lecture' : 'Reading texts',
      'none': fr ? 'Page introuvable' : 'Page not found',
    }[k] ??
    (fr ? 'Autres' : 'Other');

/// "passe-compose" → "Passe compose", when the site has not told the title yet.
String _fromId(String id) => id.isEmpty ? '—' : (id[0].toUpperCase() + id.substring(1)).replaceAll(RegExp(r'[-_]+'), ' ');

/// A title in the language of the app, or the other one, or the id.
String _titleOf(Map<String, dynamic> row, String id, bool fr, [String prefix = '']) {
  final own = J.s(row['${prefix}title_${fr ? 'fr' : 'en'}']);
  final other = J.s(row['${prefix}title_${fr ? 'en' : 'fr'}']);
  return own.isNotEmpty ? own : (other.isNotEmpty ? other : _fromId(id));
}

String _pct(dynamic v) => v == null ? '—' : '${J.n(v) % 1 == 0 ? J.n(v).toInt() : J.n(v)} %';

String _minutes(dynamic m) {
  final v = J.n(m);
  return v <= 0 ? '—' : _duration(v * 60);
}

class _Learning extends StatefulWidget {
  final Map<String, dynamic> d;
  const _Learning({required this.d});

  @override
  State<_Learning> createState() => _LearningState();
}

class _LearningState extends State<_Learning> {
  /// How many lines show before « Show all », as the pages of the website's tables.
  static const _coursePreview = 10;
  static const _lessonPreview = 8;

  String _sort = 'learners';
  bool _allCourses = false;
  bool _allLessons = false;

  /// The figure the courses are ranked by (a course with no rate yet goes last).
  num _rank(Map<String, dynamic> c) => c[_sort] == null ? -1 : J.n(c[_sort]);

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final d = widget.d;
    String n(num v) => AdminFmt.number(context, v);
    final k = J.map(d['kpis']);
    final change = J.map(k['change']);
    final series = J.list(d['series']);
    final hourly = J.s(J.map(d['range'])['bucket']) == 'hour';
    final funnel = J.list(d['funnel']);
    final courses = J.list(d['courses'])..sort((a, b) => _rank(b).compareTo(_rank(a)));
    final lessons = J.list(d['lessons']);
    final games = J.list(d['games']);
    final levels = J.list(d['levels']);
    final kinds = J.list(d['page_kinds']);
    final categories = J.list(d['categories']);
    final arrivals = J.list(d['arrivals']);
    final entries = J.list(d['entry_pages']);
    final countries = J.list(d['countries']);
    final devices = J.list(d['devices']);
    final promotions = d['promotions'] == null ? null : J.map(d['promotions']);
    num sum(List<Map<String, dynamic>> rows, String key) => rows.fold<num>(0, (t, r) => t + J.n(r[key]));
    final arrived = sum(arrivals, 'visits');
    // Lessons people give up on: tried often, finished rarely or with a low score.
    final hardest = ([
      for (final l in lessons)
        if (J.i(l['starts']) >= 3 && l['completion_rate'] != null) l,
    ]..sort((a, b) {
            final done = J.n(a['completion_rate']).compareTo(J.n(b['completion_rate']));
            if (done != 0) return done;
            return (a['avg_score'] == null ? 100 : J.n(a['avg_score'])).compareTo(b['avg_score'] == null ? 100 : J.n(b['avg_score']));
          }))
        .take(8)
        .toList();
    final first = funnel.isEmpty ? 0 : J.n(funnel.first['value']);
    String funnelName(String step) =>
        {
          'learners': fr ? 'Ont visité les cours' : 'Visited the free courses',
          'course': fr ? 'Ont ouvert un cours' : 'Opened a course',
          'started': fr ? 'Ont commencé une leçon' : 'Started a lesson',
          'finished': fr ? 'Ont terminé une leçon' : 'Finished a lesson',
          'final': fr ? 'Ont réussi une évaluation finale' : 'Passed a final assessment',
        }[step] ??
        step;
    final muted = AppTypography.caption.copyWith(color: AppColors.textMuted);

    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        if (d['events'] != true)
          Container(
            margin: const EdgeInsets.only(bottom: 12),
            padding: const EdgeInsets.all(12),
            decoration: BoxDecoration(color: AppColors.warnBg, borderRadius: BorderRadius.circular(12), border: Border.all(color: AppColors.warnBorder)),
            child: Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Icon(Icons.info_outline, size: 18, color: AppColors.warn),
                const SizedBox(width: 8),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.stretch,
                    children: [
                      Text(
                        fr ? 'Les leçons, évaluations et jeux ne sont pas encore enregistrés' : 'Lessons, assessments and games are not recorded yet',
                        style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink),
                      ),
                      const SizedBox(height: 4),
                      Text(
                        fr
                            ? 'Les chiffres ci-dessous viennent des pages des cours gratuits. Lancez la migration sur le serveur pour ajouter chaque cours, les leçons commencées et terminées, les scores, le temps par leçon et les jeux :'
                            : 'The figures below come from the pages of the free courses. Run the migration on the server to add each course, the lessons started and finished, scores, time per lesson and games:',
                        style: AppTypography.caption.copyWith(color: AppColors.text, height: 1.4),
                      ),
                      const SizedBox(height: 8),
                      const _Command('node backend/database/run-learning-analytics-migration.js'),
                    ],
                  ),
                ),
              ],
            ),
          ),
        AdminGrid(
          minTileWidth: 150,
          maxColumns: 3,
          spacing: 10,
          children: [
            _Kpi(
              fr ? 'Apprenants' : 'Learners',
              n(J.n(k['learners'])),
              _Delta(change['learners'] as num?),
              sub: fr ? '${_pct(k['share_of_visitors'])} des visiteurs du site' : "${_pct(k['share_of_visitors'])} of the site's visitors",
            ),
            _Kpi(
              fr ? 'Temps par apprenant' : 'Time per learner',
              _minutes(k['minutes_per_learner']),
              _Delta(change['minutes_per_learner'] as num?),
              sub: fr ? '${J.n(k['hours_total'])} h au total' : '${J.n(k['hours_total'])} h in total',
            ),
            _Kpi(
              fr ? 'Leçons terminées' : 'Lessons finished',
              n(J.n(k['lessons_finished'])),
              _Delta(change['lessons_finished'] as num?),
              sub: fr ? '${n(J.n(k['lessons_started']))} commencées' : '${n(J.n(k['lessons_started']))} started',
            ),
            _Kpi(
              fr ? 'Achèvement' : 'Completion',
              _pct(k['completion_rate']),
              _Delta(change['completion_points'] as num?, points: true),
              sub: k['avg_lesson_minutes'] == null ? null : (fr ? '${_minutes(k['avg_lesson_minutes'])} par leçon' : '${_minutes(k['avg_lesson_minutes'])} per lesson'),
            ),
            _Kpi(
              fr ? 'Score moyen' : 'Average score',
              _pct(k['avg_score']),
              const SizedBox.shrink(),
              sub: fr ? '${n(J.n(k['games_played']))} parties de jeux' : '${n(J.n(k['games_played']))} games played',
            ),
            _Kpi(
              fr ? 'Évaluations finales' : 'Final assessments',
              '${J.i(k['finals_passed'])} / ${J.i(k['finals_taken'])}',
              const SizedBox.shrink(),
              sub: fr ? '${n(J.n(k['placement_tests']))} tests de niveau' : '${n(J.n(k['placement_tests']))} level tests',
            ),
          ],
        ),
        const SizedBox(height: 14),
        AdminCard(
          title: fr ? 'Apprenants et leçons' : 'Learners and lessons',
          icon: Icons.show_chart,
          action: Flexible(
            child: Wrap(alignment: WrapAlignment.end, spacing: 10, runSpacing: 4, children: [
              _Key(AppColors.good, fr ? 'Apprenants' : 'Learners'),
              _Key(AppColors.adminAccent, fr ? 'Leçons terminées' : 'Lessons finished'),
            ]),
          ),
          child: Container(
            height: 170,
            padding: const EdgeInsets.only(right: 14),
            child: series.every((p) => J.n(p['learners']) == 0 && J.n(p['lessons']) == 0)
                ? Center(child: Text(fr ? 'Personne dans les cours sur la période.' : 'Nobody in the free courses in this period.', style: muted))
                : LineChart(
                    LineChartData(
                      minY: 0,
                      gridData: FlGridData(show: true, drawVerticalLine: false, getDrawingHorizontalLine: (_) => const FlLine(color: AppColors.borderSoft, strokeWidth: 1)),
                      borderData: FlBorderData(show: false),
                      titlesData: FlTitlesData(
                        topTitles: const AxisTitles(sideTitles: SideTitles(showTitles: false)),
                        rightTitles: const AxisTitles(sideTitles: SideTitles(showTitles: false)),
                        leftTitles: AxisTitles(
                          sideTitles: SideTitles(showTitles: true, reservedSize: 32, getTitlesWidget: (v, _) => Text('${v.round()}', style: AppTypography.caption.copyWith(fontSize: 9.5, color: AppColors.textSubtle))),
                        ),
                        bottomTitles: AxisTitles(
                          sideTitles: SideTitles(
                            showTitles: true,
                            reservedSize: 20,
                            interval: math.max(1, (series.length / 5).ceilToDouble()),
                            getTitlesWidget: (v, _) {
                              final i = v.round();
                              if (i < 0 || i >= series.length) return const SizedBox.shrink();
                              final at = J.date(series[i]['at']);
                              return Text(
                                at == null ? '' : DateFormat(hourly ? 'HH:mm' : 'd MMM', fr ? 'fr_FR' : 'en_US').format(at),
                                style: AppTypography.caption.copyWith(fontSize: 9.5, color: AppColors.textSubtle),
                              );
                            },
                          ),
                        ),
                      ),
                      lineBarsData: [
                        LineChartBarData(
                          spots: [for (var i = 0; i < series.length; i++) FlSpot(i.toDouble(), J.n(series[i]['learners']).toDouble())],
                          isCurved: true,
                          preventCurveOverShooting: true,
                          color: AppColors.good,
                          barWidth: 2.5,
                          dotData: const FlDotData(show: false),
                          belowBarData: BarAreaData(show: true, color: AppColors.good.withValues(alpha: 0.08)),
                        ),
                        LineChartBarData(
                          spots: [for (var i = 0; i < series.length; i++) FlSpot(i.toDouble(), J.n(series[i]['lessons']).toDouble())],
                          isCurved: true,
                          preventCurveOverShooting: true,
                          color: AppColors.adminAccent,
                          barWidth: 2,
                          dotData: const FlDotData(show: false),
                        ),
                      ],
                    ),
                  ),
          ),
        ),
        const SizedBox(height: 14),
        AdminGrid(
          minTileWidth: 320,
          maxColumns: 2,
          children: [
            if (funnel.isNotEmpty)
              AdminCard(
                title: fr ? 'Jusqu’où vont les apprenants' : 'How far learners get',
                icon: Icons.filter_alt_outlined,
                child: _Bars(
                  [for (final f in funnel) (funnelName(J.s(f['step'])), J.n(f['value']))],
                  // Beside each step, its share of the first one; under it, of the step before.
                  value: (v) => first == 0 ? n(v) : '${n(v)} · ${_share(v, first, fr)}',
                  subs: [
                    for (var i = 0; i < funnel.length; i++)
                      i == 0 || J.n(funnel[i - 1]['value']) <= 0
                          ? null
                          : (fr
                              ? '${_share(J.n(funnel[i]['value']), J.n(funnel[i - 1]['value']), true)} de l’étape précédente'
                              : '${_share(J.n(funnel[i]['value']), J.n(funnel[i - 1]['value']), false)} of the step before'),
                  ],
                  color: AppColors.good,
                ),
              ),
            AdminCard(
              title: fr ? 'Où vont les apprenants' : 'Where learners go',
              icon: Icons.travel_explore,
              child: _Bars(
                [for (final p in kinds) (_pageKindName(J.s(p['kind']), fr), J.n(p['views']))],
                // Under each kind of page, the average time it stayed on screen.
                subs: [for (final p in kinds) J.n(p['avg_seconds']) > 0 ? (fr ? '${_duration(J.n(p['avg_seconds']))} à l’écran' : '${_duration(J.n(p['avg_seconds']))} on screen') : null],
                total: sum(kinds, 'views'),
                empty: d['detailed'] == true ? null : (fr ? 'Disponible une fois la migration lancée.' : 'Available once the migration has run.'),
              ),
            ),
          ],
        ),
        const SizedBox(height: 14),
        PanelSection(fr ? 'Cours les plus suivis' : 'Most followed courses'),
        if (courses.isEmpty)
          AdminCard(
            child: _Note(
              d['detailed'] == true
                  ? (fr ? 'Aucun cours ouvert sur la période.' : 'No course opened in this period.')
                  : (fr ? 'La liste des cours apparaît une fois la migration lancée.' : 'The list of courses appears once the migration has run.'),
            ),
          )
        else ...[
          Align(
            alignment: Alignment.centerLeft,
            child: ConstrainedBox(
              constraints: const BoxConstraints(maxWidth: 320),
              child: AdminSelect<String>(
                key: const Key('monitoring-course-sort'),
                label: fr ? 'Trier par' : 'Sort by',
                value: _sort,
                options: [
                  FilterOption('learners', fr ? 'Apprenants' : 'Learners'),
                  FilterOption('views', fr ? 'Pages vues' : 'Page views'),
                  FilterOption('minutes_per_learner', fr ? 'Temps par apprenant' : 'Time per learner'),
                  FilterOption('lessons_started', fr ? 'Leçons commencées' : 'Lessons started'),
                  FilterOption('lessons_finished', fr ? 'Leçons terminées' : 'Lessons finished'),
                  FilterOption('completion_rate', fr ? 'Achèvement' : 'Completion'),
                ],
                onChanged: (v) => setState(() => _sort = v ?? 'learners'),
              ),
            ),
          ),
          for (final c in (_allCourses ? courses : courses.take(_coursePreview)))
            Padding(
              padding: const EdgeInsets.only(bottom: 8),
              child: _CourseCard(c: c),
            ),
          if (courses.length > _coursePreview)
            _More(key: const Key('monitoring-courses-more'), all: _allCourses, total: courses.length, onTap: () => setState(() => _allCourses = !_allCourses)),
        ],
        const SizedBox(height: 6),
        AdminGrid(
          minTileWidth: 320,
          maxColumns: 2,
          children: [
            AdminCard(
              title: fr ? 'Leçons les plus jouées' : 'Most played lessons',
              icon: Icons.play_lesson_outlined,
              child: lessons.isEmpty
                  ? _Note(fr ? 'Aucune leçon jouée sur la période.' : 'No lesson played in this period.')
                  : Column(
                      crossAxisAlignment: CrossAxisAlignment.stretch,
                      children: [
                        for (final l in (_allLessons ? lessons : lessons.take(_lessonPreview))) _LessonRow(l: l),
                        if (lessons.length > _lessonPreview)
                          _More(key: const Key('monitoring-lessons-more'), all: _allLessons, total: lessons.length, onTap: () => setState(() => _allLessons = !_allLessons)),
                      ],
                    ),
            ),
            AdminCard(
              title: fr ? 'Leçons à revoir' : 'Lessons to look at',
              icon: Icons.report_outlined,
              accent: AppColors.warn,
              child: hardest.isEmpty
                  ? _Note(fr ? 'Pas encore assez d’essais pour le dire.' : 'Not enough attempts yet to tell.')
                  : Column(
                      crossAxisAlignment: CrossAxisAlignment.stretch,
                      children: [
                        Text(
                          fr ? 'Commencées au moins 3 fois, de la moins souvent terminée à la plus souvent.' : 'Started at least 3 times, least often finished first.',
                          style: muted,
                        ),
                        const SizedBox(height: 4),
                        _Bars(
                          [for (final l in hardest) (_titleOf(l, J.s(l['item']), fr), J.n(l['completion_rate']))],
                          value: (v) => fr ? '${v.round()} % terminées' : '${v.round()}% finished',
                          subs: [
                            for (final l in hardest)
                              fr
                                  ? '${n(J.n(l['starts']))} essais · score ${_pct(l['avg_score'])}'
                                  : '${n(J.n(l['starts']))} tries · score ${_pct(l['avg_score'])}',
                          ],
                          color: AppColors.warn,
                        ),
                      ],
                    ),
            ),
            AdminCard(
              title: fr ? 'Catégories' : 'Categories',
              icon: Icons.category_outlined,
              action: Text(fr ? 'pages vues' : 'page views', style: muted),
              child: _Bars(
                [for (final c in categories) (_categoryName(J.s(c['category']), fr), J.n(c['views']))],
                subs: [
                  for (final c in categories)
                    fr
                        ? '${J.i(c['courses'])} cours · ${n(J.n(c['lessons_finished']))} ${J.i(c['lessons_finished']) <= 1 ? 'leçon terminée' : 'leçons terminées'}'
                        : '${J.i(c['courses'])} course${J.i(c['courses']) == 1 ? '' : 's'} · ${n(J.n(c['lessons_finished']))} lesson${J.i(c['lessons_finished']) == 1 ? '' : 's'} finished',
                ],
                total: sum(categories, 'views'),
                color: const Color(0xFF0D9488),
              ),
            ),
            AdminCard(
              title: fr ? 'Jeux et test de niveau' : 'Games and level test',
              icon: Icons.sports_esports_outlined,
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  _Bars(
                    [for (final g in games) (_titleOf(g, J.s(g['game']), fr), J.n(g['plays']))],
                    value: (v) => fr ? '${n(v)} ${v <= 1 ? 'partie' : 'parties'}' : '${n(v)} play${v == 1 ? '' : 's'}',
                    subs: [
                      for (final g in games) fr ? '${n(J.n(g['views']))} ${J.i(g['views']) <= 1 ? 'visite' : 'visites'}' : '${n(J.n(g['views']))} visit${J.i(g['views']) == 1 ? '' : 's'}',
                    ],
                    total: sum(games, 'plays'),
                    color: const Color(0xFFDB2777),
                    empty: fr ? 'Aucun jeu terminé pour l’instant.' : 'No game played yet.',
                  ),
                  const SizedBox(height: 10),
                  Text(fr ? 'Résultats du test de niveau' : 'Level test results', style: AppTypography.caption.copyWith(fontWeight: FontWeight.w700, color: AppColors.textMuted)),
                  const SizedBox(height: 2),
                  _Bars(
                    [for (final l in levels) (J.s(l['level']), J.n(l['tests']))],
                    subs: [for (final l in levels) l['avg_score'] == null ? null : 'score ${_pct(l['avg_score'])}'],
                    total: sum(levels, 'tests'),
                    color: const Color(0xFF7C3AED),
                    empty: fr ? 'Aucun test de niveau passé pour l’instant.' : 'No level test taken yet.',
                  ),
                ],
              ),
            ),
            AdminCard(
              title: fr ? 'Comment ils arrivent' : 'How learners arrive',
              icon: Icons.alt_route,
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  _Bars(
                    [for (final a in arrivals) (_channelName(J.s(a['channel']), fr), J.n(a['visits']))],
                    total: arrived,
                    color: const Color(0xFF0891B2),
                    empty: fr ? 'Sur cette période, les apprenants venaient d’autres pages du site.' : 'Learners in this period came from other pages of the site.',
                  ),
                  if (entries.isNotEmpty) ...[
                    const SizedBox(height: 10),
                    Text(fr ? 'Pages d’arrivée' : 'Landing pages', style: AppTypography.caption.copyWith(fontWeight: FontWeight.w700, color: AppColors.textMuted)),
                    const SizedBox(height: 2),
                    _Bars([for (final e in entries) (J.s(e['path']), J.n(e['visits']))], total: arrived),
                  ],
                ],
              ),
            ),
            AdminCard(
              title: fr ? 'Pays des apprenants' : 'Learners’ countries',
              icon: Icons.public,
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  _Bars(
                    [for (final c in countries) ('${_flag(J.s(c['country']))}  ${_country(J.s(c['country']), fr)}', J.n(c['learners']))],
                    subs: [for (final c in countries) fr ? '${n(J.n(c['views']))} pages vues' : '${n(J.n(c['views']))} pages'],
                    total: sum(countries, 'learners'),
                    color: AppColors.good,
                  ),
                  const SizedBox(height: 10),
                  Text(fr ? 'Appareils' : 'Devices', style: AppTypography.caption.copyWith(fontWeight: FontWeight.w700, color: AppColors.textMuted)),
                  const SizedBox(height: 2),
                  _Bars([for (final v in devices) (_deviceName(J.s(v['name']), fr), J.n(v['views']))], total: sum(devices, 'views'), color: AppColors.warn),
                ],
              ),
            ),
          ],
        ),
        if (promotions != null) ...[
          const SizedBox(height: 14),
          AdminCard(
            title: fr ? 'Des cours gratuits aux cours payants' : 'From free courses to classes',
            icon: Icons.campaign_outlined,
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                Text(fr ? 'La carte de campagne affichée dans les cours (Marketing).' : 'The campaign card shown in the courses (Marketing).', style: muted),
                const SizedBox(height: 10),
                Wrap(
                  spacing: 22,
                  runSpacing: 10,
                  children: [
                    _Fact(fr ? 'Carte vue' : 'Card seen', n(J.n(promotions['views']))),
                    _Fact(
                      fr ? 'Clics' : 'Clicks',
                      J.n(promotions['views']) > 0
                          ? '${n(J.n(promotions['clicks']))} · ${_pct((J.n(promotions['clicks']) / J.n(promotions['views']) * 1000).round() / 10)} ${fr ? 'des vues' : 'of views'}'
                          : n(J.n(promotions['clicks'])),
                    ),
                    _Fact(
                      fr ? 'Inscriptions' : 'Registrations',
                      J.n(k['learners']) > 0
                          ? '${n(J.n(promotions['registrations']))} · ${_pct((J.n(promotions['registrations']) / J.n(k['learners']) * 1000).round() / 10)} ${fr ? 'des apprenants' : 'of learners'}'
                          : n(J.n(promotions['registrations'])),
                    ),
                  ],
                ),
              ],
            ),
          ),
        ],
      ],
    );
  }
}

class _CourseCard extends StatelessWidget {
  final Map<String, dynamic> c;
  const _CourseCard({required this.c});

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final completion = c['completion_rate'];
    final low = completion != null && J.n(completion) < 40;
    return AdminCard(
      padding: const EdgeInsets.all(14),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Expanded(
                child: Text(_titleOf(c, J.s(c['course']), fr), style: AppTypography.bodyMedium.copyWith(fontWeight: FontWeight.w800, color: AppColors.ink), maxLines: 2, overflow: TextOverflow.ellipsis),
              ),
              if (J.s(c['category']).isNotEmpty) ...[
                const SizedBox(width: 8),
                // The title keeps the room: a long category name is drawn smaller, never cut or pushed out.
                ConstrainedBox(
                  constraints: const BoxConstraints(maxWidth: 116),
                  child: FittedBox(
                    fit: BoxFit.scaleDown,
                    alignment: Alignment.topRight,
                    child: Pill(_categoryName(J.s(c['category']), fr), color: AppColors.adminAccent),
                  ),
                ),
              ],
            ],
          ),
          const SizedBox(height: 10),
          Wrap(
            spacing: 18,
            runSpacing: 8,
            children: [
              _Fact(fr ? 'Apprenants' : 'Learners', AdminFmt.number(context, J.n(c['learners']))),
              _Fact(fr ? 'Pages vues' : 'Page views', AdminFmt.number(context, J.n(c['views']))),
              _Fact(fr ? 'Temps / apprenant' : 'Time / learner', _minutes(c['minutes_per_learner'])),
              _Fact(fr ? 'Leçons commencées' : 'Lessons started', '${J.i(c['lessons_started'])}'),
              _Fact(fr ? 'Terminées' : 'Finished', '${J.i(c['lessons_finished'])}'),
              _Fact(fr ? 'Achèvement' : 'Completion', _pct(completion)),
              _Fact(fr ? 'Score moyen' : 'Average score', _pct(c['avg_score'])),
              if (J.i(c['finals_taken']) > 0) _Fact(fr ? 'Évaluation réussie' : 'Final passed', '${J.i(c['finals_passed'])} / ${J.i(c['finals_taken'])}'),
            ],
          ),
          if (low) ...[
            const SizedBox(height: 8),
            Text(
              fr ? 'Moins de 4 leçons sur 10 sont terminées : à regarder.' : 'Fewer than 4 lessons in 10 are finished: worth a look.',
              style: AppTypography.caption.copyWith(color: AppColors.warn, fontWeight: FontWeight.w700),
            ),
          ],
        ],
      ),
    );
  }
}

class _LessonRow extends StatelessWidget {
  final Map<String, dynamic> l;
  const _LessonRow({required this.l});

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final course = _titleOf(l, J.s(l['course']), fr, 'course_');
    final secs = l['avg_seconds'];
    return Padding(
      padding: const EdgeInsets.symmetric(vertical: 6),
      child: Row(
        children: [
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(_titleOf(l, J.s(l['item']), fr), style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink), maxLines: 1, overflow: TextOverflow.ellipsis),
                Text(course, style: AppTypography.caption.copyWith(color: AppColors.textMuted), maxLines: 1, overflow: TextOverflow.ellipsis),
              ],
            ),
          ),
          const SizedBox(width: 8),
          // The figures never push the lesson's name out of a narrow phone: they are drawn smaller instead.
          ConstrainedBox(
            constraints: const BoxConstraints(maxWidth: 140),
            child: FittedBox(
              fit: BoxFit.scaleDown,
              alignment: Alignment.centerRight,
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.end,
                mainAxisSize: MainAxisSize.min,
                children: [
                  Text(
                    fr ? '${J.i(l['finishes'])} / ${J.i(l['starts'])} terminées' : '${J.i(l['finishes'])} / ${J.i(l['starts'])} finished',
                    style: AppTypography.caption.copyWith(fontWeight: FontWeight.w800, color: AppColors.ink),
                  ),
                  Text(
                    [
                      if (l['avg_score'] != null) fr ? 'score ${_pct(l['avg_score'])}' : 'score ${_pct(l['avg_score'])}',
                      if (secs != null) _duration(J.n(secs)),
                    ].join(' · '),
                    style: AppTypography.caption.copyWith(fontSize: 11, color: AppColors.textMuted),
                  ),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}
