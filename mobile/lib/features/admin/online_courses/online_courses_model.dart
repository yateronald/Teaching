import 'package:flutter/material.dart';
import 'package:intl/intl.dart';
import '../../../core/constants/app_colors.dart';
import '../common/admin_kit.dart';

bool _flag(dynamic v) => v == true || v == 1 || v == 'true';
String _normTier(String s) => (s == 'standard' || s == 'exam') ? s : 'premium';

class LearnModeInfo {
  final String mode; // 'free' | 'premium'
  final DateTime? updatedAt;
  final String updatedBy;
  final bool examSalesEnabled;
  final DateTime? examSalesUpdatedAt;
  final String examSalesUpdatedBy;

  const LearnModeInfo({
    required this.mode,
    this.updatedAt,
    this.updatedBy = '',
    this.examSalesEnabled = false,
    this.examSalesUpdatedAt,
    this.examSalesUpdatedBy = '',
  });

  bool get isFree => mode == 'free';

  factory LearnModeInfo.fromJson(Map<String, dynamic> m) => LearnModeInfo(
        mode: J.s(m['mode']) == 'premium' ? 'premium' : 'free',
        updatedAt: J.date(m['updated_at']),
        updatedBy: J.s(m['updated_by']),
        examSalesEnabled: _flag(m['exam_sales_enabled']),
        examSalesUpdatedAt: J.date(m['exam_sales_updated_at']),
        examSalesUpdatedBy: J.s(m['exam_sales_updated_by']),
      );
}

class OnlineStats {
  final int learners;
  final int totalPeople;
  final int portalPeople;
  final int newWeek;
  final int premiumPeople;
  final int standardPeople;
  final int examPeople;
  final int premiumTierPeople;

  /// People on the free trial of a new account, without a plan of their own.
  final int trialPeople;
  final int active7d;
  final int openRequests;
  /// New website learners in the last 30 days.
  final int newMonth;
  final int activeToday;
  final int active30d;

  const OnlineStats({
    required this.learners,
    required this.totalPeople,
    required this.portalPeople,
    required this.newWeek,
    required this.premiumPeople,
    required this.standardPeople,
    required this.examPeople,
    required this.premiumTierPeople,
    this.trialPeople = 0,
    required this.active7d,
    required this.openRequests,
    this.newMonth = 0,
    this.activeToday = 0,
    this.active30d = 0,
  });

  factory OnlineStats.fromJson(Map<String, dynamic> m) => OnlineStats(
        learners: J.i(m['learners']),
        totalPeople: J.i(m['total_people'] ?? m['learners']),
        portalPeople: J.i(m['portal_people']),
        newWeek: J.i(m['new_week']),
        premiumPeople: J.i(m['premium_people']),
        standardPeople: J.i(m['standard_people']),
        examPeople: J.i(m['exam_people']),
        premiumTierPeople: J.i(m['premium_tier_people'] ?? m['premium_people']),
        trialPeople: J.i(m['trial_people']),
        active7d: J.i(m['active_7d'] ?? m['new_week']),
        openRequests: J.i(m['open_requests']),
        newMonth: J.i(m['new_month']),
        activeToday: J.i(m['active_today']),
        active30d: J.i(m['active_30d']),
      );
}

class LearnerRow {
  final int id;
  final String firstName;
  final String lastName;
  final String email;
  final String role;
  final bool isActive;
  final DateTime? createdAt;
  final String signupSource;
  final bool emailVerified;
  final String learnAccess; // 'off' | 'free'
  final String country;
  final String whatsapp;
  final String frenchLevel;
  final bool googleLinked;
  final int? organizationId;
  final String organization;
  final String organizationAccess;
  final bool premium;
  final String premiumTier; // 'standard' | 'premium'
  final DateTime? premiumUntil;
  final String premiumSource;
  final bool premiumViaCompany;
  final int? requestId;
  final DateTime? requestedAt;
  final String requestMessage;
  final DateTime? lastSeenAt;
  /// Premium made of Standard and a separate Exam Simulator plan.
  final bool premiumCombined;
  /// When this website learner was made a student of the school (null otherwise).
  final DateTime? becameStudentAt;
  /// The day the free trial ends, while it runs (null otherwise).
  final DateTime? trialUntil;

  const LearnerRow({
    required this.id,
    required this.firstName,
    required this.lastName,
    required this.email,
    required this.role,
    required this.isActive,
    required this.createdAt,
    required this.signupSource,
    required this.emailVerified,
    required this.learnAccess,
    required this.country,
    required this.whatsapp,
    required this.frenchLevel,
    required this.googleLinked,
    required this.organizationId,
    required this.organization,
    required this.organizationAccess,
    required this.premium,
    required this.premiumTier,
    required this.premiumUntil,
    required this.premiumSource,
    required this.premiumViaCompany,
    required this.requestId,
    required this.requestedAt,
    required this.requestMessage,
    required this.lastSeenAt,
    this.premiumCombined = false,
    this.becameStudentAt,
    this.trialUntil,
  });

  String get fullName {
    final full = '$firstName $lastName'.trim();
    return full.isNotEmpty ? full : email;
  }

  bool get hasWebsiteAccess =>
      role == 'learner' || learnAccess == 'free' || organizationAccess == 'free';

  factory LearnerRow.fromJson(Map<String, dynamic> m) => LearnerRow(
        id: J.i(m['id']),
        firstName: J.s(m['first_name']),
        lastName: J.s(m['last_name']),
        email: J.s(m['email']),
        role: J.s(m['role']).isEmpty ? 'learner' : J.s(m['role']),
        isActive: m['is_active'] == null ? true : _flag(m['is_active']),
        createdAt: J.date(m['created_at']),
        signupSource: J.s(m['signup_source']),
        emailVerified: _flag(m['email_verified']),
        learnAccess: J.s(m['learn_access']) == 'free' ? 'free' : 'off',
        country: J.s(m['country']),
        whatsapp: J.s(m['whatsapp']),
        frenchLevel: J.s(m['french_level']),
        googleLinked: _flag(m['google_linked']),
        organizationId: m['organization_id'] == null ? null : J.i(m['organization_id']),
        organization: J.s(m['organization']),
        organizationAccess: J.s(m['organization_access']),
        premium: _flag(m['premium']),
        premiumTier: _normTier(J.s(m['premium_tier'])),
        premiumUntil: J.date(m['premium_until']),
        premiumSource: J.s(m['premium_source']),
        premiumViaCompany: _flag(m['premium_via_company']),
        requestId: m['request_id'] == null ? null : J.i(m['request_id']),
        requestedAt: J.date(m['requested_at']),
        requestMessage: J.s(m['request_message']),
        lastSeenAt: J.date(m['last_seen_at']),
        premiumCombined: _flag(m['premium_combined']),
        becameStudentAt: J.date(m['became_student_at']),
        trialUntil: J.date(m['trial_until']),
      );
}

/// A website learner made a student of the school, or not (migration 051):
/// the same account, with the student platform as well.
class StudentAccess {
  /// False until the database update that allows it has been applied.
  final bool ready;
  final bool isStudent;

  /// Set when a website learner was made a student (not for a student the school created).
  final DateTime? becameStudentAt;
  final String becameStudentBy;
  final bool canSwitch;

