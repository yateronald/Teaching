import React, { Suspense, useEffect, useRef, useState } from 'react';
import { ConfigProvider, Dropdown, Button, Tooltip, Drawer, notification } from 'antd';
import frFR from 'antd/locale/fr_FR';
import enGB from 'antd/locale/en_GB';
import dayjs from 'dayjs';
import 'dayjs/locale/fr';
import type { MenuProps } from 'antd';
import {
    DashboardOutlined,
    UserOutlined,
    TeamOutlined,
    BookOutlined,
    FileTextOutlined,
    CalendarOutlined,
    FolderOutlined,
    LogoutOutlined,
    SettingOutlined,
    MenuFoldOutlined,
    MenuUnfoldOutlined,
    BarChartOutlined,
    PhoneOutlined,
    VideoCameraOutlined,
    RightOutlined,
    ReadOutlined,
    MenuOutlined,
    CloseOutlined,
    DownOutlined,
    ScheduleOutlined,
    TrophyOutlined,
    LineChartOutlined,
    BankOutlined,
    SendOutlined,
    ThunderboltOutlined,
    ApartmentOutlined,
    GlobalOutlined,
    RobotOutlined,
    NotificationOutlined,
    MailOutlined,
    CrownOutlined,
    BgColorsOutlined,
    SwapOutlined,
    CustomerServiceOutlined,
    CommentOutlined,
    GiftOutlined,
} from '@ant-design/icons';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import NotificationBell from '../Notifications/NotificationBell';
import useResponsive from '../../hooks/useResponsive';
import { useActiveMeeting } from '../../hooks/useActiveMeeting';
import useDemoAlerts from '../../hooks/useDemoAlerts';
import useMeetingRequestAlerts from '../../hooks/useMeetingRequestAlerts';
import usePromoAlerts from '../../hooks/usePromoAlerts';
import useHelpAlerts from '../../hooks/useHelpAlerts';
import MeetingLobbyWatcher from '../Meeting/MeetingLobbyWatcher';
import OrgStateBanner from '../Org/OrgStateBanner';
import { useTr } from '../../utils/useTr';
import { apiAsset } from '../../utils/apiAsset';
import { normalizePortalBranding, portalAntdTheme, shellAccentVars } from '../../utils/portalTheme';
import { BOOKS_SAMPLE } from '../../learn/books/sample';
import useMenuFit, { PAGE_RATIO } from './useMenuFit';
import './Layout.css';

/* ══════════════════════════════════════════
   App shell: fixed sidebar + fixed top bar + content card.
   One structure for every role; each role only changes the accent colour
   (see .al-role-* in Layout.css). Geometry lives in layoutMetrics.ts.
══════════════════════════════════════════ */

type Role = 'admin' | 'teacher' | 'student' | 'candidate' | 'org_admin';
type Tr = (en: string, fr: string) => string;

interface NavItem {
    key: string;
    icon: React.ReactNode;
    label: string;
    /** Shown only when the account holds this extra key. */
    needs?: 'monitoring';
    /** Draws a live count on the entry (people waiting for an answer; 'feedback' is quieter: things to read). */
    counter?: 'demoRequests' | 'registrations' | 'support' | 'feedback' | 'meetingRequests';
    /** A folder: the entry opens a short list of pages instead of being a page itself. */
    children?: NavItem[];
}
/** `label` empty: the group has no name (the dashboard, alone at the top). */
interface NavGroup { label: string; items: NavItem[]; }

const SIDEBAR_W = 256;
const SIDEBAR_W_COLLAPSED = 72;
const COLLAPSE_PREF_KEY = 'lfn.sidebar.collapsed';
/** Folders of the menu the user closed by hand. */
const FOLDERS_PREF_KEY = 'lfn.sidebar.closed-folders';
const BRAND = 'Learn French with Natives';

const ROLE_META: Record<Role, { portal: string; roleName: string; home: string }> = {
    admin: { portal: 'Admin console', roleName: 'Administrator', home: '/app/dashboard' },
    teacher: { portal: 'Teacher space', roleName: 'Teacher', home: '/app/teacher-dashboard' },
    student: { portal: 'Student space', roleName: 'Student', home: '/app/student-dashboard' },
    candidate: { portal: 'Exam space', roleName: 'Exam candidate', home: '/app/exam-home' },
    org_admin: { portal: 'Company space', roleName: 'Company manager', home: '/app/org' },
};

/** Wording of the two bilingual spaces (company managers and exam candidates). */
const roleMetaFor = (role: Role, tr: Tr) => {
    if (role === 'org_admin') return { ...ROLE_META.org_admin, portal: tr('Company space', 'Espace entreprise'), roleName: tr('Company manager', 'Responsable entreprise') };
    if (role === 'candidate') return { ...ROLE_META.candidate, portal: tr('Exam space', 'Espace examen'), roleName: tr('Learner', 'Apprenant') };
    return ROLE_META[role];
};

