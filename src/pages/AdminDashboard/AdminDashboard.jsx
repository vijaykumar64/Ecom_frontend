import { dummyStats, dummyOrders, dummyProducts } from '../../services/dummyData';
import styles from './AdminDashboard.module.css';

const STAT_CARDS = [
  { label: 'Total Users',    val: dummyStats.totalUsers.toLocaleString(),    icon: '👥', color: '#6366f1', bg: '#eef2ff' },
  { label: 'Total Products', val: dummyStats.totalProducts.toLocaleString(), icon: '📦', color: '#0ea5e9', bg: '#f0f9ff' },
  { label: 'Total Orders',   val: dummyStats.totalOrders.toLocaleString(),   icon: '🧾', color: '#10b981', bg: '#f0fdf4' },
  { label: 'Revenue',        val: `$${dummyStats.revenue.toLocaleString()}`, icon: '💰', color: '#f59e0b', bg: '#fffbeb' },
];

const STATUS_COLOR = {
  Delivered:  '#16a34a', Shipped: '#1d4ed8', Processing: '#ca8a04', Cancelled: '#dc2626'
};

const AdminDashboard = () => (
  <div className={styles.page}>
    <h1>Dashboard Overview</h1>

    {/* Stat Cards */}
    <div className={styles.statsGrid}>
      {STAT_CARDS.map(({ label, val, icon, color, bg }) => (
        <div key={label} className={styles.statCard}>
          <div className={styles.statIcon} style={{ background: bg, color }}>{icon}</div>
          <div>
            <p className={styles.statVal}>{val}</p>
            <p className={styles.statLabel}>{label}</p>
          </div>
        </div>
      ))}
    </div>

    <div className={styles.row}>
      {/* Recent Orders */}
      <section className={styles.section}>
        <h2>Recent Orders</h2>
        <table className={styles.table}>
          <thead>
            <tr><th>Order ID</th><th>Date</th><th>Total</th><th>Status</th></tr>
          </thead>
          <tbody>
            {dummyOrders.map((o) => (
              <tr key={o._id}>
                <td>{o._id}</td>
                <td>{o.date}</td>
                <td>${o.total.toFixed(2)}</td>
                <td>
                  <span className={styles.badge} style={{ color: STATUS_COLOR[o.status], background: STATUS_COLOR[o.status] + '20' }}>
                    {o.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Top Products */}
      <section className={styles.section}>
        <h2>Top Products</h2>
        <div className={styles.productList}>
          {dummyProducts.slice(0, 5).map((p) => (
            <div key={p._id} className={styles.productRow}>
              <img src={p.image} alt={p.name} className={styles.productThumb} />
              <div className={styles.productInfo}>
                <p className={styles.productName}>{p.name}</p>
                <p className={styles.productCat}>{p.category}</p>
              </div>
              <span className={styles.productPrice}>${p.price}</span>
            </div>
          ))}
        </div>
      </section>
    </div>

    {/* Chart Placeholder */}
    <section className={styles.section}>
      <h2>Revenue Overview</h2>
      <div className={styles.chartPlaceholder}>
        <div className={styles.barGroup}>
          {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
            <div key={i} className={styles.barWrapper}>
              <div className={styles.bar} style={{ height: `${h}%` }} />
              <span>{['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][i]}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

export default AdminDashboard;
