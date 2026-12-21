import 'package:flutter/material.dart';
import '../../../../core/constants/app_colors.dart';
import '../../../../core/constants/app_typography.dart';
import '../../../../core/localization/translations.dart';
import '../../../admin/common/admin_kit.dart';
import 'batch_insights_model.dart';
import 'batch_insights_parts.dart';

/// The Students tab: every student of the batch, best average first. A tap
/// opens the student's own report.
class InsightsStudentsTab extends StatefulWidget {
  final InsightsView view;
  final Color accent;
  const InsightsStudentsTab({super.key, required this.view, required this.accent});

  @override
  State<InsightsStudentsTab> createState() => _InsightsStudentsTabState();
}

class _InsightsStudentsTabState extends State<InsightsStudentsTab> {
  String _q = '';

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final view = widget.view;
    if (view.studentStats.isEmpty) {
      return AdminCard(
        child: AdminEmpty(
          icon: Icons.person_outline,
          title: fr ? 'Aucun étudiant dans cette promotion' : 'No students in this batch',
          message: fr ? 'Inscrivez des étudiants pour suivre leurs résultats ici.' : 'Enrol students to follow their results here.',
        ),
      );
    }
    final q = _q.trim().toLowerCase();
    final list = [...view.studentStats]..sort((a, b) => (b.avg ?? -1).compareTo(a.avg ?? -1));
    final shown = [for (final s in list) if (q.isEmpty || '${s.name} ${s.email}'.toLowerCase().contains(q)) s];

    return Column(
      crossAxisAlignment: CrossAxisAlignment.stretch,
      children: [
        AdminSearchField(hint: fr ? 'Rechercher un étudiant' : 'Search students', onChanged: (v) => setState(() => _q = v)),
        const SizedBox(height: 12),
        AdminCard(
          padding: const EdgeInsets.symmetric(vertical: 4),
          child: shown.isEmpty
              ? Padding(
                  padding: const EdgeInsets.all(16),
                  child: Text(fr ? 'Aucun étudiant ne correspond.' : 'No student matches.', style: AppTypography.bodySmall.copyWith(color: AppColors.textMuted)),
                )
              : Column(
                  children: [
                    for (var i = 0; i < shown.length; i++) ...[
                      if (i > 0) const Divider(height: 1, color: AppColors.borderSoft),
                      InsightsStudentRow(
                        student: shown[i],
                        pass: view.pass,
                        onTap: () => showStudentReport(context, view: view, studentId: shown[i].id, accent: widget.accent),
                      ),
                    ],
                  ],
                ),
        ),
      ],
    );
  }
}

/// One student in a list: name, quizzes done, average.
class InsightsStudentRow extends StatelessWidget {
  final StudentStat student;
  final int pass;
  final VoidCallback? onTap;
  final bool showRank;
  const InsightsStudentRow({super.key, required this.student, required this.pass, this.onTap, this.showRank = false});

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final s = student;
    return InkWell(
      onTap: onTap,
      child: ConstrainedBox(
        constraints: const BoxConstraints(minHeight: 56),
        child: Padding(
          padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 8),
          child: Row(
            children: [
              if (showRank) ...[
                SizedBox(
                  width: 24,
                  child: Text(
                    '${s.rank ?? '–'}',
                    style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w800, color: (s.rank ?? 99) <= 3 ? AppColors.ink : AppColors.textMuted),
                  ),
                ),
              ],
              InitialsAvatar(s.name, size: 34),
              const SizedBox(width: 10),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(s.name, maxLines: 1, overflow: TextOverflow.ellipsis, style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink)),
                    const SizedBox(height: 2),
                    Text(
                      '${s.submitted}/${s.expected} quiz${fr || s.expected == 1 ? '' : 'zes'}${s.risk ? (fr ? ' · à accompagner' : ' · needs support') : ''}',
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                      style: AppTypography.caption.copyWith(color: s.risk ? AppColors.bad : AppColors.textMuted),
                    ),
                  ],
                ),
              ),
              const SizedBox(width: 8),
              InsightsScore(s.avg, pass: pass),
              if (onTap != null) const Icon(Icons.chevron_right, size: 18, color: AppColors.textSubtle),
            ],
          ),
        ),
      ),
    );
  }
}

/// Opens the report of one student.
Future<void> showStudentReport(BuildContext context, {required InsightsView view, required int studentId, required Color accent}) {
  return showAdminPanel<void>(context, tabletWidth: 560, builder: (_) => StudentReportPanel(view: view, studentId: studentId, accent: accent));
}

/// One student against the class: rank, average, quizzes done and passed,
/// then every quiz with the class average marked on its bar.
class StudentReportPanel extends StatelessWidget {
  final InsightsView view;
  final int studentId;
  final Color accent;
  const StudentReportPanel({super.key, required this.view, required this.studentId, required this.accent});