const NAV: Record<Role, NavGroup[]> = {
    admin: [
        {
            label: '',
            items: [{ key: '/app/dashboard', icon: <DashboardOutlined />, label: 'Dashboard' }],
        },
        {
            label: 'Management',
            items: [
                { key: '/app/users', icon: <UserOutlined />, label: 'Users' },
                { key: '/app/companies', icon: <BankOutlined />, label: 'Companies' },
                { key: '/app/batches', icon: <TeamOutlined />, label: 'Batches' },
                {
                    key: 'folder:online-courses', icon: <CrownOutlined />, label: 'Online courses', children: [
                        { key: '/app/online-courses', icon: <TeamOutlined />, label: 'Learners' },
                        // With the books themselves (learn/books/sample.ts).
                        ...(BOOKS_SAMPLE ? [{ key: '/app/online-courses/books', icon: <ReadOutlined />, label: 'Books' }] : []),
                        { key: '/app/online-courses/support', icon: <CustomerServiceOutlined />, label: 'Support', counter: 'support' },
                        { key: '/app/online-courses/feedback', icon: <CommentOutlined />, label: 'Feedback', counter: 'feedback' },
                        { key: '/app/online-courses/offers', icon: <GiftOutlined />, label: 'Special offers' },
                        { key: '/app/online-courses/settings', icon: <SettingOutlined />, label: 'Configuration' },
                    ],
                },
            ],
        },
        {
            label: 'Classes',
            items: [
                { key: '/app/meetings', icon: <VideoCameraOutlined />, label: 'Live meetings', counter: 'meetingRequests' },
                { key: '/app/admin-calendar', icon: <ScheduleOutlined />, label: 'Admin calendar' },
                { key: '/app/timetable', icon: <CalendarOutlined />, label: 'Teacher timetable' },
                { key: '/app/attendance', icon: <BarChartOutlined />, label: 'Attendance' },
            ],
        },
        {
            label: 'Promotion',
            items: [
                { key: '/app/demo-requests', icon: <PhoneOutlined />, label: 'Demo requests', counter: 'demoRequests' },
                { key: '/app/marketing', icon: <NotificationOutlined />, label: 'Marketing', counter: 'registrations' },
                { key: '/app/emails', icon: <MailOutlined />, label: 'Email campaigns' },
            ],
        },
        {
            label: 'Content',
            items: [
                { key: '/app/admin-resources', icon: <FolderOutlined />, label: 'Resources' },
                { key: '/app/exam-preparation', icon: <ReadOutlined />, label: 'Exam preparation' },
            ],
        },
        {
            label: 'System',
            items: [
                { key: '/app/monitoring', icon: <LineChartOutlined />, label: 'Monitoring', needs: 'monitoring' },
                { key: '/app/ai-engine', icon: <RobotOutlined />, label: 'AI engine' },
                { key: '/app/settings', icon: <SettingOutlined />, label: 'Settings' },
            ],
        },
    ],
    teacher: [
        {
            label: 'Teaching',
            items: [
                { key: '/app/teacher-dashboard', icon: <DashboardOutlined />, label: 'Dashboard' },
                { key: '/app/teacher-batches', icon: <TeamOutlined />, label: 'My Batches' },
                { key: '/app/quiz-management', icon: <FileTextOutlined />, label: 'Quiz Management' },
                { key: '/app/teacher-exam-prep', icon: <ReadOutlined />, label: 'Exam Preparation' },
                { key: '/app/resources', icon: <FolderOutlined />, label: 'Resources' },
            ],
        },
        {
            label: 'Sessions',
            items: [
                { key: '/app/schedules', icon: <CalendarOutlined />, label: 'Schedule' },
                { key: '/app/meetings', icon: <VideoCameraOutlined />, label: 'Live Meetings' },
                { key: '/app/assign-demo', icon: <PhoneOutlined />, label: 'Assign Demo' },
            ],
        },
        {
            label: 'Account',
            items: [{ key: '/app/profile', icon: <SettingOutlined />, label: 'Profile Settings' }],
        },
    ],
    student: [
        {
            label: 'Learning',
            items: [
                { key: '/app/student-dashboard', icon: <DashboardOutlined />, label: 'Dashboard' },
                { key: '/app/my-quizzes', icon: <FileTextOutlined />, label: 'My Quizzes' },
                { key: '/app/my-exams', icon: <ReadOutlined />, label: 'Exam Preparation' },
                { key: '/app/my-resources', icon: <FolderOutlined />, label: 'Resources' },
            ],
        },
        {
            label: 'Progress',
            items: [
                { key: '/app/my-results', icon: <BookOutlined />, label: 'My Results' },
                { key: '/app/my-marksheet', icon: <BarChartOutlined />, label: 'Marksheet' },
            ],
        },
        {
            label: 'Schedule',
            items: [
                { key: '/app/my-schedule', icon: <ScheduleOutlined />, label: 'My Schedule' },
                { key: '/app/meetings', icon: <VideoCameraOutlined />, label: 'Live Meetings' },
            ],
        },
        {
            label: 'Account',
            items: [{ key: '/app/profile', icon: <SettingOutlined />, label: 'Profile Settings' }],
        },
    ],
    candidate: [],
    org_admin: [],
};

/** The two bilingual spaces: an exam candidate's and a company manager's. */
const bilingualNav = (role: Role, tr: Tr, isOnlineLearner = false): NavGroup[] => role === 'org_admin' ? [
    {
        label: tr('My company', 'Mon entreprise'),
        items: [
            { key: '/app/org', icon: <DashboardOutlined />, label: tr('Dashboard', 'Tableau de bord') },
            { key: '/app/org/learners', icon: <TeamOutlined />, label: tr('Learners', 'Apprenants') },
            { key: '/app/org/results', icon: <BarChartOutlined />, label: tr('Student results', 'Résultats élèves') },
            { key: '/app/org/groups', icon: <ApartmentOutlined />, label: tr('Groups', 'Groupes') },
            { key: '/app/org/assignments', icon: <SendOutlined />, label: tr('Assignments', 'Attributions') },
            { key: '/app/org/credits', icon: <ThunderboltOutlined />, label: tr('Credits', 'Crédits') },
        ],
    },
    {
        label: tr('Account', 'Compte'),
        items: [
            { key: '/app/org/settings', icon: <BgColorsOutlined />, label: tr('Portal & settings', 'Portail & paramètres') },
            { key: '/app/profile', icon: <SettingOutlined />, label: tr('Profile settings', 'Mon profil') },
        ],
    },
] : [
    {
        label: tr('Exam preparation', 'Préparation aux examens'),
        items: [
            { key: '/app/exam-home', icon: <DashboardOutlined />, label: tr('Dashboard', 'Tableau de bord') },
            { key: '/app/exam-practice', icon: <ReadOutlined />, label: tr('Practice', 'S’entraîner') },
            { key: '/app/exam-results', icon: <TrophyOutlined />, label: tr('My results', 'Mes résultats') },
        ],
    },
    {
        label: tr('Account', 'Compte'),
        items: [
            { key: '/app/profile', icon: <SettingOutlined />, label: tr('Profile settings', 'Mon profil') },
            ...(isOnlineLearner
                ? [{ key: tr('/learn/subscription/', '/fr/apprendre/abonnement/'), icon: <CrownOutlined />, label: tr('Subscription & plans', 'Abonnement & formules') }]
                : []),
        ],
    },
];

/** The navigation this account actually sees: entries needing a key they don't hold are dropped. */
function navFor(role: Role, keys: { monitoring: boolean; onlineLearner?: boolean }, tr: Tr): NavGroup[] {
    const groups = role === 'candidate' || role === 'org_admin' ? bilingualNav(role, tr, !!keys.onlineLearner) : NAV[role];
    return groups
        .map(group => ({ ...group, items: group.items.filter(item => !item.needs || keys[item.needs]) }))
        .filter(group => group.items.length > 0);
}

