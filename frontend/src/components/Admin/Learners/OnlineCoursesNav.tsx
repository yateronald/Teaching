// The two pages of Admin → Online courses, as a switch in each page header:
// Learners (people, payments, certificates, points, insights) and Configuration.
import { Link } from 'react-router-dom';
import { SettingOutlined, TeamOutlined } from '@ant-design/icons';

export default function OnlineCoursesNav({ current }: { current: 'learners' | 'settings' }) {
  return (
    <nav className="oc-switch" aria-label="Online courses pages">
      <Link to="/app/online-courses" className={current === 'learners' ? 'is-on' : undefined} aria-current={current === 'learners' ? 'page' : undefined}>
        <TeamOutlined /> Learners
      </Link>
      <Link to="/app/online-courses/settings" className={current === 'settings' ? 'is-on' : undefined} aria-current={current === 'settings' ? 'page' : undefined}>
        <SettingOutlined /> Configuration
      </Link>
    </nav>
  );
}