  /// False for an account that only signs in with Google.
  final bool hasPassword;

  /// The batches the student is in (lost when switched back).
  final int batches;

  const StudentAccess({
    required this.ready,
    required this.isStudent,
    required this.becameStudentAt,
    required this.becameStudentBy,
    required this.canSwitch,
    required this.hasPassword,
    required this.batches,
  });

  bool get formerLearner => becameStudentAt != null;

  factory StudentAccess.fromJson(Map<String, dynamic> m) => StudentAccess(
        ready: _flag(m['ready']),
        isStudent: _flag(m['is_student']),
        becameStudentAt: J.date(m['became_student_at']),
        becameStudentBy: J.s(m['became_student_by']).trim(),
        canSwitch: _flag(m['can_switch']),
        hasPassword: m['has_password'] == null ? true : _flag(m['has_password']),
        batches: J.i(m['batches']),
      );
}

class LearnerLicense {
  final int id;
  final String tier;
  final String source;
  final DateTime? startsAt;
  final DateTime? endsAt;
  final String reason;
  final DateTime? createdAt;
  final DateTime? revokedAt;
  final String revokeReason;
  final bool viaCompany;
  final bool active;
  final String createdByName;

  const LearnerLicense({
    required this.id,
    required this.tier,
    required this.source,
    required this.startsAt,
    required this.endsAt,
    required this.reason,
    required this.createdAt,
    required this.revokedAt,
    required this.revokeReason,
    required this.viaCompany,
    required this.active,
    required this.createdByName,
  });

  factory LearnerLicense.fromJson(Map<String, dynamic> m) => LearnerLicense(
        id: J.i(m['id']),
        tier: _normTier(J.s(m['tier'])),
        source: J.s(m['source']),
        startsAt: J.date(m['starts_at']),
        endsAt: J.date(m['ends_at']),
        reason: J.s(m['reason']),
        createdAt: J.date(m['created_at']),
        revokedAt: J.date(m['revoked_at']),
        revokeReason: J.s(m['revoke_reason']),
        viaCompany: _flag(m['via_company']),
        active: _flag(m['active']),
        createdByName: J.s(m['created_by_name']),
      );
}

class LearnerHistoryItem {
  final String action;
  final Map<String, dynamic> detail;
  final DateTime? createdAt;
  final String actorName;

  const LearnerHistoryItem({
    required this.action,
    required this.detail,
    required this.createdAt,
    required this.actorName,
  });

  factory LearnerHistoryItem.fromJson(Map<String, dynamic> m) => LearnerHistoryItem(
        action: J.s(m['action']),
        detail: J.map(m['detail']),
        createdAt: J.date(m['created_at']),
        actorName: J.s(m['actor_name']),
      );
}

class LearnerRequest {
  final int id;
  final String message;
  final String status;
  final DateTime? createdAt;

  const LearnerRequest({
    required this.id,
    required this.message,
    required this.status,
    required this.createdAt,
  });

  factory LearnerRequest.fromJson(Map<String, dynamic> m) => LearnerRequest(
        id: J.i(m['id']),
        message: J.s(m['message']),
        status: J.s(m['status']),
        createdAt: J.date(m['created_at']),
      );
}

class CreditScheduleInfo {
  final String tier;
  final String grantMode; // 'upfront' | 'monthly_drip'
  final int monthlyEe;
  final int monthlyEo;
  final int cyclesGranted;
  final int totalCycles;
  final int cyclesRemaining;
  final DateTime? lastGrantedAt;
  final DateTime? nextRenewalAt;
  final DateTime? expiresAt;

  const CreditScheduleInfo({
    required this.tier,
    required this.grantMode,
    required this.monthlyEe,
    required this.monthlyEo,
    required this.cyclesGranted,
    required this.totalCycles,
    required this.cyclesRemaining,
    this.lastGrantedAt,
    this.nextRenewalAt,
    this.expiresAt,
  });

  factory CreditScheduleInfo.fromJson(Map<String, dynamic> m) => CreditScheduleInfo(
        tier: J.s(m['tier']) == 'exam' ? 'exam' : 'premium',
        grantMode: J.s(m['grant_mode']) == 'upfront' ? 'upfront' : 'monthly_drip',
        monthlyEe: J.i(m['monthly_ee']),
        monthlyEo: J.i(m['monthly_eo']),
        cyclesGranted: J.i(m['cycles_granted']),
        totalCycles: J.i(m['total_cycles']),
        cyclesRemaining: J.i(m['cycles_remaining']),
        lastGrantedAt: J.date(m['last_granted_at']),
        nextRenewalAt: J.date(m['next_renewal_at']),
        expiresAt: J.date(m['expires_at']),
      );
}

class LearnerDetail {
  final int id;
  final String firstName;
  final String lastName;
  final String email;
  final String role;
  final bool isActive;
  final DateTime? createdAt;
  final String signupSource;
  final bool emailVerified;
  final bool googleLinked;
  final String country;
  final String whatsapp;
  final String frenchLevel;
  final String lang;
  final bool marketingOptIn;
  final String learnAccess;
  final int? orgId;
  final String orgName;
  final String orgLearnAccess;

  final String accessLevel; // 'visitor' | 'free' | 'exam' | 'premium'
  final String accessPlan; // 'visitor' | 'free' | 'trial' | 'standard' | 'exam' | 'premium'
  final bool accessWebsite;
  final DateTime? accessUntil;
  final String accessVia;
  final String accessTier;
  final DateTime? examUntil;
  final String examVia;
  final bool hasExamAccess;
  final String examTier;
  final int? aiCreditsEe;
  final int? aiCreditsEo;
  final CreditScheduleInfo? creditSchedule;

  /// Reading and listening series opened by a gift, still open today: gift_id, name, ce, co, ends_at.
  final List<Map<String, dynamic>> examSeries;

  final List<LearnerLicense> licenses;
  final List<LearnerHistoryItem> history;
  final List<LearnerRequest> requests;
  final int devices;
  final int lessonsOpened30d;

  /// What the learner wrote as their goal when signing up ('' when none).
  final String goal;
  /// Premium made of Standard and a separate Exam Simulator plan.
  final bool accessCombined;
  /// When the plan in effect ends (the first of the two dates when combined).
  final DateTime? planUntil;
  /// The plan left when a combined Premium ends: 'free' | 'standard' | 'exam' | 'premium' | ''.
  final String planAfter;
  /// The course plan (Standard or Premium), apart from the exam plan.
  final DateTime? coursesUntil;
  final String coursesVia;
  final bool hasCoursePlan;
  /// Learner ⇄ student switch; null from a server that does not send it.
  final StudentAccess? student;
  /// The free trial of a new account: state ('running' or 'ended'), days, starts_at, until, ce, co, ee, eo. Null when there is none to show.
  final Map<String, dynamic>? trial;