/** Routes that have no sidebar entry of their own highlight this entry instead. */
const ACTIVE_ALIASES: Record<string, string> = {
    '/app/meeting': '/app/meetings',
    '/app/meeting-join': '/app/meetings',
    '/app/meeting-attendance': '/app/meetings',
    '/app/student-quizzes': '/app/my-quizzes',
    '/app/student-resources': '/app/my-resources',
    '/app/student-schedule': '/app/my-schedule',
    '/app/student-quiz-results': '/app/my-results',
    '/app/student-marksheet': '/app/my-marksheet',
};

const TITLES: Record<string, string> = {
    '/profile': 'Profile Settings',
    '/dashboard': 'Dashboard',
    '/users': 'User Management',
    '/batches': 'Batch Management',
    '/demo-requests': 'Demo Requests',
    '/timetable': 'Teacher Timetable',
    '/attendance': 'Attendance',
    '/settings': 'Settings',
    '/ai-engine': 'AI engine',
    '/monitoring': 'Website Monitoring',
    '/admin-resources': 'Resources',
    '/exam-preparation': 'Exam Preparation',
    '/teacher-dashboard': 'Dashboard',
    '/teacher-batches': 'My Batches',
    '/assign-demo': 'Assign Demo',
    '/quiz-management': 'Quiz Management',
    '/resources': 'Resources',
    '/schedules': 'Schedule',
    '/teacher-exam-prep': 'Exam Preparation',
    '/student-dashboard': 'Dashboard',
    '/my-quizzes': 'My Quizzes',
    '/student-quizzes': 'My Quizzes',
    '/my-results': 'My Results',
    '/student-quiz-results': 'My Results',
    '/my-marksheet': 'Marksheet',
    '/student-marksheet': 'Marksheet',
    '/my-resources': 'Resources',
    '/student-resources': 'Resources',
    '/my-schedule': 'My Schedule',
    '/student-schedule': 'My Schedule',
    '/my-exams': 'Exam Preparation',
    '/exam-home': 'Dashboard',
    '/exam-practice': 'Practice',
    '/exam-results': 'My Results',
    '/meetings': 'Live Meetings',
    '/meeting-attendance': 'Meeting Attendance',
};

interface PageInfo { title: string; parent?: { label: string; to: string }; }

/** Page titles of the two bilingual spaces. */
const bilingualTitle = (p: string, tr: Tr): string | null => {
    if (/^\/org\/learners\/\d+/.test(p)) return tr('Learner', 'Apprenant');
    if (/^\/org\/results\/\d+/.test(p)) return tr('Student report', 'Bilan de l’apprenant');
    const titles: Record<string, string> = {
        '/org': tr('Dashboard', 'Tableau de bord'),
        '/org/learners': tr('Learners', 'Apprenants'),
        '/org/results': tr('Student results', 'Résultats élèves'),
        '/org/groups': tr('Groups', 'Groupes'),
        '/org/assignments': tr('Assignments', 'Attributions'),
        '/org/credits': tr('Credits', 'Crédits'),
        '/org/settings': tr('Portal & settings', 'Portail & paramètres'),
        '/exam-home': tr('Dashboard', 'Tableau de bord'),
        '/exam-practice': tr('Practice', 'S’entraîner'),
        '/exam-results': tr('My results', 'Mes résultats'),
        '/profile': tr('Profile settings', 'Mon profil'),
    };
    return titles[p.replace(/\/$/, '')] || null;
};

const pageInfo = (pathname: string, role: Role, tr: Tr): PageInfo => {
    const p = pathname.replace(/^\/app/, '') || '/';
    if (role === 'candidate' || role === 'org_admin') {
        const t = bilingualTitle(p, tr);
        if (t) {
            const parent = /^\/org\/learners\/\d+/.test(p)
                ? { label: tr('Learners', 'Apprenants'), to: '/app/org/learners' }
                : /^\/org\/results\/\d+/.test(p)
                    ? { label: tr('Student results', 'Résultats élèves'), to: '/app/org/results' }
                    : undefined;
            return { title: t, ...(parent ? { parent } : {}) };
        }
    }
    if (p === '/online-courses/books') return { title: 'Books', parent: { label: 'Online courses', to: '/app/online-courses' } };
    if (p === '/online-courses/settings') return { title: 'Configuration', parent: { label: 'Online courses', to: '/app/online-courses' } };
    if (p === '/online-courses/support') return { title: 'Support', parent: { label: 'Online courses', to: '/app/online-courses' } };
    if (p === '/online-courses/feedback') return { title: 'Feedback', parent: { label: 'Online courses', to: '/app/online-courses' } };
    if (p === '/online-courses/offers') return { title: 'Special offers', parent: { label: 'Online courses', to: '/app/online-courses' } };
    if (p === '/online-courses') return { title: 'Learners', parent: { label: 'Online courses', to: '/app/online-courses' } };
    if (/^\/companies\/\d+/.test(p)) return { title: 'Company', parent: { label: 'Companies', to: '/app/companies' } };
    if (p === '/companies') return { title: 'Companies' };
    if (/^\/marketing\/\d+/.test(p)) return { title: 'Campaign', parent: { label: 'Marketing', to: '/app/marketing' } };
    if (p === '/marketing') return { title: 'Marketing' };
    if (/^\/emails\/\d+/.test(p)) return { title: 'Email', parent: { label: tr('Email campaigns', 'Campagnes email'), to: '/app/emails' } };
    if (p === '/emails') return { title: tr('Email campaigns', 'Campagnes email') };
    if (/^\/batches\/[^/]+\/insights/.test(p)) return { title: 'Batch Insights', parent: { label: 'Batch Management', to: '/app/batches' } };
    if (/^\/meeting\/[^/]+/.test(p)) return { title: 'Live Meeting', parent: { label: 'Live Meetings', to: '/app/meetings' } };
    if (/^\/meeting-join\/[^/]+/.test(p)) return { title: 'Join Meeting', parent: { label: 'Live Meetings', to: '/app/meetings' } };
    return { title: TITLES['/' + (p.split('/')[1] || '')] || ROLE_META[role].portal };
};

