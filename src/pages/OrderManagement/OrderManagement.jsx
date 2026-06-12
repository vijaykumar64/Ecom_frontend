import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { fetchAllOrders, updateOrderStatus } from '../../services/orderService';
import Loader from '../../components/Loader/Loader';
import styles from './OrderManagement.module.css';

const STATUSES = ['Processing', 'Shipped', 'Delivered', 'Cancelled'];

const STATUS_STYLE = {
  Delivered:  { bg: '#dcfce7', color: '#16a34a' },
  Shipped:    { bg: '#dbeafe', color: '#1d4ed8' },
  Processing: { bg: '#fef9c3', color: '#ca8a04' },
  Cancelled:  { bg: '#fee2e2', color: '#dc2626' },
};

const OrderManagement = () => {
  const [orders,   setOrders]   = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    fetchAllOrders()
      .then(setOrders)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleStatusChange = async (orderId, status) => {
    try {
      await updateOrderStatus(orderId, status);
      setOrders((prev) => prev.map((o) => o._id === orderId ? { ...o, status } : o));
      toast.success(`Order status updated to ${status}`);
    } catch (err) {
      toast.error(err.message);
    }
  };

  if (loading) return <Loader />;

  return (
    <div className={styles.page}>
      <h1>Order Management</h1>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Date</th>
              <th>Total</th>
              <th>Status</th>
              <th>Update Status</th>
              <th>Details</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => {
              const sc = STATUS_STYLE[order.status] || { bg: '#f1f5f9', color: '#64748b' };
              const isOpen = expanded === order._id;
              return (
                <>
                  <tr key={order._id}>
                    <td className={styles.orderId}>{order._id}</td>
                    <td>{order.date}</td>
                    <td>${order.total.toFixed(2)}</td>
                    <td>
                      <span className={styles.badge} style={{ background: sc.bg, color: sc.color }}>
                        {order.status}
                      </span>
                    </td>
                    <td>
                      <select
                        value={order.status}
                        onChange={(e) => handleStatusChange(order._id, e.target.value)}
                        className={styles.statusSelect}
                      >
                        {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </td>
                    <td>
                      <button
                        className={styles.detailBtn}
                        onClick={() => setExpanded(isOpen ? null : order._id)}
                      >
                        {isOpen ? 'Hide' : 'View'}
                      </button>
                    </td>
                  </tr>
                  {isOpen && (
                    <tr key={`${order._id}-detail`}>
                      <td colSpan={6} className={styles.detailCell}>
                        <div className={styles.detailContent}>
                          <p className={styles.address}>📍 <strong>Ship to:</strong> {order.shippingAddress}</p>
                          <table className={styles.innerTable}>
                            <thead>
                              <tr><th>Item</th><th>Qty</th><th>Price</th></tr>
                            </thead>
                            <tbody>
                              {order.items.map((item, i) => (
                                <tr key={i}>
                                  <td>{item.name}</td>
                                  <td>{item.quantity}</td>
                                  <td>${item.price.toFixed(2)}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </td>
                    </tr>
                  )}
                </>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrderManagement;