  const LearnerDetail({
    required this.id,
    required this.firstName,
    required this.lastName,
    required this.email,
    required this.role,
    required this.isActive,
    required this.createdAt,
    required this.signupSource,
    required this.emailVerified,
    required this.googleLinked,
    required this.country,
    required this.whatsapp,
    required this.frenchLevel,
    required this.lang,
    required this.marketingOptIn,
    required this.learnAccess,
    required this.orgId,
    required this.orgName,
    required this.orgLearnAccess,
    required this.accessLevel,
    required this.accessPlan,
    required this.accessWebsite,
    required this.accessUntil,
    required this.accessVia,
    required this.accessTier,
    this.examUntil,
    this.examVia = '',
    this.hasExamAccess = false,
    this.examTier = '',
    this.aiCreditsEe,
    this.aiCreditsEo,
    this.creditSchedule,
    this.examSeries = const [],
    required this.licenses,
    required this.history,
    required this.requests,
    required this.devices,
    required this.lessonsOpened30d,
    this.goal = '',
    this.accessCombined = false,
    this.planUntil,
    this.planAfter = '',
    this.coursesUntil,
    this.coursesVia = '',
    this.hasCoursePlan = false,
    this.student,
    this.trial,
  });

  bool get trialRunning => trial != null && J.s(trial!['state']) == 'running';

  String get fullName {
    final full = '$firstName $lastName'.trim();
    return full.isNotEmpty ? full : email;
  }

  factory LearnerDetail.fromJson(Map<String, dynamic> m) {
    final u = J.map(m['user']);
    final org = J.map(u['organization']);
    final access = J.map(m['access']);
    final prem = J.map(access['premium']);
    final examMap = access['exam'] is Map ? J.map(access['exam']) : null;
    final exam = examMap ?? const <String, dynamic>{};
    final creditsMap = m['ai_credits'] is Map ? J.map(m['ai_credits']) : null;
    final schedMap = m['credit_schedule'] is Map ? J.map(m['credit_schedule']) : null;
    final tier = J.s(access['plan']).isNotEmpty
        ? J.s(access['plan'])
        : (J.s(prem['tier']).isNotEmpty ? J.s(prem['tier']) : 'free');
    return LearnerDetail(
      id: J.i(u['id']),
      firstName: J.s(u['first_name']),
      lastName: J.s(u['last_name']),
      email: J.s(u['email']),
      role: J.s(u['role']).isEmpty ? 'learner' : J.s(u['role']),
      isActive: u['is_active'] == null ? true : _flag(u['is_active']),
      createdAt: J.date(u['created_at']),
      signupSource: J.s(u['signup_source']),
      emailVerified: _flag(u['email_verified']),
      googleLinked: _flag(u['google_linked']),
      country: J.s(u['country']),
      whatsapp: J.s(u['whatsapp']),
      frenchLevel: J.s(u['french_level']),
      lang: J.s(u['lang']),
      marketingOptIn: _flag(u['marketing_opt_in']),
      learnAccess: J.s(u['learn_access']) == 'free' ? 'free' : 'off',
      orgId: org['id'] == null ? null : J.i(org['id']),
      orgName: J.s(org['name']),
      orgLearnAccess: J.s(org['learn_access']),
      accessLevel: J.s(access['level']),
      accessPlan: tier,
      accessWebsite: _flag(access['website']),
      accessUntil: J.date(prem['until']) ?? J.date(exam['until']),
      accessVia: J.s(prem['via']).isNotEmpty ? J.s(prem['via']) : J.s(exam['via']),
      accessTier: _normTier(J.s(prem['tier']).isNotEmpty ? J.s(prem['tier']) : tier),
      examUntil: J.date(exam['until']),
      examVia: J.s(exam['via']),
      hasExamAccess: examMap != null && examMap.isNotEmpty,
      examTier: J.s(exam['tier']),
      aiCreditsEe: creditsMap == null ? null : J.i(creditsMap['ee']),
      aiCreditsEo: creditsMap == null ? null : J.i(creditsMap['eo']),
      examSeries: J.list(m['exam_series']),
      creditSchedule: schedMap == null ? null : CreditScheduleInfo.fromJson(schedMap),
      licenses: J.list(m['licenses']).map(LearnerLicense.fromJson).toList(),
      history: J.list(m['history']).map(LearnerHistoryItem.fromJson).toList(),
      requests: J.list(m['requests']).map(LearnerRequest.fromJson).toList(),
      devices: J.i(m['devices']),
      lessonsOpened30d: J.i(m['lessons_opened_30d']),
      goal: J.s(u['goal']).trim(),
      accessCombined: _flag(access['combined']),
      planUntil: J.date(access['plan_until']),
      planAfter: J.s(access['after']),
      coursesUntil: J.date(prem['until']),
      coursesVia: J.s(prem['via']),
      hasCoursePlan: access['premium'] is Map,
      student: m['student'] is Map ? StudentAccess.fromJson(J.map(m['student'])) : null,
      trial: access['trial'] is Map ? J.map(access['trial']) : null,
    );
  }
}

class OnlineCompanyRow {
  final int id;
  final String name;
  final String status;
  final String learnAccess; // 'off' | 'free'
  final int accounts;
  final bool premium;
  final String premiumTier; // 'standard' | 'premium'
  final DateTime? premiumUntil;

  const OnlineCompanyRow({
    required this.id,
    required this.name,
    required this.status,
    required this.learnAccess,
    required this.accounts,
    required this.premium,
    required this.premiumTier,
    required this.premiumUntil,
  });

  factory OnlineCompanyRow.fromJson(Map<String, dynamic> m) => OnlineCompanyRow(
        id: J.i(m['id']),
        name: J.s(m['name']),
        status: J.s(m['status']),
        learnAccess: J.s(m['learn_access']) == 'free' ? 'free' : 'off',
        accounts: J.i(m['accounts']),
        premium: _flag(m['premium']),
        premiumTier: _normTier(J.s(m['premium_tier'])),
        premiumUntil: J.date(m['premium_until']),
      );
}

class PeriodCatalog {
  final String code;
  final int amount;
  final String currency;
  final int days;
  final int discountPct;
  final int eeCredits;
  final int eoCredits;
  final bool recurring;
  final bool active;
  final String paystackPlanCode;

  const PeriodCatalog({
    required this.code,
    required this.amount,
    required this.currency,
    required this.days,
    required this.discountPct,
    this.eeCredits = 0,
    this.eoCredits = 0,
    required this.recurring,
    required this.active,
    this.paystackPlanCode = '',
  });

  factory PeriodCatalog.fromJson(
    Map<String, dynamic> m, {
    required String fallbackCode,
    required int fallbackDays,
    required int fallbackAmount,
    int fallbackEe = 0,
    int fallbackEo = 0,
    bool fallbackActive = true,
  }) =>
      PeriodCatalog(
        code: J.s(m['code']).isEmpty ? fallbackCode : J.s(m['code']),
        amount: m['amount'] == null ? fallbackAmount : J.i(m['amount']),
        currency: J.s(m['currency']).isEmpty ? 'USD' : J.s(m['currency']),
        days: m['days'] == null ? fallbackDays : J.i(m['days']),
        discountPct: J.i(m['discount_pct']),
        eeCredits: m['ee_credits'] == null ? fallbackEe : J.i(m['ee_credits']),
        eoCredits: m['eo_credits'] == null ? fallbackEo : J.i(m['eo_credits']),
        recurring: _flag(m['recurring']),
        active: m['active'] == null ? fallbackActive : _flag(m['active']),
        paystackPlanCode: J.s(m['paystack_plan_code']),
      );
}

