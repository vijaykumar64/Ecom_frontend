import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar/Navbar';
import AdminSidebar from '../components/AdminSidebar/AdminSidebar';
import styles from './AdminLayout.module.css';

const AdminLayout = () => (
  <div className={styles.layout}>
    <Navbar />
    <div className={styles.body}>
      <AdminSidebar />
      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  </div>
);

export default AdminLayout;
