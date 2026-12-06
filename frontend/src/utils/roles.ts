/** Account roles and where each one lands after signing in. */
export type Role = 'admin' | 'teacher' | 'student' | 'candidate' | 'org_admin' | 'learner';

export const ROLE_HOME: Record<Role, string> = {
    admin: '/app/dashboard',
    teacher: '/app/teacher-dashboard',
    student: '/app/student-dashboard',
    // Exam candidates and subscribers holding an Exam/Premium plan only prepare for the exam here.
    candidate: '/app/exam-home',
    learner: '/app/exam-home',
    // Company managers run their company's space only.
    org_admin: '/app/org',
};

export const homeFor = (role?: string | null): string =>
    (role && role in ROLE_HOME ? ROLE_HOME[role as Role] : ROLE_HOME.student);

/** Pages every class-based role shares (live classes); exam candidates have none. */
export const CLASS_ROLES: Role[] = ['admin', 'teacher', 'student'];