/// A plan shown to learners as a special offer until the close of [endsOn] (YYYY-MM-DD, UTC).
/// [active] is false once that day is over (the server keeps the date to show it to the team).
class SpecialOffer {
  final String endsOn;
  final bool active;
  const SpecialOffer({required this.endsOn, required this.active});

  static SpecialOffer? fromJson(dynamic v) {
    if (v is! Map) return null;
    final m = J.map(v);
    final day = J.s(m['ends_on']);
    if (!RegExp(r'^\d{4}-\d{2}-\d{2}$').hasMatch(day)) return null;
    return SpecialOffer(endsOn: day, active: m['active'] == null ? true : _flag(m['active']));
  }
}

class TierCatalog {
  final bool active;
  final PeriodCatalog monthly;
  final PeriodCatalog quarterly;
  final PeriodCatalog semiannual;
  final PeriodCatalog yearly;
  final SpecialOffer? special;

  const TierCatalog({
    required this.active,
    required this.monthly,
    required this.quarterly,
    required this.semiannual,
    required this.yearly,
    this.special,
  });

  PeriodCatalog period(String key) => switch (key) {
        'quarterly' => quarterly,
        'semiannual' => semiannual,
        'yearly' => yearly,
        _ => monthly,
      };

  factory TierCatalog.fromJson(Map<String, dynamic> m, String tierKey) {
    final p = J.map(m['periods']);
    final std = tierKey == 'standard';
    final exm = tierKey == 'exam';
    return TierCatalog(
      active: m['active'] == null ? true : _flag(m['active']),
      special: SpecialOffer.fromJson(m['special']),
      monthly: PeriodCatalog.fromJson(
        J.map(p['monthly']),
        fallbackCode: '$tierKey-monthly',
        fallbackDays: 30,
        fallbackAmount: std ? 999 : (exm ? 1299 : 1499),
        fallbackEe: exm ? 15 : 0,
        fallbackEo: exm ? 15 : 0,
      ),
      quarterly: PeriodCatalog.fromJson(
        J.map(p['quarterly']),
        fallbackCode: '$tierKey-quarterly',
        fallbackDays: 90,
        fallbackAmount: std ? 2697 : (exm ? 3507 : 4047),
        fallbackEe: exm ? 35 : 0,
        fallbackEo: exm ? 35 : 0,
        fallbackActive: !exm,
      ),
      semiannual: PeriodCatalog.fromJson(
        J.map(p['semiannual']),
        fallbackCode: '$tierKey-semiannual',
        fallbackDays: 180,
        fallbackAmount: std ? 5095 : (exm ? 6625 : 7645),
        fallbackEe: exm ? 60 : 0,
        fallbackEo: exm ? 60 : 0,
      ),
      yearly: PeriodCatalog.fromJson(
        J.map(p['yearly']),
        fallbackCode: '$tierKey-yearly',
        fallbackDays: 365,
        fallbackAmount: std ? 9590 : (exm ? 12470 : 14390),
        fallbackEe: exm ? 120 : 0,
        fallbackEo: exm ? 120 : 0,
      ),
    );
  }
}

class PlanCatalog {
  final bool configured;
  final String currency;
  final int quarterlyDiscount;
  final int semiannualDiscount;
  final int yearlyDiscount;
  final int premiumAiCredits;
  final int premiumEeCredits;
  final int premiumEoCredits;
  final TierCatalog standard;
  final TierCatalog exam;
  final TierCatalog premium;

  const PlanCatalog({
    required this.configured,
    required this.currency,
    required this.quarterlyDiscount,
    required this.semiannualDiscount,
    required this.yearlyDiscount,
    required this.premiumAiCredits,
    required this.premiumEeCredits,
    required this.premiumEoCredits,
    required this.standard,
    required this.exam,
    required this.premium,
  });

  factory PlanCatalog.defaults() => PlanCatalog(
        configured: false,
        currency: 'USD',
        quarterlyDiscount: 10,
        semiannualDiscount: 15,
        yearlyDiscount: 20,
        premiumAiCredits: 30,
        premiumEeCredits: 30,
        premiumEoCredits: 30,
        standard: TierCatalog.fromJson(const {}, 'standard'),
        exam: TierCatalog.fromJson(const {}, 'exam'),
        premium: TierCatalog.fromJson(const {}, 'premium'),
      );

  factory PlanCatalog.fromJson(Map<String, dynamic> m) {
    final disc = J.map(m['discounts']);
    final tiers = J.map(m['tiers']);
    final aiBase = m['premium_ai_credits'] == null ? 30 : J.i(m['premium_ai_credits']);
    final ee = m['premium_ee_credits'] == null ? aiBase : J.i(m['premium_ee_credits']);
    final eo = m['premium_eo_credits'] == null ? aiBase : J.i(m['premium_eo_credits']);
    return PlanCatalog(
      configured: _flag(m['configured']),
      currency: J.s(m['currency']).isEmpty ? 'USD' : J.s(m['currency']),
      quarterlyDiscount: m.containsKey('discounts') ? J.i(disc['quarterly']) : 10,
      semiannualDiscount: disc.containsKey('semiannual') ? J.i(disc['semiannual']) : 15,
      yearlyDiscount: m.containsKey('discounts') ? J.i(disc['yearly']) : 20,
      premiumAiCredits: aiBase,
      premiumEeCredits: ee,
      premiumEoCredits: eo,
      standard: TierCatalog.fromJson(J.map(tiers['standard']), 'standard'),
      exam: TierCatalog.fromJson(J.map(tiers['exam']), 'exam'),
      premium: TierCatalog.fromJson(J.map(tiers['premium']), 'premium'),
    );
  }
}

class OfferRow {
  final int id;
  final String code;
  final String nameEn;
  final String nameFr;
  final String descriptionEn;
  final String descriptionFr;
  final String planTier;
  final String? billingPeriod;
  final int discountPct;
  final int eeCredits;
  final int eoCredits;
  final int days;
  final int amount;
  final String currency;
  final bool recurring;
  final String paystackPlanCode;
  final bool active;
  final int sort;

  const OfferRow({
    required this.id,
    required this.code,
    required this.nameEn,
    required this.nameFr,
    required this.descriptionEn,
    required this.descriptionFr,
    required this.planTier,
    required this.billingPeriod,
    required this.discountPct,
    this.eeCredits = 0,
    this.eoCredits = 0,
    required this.days,
    required this.amount,
    required this.currency,
    required this.recurring,
    required this.paystackPlanCode,
    required this.active,
    required this.sort,
  });

  factory OfferRow.fromJson(Map<String, dynamic> m) => OfferRow(
        id: J.i(m['id']),
        code: J.s(m['code']),
        nameEn: J.s(m['name_en']),
        nameFr: J.s(m['name_fr']),
        descriptionEn: J.s(m['description_en']),
        descriptionFr: J.s(m['description_fr']),
        planTier: _normTier(J.s(m['plan_tier'])),
        billingPeriod: J.s(m['billing_period']).isEmpty ? null : J.s(m['billing_period']),
        discountPct: J.i(m['discount_pct']),
        eeCredits: J.i(m['ee_credits']),
        eoCredits: J.i(m['eo_credits']),
        days: J.i(m['days']),
        amount: J.i(m['amount']),
        currency: J.s(m['currency']).isEmpty ? 'USD' : J.s(m['currency']),
        recurring: _flag(m['recurring']),
        paystackPlanCode: J.s(m['paystack_plan_code']),
        active: _flag(m['active']),
        sort: J.i(m['sort']),
      );
}