  @override
  Widget build(BuildContext context) {
    final fr = context.isFrench;
    final pass = view.pass;
    final s = view.studentStats.firstWhere((x) => x.id == studentId, orElse: () => view.studentStats.first);
    final rows = [for (final q in view.quizStats) (q, view.cell(s.id, q.quizId))];
    final scored = [for (final r in rows) if (r.$2 != null && r.$2!.pct != null) r]..sort((a, b) => b.$2!.pct!.compareTo(a.$2!.pct!));
    final missing = rows.where((r) => r.$2 == null).length;
    final delta = s.avg != null && view.avg != null ? s.avg! - view.avg! : null;
    final tone = insightsToneColor(toneOf(s.avg, pass));

    return AdminPanel(
      title: s.name,
      subtitle: s.email,
      leading: InitialsAvatar(s.name, size: 44),
      children: [
        const SizedBox(height: 6),
        Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Expanded(
              child: Wrap(
                spacing: 6,
                runSpacing: 6,
                children: [
                  if (s.rank != null) Pill(fr ? 'Rang ${s.rank} sur ${view.ranked.length}' : 'Rank ${s.rank} of ${view.ranked.length}', color: accent),
                  if (s.risk)
                    Pill(fr ? 'À accompagner' : 'Needs support', color: AppColors.bad)
                  else if (s.avg != null)
                    Pill(fr ? 'En bonne voie' : 'On track', color: AppColors.good),
                  if (s.last != null)
                    Pill(fr ? 'Dernier rendu le ${AdminFmt.day(context, s.last)}' : 'Last submission ${AdminFmt.day(context, s.last)}', color: AppColors.textMuted, icon: Icons.schedule),
                ],
              ),
            ),
            const SizedBox(width: 10),
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 8),
              decoration: BoxDecoration(
                color: tone.withValues(alpha: 0.08),
                borderRadius: BorderRadius.circular(12),
                border: Border.all(color: tone.withValues(alpha: 0.3)),
              ),
              child: Column(
                children: [
                  Text(s.grade, style: AppTypography.titleLarge.copyWith(fontWeight: FontWeight.w800, color: tone)),
                  Text(fmtPct(s.avg), style: AppTypography.caption.copyWith(fontWeight: FontWeight.w700, color: tone)),
                ],
              ),
            ),
          ],
        ),
        const SizedBox(height: 14),
        AdminGrid(
          minTileWidth: 140,
          maxColumns: 2,
          spacing: 10,
          children: [
            _Figure(
              label: fr ? 'Écart avec la classe' : 'Vs class average',
              value: delta == null ? '—' : '${delta >= 0 ? '+' : ''}${delta.round()} pts',
              valueColor: delta == null ? AppColors.ink : (delta >= 0 ? AppColors.good : AppColors.bad),
              sub: fr ? 'Moyenne de la classe ${fmtPct(view.avg)}' : 'Class average ${fmtPct(view.avg)}',
            ),
            _Figure(
              label: fr ? 'Quiz rendus' : 'Quizzes done',
              value: '${s.submitted} / ${s.expected}',
              bar: InsightsBar(value: s.completion, color: s.completion < 50 ? AppColors.bad : accent, height: 6),
            ),
            _Figure(
              label: fr ? 'Quiz réussis' : 'Passed',
              value: '${s.passed} / ${s.passed + s.failed}',
              sub: fr ? 'À $pass\u00A0% ou plus' : 'At $pass% or more',
            ),
            _Figure(
              label: 'Points',
              value: '${fmtPoints(s.points)} / ${fmtPoints(s.maxPoints)}',
              sub: missing == 0
                  ? (fr ? 'Tous les quiz sont rendus' : 'Every quiz submitted')
                  : (fr ? '$missing quiz non rendu${missing > 1 ? 's' : ''}' : '$missing ${missing == 1 ? 'quiz' : 'quizzes'} not submitted'),
            ),
          ],
        ),
        if (scored.length > 1) ...[
          const SizedBox(height: 12),
          _Callout(
            icon: Icons.trending_up,
            color: AppColors.good,
            label: fr ? 'Point fort' : 'Strongest',
            text: '${scored.first.$1.title} · ${fmtPct(scored.first.$2!.pct)}',
          ),
          const SizedBox(height: 8),
          _Callout(
            icon: Icons.trending_down,
            color: AppColors.warn,
            label: fr ? 'À travailler' : 'To work on',
            text: '${scored.last.$1.title} · ${fmtPct(scored.last.$2!.pct)}',
          ),
        ],
        PanelSection(
          fr ? 'Quiz par quiz' : 'Quiz by quiz',
          trailing: Text(fr ? 'Trait = moyenne de la classe' : 'Mark = class average', style: AppTypography.caption.copyWith(color: AppColors.textMuted)),
        ),
        if (rows.isEmpty)
          Text(fr ? 'Aucun quiz pour cette promotion.' : 'No quiz for this batch yet.', style: AppTypography.bodySmall.copyWith(color: AppColors.textMuted))
        else
          AdminCard(
            padding: const EdgeInsets.symmetric(horizontal: 14, vertical: 4),
            child: Column(
              children: [
                for (var i = 0; i < rows.length; i++) ...[
                  if (i > 0) const Divider(height: 1, color: AppColors.borderSoft),
                  Padding(
                    padding: const EdgeInsets.symmetric(vertical: 10),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.stretch,
                      children: [
                        Row(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text('#${rows[i].$1.order}', style: AppTypography.caption.copyWith(fontWeight: FontWeight.w800, color: AppColors.textMuted)),
                            const SizedBox(width: 8),
                            Expanded(
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Text(rows[i].$1.title, style: AppTypography.bodySmall.copyWith(fontWeight: FontWeight.w700, color: AppColors.ink)),
                                  Text(
                                    rows[i].$2 == null
                                        ? (fr ? 'Non rendu' : 'Not submitted')
                                        : (fr ? 'Rendu le ${AdminFmt.day(context, rows[i].$2!.submittedAt)}' : 'Submitted ${AdminFmt.day(context, rows[i].$2!.submittedAt)}'),
                                    style: AppTypography.caption.copyWith(color: rows[i].$2 == null ? AppColors.bad : AppColors.textMuted),
                                  ),
                                ],
                              ),
                            ),
                            const SizedBox(width: 8),
                            Column(
                              crossAxisAlignment: CrossAxisAlignment.end,
                              children: [
                                if (rows[i].$2 == null)
                                  Text('—', style: AppTypography.bodySmall.copyWith(color: AppColors.textSubtle, fontWeight: FontWeight.w800))
                                else
                                  InsightsScore(rows[i].$2!.pct, pass: pass),
                                if (rows[i].$2?.score != null && rows[i].$2?.max != null)
                                  Text(
                                    '${fmtPoints(rows[i].$2!.score)}/${fmtPoints(rows[i].$2!.max)}',
                                    style: AppTypography.caption.copyWith(color: AppColors.textMuted, fontSize: 11),
                                  ),
                              ],
                            ),
                          ],
                        ),
                        const SizedBox(height: 6),
                        InsightsBar(
                          value: rows[i].$2?.pct,
                          color: insightsToneColor(toneOf(rows[i].$2?.pct, pass)),
                          marker: rows[i].$1.avg,
                          height: 6,
                        ),
                      ],
                    ),
                  ),
                ],
              ],
            ),
          ),
      ],
    );
  }
}

