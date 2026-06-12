import { useState, useEffect } from 'react';
import { fetchOrders } from '../../services/orderService';
import Loader from '../../components/Loader/Loader';
import styles from './Orders.module.css';

const STATUS_COLOR = {
  Delivered:  { bg: '#dcfce7', color: '#16a34a' },
  Shipped:    { bg: '#dbeafe', color: '#1d4ed8' },
  Processing: { bg: '#fef9c3', color: '#ca8a04' },
  Cancelled:  { bg: '#fee2e2', color: '#dc2626' },
};

const Orders = () => {
  const [orders,  setOrders]  = useState([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    fetchOrders()
      .then(setOrders)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;

  if (orders.length === 0) {
    return (
      <div className={styles.empty}>
        <span>📦</span>
        <h2>No orders yet</h2>
        <p>Your order history will appear here once you make a purchase.</p>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <h1>My Orders</h1>
        <div className={styles.list}>
          {orders.map((order) => {
            const sc = STATUS_COLOR[order.status] || { bg: '#f1f5f9', color: '#64748b' };
            const isOpen = expanded === order._id;
            return (
              <div key={order._id} className={styles.card}>
                <div className={styles.cardHeader} onClick={() => setExpanded(isOpen ? null : order._id)}>
                  <div className={styles.orderInfo}>
                    <span className={styles.orderId}>{order._id}</span>
                    <span className={styles.date}>{order.date}</span>
                  </div>
                  <div className={styles.orderMeta}>
                    <span className={styles.statusBadge} style={{ background: sc.bg, color: sc.color }}>
                      {order.status}
                    </span>
                    <span className={styles.total}>${order.total.toFixed(2)}</span>
                    <span className={styles.chevron}>{isOpen ? '▲' : '▼'}</span>
                  </div>
                </div>

                {isOpen && (
                  <div className={styles.cardBody}>
                    <div className={styles.itemsTable}>
                      <div className={styles.tableHead}>
                        <span>Product</span><span>Qty</span><span>Price</span>
                      </div>
                      {order.items.map((item, i) => (
                        <div key={i} className={styles.tableRow}>
                          <span>{item.name}</span>
                          <span>×{item.quantity}</span>
                          <span>${item.price.toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                    <p className={styles.address}>📍 {order.shippingAddress}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Orders;