class BillingInfo {
  final String mode; // 'live' | 'test' | 'off'
  final String learnMode;
  final String callbackUrl;
  final String webhookUrl;
  final List<String> currencies;
  final List<String> merchantCurrencies;
  final double? fxUsdXofRate;
  final String fxSource;
  final PlanCatalog catalog;
  final List<OfferRow> offers;
  final int statsPaid;
  final int statsReview;
  final int statsSubscriptions;
  final int statsProblems;

  /// The payment company that serves the checkout: 'paystack' | 'polar'.
  final String provider;
  /// 'admin' (chosen in the console), 'env' or 'default' (nobody chose yet).
  final String providerSource;
  final DateTime? providerUpdatedAt;
  final String providerUpdatedBy;
  /// What each company still needs before it can be used (null: not told).
  final PayCompanyStatus? paystackStatus;
  final PayCompanyStatus? polarStatus;
  /// Only told while Polar is the company in use.
  final bool? polarWebhookReady;
  final bool? polarSchemaReady;
  final PolarSyncInfo? polarSync;
  final String webhookUrlPaystack;
  final String webhookUrlPolar;
  final bool examSalesEnabled;

  const BillingInfo({
    required this.mode,
    required this.learnMode,
    required this.callbackUrl,
    required this.webhookUrl,
    required this.currencies,
    required this.merchantCurrencies,
    required this.fxUsdXofRate,
    required this.fxSource,
    required this.catalog,
    required this.offers,
    required this.statsPaid,
    required this.statsReview,
    required this.statsSubscriptions,
    required this.statsProblems,
    this.provider = 'paystack',
    this.providerSource = 'default',
    this.providerUpdatedAt,
    this.providerUpdatedBy = '',
    this.paystackStatus,
    this.polarStatus,
    this.polarWebhookReady,
    this.polarSchemaReady,
    this.polarSync,
    this.webhookUrlPaystack = '',
    this.webhookUrlPolar = '',
    this.examSalesEnabled = false,
  });

  bool get isPolar => provider == 'polar';

  /// 'Paystack' or 'Polar': the name to write wherever the company is named.
  String get companyName => OnlineFmt.companyName(provider);

  PayCompanyStatus? statusOf(String company) => company == 'polar' ? polarStatus : paystackStatus;

  /// The same answer with the plans, the offers or the Polar comparison replaced.
  BillingInfo copyWith({PlanCatalog? catalog, List<OfferRow>? offers, PolarSyncInfo? polarSync}) => BillingInfo(
        mode: mode,
        learnMode: learnMode,
        callbackUrl: callbackUrl,
        webhookUrl: webhookUrl,
        currencies: currencies,
        merchantCurrencies: merchantCurrencies,
        fxUsdXofRate: fxUsdXofRate,
        fxSource: fxSource,
        catalog: catalog ?? this.catalog,
        offers: offers ?? this.offers,
        statsPaid: statsPaid,
        statsReview: statsReview,
        statsSubscriptions: statsSubscriptions,
        statsProblems: statsProblems,
        provider: provider,
        providerSource: providerSource,
        providerUpdatedAt: providerUpdatedAt,
        providerUpdatedBy: providerUpdatedBy,
        paystackStatus: paystackStatus,
        polarStatus: polarStatus,
        polarWebhookReady: polarWebhookReady,
        polarSchemaReady: polarSchemaReady,
        polarSync: polarSync ?? this.polarSync,
        webhookUrlPaystack: webhookUrlPaystack,
        webhookUrlPolar: webhookUrlPolar,
        examSalesEnabled: examSalesEnabled,
      );

  bool get canAutoConvertUsd => merchantCurrencies.contains('XOF') && !merchantCurrencies.contains('USD');

  factory BillingInfo.fromJson(Map<String, dynamic> m) {
    final fx = J.map(m['fx_usd_xof']);
    final stats = J.map(m['stats']);
    final cat = m['catalog'] is Map ? PlanCatalog.fromJson(J.map(m['catalog'])) : PlanCatalog.defaults();
    final curList = (m['currencies'] as List?)?.map((e) => '$e').where((e) => e.isNotEmpty).toList() ?? ['USD', 'EUR', 'CAD', 'XOF'];
    final mCurList = (m['merchant_currencies'] as List?)?.map((e) => '$e').where((e) => e.isNotEmpty).toList() ?? [];
    final companies = J.map(m['providers']);
    final polar = m['polar'] is Map ? J.map(m['polar']) : null;
    final hooks = J.map(m['webhook_urls']);
    return BillingInfo(
      mode: J.s(m['mode']).isEmpty ? 'off' : J.s(m['mode']),
      learnMode: J.s(m['learn_mode']) == 'premium' ? 'premium' : 'free',
      callbackUrl: J.s(m['callback_url']),
      webhookUrl: J.s(m['webhook_url']),
      currencies: curList,
      merchantCurrencies: mCurList,
      fxUsdXofRate: fx['rate'] == null ? null : J.n(fx['rate']).toDouble(),
      fxSource: J.s(fx['source']),
      catalog: cat,
      offers: J.list(m['offers']).map(OfferRow.fromJson).toList(),
      statsPaid: J.i(stats['paid']),
      statsReview: J.i(stats['review']),
      statsSubscriptions: J.i(stats['subscriptions']),
      statsProblems: J.i(stats['problems']),
      provider: J.s(m['provider']) == 'polar' ? 'polar' : 'paystack',
      providerSource: J.s(m['provider_source']).isEmpty ? 'default' : J.s(m['provider_source']),
      providerUpdatedAt: J.date(m['provider_updated_at']),
      providerUpdatedBy: J.s(m['provider_updated_by']).trim(),
      paystackStatus: companies['paystack'] is Map ? PayCompanyStatus.fromJson(J.map(companies['paystack'])) : null,
      polarStatus: companies['polar'] is Map ? PayCompanyStatus.fromJson(J.map(companies['polar'])) : null,
      polarWebhookReady: polar == null ? null : _flag(polar['webhook_ready']),
      polarSchemaReady: polar == null ? null : _flag(polar['schema_ready']),
      polarSync: m['polar_sync'] is Map ? PolarSyncInfo.fromJson(J.map(m['polar_sync'])) : null,
      webhookUrlPaystack: J.s(hooks['paystack']),
      webhookUrlPolar: J.s(hooks['polar']),
      examSalesEnabled: _flag(m['exam_sales_enabled']),
    );
  }
}

/// One payment company (Paystack or Polar): can it serve the checkout, and if
/// not, what is still missing on the server.
class PayCompanyStatus {
  final bool ready;
  final String mode; // 'live' | 'test' | 'off'
  /// 'api_key', 'webhook_secret', 'migration_048', 'sandbox_on_live_server'.
  final List<String> missing;

  const PayCompanyStatus({required this.ready, required this.mode, this.missing = const []});

