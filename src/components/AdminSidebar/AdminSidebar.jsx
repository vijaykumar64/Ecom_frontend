import { NavLink } from 'react-router-dom';
import styles from './AdminSidebar.module.css';

const links = [
  { to: '/admin',              label: 'Dashboard',         icon: '📊' },
  { to: '/admin/products',     label: 'Products',          icon: '📦' },
  { to: '/admin/orders',       label: 'Orders',            icon: '🧾' },
];

const AdminSidebar = () => (
  <aside className={styles.sidebar}>
    <div className={styles.header}>
      <span className={styles.icon}>⚙️</span>
      <span className={styles.title}>Admin Panel</span>
    </div>
    <nav className={styles.nav}>
      {links.map(({ to, label, icon }) => (
        <NavLink
          key={to}
          to={to}
          end={to === '/admin'}
          className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link}
        >
          <span className={styles.linkIcon}>{icon}</span>
          {label}
        </NavLink>
      ))}
    </nav>
  </aside>
);

export default AdminSidebar;