/* Profile photo — fetched with the Authorization header and shown from memory. The sign-in
   token used to travel in the picture's address (?token=…), where it ends up in server logs.
   One fetch per photo for the whole page: the header shows the same picture several times.
   The kDrive file id is part of the key, so a new photo is fetched again. */
const photoJobs = new Map<string, Promise<string | null>>();
const loadPhoto = (userId: number, token: string, fileId: string | number): Promise<string | null> => {
    const key = `${userId}:${fileId}`;
    let job = photoJobs.get(key);
    if (!job) {
        const apiBase = (import.meta.env.VITE_API_BASE_URL as string) || 'http://localhost:5000/api';
        job = fetch(`${apiBase}/auth/profile-photo/${userId}?v=${encodeURIComponent(String(fileId))}`, { headers: { Authorization: `Bearer ${token}` } })
            .then(res => (res.ok ? res.blob() : null))
            .then(blob => (blob ? URL.createObjectURL(blob) : null))
            .catch(() => null);
        photoJobs.set(key, job);
        // A photo that could not be loaded is tried again the next time it is shown.
        void job.then(url => { if (!url) photoJobs.delete(key); });
    }
    return job;
};

const Avatar: React.FC<{ user: any; token: string | null; size?: number }> = ({ user, token, size = 32 }) => {
    const [photo, setPhoto] = useState<string | null>(null);
    const userId = user?.id;
    const fileId = user?.profile_photo_kdrive_file_id;
    useEffect(() => {
        setPhoto(null);
        if (!userId || !fileId || !token) return;
        let alive = true;
        void loadPhoto(userId, token, fileId).then(url => { if (alive) setPhoto(url); });
        return () => { alive = false; };
    }, [userId, fileId, token]);
    const initials = `${user?.first_name?.[0] ?? ''}${user?.last_name?.[0] ?? ''}`.toUpperCase() || '?';
    return (
        <span className="al-avatar" style={{ width: size, height: size, fontSize: Math.round(size * 0.38) }} aria-hidden>
            {photo
                ? <img src={photo} alt="" onError={() => setPhoto(null)} />
                : initials}
        </span>
    );
};

/* ══════════════════════════════
   SIDEBAR (desktop rail + mobile drawer content)
══════════════════════════════ */
const readClosedFolders = (): string[] => {
    try {
        const v: unknown = JSON.parse(localStorage.getItem(FOLDERS_PREF_KEY) || '[]');
        return Array.isArray(v) ? v.filter((k): k is string => typeof k === 'string') : [];
    } catch { return []; }
};

interface SidebarProps {
    role: Role;
    collapsed: boolean;
    /** The groups this account may see (see navFor). */
    groups: NavGroup[];
    /** Live counts drawn on the entries that ask for one. */
    counters?: Partial<Record<NonNullable<NavItem['counter']>, number>>;
    activeKey: string;
    user: any;
    token: string | null;
    onLogout: () => void;
    /** Rendered inside the mobile drawer. */
    inDrawer?: boolean;
    onClose?: () => void;
    showLiveIndicator?: boolean;
    activeMeetingTitle?: string | null;
    /** A company account: the company's name and logo replace the platform's. */
    brand?: { name: string; logoUrl: string | null; tagline: string } | null;
    meta: { portal: string; roleName: string; home: string };
    logoutLabel: string;
    /** The account also has the learning platform (the courses): the way to it. Never for a company account. */
    learning?: { href: string; label: string; hint: string } | null;
}