  factory PayCompanyStatus.fromJson(Map<String, dynamic> m) => PayCompanyStatus(
        ready: _flag(m['ready']),
        mode: J.s(m['mode']).isEmpty ? 'off' : J.s(m['mode']),
        missing: (m['missing'] as List?)?.map((e) => '$e').where((e) => e.isNotEmpty).toList() ?? const [],
      );
}

/// One plan of the last comparison with Polar's products.
class PolarSyncResult {
  final String code;
  final int amount;
  final String change; // 'created' | 'updated' | 'unchanged' | 'archived' | 'error'
  final String error;

  const PolarSyncResult({required this.code, required this.amount, required this.change, this.error = ''});

  factory PolarSyncResult.fromJson(Map<String, dynamic> m) => PolarSyncResult(
        code: J.s(m['code']),
        amount: J.i(m['amount']),
        change: J.s(m['change']),
        error: J.s(m['error']),
      );
}

/// The last comparison of the plans with Polar's products (Polar's products
/// are a copy of the plans; the server corrects them after every change).
class PolarSyncInfo {
  final bool configured;
  final bool running;
  final DateTime? at;
  /// null: not compared yet since the server started.
  final bool? ok;
  final String error;
  final int created;
  final int updated;
  final int unchanged;
  final int archived;
  final int failed;
  final List<PolarSyncResult> results;

  const PolarSyncInfo({
    required this.configured,
    required this.running,
    this.at,
    this.ok,
    this.error = '',
    this.created = 0,
    this.updated = 0,
    this.unchanged = 0,
    this.archived = 0,
    this.failed = 0,
    this.results = const [],
  });

  int get changed => created + updated + archived;

  factory PolarSyncInfo.fromJson(Map<String, dynamic> m) => PolarSyncInfo(
        configured: _flag(m['configured']),
        running: _flag(m['running']),
        at: J.date(m['at']),
        ok: m['ok'] == null ? null : _flag(m['ok']),
        error: J.s(m['error']),
        created: J.i(m['created']),
        updated: J.i(m['updated']),
        unchanged: J.i(m['unchanged']),
        archived: J.i(m['archived']),
        failed: J.i(m['failed']),
        results: J.list(m['results']).map(PolarSyncResult.fromJson).toList(),
      );
}

class PaymentRow {
  final int id;
  final String reference;
  final int amount;
  final String currency;
  final int displayAmount;
  final String displayCurrency;
  final String invoiceNumber;
  final int days;
  final String status;
  final String statusDetail;
  final DateTime? createdAt;
  final DateTime? paidAt;
  final bool renewal;
  final String firstName;
  final String lastName;
  final String email;
  final String offer;
  final DateTime? premiumUntil;
  /// The company that took this payment: 'paystack' | 'polar'.
  final String provider;
  /// How it was paid, as the company says it (card, mobile_money…).
  final String channel;
  final int? userId;

  const PaymentRow({
    required this.id,
    required this.reference,
    required this.amount,
    required this.currency,
    required this.displayAmount,
    required this.displayCurrency,
    required this.invoiceNumber,
    required this.days,
    required this.status,
    required this.statusDetail,
    required this.createdAt,
    required this.paidAt,
    required this.renewal,
    required this.firstName,
    required this.lastName,
    required this.email,
    required this.offer,
    required this.premiumUntil,
    this.provider = 'paystack',
    this.channel = '',
    this.userId,
  });

  bool get isPolar => provider == 'polar';

  String get learnerName {
    final full = '$firstName $lastName'.trim();
    return full.isNotEmpty ? full : email;
  }

  factory PaymentRow.fromJson(Map<String, dynamic> m) => PaymentRow(
        id: J.i(m['id']),
        reference: J.s(m['reference']),
        amount: J.i(m['amount']),
        currency: J.s(m['currency']).isEmpty ? 'USD' : J.s(m['currency']),
        displayAmount: m['display_amount'] == null ? J.i(m['amount']) : J.i(m['display_amount']),
        displayCurrency: J.s(m['display_currency']).isEmpty ? (J.s(m['currency']).isEmpty ? 'USD' : J.s(m['currency'])) : J.s(m['display_currency']),
        invoiceNumber: J.s(m['invoice_number']),
        days: J.i(m['days']),
        status: J.s(m['status']),
        statusDetail: J.s(m['status_detail']),
        createdAt: J.date(m['created_at']),
        paidAt: J.date(m['paid_at']),
        renewal: _flag(m['renewal']),
        firstName: J.s(m['first_name']),
        lastName: J.s(m['last_name']),
        email: J.s(m['email']),
        offer: J.s(m['offer']),
        premiumUntil: J.date(m['premium_until']),
        provider: J.s(m['provider']) == 'polar' ? 'polar' : 'paystack',
        channel: J.s(m['channel']),
        userId: m['user_id'] == null ? null : J.i(m['user_id']),
      );
}

class RevenueBucket {
  final String currency;
  final int amount;
  const RevenueBucket({required this.currency, required this.amount});
}

class PaymentsSummary {
  final int all;
  final int success;
  final int review;
  final int failed;
  final int refunded;
  final int initialized;
  final List<RevenueBucket> revenue;

  const PaymentsSummary({
    required this.all,
    required this.success,
    required this.review,
    required this.failed,
    required this.refunded,
    required this.initialized,
    required this.revenue,
  });

  factory PaymentsSummary.fromJson(Map<String, dynamic> m) => PaymentsSummary(
        all: J.i(m['all']),
        success: J.i(m['success']),
        review: J.i(m['review']),
        failed: J.i(m['failed']),
        refunded: J.i(m['refunded']),
        initialized: J.i(m['initialized']),
        revenue: J
            .list(m['revenue'])
            .map((r) => RevenueBucket(currency: J.s(r['currency']).isEmpty ? 'USD' : J.s(r['currency']), amount: J.i(r['amount'])))
            .toList(),
      );
}

class PeriodDraft {
  double price;
  int discountPct;
  int days;
  bool active;
  int eeCredits;
  int eoCredits;
  bool recurring;
  String paystackPlanCode;

  PeriodDraft({
    required this.price,
    required this.discountPct,
    required this.days,
    this.active = true,
    this.eeCredits = 0,
    this.eoCredits = 0,
    required this.recurring,
    required this.paystackPlanCode,
  });

  PeriodDraft copy() => PeriodDraft(
        price: price,
        discountPct: discountPct,
        days: days,
        active: active,
        eeCredits: eeCredits,
        eoCredits: eoCredits,
        recurring: recurring,
        paystackPlanCode: paystackPlanCode,
      );

  Map<String, dynamic> toPayload() => {
        'amount': (price * 100).round(),
        'days': days,
        'discount_pct': discountPct,
        'active': active,
        'ee_credits': eeCredits,
        'eo_credits': eoCredits,
        'recurring': recurring,
        'paystack_plan_code': paystackPlanCode.trim().isEmpty ? null : paystackPlanCode.trim(),
      };
}

class TierDraft {
  bool active;
  final PeriodDraft monthly;
  final PeriodDraft quarterly;
  final PeriodDraft semiannual;
  final PeriodDraft yearly;

  /// Special offer: ticked needs its last day ([specialEndsOn], YYYY-MM-DD).
  bool specialOn;
  String? specialEndsOn;

