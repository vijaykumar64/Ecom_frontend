import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { clearCart } from '../../redux/cartSlice';
import { addNotification } from '../../redux/notificationSlice';
import { placeOrder } from '../../services/orderService';
import { pollJobStatus } from '../../services/authService';
import { toast } from 'react-toastify';
import styles from './Checkout.module.css';

const Checkout = () => {
  const dispatch  = useDispatch();
  const navigate  = useNavigate();
  const { items } = useSelector((s) => s.cart);
  const { user }  = useSelector((s) => s.auth);

  const [form, setForm] = useState({
    fullName:  user?.name || '',
    email:     user?.email || '',
    phone:     '',
    address:   '',
    city:      '',
    state:     '',
    zip:       '',
    country:   'United States',
    payment:   'card',
  });
  const [errors, setErrors]   = useState({});
  const [loading, setLoading] = useState(false);

  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
  const shipping = subtotal >= 75 ? 0 : 9.99;
  const total    = subtotal + shipping;

  const validate = () => {
    const e = {};
    ['fullName','email','phone','address','city','state','zip'].forEach((k) => {
      if (!form[k].trim()) e[k] = 'This field is required';
    });
    if (form.email && !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email';
    return e;
  };

  const handleChange = (e) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
    setErrors((p) => ({ ...p, [e.target.name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    try {
      // ── STEP 1: Create order in DB (synchronous) ───────────────────────────
      // Backend validates stock, writes Order + OrderItems to PostgreSQL,
      // then returns immediately with jobIds for each background task.
      const { orderId, jobIds } = await placeOrder(
        items.map((i) => ({ productId: i.id, quantity: i.quantity }))
      );

      dispatch(clearCart());

      // ── STEP 2: Immediate success toast ───────────────────────────────────
      const orderNum = String(orderId).slice(-8).toUpperCase();
      toast.success(
        <div>
          <div style={{ fontWeight: 700, fontSize: '1em' }}>Order #{orderNum} Placed!</div>
          <div style={{ fontSize: '0.82em', color: '#166534', marginTop: 2 }}>
            Saved to database. BullMQ running 4 background jobs below.
          </div>
        </div>,
        { autoClose: 8000, toastId: 'order-success' }
      );

      // ── STEP 3: Create all 4 BullMQ job toasts BEFORE navigating ──────────
      // IMPORTANT: navigate() must come AFTER toast creation.
      // Calling navigate() first unmounts this component and the toast()
      // calls below never execute — so only 1 toast would appear.

      const JOB_CONFIG = [
        {
          num:    1,
          key:    'orderStatus',
          queue:  'order-processing',
          icon:   '📋',
          task:   'Update Order Status',
          detail: 'Sets order status PENDING → PROCESSING in PostgreSQL',
          ok:     'Order status updated to PROCESSING',
          fail:   'Failed to update order status',
        },
        {
          num:    2,
          key:    'inventory',
          queue:  'inventory-update',
          icon:   '📦',
          task:   'Update Inventory Stock',
          detail: 'Decrements product stock in DB & clears Redis product cache',
          ok:     'Stock quantities reduced & Redis cache cleared',
          fail:   'Inventory update failed',
        },
        {
          num:    3,
          key:    'email',
          queue:  'email-notification',
          icon:   '📧',
          task:   'Send Confirmation Email',
          detail: 'Sends order confirmation with item list via SendGrid',
          ok:     'Order confirmation email sent to your inbox!',
          fail:   'Confirmation email failed to send',
        },
        {
          num:    4,
          key:    'invoice',
          queue:  'invoice-generation',
          icon:   '🧾',
          task:   'Generate & Email PDF Invoice',
          detail: 'Creates PDF invoice with pdfkit and emails it as an attachment',
          ok:     'PDF invoice generated and emailed to you!',
          fail:   'Invoice generation failed',
        },
        {
          num:    5,
          key:    'notification',
          queue:  'notification-queue',
          icon:   '🔔',
          task:   'Send Push Notification',
          detail: 'Sends FCM push notification to your device via Firebase',
          ok:     'Push notification delivered to your device!',
          fail:   'Push notification could not be delivered',
          // Also add to notification bell on completion
          onDone: (orderNum) => dispatch(addNotification({
            id:    Date.now(),
            title: '✅ Order Confirmed!',
            body:  `Your order #${orderNum} has been placed successfully.`,
          })),
        },
      ];

      JOB_CONFIG.forEach(({ num, key, queue, icon, task, detail, ok, fail, onDone }) => {
        const job = jobIds?.[key];
        if (!job?.id) return;

        const toastId = toast.loading(
          <div>
            <div style={{ fontWeight: 700, marginBottom: 2 }}>
              BullMQ Job {num} {icon} — {task}
            </div>
            <div style={{ fontSize: '0.8em', color: '#64748b' }}>{detail}</div>
          </div>,
          { toastId: `job-${key}` }
        );

        pollJobStatus(job.id, queue, {
          timeoutMs: 60000,
          onComplete: () => {
            toast.update(toastId, {
              render: (
                <div>
                  <div style={{ fontWeight: 700 }}>BullMQ Job {num} {icon} ✅</div>
                  <div style={{ fontSize: '0.85em' }}>{ok}</div>
                </div>
              ),
              type:      'success',
              isLoading: false,
              autoClose: 6000,
            });
            onDone?.(orderNum);
          },
          onFailed: (reason) =>
            toast.update(toastId, {
              render: (
                <div>
                  <div style={{ fontWeight: 700 }}>BullMQ Job {num} {icon} ❌</div>
                  <div style={{ fontSize: '0.85em' }}>{fail}{reason ? ` — ${reason}` : ''}</div>
                </div>
              ),
              type:      'error',
              isLoading: false,
              autoClose: 10000,
            }),
        });
      });

      // ── Navigate AFTER all 4 toasts are created ───────────────────────────
      // The loading toasts + their polling callbacks are now registered.
      // navigate() unmounts this component — that's fine because toasts and
      // setTimeout callbacks are global and continue running after navigation.
      navigate('/orders');

    } catch (err) {
      toast.error(err.response?.data?.message || err.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  const InputField = ({ label, name, type = 'text', placeholder, half }) => (
    <div className={`${styles.field} ${half ? styles.half : ''}`}>
      <label>{label}</label>
      <input
        type={type}
        name={name}
        value={form[name]}
        onChange={handleChange}
        placeholder={placeholder}
        className={errors[name] ? styles.inputError : ''}
      />
      {errors[name] && <span className={styles.errMsg}>{errors[name]}</span>}
    </div>
  );

  if (items.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <h1>Checkout</h1>
        <div className={styles.layout}>
          {/* Left: Form */}
          <form onSubmit={handleSubmit} className={styles.form} noValidate>
            <section className={styles.section}>
              <h2>📦 Shipping Information</h2>
              <div className={styles.row}>
                <InputField label="Full Name"    name="fullName" placeholder="John Doe"     half />
                <InputField label="Email"        name="email"    type="email" placeholder="you@example.com" half />
              </div>
              <InputField label="Phone Number" name="phone"   placeholder="+1 555-0000" />
              <InputField label="Street Address" name="address" placeholder="123 Main St" />
              <div className={styles.row}>
                <InputField label="City"    name="city"    placeholder="New York"  half />
                <InputField label="State"   name="state"   placeholder="NY"        half />
              </div>
              <div className={styles.row}>
                <InputField label="ZIP Code" name="zip"     placeholder="10001"    half />
                <div className={`${styles.field} ${styles.half}`}>
                  <label>Country</label>
                  <select name="country" value={form.country} onChange={handleChange}>
                    <option>United States</option>
                    <option>Canada</option>
                    <option>United Kingdom</option>
                    <option>Australia</option>
                  </select>
                </div>
              </div>
            </section>

            <section className={styles.section}>
              <h2>💳 Payment Method</h2>
              <div className={styles.payOptions}>
                {[
                  { val: 'card',   label: '💳 Credit / Debit Card' },
                  { val: 'paypal', label: '🅿 PayPal' },
                  { val: 'cod',    label: '💵 Cash on Delivery' },
                ].map(({ val, label }) => (
                  <label key={val} className={`${styles.payOpt} ${form.payment === val ? styles.payOptActive : ''}`}>
                    <input type="radio" name="payment" value={val} checked={form.payment === val} onChange={handleChange} />
                    {label}
                  </label>
                ))}
              </div>
              {form.payment === 'card' && (
                <div className={styles.cardPlaceholder}>
                  <p>🔒 Card details would be entered here via Stripe / payment gateway</p>
                </div>
              )}
            </section>

            <button type="submit" className={styles.placeBtn} disabled={loading}>
              {loading ? 'Placing Order...' : `Place Order · $${total.toFixed(2)}`}
            </button>
          </form>

          {/* Right: Order Summary */}
          <aside className={styles.summary}>
            <h2>Order Summary</h2>
            <div className={styles.itemList}>
              {items.map((item) => (
                <div key={item.id} className={styles.summaryItem}>
                  <img src={item.image} alt={item.name} />
                  <div>
                    <p className={styles.itemName}>{item.name}</p>
                    <p className={styles.itemQty}>Qty: {item.quantity}</p>
                  </div>
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className={styles.divider} />
            <div className={styles.summLine}><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
            <div className={styles.summLine}>
              <span>Shipping</span>
              <span style={{ color: shipping === 0 ? '#16a34a' : 'inherit' }}>
                {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
              </span>
            </div>
            <div className={styles.divider} />
            <div className={`${styles.summLine} ${styles.totalLine}`}>
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