class _Figure extends StatelessWidget {
  final String label;
  final String value;
  final Color valueColor;
  final String? sub;
  final Widget? bar;
  const _Figure({required this.label, required this.value, this.valueColor = AppColors.ink, this.sub, this.bar});

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(color: AppColors.pureWhite, borderRadius: BorderRadius.circular(12), border: Border.all(color: AppColors.border)),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(label, maxLines: 1, overflow: TextOverflow.ellipsis, style: AppTypography.caption.copyWith(color: AppColors.textMuted, fontWeight: FontWeight.w700)),
          const SizedBox(height: 6),
          FittedBox(
            fit: BoxFit.scaleDown,
            alignment: Alignment.centerLeft,
            child: Text(value, style: AppTypography.titleMedium.copyWith(fontWeight: FontWeight.w800, color: valueColor)),
          ),
          if (bar != null) ...[const SizedBox(height: 6), bar!],
          if (sub != null) ...[
            const SizedBox(height: 4),
            Text(sub!, maxLines: 2, overflow: TextOverflow.ellipsis, style: AppTypography.caption.copyWith(color: AppColors.textMuted, fontSize: 11)),
          ],
        ],
      ),
    );
  }
}

class _Callout extends StatelessWidget {
  final IconData icon;
  final Color color;
  final String label;
  final String text;
  const _Callout({required this.icon, required this.color, required this.label, required this.text});

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(color: color.withValues(alpha: 0.06), borderRadius: BorderRadius.circular(10), border: Border.all(color: color.withValues(alpha: 0.28))),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Icon(icon, size: 18, color: color),
          const SizedBox(width: 9),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(label, style: AppTypography.caption.copyWith(fontWeight: FontWeight.w800, color: color)),
                Text(text, style: AppTypography.bodySmall.copyWith(color: AppColors.ink)),
              ],
            ),
          ),
        ],
      ),
    );
  }
}
