import { lazy, Suspense, useState } from 'react';
import { unstable_HistoryRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { createSiteHistory } from './locale/history';
import { CLASS_ROLES } from './utils/roles';
import LandingPage from './components/Landing/LandingPage';
// Loaded with the landing page (not on demand): these pages arrive pre-rendered,
// and a loading screen would replace their text while the code downloads.
import TopicPage from './components/Landing/TopicPage';
import ExamSimulatorPage from './components/Landing/ExamSimulatorPage';
import NotFound from './components/Landing/NotFound';
import { PUBLIC_PAGES } from './components/Landing/sitePages';
import LegalEntry from './legal/entry';
// The free courses (/learn/, /fr/apprendre/): a doorway here, the space itself
// downloads on demand (src/learn/entry.tsx).
import LearnEntry from './learn/entry';
import { BOOKS_SAMPLE } from './learn/books/sample';
// The offers page (live campaigns): pre-rendered like the other public pages.
import OffersPage from './promo/OffersPage';
import EmailFormPage from './promo/EmailFormPage';
import VerifyCertificatePage from './learn/certificates/VerifyCertificatePage';
// The old address of the portal's sign-in: it sends to the one sign-in page.
import SignInRedirect from './components/Auth/SignInRedirect';

// Everything behind /login and /app (antd, authentication, the app's
// translations) lives in AppShell and is downloaded only when needed: the
// public pages above never load it.
const loadShell = () => import('./AppShell');
const AppShell = lazy(loadShell);
const ProtectedRoute = lazy(() => loadShell().then(m => ({ default: m.ProtectedRoute })));
const RoleHome = lazy(() => loadShell().then(m => ({ default: m.RoleHome })));
const AppNotFound = lazy(() => loadShell().then(m => ({ default: m.AppNotFound })));

// The signed-in app is loaded on demand, so the public pages stay light.
// A company's own sign-in page too (/o/<slug>): its form components are not needed to show the landing page.
const Login = lazy(() => import('./components/Auth/Login'));
const Layout = lazy(() => import('./components/Layout/Layout'));
const AdminDashboard = lazy(() => import('./components/Admin/AdminDashboard'));
const TeacherDashboard = lazy(() => import('./components/Teacher/TeacherDashboard'));
const StudentDashboard = lazy(() => import('./components/Student/StudentDashboard'));
const UserManagement = lazy(() => import('./components/Admin/UserManagement'));
const BatchManagement = lazy(() => import('./components/Admin/BatchManagement'));
const AttendanceManagement = lazy(() => import('./components/Admin/AttendanceManagement'));
const DemoRequests = lazy(() => import('./components/Admin/DemoRequests'));
const TeacherBatches = lazy(() => import('./components/Teacher/TeacherBatches'));
const AssignDemo = lazy(() => import('./components/Teacher/AssignDemo'));
const QuizManagement = lazy(() => import('./components/Teacher/QuizManagement'));
const ResourceManagement = lazy(() => import('./components/Teacher/ResourceManagement'));
const ScheduleManagement = lazy(() => import('./components/Teacher/ScheduleManagement'));
const TeacherExamPrep = lazy(() => import('./components/Teacher/TeacherExamPrep'));
const StudentQuizzes = lazy(() => import('./components/Student/StudentQuizzes'));
const StudentResources = lazy(() => import('./components/Student/StudentResources'));
const StudentSchedule = lazy(() => import('./components/Student/StudentSchedule'));
const StudentQuizResults = lazy(() => import('./components/Student/StudentQuizResults'));
const StudentMarksheet = lazy(() => import('./components/Student/StudentMarksheet'));
const StudentExamPreparation = lazy(() => import('./components/Student/StudentExamPreparation'));
const Profile = lazy(() => import('./components/Common/Profile'));
const BatchInsightsAdmin = lazy(() => import('./components/Admin/BatchInsightsAdmin'));
const AdminTimetable = lazy(() => import('./components/Admin/AdminTimetable'));
const AdminSettings = lazy(() => import('./components/Admin/AdminSettings'));
const AdminAIEngine = lazy(() => import('./components/Admin/AdminAIEngine'));
const AdminResources = lazy(() => import('./components/Admin/AdminResources'));
const ExamPreparation = lazy(() => import('./components/Admin/ExamPreparation'));
const MeetingList = lazy(() => import('./components/Meeting/MeetingList'));
const MeetingPage = lazy(() => import('./components/Meeting/MeetingRoom'));
const MeetingAttendance = lazy(() => import('./components/Meeting/MeetingAttendance'));
const MeetingJoinLink = lazy(() => import('./components/Meeting/MeetingJoinLink'));
const PublicMeetingEntry = lazy(() => import('./components/Meeting/PublicMeetingEntry'));
const PublicMeetingRoom = lazy(() => import('./components/Meeting/PublicMeetingRoom'));
const DemoAvailabilityPage = lazy(() => import('./components/Landing/DemoAvailabilityPage'));
const AdminCalendar = lazy(() => import('./components/Admin/AdminCalendar'));
const ForcePasswordChange = lazy(() => import('./components/Auth/ForcePasswordChange'));
const MonitoringPage = lazy(() => import('./components/Admin/Monitoring/MonitoringPage'));
const CandidateDashboard = lazy(() => import('./components/Candidate/CandidateDashboard'));
const CandidateResults = lazy(() => import('./components/Candidate/CandidateResults'));
// Companies: the administrator's pages and the company's own space.
const Companies = lazy(() => import('./components/Admin/Companies/Companies'));
// The website's courses: website learners, website access and Premium (activated by hand)
const OnlineLearners = lazy(() => import('./components/Admin/Learners/OnlineLearners'));
const OnlineCoursesSettings = lazy(() => import('./components/Admin/Learners/OnlineCoursesSettings'));
const BooksAdmin = BOOKS_SAMPLE ? lazy(() => import('./components/Admin/Learners/BooksAdmin')) : null;
// The learners' tickets and their feedback on the platform
const SupportDesk = lazy(() => import('./components/Admin/Learners/help/SupportDesk'));
const FeedbackInbox = lazy(() => import('./components/Admin/Learners/help/FeedbackInbox'));
// Special offers: vouchers and days offered
const SpecialOffers = lazy(() => import('./components/Admin/Learners/offers/SpecialOffers'));
const CompanyDetail = lazy(() => import('./components/Admin/Companies/CompanyDetail'));
// Marketing: campaigns shown on the public site, and who registered.
const Marketing = lazy(() => import('./components/Admin/Marketing/Marketing'));
const CampaignDetail = lazy(() => import('./components/Admin/Marketing/CampaignDetail'));
// Email campaigns: emails to students, candidates, trial requests and registrations.
const EmailCampaigns = lazy(() => import('./components/Admin/Emails/EmailCampaigns'));
const EmailDetail = lazy(() => import('./components/Admin/Emails/EmailDetail'));
const OrgDashboard = lazy(() => import('./components/Org/OrgDashboard'));
const OrgLearners = lazy(() => import('./components/Org/OrgLearners'));
const OrgLearnerDetail = lazy(() => import('./components/Org/OrgLearnerDetail'));
const OrgResults = lazy(() => import('./components/Org/OrgResults'));
const OrgStudentResults = lazy(() => import('./components/Org/OrgStudentResults'));
const OrgGroups = lazy(() => import('./components/Org/OrgGroups'));
const OrgAssignments = lazy(() => import('./components/Org/OrgAssignments'));
const OrgCredits = lazy(() => import('./components/Org/OrgCredits'));
const OrgSettings = lazy(() => import('./components/Org/OrgSettings'));

/** Redirect that keeps the query string (e.g. ?demo=12 in a notification link). */
function KeepQuery({ to }: { to: string }) {
  const { search } = useLocation();
  return <Navigate to={`${to}${search}`} replace />;
}

const loading = <div className="app-route-loading" role="status" aria-label="Loading" />;

/**
 * Every route of the site. Shared by the browser (App, below) and by the
 * build-time pre-render (entry-prerender.tsx): rendering the public pages
 * through the same tree lets the browser take over their pre-rendered HTML
 * instead of drawing the page a second time.
 */
export function SiteRoutes() {
  return (
            <Routes>
              {/* Public pages: no antd, no authentication, pre-rendered. */}
              <Route path="/" element={<LandingPage lang="en" />} />
              <Route path="/fr" element={<LandingPage lang="fr" />} />
              <Route path="/verify" element={<VerifyCertificatePage />} />
              <Route path="/learn/*" element={<LearnEntry lang="en" />} />
              <Route path="/fr/apprendre/*" element={<LearnEntry lang="fr" />} />
              {PUBLIC_PAGES.filter(p => p.topic).map(p => (
                <Route key={p.path} path={p.path} element={<TopicPage key={p.path} topic={p.topic!} lang={p.lang} />} />
              ))}

              {PUBLIC_PAGES.filter(p => p.examSimulator).map(p => (
                <Route key={p.path} path={p.path} element={<ExamSimulatorPage lang={p.lang} />} />
              ))}

              {PUBLIC_PAGES.filter(p => p.offers).map(p => (
                <Route key={p.path} path={p.path} element={<OffersPage lang={p.lang} />} />
              ))}

              {/* The Privacy Policy and the Terms of Service. */}
              {PUBLIC_PAGES.filter(p => p.legal).map(p => (
                <Route key={p.path} path={p.path} element={<LegalEntry kind={p.legal!} lang={p.lang} />} />
              ))}

              {/* The form an email campaign's button opens (?t=…). */}
              {PUBLIC_PAGES.filter(p => p.form).map(p => (
                <Route key={p.path} path={p.path} element={<EmailFormPage lang={p.lang} />} />
              ))}

              {/* Unlisted public meeting & single-use availability routes (not linked in public landing nav) */}
              <Route element={<Suspense fallback={loading}><AppShell /></Suspense>}>
                <Route path="/meeting" element={<PublicMeetingEntry />} />
                <Route path="/meeting/:code" element={<PublicMeetingRoom />} />
                <Route path="/demo-availability/:token" element={<DemoAvailabilityPage />} />
              </Route>

              {/* The signed-in app. */}
              {/* One sign-in page for every account (/learn/sign-in/): the old address leads there. */}
              <Route path="/login" element={<SignInRedirect />} />

              <Route element={<Suspense fallback={loading}><AppShell /></Suspense>}>
              {/* A company's own sign-in page: its name and logo. Company accounts sign in there only. */}
              <Route path="/o/:slug" element={<Login />} />
              <Route path="/force-change-password" element={<ProtectedRoute><ForcePasswordChange /></ProtectedRoute>} />

              {/* Convenience redirects for legacy/root-level paths */}
              <Route path="/dashboard" element={<Navigate to="/app/dashboard" replace />} />
              <Route path="/teacher-dashboard" element={<Navigate to="/app/teacher-dashboard" replace />} />
              <Route path="/student-dashboard" element={<Navigate to="/app/student-dashboard" replace />} />
              <Route path="/profile" element={<Navigate to="/app/profile" replace />} />
              {/* Admin convenience redirects */}
              <Route path="/batches/:batchId/insights" element={<Navigate to="/app/batches/:batchId/insights" replace />} />

              {/* Student convenience redirects */}
              <Route path="/my-quizzes" element={<Navigate to="/app/my-quizzes" replace />} />
              <Route path="/my-results" element={<Navigate to="/app/my-results" replace />} />
              <Route path="/my-marksheet" element={<Navigate to="/app/my-marksheet" replace />} />
              <Route path="/my-resources" element={<Navigate to="/app/my-resources" replace />} />
              <Route path="/my-schedule" element={<Navigate to="/app/my-schedule" replace />} />
              <Route path="/student-quizzes" element={<Navigate to="/app/student-quizzes" replace />} />
              <Route path="/student-resources" element={<Navigate to="/app/student-resources" replace />} />
              <Route path="/student-schedule" element={<Navigate to="/app/student-schedule" replace />} />

              {/* Teacher convenience redirects */}
              <Route path="/teacher-batches" element={<Navigate to="/app/teacher-batches" replace />} />
              <Route path="/quiz-management" element={<Navigate to="/app/quiz-management" replace />} />
              <Route path="/resources" element={<Navigate to="/app/resources" replace />} />
              <Route path="/schedules" element={<Navigate to="/app/schedules" replace />} />

              {/* Protected Routes */}
              <Route path="/app" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
                {/* Default redirect based on role */}
                <Route index element={<RoleHome />} />
                
                {/* Common Routes */}
                <Route path="profile" element={<Profile />} />
                
                {/* Admin Routes */}
                <Route path="dashboard" element={
                  <ProtectedRoute requiredRole="admin">
                    <AdminDashboard />
                  </ProtectedRoute>
                } />
                <Route path="users" element={
                  <ProtectedRoute requiredRole="admin">
                    <UserManagement />
                  </ProtectedRoute>
                } />
                <Route path="batches" element={
                  <ProtectedRoute requiredRole="admin">
                    <BatchManagement />
                  </ProtectedRoute>
                } />
                <Route path="demo-requests" element={
                  <ProtectedRoute requiredRole="admin">
                    <DemoRequests />
                  </ProtectedRoute>
                } />
                <Route path="admin-calendar" element={
                  <ProtectedRoute requiredRole="admin">
                    <AdminCalendar />
                  </ProtectedRoute>
                } />
                <Route path="timetable" element={
                  <ProtectedRoute requiredRole="admin">
                    <AdminTimetable />
                  </ProtectedRoute>
                } />
                <Route path="attendance" element={
                  <ProtectedRoute requiredRole="admin">
                    <AttendanceManagement />
                  </ProtectedRoute>
                } />
                <Route path="settings" element={
                  <ProtectedRoute requiredRole="admin">
                    <AdminSettings />
                  </ProtectedRoute>
                } />
                <Route path="ai-engine" element={
                  <ProtectedRoute requiredRole="admin">
                    <AdminAIEngine />
                  </ProtectedRoute>
                } />
                <Route path="admin-resources" element={
                  <ProtectedRoute requiredRole="admin">
                    <AdminResources />
                  </ProtectedRoute>
                } />
                <Route path="exam-preparation" element={
                  <ProtectedRoute requiredRole="admin">
                    <ExamPreparation />
                  </ProtectedRoute>
                } />
                <Route path="batches/:batchId/insights" element={
                  <ProtectedRoute requiredRole="admin">
                    <BatchInsightsAdmin />
                  </ProtectedRoute>
                } />

                <Route path="companies" element={<ProtectedRoute requiredRole="admin"><Companies /></ProtectedRoute>} />
                <Route path="online-courses" element={<ProtectedRoute requiredRole="admin"><OnlineLearners /></ProtectedRoute>} />
                {BooksAdmin && <Route path="online-courses/books" element={<ProtectedRoute requiredRole="admin"><BooksAdmin /></ProtectedRoute>} />}
                <Route path="online-courses/settings" element={<ProtectedRoute requiredRole="admin"><OnlineCoursesSettings /></ProtectedRoute>} />
                <Route path="online-courses/support" element={<ProtectedRoute requiredRole="admin"><SupportDesk /></ProtectedRoute>} />
                <Route path="online-courses/feedback" element={<ProtectedRoute requiredRole="admin"><FeedbackInbox /></ProtectedRoute>} />
                <Route path="online-courses/offers" element={<ProtectedRoute requiredRole="admin"><SpecialOffers /></ProtectedRoute>} />
                <Route path="companies/:id" element={<ProtectedRoute requiredRole="admin"><CompanyDetail /></ProtectedRoute>} />
                <Route path="marketing" element={<ProtectedRoute requiredRole="admin"><Marketing /></ProtectedRoute>} />
                <Route path="marketing/:id" element={<ProtectedRoute requiredRole="admin"><CampaignDetail /></ProtectedRoute>} />
                <Route path="emails" element={<ProtectedRoute requiredRole="admin"><EmailCampaigns /></ProtectedRoute>} />
                <Route path="emails/:id" element={<ProtectedRoute requiredRole="admin"><EmailDetail /></ProtectedRoute>} />

                {/* Company space (company managers) */}
                <Route path="org" element={<ProtectedRoute requiredRole="org_admin"><OrgDashboard /></ProtectedRoute>} />
                <Route path="org/learners" element={<ProtectedRoute requiredRole="org_admin"><OrgLearners /></ProtectedRoute>} />
                <Route path="org/learners/:id" element={<ProtectedRoute requiredRole="org_admin"><OrgLearnerDetail /></ProtectedRoute>} />
                <Route path="org/results" element={<ProtectedRoute requiredRole="org_admin"><OrgResults /></ProtectedRoute>} />
                <Route path="org/results/:id" element={<ProtectedRoute requiredRole="org_admin"><OrgStudentResults /></ProtectedRoute>} />
                <Route path="org/groups" element={<ProtectedRoute requiredRole="org_admin"><OrgGroups /></ProtectedRoute>} />
                <Route path="org/assignments" element={<ProtectedRoute requiredRole="org_admin"><OrgAssignments /></ProtectedRoute>} />
                <Route path="org/credits" element={<ProtectedRoute requiredRole="org_admin"><OrgCredits /></ProtectedRoute>} />
                <Route path="org/settings" element={<ProtectedRoute requiredRole="org_admin"><OrgSettings /></ProtectedRoute>} />

                {/* Teacher Routes */}
                <Route path="teacher-dashboard" element={
                  <ProtectedRoute requiredRole="teacher">
                    <TeacherDashboard />
                  </ProtectedRoute>
                } />
                <Route path="teacher-batches" element={
                  <ProtectedRoute requiredRole="teacher">
                    <TeacherBatches />
                  </ProtectedRoute>
                } />
                <Route path="assign-demo" element={
                  <ProtectedRoute requiredRole="teacher">
                    <AssignDemo />
                  </ProtectedRoute>
                } />
                <Route path="quiz-management" element={
                  <ProtectedRoute requiredRole="teacher">
                    <QuizManagement />
                  </ProtectedRoute>
                } />
                <Route path="resources" element={
                  <ProtectedRoute requiredRole="teacher">
                    <ResourceManagement />
                  </ProtectedRoute>
                } />
                <Route path="schedules" element={
                  <ProtectedRoute requiredRole="teacher">
                    <ScheduleManagement />
                  </ProtectedRoute>
                } />
                <Route path="teacher-exam-prep" element={
                  <ProtectedRoute requiredRole="teacher">
                    <TeacherExamPrep />
                  </ProtectedRoute>
                } />

                {/* Student Routes */}
                <Route path="student-dashboard" element={
                  <ProtectedRoute requiredRole="student">
                    <StudentDashboard />
                  </ProtectedRoute>
                } />
                <Route path="student-quizzes" element={
                  <ProtectedRoute requiredRole="student">
                    <StudentQuizzes />
                  </ProtectedRoute>
                } />
                <Route path="my-quizzes" element={
                  <ProtectedRoute requiredRole="student">
                    <StudentQuizzes />
                  </ProtectedRoute>
                } />
                <Route path="student-resources" element={
                  <ProtectedRoute requiredRole="student">
                    <StudentResources />
                  </ProtectedRoute>
                } />
                <Route path="student-schedule" element={
                  <ProtectedRoute requiredRole="student">
                    <StudentSchedule />
                  </ProtectedRoute>
                } />
                <Route path="student-quiz-results" element={
                  <ProtectedRoute requiredRole="student">
                    <StudentQuizResults />
                  </ProtectedRoute>
                } />
                <Route path="my-results" element={
                  <ProtectedRoute requiredRole="student">
                    <StudentQuizResults />
                  </ProtectedRoute>
                } />
                <Route path="student-marksheet" element={
                  <ProtectedRoute requiredRole="student">
                    <StudentMarksheet />
                  </ProtectedRoute>
                } />
                <Route path="my-marksheet" element={
                  <ProtectedRoute requiredRole="student">
                    <StudentMarksheet />
                  </ProtectedRoute>
                } />
                <Route path="my-resources" element={
                  <ProtectedRoute requiredRole="student">
                    <StudentResources />
                  </ProtectedRoute>
                } />
                <Route path="my-schedule" element={
                  <ProtectedRoute requiredRole="student">
                    <StudentSchedule />
                  </ProtectedRoute>
                } />
                <Route path="my-exams" element={
                  <ProtectedRoute requiredRole="student">
                    <StudentExamPreparation />
                  </ProtectedRoute>
                } />

                {/* Website monitoring (administrators holding the monitoring key) */}
                <Route path="monitoring" element={
                  <ProtectedRoute requiredRole="admin">
                    <MonitoringPage />
                  </ProtectedRoute>
                } />

                {/* Exam candidate & exam-plan routes (exam preparation only) */}
                <Route path="exam-home" element={
                  <ProtectedRoute requiredRole={['candidate', 'learner']}>
                    <CandidateDashboard />
                  </ProtectedRoute>
                } />
                <Route path="exam-practice" element={
                  <ProtectedRoute requiredRole={['candidate', 'learner']}>
                    <StudentExamPreparation />
                  </ProtectedRoute>
                } />
                <Route path="exam-results" element={
                  <ProtectedRoute requiredRole={['candidate', 'learner']}>
                    <CandidateResults />
                  </ProtectedRoute>
                } />

                {/* Meeting Routes (every class-based role; exam candidates have no live classes) */}
                <Route path="meetings" element={<ProtectedRoute requiredRole={CLASS_ROLES}><MeetingList /></ProtectedRoute>} />
                <Route path="meeting/:id" element={<ProtectedRoute requiredRole={CLASS_ROLES}><MeetingPage /></ProtectedRoute>} />
                <Route path="meeting-join/:roomName" element={<ProtectedRoute requiredRole={CLASS_ROLES}><MeetingJoinLink /></ProtectedRoute>} />
                <Route path="meeting-attendance" element={<ProtectedRoute requiredRole={CLASS_ROLES}><MeetingAttendance /></ProtectedRoute>} />

                {/* Addresses already sent in emails and notifications. */}
                <Route path="quizzes" element={<KeepQuery to="/app/my-quizzes" />} />
                <Route path="teacher-demos" element={<KeepQuery to="/app/assign-demo" />} />
                <Route path="*" element={<AppNotFound />} />
              </Route>
              </Route>

              {/* Anything else is not a page of the site. */}
              <Route path="*" element={<NotFound />} />
            </Routes>
  );
}

function App() {
  // The browser's own history, which also knows the addresses of Hindi and Punjabi (/hi/…, /pa/…).
  const [history] = useState(createSiteHistory);
  return (
    <Router history={history}>
      <SiteRoutes />
    </Router>
  );
}

export default App;