  /// The last special offer, already over (shown as a hint only).
  final String? specialEnded;

  TierDraft({
    required this.active,
    required this.monthly,
    required this.quarterly,
    required this.semiannual,
    required this.yearly,
    this.specialOn = false,
    this.specialEndsOn,
    this.specialEnded,
  });

  PeriodDraft period(String key) => switch (key) {
        'quarterly' => quarterly,
        'semiannual' => semiannual,
        'yearly' => yearly,
        _ => monthly,
      };

  TierDraft copy() => TierDraft(
        active: active,
        monthly: monthly.copy(),
        quarterly: quarterly.copy(),
        semiannual: semiannual.copy(),
        yearly: yearly.copy(),
        specialOn: specialOn,
        specialEndsOn: specialEndsOn,
        specialEnded: specialEnded,
      );

  Map<String, dynamic> toPayload() => {
        'active': active,
        'special': specialOn ? {'on': true, 'ends_on': specialEndsOn} : {'on': false},
        'periods': {
          'monthly': {...monthly.toPayload(), 'days': monthly.days > 0 ? monthly.days : 30, 'discount_pct': 0},
          'quarterly': {...quarterly.toPayload(), 'days': quarterly.days > 0 ? quarterly.days : 90},
          'semiannual': {...semiannual.toPayload(), 'days': semiannual.days > 0 ? semiannual.days : 180},
          'yearly': {...yearly.toPayload(), 'days': yearly.days > 0 ? yearly.days : 365},
        },
      };
}

class PlanDraft {
  String currency;
  int quarterlyDiscount;
  int semiannualDiscount;
  int yearlyDiscount;
  int premiumAiCredits;
  int premiumEeCredits;
  int premiumEoCredits;
  final TierDraft standard;
  final TierDraft exam;
  final TierDraft premium;

  PlanDraft({
    required this.currency,
    required this.quarterlyDiscount,
    required this.semiannualDiscount,
    required this.yearlyDiscount,
    required this.premiumAiCredits,
    required this.premiumEeCredits,
    required this.premiumEoCredits,
    required this.standard,
    required this.exam,
    required this.premium,
  });

  TierDraft tier(String key) => switch (key) {
        'standard' => standard,
        'exam' => exam,
        _ => premium,
      };

  PlanDraft copy() => PlanDraft(
        currency: currency,
        quarterlyDiscount: quarterlyDiscount,
        semiannualDiscount: semiannualDiscount,
        yearlyDiscount: yearlyDiscount,
        premiumAiCredits: premiumAiCredits,
        premiumEeCredits: premiumEeCredits,
        premiumEoCredits: premiumEoCredits,
        standard: standard.copy(),
        exam: exam.copy(),
        premium: premium.copy(),
      );

  factory PlanDraft.fromCatalog(PlanCatalog? c) {
    final src = c ?? PlanCatalog.defaults();
    TierDraft mapTier(TierCatalog t, int qDisc, int sDisc, int yDisc) => TierDraft(
          active: t.active,
          specialOn: t.special?.active == true,
          specialEndsOn: t.special?.active == true ? t.special!.endsOn : null,
          specialEnded: t.special != null && !t.special!.active ? t.special!.endsOn : null,
          monthly: PeriodDraft(
            price: t.monthly.amount / 100.0,
            discountPct: 0,
            days: t.monthly.days,
            active: t.monthly.active,
            eeCredits: t.monthly.eeCredits,
            eoCredits: t.monthly.eoCredits,
            recurring: t.monthly.recurring,
            paystackPlanCode: t.monthly.paystackPlanCode,
          ),
          quarterly: PeriodDraft(
            price: t.quarterly.amount / 100.0,
            discountPct: t.quarterly.discountPct > 0 || src.configured ? t.quarterly.discountPct : qDisc,
            days: t.quarterly.days,
            active: t.quarterly.active,
            eeCredits: t.quarterly.eeCredits,
            eoCredits: t.quarterly.eoCredits,
            recurring: t.quarterly.recurring,
            paystackPlanCode: t.quarterly.paystackPlanCode,
          ),
          semiannual: PeriodDraft(
            price: t.semiannual.amount / 100.0,
            discountPct: t.semiannual.discountPct > 0 || src.configured ? t.semiannual.discountPct : sDisc,
            days: t.semiannual.days,
            active: t.semiannual.active,
            eeCredits: t.semiannual.eeCredits,
            eoCredits: t.semiannual.eoCredits,
            recurring: t.semiannual.recurring,
            paystackPlanCode: t.semiannual.paystackPlanCode,
          ),
          yearly: PeriodDraft(
            price: t.yearly.amount / 100.0,
            discountPct: t.yearly.discountPct > 0 || src.configured ? t.yearly.discountPct : yDisc,
            days: t.yearly.days,
            active: t.yearly.active,
            eeCredits: t.yearly.eeCredits,
            eoCredits: t.yearly.eoCredits,
            recurring: t.yearly.recurring,
            paystackPlanCode: t.yearly.paystackPlanCode,
          ),
        );
    return PlanDraft(
      currency: src.currency,
      quarterlyDiscount: src.quarterlyDiscount,
      semiannualDiscount: src.semiannualDiscount,
      yearlyDiscount: src.yearlyDiscount,
      premiumAiCredits: src.premiumAiCredits,
      premiumEeCredits: src.premiumEeCredits,
      premiumEoCredits: src.premiumEoCredits,
      standard: mapTier(src.standard, src.quarterlyDiscount, src.semiannualDiscount, src.yearlyDiscount),
      exam: mapTier(src.exam, src.quarterlyDiscount, src.semiannualDiscount, src.yearlyDiscount),
      premium: mapTier(src.premium, src.quarterlyDiscount, src.semiannualDiscount, src.yearlyDiscount),
    );
  }

  Map<String, dynamic> toPayload() => {
        'currency': currency,
        'discounts': {
          'quarterly': quarterlyDiscount,
          'semiannual': semiannualDiscount,
          'yearly': yearlyDiscount,
        },
        'premium_ai_credits': premiumEeCredits,
        'premium_ee_credits': premiumEeCredits,
        'premium_eo_credits': premiumEoCredits,
        'tiers': {
          'standard': standard.toPayload(),
          'exam': exam.toPayload(),
          'premium': premium.toPayload(),
        },
      };
}

class OnlineFmt {
  OnlineFmt._();

  static const zeroDecimalCurrencies = {'XOF', 'RWF'};

  /// 'Paystack' or 'Polar' from the company's key.
  static String companyName(String provider) => provider == 'polar' ? 'Polar' : 'Paystack';

  /// The plan codes the plans studio writes itself; any other offer row is a custom one.
  static bool isCanonicalOfferCode(String code) =>
      RegExp(r'^(standard|exam|premium)-(monthly|quarterly|semiannual|yearly)$').hasMatch(code);

  static String periodLabel(String? period, bool fr) => switch (period) {
        'monthly' => fr ? 'Mensuel' : 'Monthly',
        'quarterly' => fr ? 'Trimestriel' : 'Quarterly',
        'semiannual' => fr ? 'Semestriel' : 'Semiannual',
        'yearly' => fr ? 'Annuel' : 'Yearly',
        _ => fr ? 'Sur mesure' : 'Custom',
      };

