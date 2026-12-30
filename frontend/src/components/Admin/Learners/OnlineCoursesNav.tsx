// The pages of Admin → Online courses, as a switch in each page header:
// Learners (people, payments, certificates, points, insights), Books (what is free
// in each one), Support (the learners' tickets), Feedback (what they think of the platform), Offers (vouchers
// and days offered) and Configuration.
import { Link } from 'react-router-dom';
import { CommentOutlined, CustomerServiceOutlined, GiftOutlined, ReadOutlined, SettingOutlined, TeamOutlined } from '@ant-design/icons';
import { BOOKS_SAMPLE } from '../../../learn/books/sample';

export default function OnlineCoursesNav({ current }: { current: 'learners' | 'books' | 'support' | 'feedback' | 'offers' | 'settings' }) {
  return (
    <nav className="oc-switch" aria-label="Online courses pages">
      <Link to="/app/online-courses" className={current === 'learners' ? 'is-on' : undefined} aria-current={current === 'learners' ? 'page' : undefined}>
        <TeamOutlined /> Learners
      </Link>
      {BOOKS_SAMPLE && (
        <Link to="/app/online-courses/books" className={current === 'books' ? 'is-on' : undefined} aria-current={current === 'books' ? 'page' : undefined}>
          <ReadOutlined /> Books
        </Link>
      )}
      <Link to="/app/online-courses/support" className={current === 'support' ? 'is-on' : undefined} aria-current={current === 'support' ? 'page' : undefined}>
        <CustomerServiceOutlined /> Support
      </Link>
      <Link to="/app/online-courses/feedback" className={current === 'feedback' ? 'is-on' : undefined} aria-current={current === 'feedback' ? 'page' : undefined}>
        <CommentOutlined /> Feedback
      </Link>
      <Link to="/app/online-courses/offers" className={current === 'offers' ? 'is-on' : undefined} aria-current={current === 'offers' ? 'page' : undefined}>
        <GiftOutlined /> Offers
      </Link>
      <Link to="/app/online-courses/settings" className={current === 'settings' ? 'is-on' : undefined} aria-current={current === 'settings' ? 'page' : undefined}>
        <SettingOutlined /> Configuration
      </Link>
    </nav>
  );
}