const Sidebar: React.FC<SidebarProps> = ({
    role,
    collapsed,
    groups,
    counters = {},
    activeKey,
    user,
    token,
    onLogout,
    inDrawer = false,
    onClose,
    showLiveIndicator = false,
    activeMeetingTitle,
    brand = null,
    meta,
    logoutLabel,
    learning = null,
}) => {
    const fullName = [user?.first_name, user?.last_name].filter(Boolean).join(' ') || 'Account';
    const navigate = useNavigate();
    const navRef = useRef<HTMLElement>(null);
    const items = groups.flatMap(g => g.items);
    const fit = useMenuFit(navRef, {
        lines: items.length,
        pages: items.reduce((n, i) => n + (i.children?.length ?? 0), 0),
        folders: items.filter(i => i.children?.length).length,
        groups: groups.length,
        named: groups.filter(g => g.label).length,
        collapsed,
        touch: inDrawer,
    });
    // The folders closed by hand (remembered on this device). Its panel, when the pages open beside the menu.
    const [closed, setClosed] = useState<string[]>(readClosedFolders);
    const [panel, setPanel] = useState<string | null>(null);
    useEffect(() => { setPanel(null); }, [activeKey, collapsed, fit.inline]);
    // The keyboard goes into the panel as soon as it is on screen (arrows, Enter, Escape).
    const panelRef = useRef<HTMLDivElement>(null);
    useEffect(() => {
        if (!panel) return;
        const timer = window.setTimeout(() => {
            const box = panelRef.current;
            const line = box?.querySelector<HTMLElement>('.ant-dropdown-menu-item-selected') ?? box?.querySelector<HTMLElement>('.ant-dropdown-menu-item');
            line?.focus({ preventScroll: true });
        }, 60);
        return () => window.clearTimeout(timer);
    }, [panel]);
    const toggleFolder = (key: string) => setClosed(now => {
        const next = now.includes(key) ? now.filter(k => k !== key) : [...now, key];
        try { localStorage.setItem(FOLDERS_PREF_KEY, JSON.stringify(next)); } catch { /* private mode */ }
        return next;
    });

    /** What waits on a page of a folder: red for an answer to give, quiet for something to read. */
    const pageCount = (item: NavItem) => {
        const n = item.counter ? (counters[item.counter] || 0) : 0;
        if (!n) return null;
        const quiet = item.counter === 'feedback';
        return (
            <span className={`al-subcount${quiet ? ' is-quiet' : ''}`} aria-label={quiet ? `${n} to read` : `${n} unread`}>
                {n > 99 ? '99+' : n}
            </span>
        );
    };

    const folder = (item: NavItem, kids: NavItem[]) => {
        const current = kids.find(c => c.key === activeKey);
        // Learners waiting for an answer in one of the folder's pages (support): shown on the folder while it is closed.
        const urgent = kids.reduce((n, c) => n + (c.counter && c.counter !== 'feedback' ? counters[c.counter] || 0 : 0), 0);
        const urgentBadge = !!urgent && <span className="al-subcount" aria-label={`${urgent} unread`}>{urgent > 99 ? '99+' : urgent}</span>;

        // No room under it (or only the icons): its pages open in a panel beside the menu.
        if (!fit.inline) {
            const opened = panel === item.key;
            const line = (
                <button
                    type="button"
                    className={`al-item al-folder${current ? ' is-active' : ''}${opened ? ' is-opened' : ''}`}
                    aria-haspopup="menu"
                    aria-expanded={opened}
                    aria-label={collapsed ? `${item.label}${urgent ? ` — ${urgent} unread` : ''}` : undefined}
                >
                    <span className="al-item-icon">
                        {item.icon}
                        {collapsed && !!urgent && <span className="al-count-dot" aria-hidden="true">{urgent > 9 ? '9+' : urgent}</span>}
                    </span>
                    {!collapsed && <span className="al-item-label">{item.label}</span>}
                    {!collapsed && urgentBadge}
                    {!collapsed && <RightOutlined className="al-folder-caret" aria-hidden />}
                </button>
            );
            const withPanel = (
                <Dropdown
                    trigger={['click']}
                    placement={inDrawer ? 'bottom' : 'bottomRight'}
                    align={inDrawer ? undefined : { points: ['tl', 'tr'], offset: [collapsed ? 14 : 18, -44], overflow: { adjustX: false, adjustY: true } }}
                    autoFocus
                    open={opened}
                    onOpenChange={next => setPanel(next ? item.key : null)}
                    menu={{
                        selectedKeys: current ? [current.key] : [],
                        // The mouse follows the link itself (so it can also be opened in a new tab); the keyboard comes here.
                        onClick: ({ key, domEvent }) => {
                            setPanel(null);
                            if (domEvent.type === 'keydown') { navigate(key); onClose?.(); }
                        },
                        items: kids.map(c => ({
                            key: c.key,
                            icon: c.icon,
                            label: <Link to={c.key} tabIndex={-1} onClick={onClose}>{c.label}</Link>,
                            extra: pageCount(c),
                        })),
                    }}
                    popupRender={menu => (
                        <div ref={panelRef} className={`al-pop al-pop-pages al-role-${role}`}>
                            <div className="al-pop-title">{item.label}</div>
                            {menu}
                        </div>
                    )}
                >
                    {line}
                </Dropdown>
            );
            return (
                <li key={item.key}>
                    {/* Same structure folded or not, so that folding the menu does not rebuild the button. */}
                    <Tooltip title={collapsed && !opened ? item.label : undefined} placement="right"><div>{withPanel}</div></Tooltip>
                </li>
            );
        }

        const open = !closed.includes(item.key);
        const listId = `al-sub-${item.key.replace(/[^a-z0-9]+/gi, '-')}`;
        return (
            <li key={item.key}>
                <button
                    type="button"
                    className={`al-item al-folder${current ? (open ? ' has-active' : ' is-active') : ''}${open ? ' is-open' : ''}`}
                    aria-expanded={open}
                    aria-controls={open ? listId : undefined}
                    onClick={() => toggleFolder(item.key)}
                >
                    <span className="al-item-icon">{item.icon}</span>
                    <span className="al-item-label">{item.label}</span>
                    {!open && urgentBadge}
                    <DownOutlined className="al-folder-caret" aria-hidden />
                </button>
                {open && (
                    <ul className="al-sub" id={listId}>
                        {kids.map(c => (
                            <li key={c.key}>
                                <Link
                                    to={c.key}
                                    className={`al-subitem${c === current ? ' is-active' : ''}`}
                                    aria-current={c === current ? 'page' : undefined}
                                    onClick={onClose}
                                >
                                    <span className="al-item-label">{c.label}</span>
                                    {pageCount(c)}
                                </Link>
                            </li>
                        ))}
                    </ul>
                )}
            </li>
        );
    };

    return (
        <aside
            className={`al-sidebar${collapsed ? ' is-collapsed' : ''}`}
            aria-label="Main navigation"
            style={{ '--al-row': `${fit.row}px`, '--al-rule': `${fit.rule}px`, '--al-page-row': `${Math.floor(fit.row * PAGE_RATIO * 10) / 10}px` } as React.CSSProperties}
        >
            <div className="al-brand">
                <Link to={meta.home} className="al-brand-link" onClick={onClose} aria-label={`${brand?.name || BRAND} — home`}>
                    {brand ? (
                        <span className="al-brand-mark is-company" aria-hidden>
                            {brand.logoUrl ? <img src={brand.logoUrl} alt="" /> : <b>{brand.name.slice(0, 1).toUpperCase()}</b>}
                        </span>
                    ) : <span className="al-brand-mark" aria-hidden />}
                    {!collapsed && (brand ? (
                        <span className="al-brand-text">
                            <strong title={brand.name}>{brand.name}</strong>
                            <span>{brand.tagline}</span>
                        </span>
                    ) : (
                        <span className="al-brand-text">
                            <strong>Learn French</strong>
                            <span>with Natives</span>
                        </span>
                    ))}
                </Link>
                {inDrawer && (
                    <Button type="text" className="al-icon-btn" icon={<CloseOutlined />} onClick={onClose} aria-label="Close menu" />
                )}
            </div>

            <nav className="al-nav" ref={navRef} aria-label={meta.portal}>
                {groups.map((group, gi) => (
                    <div key={group.label || 'top'} className="al-group" role="group" aria-label={group.label || undefined}>
                        {fit.names
                            ? !!group.label && <div className="al-group-label" aria-hidden>{group.label}</div>
                            : gi > 0 && <div className="al-group-rule" aria-hidden />}
                        <ul>
                            {group.items.map(item => {
                                if (item.children?.length) return folder(item, item.children);
                                const active = item.key === activeKey;
                                const isLiveMeeting = item.key === '/app/meetings';
                                const isLive = isLiveMeeting && showLiveIndicator;
                                const liveTip = activeMeetingTitle
                                    ? `🔴 Live now: ${activeMeetingTitle} · Click to join`
                                    : '🔴 Live class in progress · Click to join';
                                const waiting = item.counter ? (counters[item.counter] || 0) : 0;
                                const tip = isLive ? liveTip
                                    : waiting ? `${item.label} — ${waiting} waiting for an answer`
                                        : item.label;

                                const link = (
                                    <Link
                                        to={item.key}
                                        className={`al-item${active ? ' is-active' : ''}${isLive ? ' al-item-live' : ''}`}
                                        aria-current={active ? 'page' : undefined}
                                        aria-label={collapsed ? tip : undefined}
                                        onClick={onClose}
                                    >
                                        <span className="al-item-icon">
                                            {item.icon}
                                            {!!waiting && collapsed && (
                                                <span className="al-count-dot" aria-hidden="true">{waiting > 9 ? '9+' : waiting}</span>
                                            )}
                                            {isLive && (
                                                <span className="al-live-icon-beacon" aria-hidden>
                                                    <span className="al-live-icon-ping" />
                                                    <span className="al-live-icon-core" />
                                                </span>
                                            )}
                                        </span>
                                        {!collapsed && <span className="al-item-label">{item.label}</span>}
                                        {!collapsed && !!waiting && (
                                            <span className="al-count" aria-label={`${waiting} waiting for an answer`}>
                                                <span className="al-count-ping" aria-hidden="true" />
                                                {waiting} new
                                            </span>
                                        )}
                                        {!collapsed && isLive && (
                                            <span className="al-live-badge" aria-label="Class is live">
                                                <span className="al-live-badge-dot">
                                                    <span className="al-live-badge-ping" />
                                                    <span className="al-live-badge-core" />
                                                </span>
                                                <span className="al-live-badge-text">LIVE</span>
                                            </span>
                                        )}
                                    </Link>
                                );
                                return (
                                    <li key={item.key}>
                                        {collapsed ? (
                                            <Tooltip title={tip} placement="right">{link}</Tooltip>
                                        ) : isLive || waiting ? (
                                            <Tooltip title={tip} placement="right">{link}</Tooltip>
                                        ) : (
                                            link
                                        )}
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                ))}
            </nav>

            {learning && (
                <Tooltip title={collapsed ? learning.label : undefined} placement="right">
                    <a href={learning.href} className="al-switch" onClick={onClose} aria-label={learning.label}>
                        <span className="al-switch-ico" aria-hidden><SwapOutlined /></span>
                        {!collapsed && (
                            <span className="al-switch-text">
                                <strong>{learning.label}</strong>
                                <span>{learning.hint}</span>
                            </span>
                        )}
                    </a>
                </Tooltip>
            )}

            <div className="al-foot">
                <Tooltip title={collapsed ? `${fullName} · Profile settings` : undefined} placement="right">
                    <Link to="/app/profile" className="al-account" onClick={onClose} aria-label="Profile settings">
                        <Avatar user={user} token={token} size={32} />
                        {!collapsed && (
                            <span className="al-account-text">
                                <strong>{fullName}</strong>
                                <span>{meta.roleName}</span>
                            </span>
                        )}
                    </Link>
                </Tooltip>
                {/* A very short screen: the way to the other platform is this small button instead of the card. */}
                {!collapsed && learning && (
                    <Tooltip title={learning.label}>
                        <Button type="text" className="al-icon-btn al-switch-small" icon={<SwapOutlined />} href={learning.href} onClick={onClose} aria-label={learning.label} />
                    </Tooltip>
                )}
                {!collapsed && (
                    <Tooltip title={logoutLabel}>
                        <Button type="text" className="al-icon-btn" icon={<LogoutOutlined />} onClick={onLogout} aria-label={logoutLabel} />
                    </Tooltip>
                )}
            </div>
        </aside>
    );
};

/* ══════════════════════════════
   LAYOUT
══════════════════════════════ */
const readCollapsePref = (): boolean | null => {
    try {
        const v = localStorage.getItem(COLLAPSE_PREF_KEY);
        return v == null ? null : v === '1';
    } catch { return null; }
};
const writeCollapsePref = (value: boolean) => {
    try { localStorage.setItem(COLLAPSE_PREF_KEY, value ? '1' : '0'); } catch { /* private mode */ }
};

const Layout: React.FC = () => {
    const r = useResponsive();
    const { user, logout, isAdmin, isTeacher, isCandidate, isOrgAdmin, canViewMonitoring, token } = useAuth();
    const { tr, lang, setLang } = useTr();
    const navigate = useNavigate();
    const location = useLocation();
    const { hasActiveMeeting, activeMeeting } = useActiveMeeting();
    const [notice, noticeHolder] = notification.useNotification();

    // People waiting for an answer to a demo request (administrators only).
    const demo = useDemoAlerts(isAdmin, (request) => {
        notice.open({
            key: `demo-${request.id}`,
            message: 'New demo request',
            description: `${request.full_name}${request.country ? ` from ${request.country}` : ''} is waiting for an answer.`,
            icon: <PhoneOutlined style={{ color: '#dc2626' }} />,
            placement: 'bottomRight',
            duration: 8,
            btn: (
                <Button type="primary" size="small" onClick={() => { notice.destroy(`demo-${request.id}`); navigate('/app/demo-requests'); }}>
                    Open
                </Button>
            ),
        });
    });

    // People who registered for a marketing campaign and wait for an answer (administrators only).
    const promo = usePromoAlerts(isAdmin, (registration) => {
        notice.open({
            key: `promo-${registration.promotion_id}-${registration.full_name}`,
            message: 'New registration',
            description: `${registration.full_name} registered for “${registration.title}”.`,
            icon: <NotificationOutlined style={{ color: '#1d4ed8' }} />,
            placement: 'bottomRight',
            duration: 8,
            btn: (
                <Button type="primary" size="small" onClick={() => { notice.destroy(`promo-${registration.promotion_id}-${registration.full_name}`); navigate(`/app/marketing/${registration.promotion_id}`); }}>
                    Open
                </Button>
            ),
        });
    });

    // Meeting requests of website learners waiting for an administrator (administrators only).
    const meetingAsks = useMeetingRequestAlerts(isAdmin, () => {
        if (location.pathname === '/app/meetings') return;
        notice.open({
            key: 'meeting-request',
            message: 'New meeting request',
            description: 'A learner asked for a meeting. Schedule it or answer from Live meetings.',
            icon: <VideoCameraOutlined style={{ color: '#dc2626' }} />,
            placement: 'bottomRight',
            duration: 8,
            btn: (
                <Button type="primary" size="small" onClick={() => { notice.destroy('meeting-request'); navigate('/app/meetings?tab=requests'); }}>
                    Open
                </Button>
            ),
        });
    });

    // Support of the learning space: learners' messages nobody has read yet, and new feedback (administrators only).
    const help = useHelpAlerts(isAdmin, (arrival) => {
        if (location.pathname === '/app/online-courses/support') return;
        notice.open({
            key: `support-${arrival.id}`,
            message: arrival.kind === 'ticket' ? 'New support ticket' : 'New message in Support',
            description: `${arrival.from || 'A learner'}${arrival.ref ? ` · ${arrival.ref}` : ''}${arrival.subject ? `: “${arrival.subject}”` : ''}`,
            icon: <CustomerServiceOutlined style={{ color: '#dc2626' }} />,
            placement: 'bottomRight',
            duration: 8,
            btn: (
                <Button type="primary" size="small" onClick={() => { notice.destroy(`support-${arrival.id}`); navigate(`/app/online-courses/support?ticket=${arrival.id}`); }}>
                    Open
                </Button>
            ),
        });
    });

    const role: Role = isAdmin ? 'admin' : isTeacher ? 'teacher' : isOrgAdmin ? 'org_admin' : isCandidate ? 'candidate' : 'student';
    const meta = roleMetaFor(role, tr);
    const bilingual = role === 'candidate' || role === 'org_admin';
    const org = user?.organization || null;
    const orgBranding = org ? normalizePortalBranding(org.branding) : null;
    const shellAccent = orgBranding ? shellAccentVars(orgBranding) : undefined;
    const brand = org ? {
        name: org.name,
        logoUrl: org.logo_url ? apiAsset(org.logo_url) : null,
        tagline: org.branding?.tagline || tr('Exam preparation', 'Préparation aux examens'),
    } : null;
    const isMobile = r.shouldUseDrawer;

    // Apply portal CSS custom properties to documentElement so portaled AntD
    // modals, drawers, and dropdowns inherit the organization's brand palette.
    useEffect(() => {
        if (!shellAccent) return;
        const rootStyle = document.documentElement.style;
        const entries = Object.entries(shellAccent);
        for (const [k, v] of entries) rootStyle.setProperty(k, v);
        document.documentElement.dataset.companyPortal = '1';
        return () => {
            for (const [k] of entries) rootStyle.removeProperty(k);
            delete document.documentElement.dataset.companyPortal;
        };
    }, [shellAccent]);

    // Check if user is currently inside any live meeting page/room
    const isMeetingRoute =
        location.pathname === '/app/meetings' ||
        location.pathname.startsWith('/app/meeting/') ||
        location.pathname.startsWith('/app/meeting-join/') ||
        location.pathname.startsWith('/app/meeting-attendance');

    // Only show the live pulse/badge when an active meeting exists for this user
    // (never for admins) and the user is elsewhere in the app.
    const showLiveIndicator = !isAdmin && hasActiveMeeting && !isMeetingRoute;

    // Below 1280px the sidebar starts as an icon rail; above it, the user's last choice wins.
    const [collapsed, setCollapsed] = useState(() => r.shouldCollapseSidebar || (readCollapsePref() ?? false));
    const [drawerOpen, setDrawerOpen] = useState(false);

    const prevWidth = React.useRef(r.width);
    useEffect(() => {
        const prev = prevWidth.current;
        prevWidth.current = r.width;
        if (prev >= 1280 && r.width < 1280) setCollapsed(true);
        if (prev < 1280 && r.width >= 1280) setCollapsed(readCollapsePref() ?? false);
    }, [r.width]);

    useEffect(() => { setDrawerOpen(false); }, [location.pathname]);

    useEffect(() => { if (bilingual) dayjs.locale(lang === 'fr' ? 'fr' : 'en'); }, [bilingual, lang]);

    const page = pageInfo(location.pathname, role, tr);
    useEffect(() => { document.title = `${page.title} · ${brand?.name || BRAND}`; }, [page.title, brand?.name]);

    // Use the company's logo as browser tab icon for signed-in company users.
    useEffect(() => {
        if (!org?.logo_url) return;
        const link = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
        if (!link) return;
        const prev = link.getAttribute('href');
        link.setAttribute('href', apiAsset(org.logo_url));
        return () => { if (prev) link.setAttribute('href', prev); };
    }, [org?.logo_url]);

    const nav = navFor(role, { monitoring: canViewMonitoring, onlineLearner: user?.role === 'learner' }, tr);
    const allItems = nav.flatMap(g => g.items.flatMap(i => i.children ?? [i]));
    const firstSegment = '/app/' + (location.pathname.replace(/^\/app\/?/, '').split('/')[0] || '');
    const activeKey = allItems
        .filter(i => location.pathname === i.key || location.pathname.startsWith(i.key + '/'))
        .sort((a, b) => b.key.length - a.key.length)[0]?.key
        ?? ACTIVE_ALIASES[firstSegment]
        ?? firstSegment;

    const handleLogout = () => {
        const orgSlug = user?.organization?.slug;
        logout();
        navigate(orgSlug ? `/o/${encodeURIComponent(orgSlug)}` : '/login');
    };
    const toggleSidebar = () => {
        if (isMobile) { setDrawerOpen(true); return; }
        setCollapsed(c => {
            const next = !c;
            if (!r.shouldCollapseSidebar) writeCollapsePref(next);
            return next;
        });
    };

    const fullName = [user?.first_name, user?.last_name].filter(Boolean).join(' ') || 'Account';
    const logoutLabel = bilingual ? tr('Log out', 'Se déconnecter') : 'Log out';
    // One account, two platforms: this one, and the learning platform (the courses, /learn/).
    // A student, a teacher, an administrator and a learner have both. A company account has
    // its exam space only, so nothing is offered to it.
    const hasLearning = !org && (role === 'admin' || role === 'teacher' || role === 'student' || user?.role === 'learner');
    const learning = hasLearning ? {
        href: bilingual && lang === 'fr' ? '/fr/apprendre/' : '/learn/',
        label: bilingual ? tr('Switch to learning platform', 'Passer à la plateforme d’apprentissage') : 'Switch to learning platform',
        hint: bilingual ? tr('Courses, practice and games', 'Cours, entraînement et jeux') : 'Courses, practice and games',
    } : null;
    const accountItems: MenuProps['items'] = [
        { key: 'profile', icon: <SettingOutlined />, label: bilingual ? tr('Profile settings', 'Mon profil') : 'Profile settings', onClick: () => navigate('/app/profile') },
        ...(learning ? [{ key: 'learning', icon: <SwapOutlined />, label: learning.label, onClick: () => { window.location.assign(learning.href); } }] : []),
        { type: 'divider' },
        { key: 'logout', icon: <LogoutOutlined />, label: logoutLabel, danger: true, onClick: handleLogout },
    ];

    const sideW = isMobile ? 0 : collapsed ? SIDEBAR_W_COLLAPSED : SIDEBAR_W;
    const showAccountName = r.width >= 1024;

    const shellBody = (
        <div className={`al al-role-${role}${orgBranding ? ' is-company-branded' : ''}`} style={{ '--al-sidebar-w': `${sideW}px`, ...shellAccent } as React.CSSProperties}>
            {noticeHolder}
            <a href="#al-main" className="al-skip">{bilingual ? tr('Skip to content', 'Aller au contenu') : 'Skip to content'}</a>

            {isMobile ? (
                <Drawer
                    placement="left"
                    open={drawerOpen}
                    onClose={() => setDrawerOpen(false)}
                    closable={false}
                    width={Math.min(288, r.width - 48)}
                    rootClassName={`al-drawer al-role-${role}${orgBranding ? ' is-company-branded' : ''}`}
                    style={shellAccent}
                    styles={{ body: { padding: 0 } }}
                >
                    <Sidebar
                        groups={nav}
                        counters={{ demoRequests: demo.waiting, registrations: promo.waiting, support: help.support, feedback: help.feedback, meetingRequests: meetingAsks.pending }}
                        role={role}
                        collapsed={false}
                        activeKey={activeKey}
                        user={user}
                        token={token}
                        onLogout={handleLogout}
                        inDrawer
                        onClose={() => setDrawerOpen(false)}
                        showLiveIndicator={showLiveIndicator}
                        activeMeetingTitle={activeMeeting?.title}
                        brand={brand}
                        meta={meta}
                        logoutLabel={logoutLabel}
                        learning={learning}
                    />
                </Drawer>
            ) : (
                <Sidebar
                    groups={nav}
                    counters={{ demoRequests: demo.waiting, registrations: promo.waiting, support: help.support, feedback: help.feedback, meetingRequests: meetingAsks.pending }}
                    role={role}
                    collapsed={collapsed}
                    activeKey={activeKey}
                    user={user}
                    token={token}
                    onLogout={handleLogout}
                    showLiveIndicator={showLiveIndicator}
                    activeMeetingTitle={activeMeeting?.title}
                    brand={brand}
                    meta={meta}
                    logoutLabel={logoutLabel}
                    learning={learning}
                />
            )}

            <header className="al-header">
                <Tooltip title={isMobile ? undefined : collapsed ? 'Expand sidebar' : 'Collapse sidebar'} placement="bottom">
                    <Button
                        type="text"
                        className="al-icon-btn"
                        icon={isMobile ? <MenuOutlined /> : collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
                        onClick={toggleSidebar}
                        aria-label={isMobile ? 'Open menu' : collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                    />
                </Tooltip>

                <div className="al-header-title">
                    {!isMobile && (
                        <nav className="al-crumbs" aria-label="Breadcrumb">
                            <Link to={meta.home}>{meta.portal}</Link>
                            {page.parent && (
                                <>
                                    <RightOutlined />
                                    <Link to={page.parent.to}>{page.parent.label}</Link>
                                </>
                            )}
                        </nav>
                    )}
                    <div className="al-page-title" aria-current="page">{page.title}</div>
                </div>

                <div className="al-header-actions">
                    {bilingual && (
                        <Tooltip title={tr('Language', 'Langue')}>
                            <button type="button" className="al-lang" onClick={() => setLang(lang === 'fr' ? 'en' : 'fr')}
                                aria-label={lang === 'fr' ? 'Switch to English' : 'Passer en français'}>
                                <GlobalOutlined /><span>{lang === 'fr' ? 'FR' : 'EN'}</span>
                            </button>
                        </Tooltip>
                    )}
                    <NotificationBell variant="light" />
                    {(isTeacher || isAdmin) && <MeetingLobbyWatcher />}
                    <Dropdown
                        trigger={['click']}
                        placement="bottomRight"
                        menu={{ items: accountItems }}
                        popupRender={menu => (
                            <div className={`al-pop al-role-${role}${orgBranding ? ' is-company-branded' : ''}`} style={shellAccent}>
                                <div className="al-pop-head">
                                    <Avatar user={user} token={token} size={36} />
                                    <div className="al-pop-who">
                                        <strong>{fullName}</strong>
                                        <span>{user?.email || meta.roleName}</span>
                                    </div>
                                </div>
                                {menu}
                            </div>
                        )}
                    >
                        <button type="button" className="al-account-btn" aria-label="Account menu">
                            <Avatar user={user} token={token} size={32} />
                            {showAccountName && (
                                <span className="al-account-btn-text">
                                    <strong>{fullName}</strong>
                                    <span>{meta.roleName}</span>
                                </span>
                            )}
                            {showAccountName && <DownOutlined />}
                        </button>
                    </Dropdown>
                </div>
            </header>

            <div className="al-main">
                <main id="al-main" className="al-content" tabIndex={-1}>
                    {/* A company account sees its company's state: ends soon, expired (read-only). */}
                    {org && bilingual && <OrgStateBanner org={org} manager={role === 'org_admin'} />}
                    {/* Pages are loaded on demand: keep the shell on screen while one loads. */}
                    <Suspense fallback={<div className="app-route-loading is-inner" role="status" aria-label="Loading" />}>
                        <Outlet />
                    </Suspense>
                </main>
            </div>
        </div>
    );

    if (bilingual) {
        return (
            <ConfigProvider
                locale={lang === 'fr' ? frFR : enGB}
                theme={orgBranding
                    ? portalAntdTheme(orgBranding)
                    : role === 'org_admin'
                        ? { token: { colorPrimary: '#0f766e' } }
                        : undefined}
            >
                {shellBody}
            </ConfigProvider>
        );
    }
    return shellBody;
};

export default Layout;