  static String tierLabel(String tier, bool fr) => switch (tier) {
        'standard' => 'Standard',
        'exam' => fr ? 'Simulateur d’examen' : 'Exam Simulator',
        'trial' => fr ? 'Essai gratuit' : 'Free trial',
        _ => 'Premium',
      };

  static Color tierColor(String tier) => switch (tier) {
        'standard' => const Color(0xFF2563EB),
        'exam' => const Color(0xFF0F766E),
        'trial' => const Color(0xFF0B7A50),
        _ => AppColors.frenchGold,
      };

  static String roleLabel(String role, bool fr) => switch (role) {
        'learner' => fr ? 'Apprenant site' : 'Website learner',
        'student' => fr ? 'Étudiant' : 'Student',
        'candidate' => fr ? 'Apprenant entreprise' : 'Company learner',
        'org_admin' => fr ? 'Resp. entreprise' : 'Company manager',
        _ => role,
      };

  static Color roleColor(String role) => switch (role) {
        'learner' => const Color(0xFF4F46E5),
        'student' => const Color(0xFF1D4ED8),
        'candidate' => const Color(0xFF047857),
        'org_admin' => const Color(0xFF0F766E),
        _ => AppColors.textMuted,
      };

  static String levelLabel(String level, bool fr) =>
      level == 'beginner' ? (fr ? 'Débutant' : 'Beginner') : level.toUpperCase();

  static Color levelColor(String level) {
    if (level.isEmpty || level == 'beginner') return AppColors.textMuted;
    return Pill.levelColor(level);
  }

  static String actionLabel(String action, bool fr) => switch (action) {
        'signup' => fr ? 'Inscription' : 'Signed up',
        'premium_granted' => fr ? 'Forfait activé' : 'Plan activated',
        'premium_revoked' => fr ? 'Forfait terminé' : 'Plan ended',
        'exam_access_granted' => fr ? 'Accès Simulateur activé' : 'Exam Portal enabled',
        'gift_days' => fr ? 'Cadeau reçu' : 'Gift received',
        'trial_started' => fr ? 'Essai gratuit commencé' : 'Free trial started',
        'trial_refused' => fr ? 'Essai gratuit non accordé' : 'No free trial given',
        'trial_ended' => fr ? 'Essai gratuit terminé par l’équipe' : 'Free trial ended by the team',
        'ending_notice' => fr ? 'Prévenu que son accès se termine' : 'Told that their access ends soon',
        'exam_series_ended' => fr ? 'Séries offertes fermées' : 'Offered exam series closed',
        'premium_requested' => fr ? 'A demandé Premium' : 'Asked for Premium',
        'premium_request_dismissed' => fr ? 'Demande classée' : 'Request dismissed',
        'website_access' => fr ? 'Accès site modifié' : 'Website access changed',
        'google_linked' => fr ? 'Connexion Google ajoutée' : 'Google sign-in added',
        'google_unlinked' => fr ? 'Connexion Google retirée' : 'Google sign-in removed',
        'password_changed' => fr ? 'Mot de passe modifié' : 'Password changed',
        'password_reset' => fr ? 'Mot de passe réinitialisé' : 'Password reset',
        'suspended' => fr ? 'Compte suspendu' : 'Suspended',
        'restored' => fr ? 'Compte réactivé' : 'Restored',
        'points_adjusted' => fr ? 'Points corrigés' : 'Points adjusted',
        'points_frozen' => fr ? 'Points gelés' : 'Points frozen',
        'points_unfrozen' => fr ? 'Points dégelés' : 'Points unfrozen',
        'points_entry_approve' => fr ? 'Ligne de points validée' : 'Points line approved',
        'points_entry_release' => fr ? 'Attente des points levée' : 'Points hold ended',
        'points_entry_cancel' => fr ? 'Ligne de points annulée' : 'Points line cancelled',
        'points_entry_reverse' => fr ? 'Points repris' : 'Points taken back',
        'referral_approved' => fr ? 'Invitation validée' : 'Invitation approved',
        'referral_rejected' => fr ? 'Invitation refusée' : 'Invitation rejected',
        'student_access' => fr ? 'Accès étudiant modifié' : 'Student access changed',
        _ => action,
      };

  static String paymentStatusLabel(String status, bool fr) => switch (status) {
        'success' => fr ? 'Payé' : 'Paid',
        'review' => fr ? 'À vérifier' : 'To review',
        'failed' => fr ? 'Échoué' : 'Failed',
        'refunded' => fr ? 'Remboursé' : 'Refunded',
        'disputed' => fr ? 'Litige' : 'Disputed',
        'initialized' => fr ? 'En cours' : 'In progress',
        'abandoned' => fr ? 'Abandonné' : 'Abandoned',
        _ => status,
      };

  static Color paymentStatusColor(String status) => switch (status) {
        'success' => AppColors.good,
        'review' => AppColors.warn,
        'failed' || 'disputed' => AppColors.bad,
        'refunded' => const Color(0xFF4F46E5),
        'initialized' => const Color(0xFF0284C7),
        _ => AppColors.textMuted,
      };

  static double roundPrice(double val, String currency) {
    final safe = val.isFinite && val > 0 ? val : 0.01;
    if (zeroDecimalCurrencies.contains(currency)) {
      return safe.round().clamp(1, 999999999).toDouble();
    }
    return ((safe * 100).round() / 100).clamp(0.01, 999999999.0).toDouble();
  }

  static double discountedPrice(double monthlyPrice, int months, int pct, String currency) {
    return roundPrice(monthlyPrice * months * (1 - pct / 100.0), currency);
  }

  static String inputPriceText(double val, String currency) {
    if (zeroDecimalCurrencies.contains(currency) || val % 1 == 0) return '${val.round()}';
    return val.toStringAsFixed(2);
  }

  static int? approxXofSubunits(int usdSubunits, double? fxRate) {
    if (fxRate == null || fxRate <= 0) return null;
    final xof = (((usdSubunits / 100.0) * fxRate) / 50.0).round() * 50;
    return (xof < 100 ? 100 : xof) * 100;
  }

  static String money(int subunits, String currency, bool fr) {
    final decimals = subunits % 100 == 0 ? 0 : 2;
    try {
      return NumberFormat.simpleCurrency(
        locale: fr ? 'fr_FR' : 'en_CA',
        name: currency,
        decimalDigits: decimals,
      ).format(subunits / 100.0);
    } catch (_) {
      final n = (subunits / 100.0).toStringAsFixed(decimals);
      return '$n $currency';
    }
  }

  static String whatsappDigits(String raw) => raw.replaceAll(RegExp(r'\D'), '');
}

/// A kit [Pill] that shrinks instead of spilling out of its row when the text
/// is wider than the room it has (long French labels, a large system font).
/// At the usual sizes it looks exactly like a [Pill].
class FitPill extends StatelessWidget {
  final String label;
  final Color color;
  final IconData? icon;
  final bool solid;

  const FitPill(this.label, {super.key, required this.color, this.icon, this.solid = false});

  @override
  Widget build(BuildContext context) {
    return FittedBox(
      fit: BoxFit.scaleDown,
      alignment: AlignmentDirectional.centerStart,
      child: Pill(label, color: color, icon: icon, solid: solid),
    );
  }
}
