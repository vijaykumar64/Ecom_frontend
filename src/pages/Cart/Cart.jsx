import { useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import CartItem from '../../components/CartItem/CartItem';
import styles from './Cart.module.css';

const Cart = () => {
  const { items } = useSelector((s) => s.cart);
  const navigate = useNavigate();

  const subtotal  = items.reduce((s, i) => s + i.price * i.quantity, 0);
  const shipping  = subtotal >= 75 ? 0 : 9.99;
  const total     = subtotal + shipping;
  const itemCount = items.reduce((s, i) => s + i.quantity, 0);

  if (items.length === 0) {
    return (
      <div className={styles.empty}>
        <span>🛒</span>
        <h2>Your cart is empty</h2>
        <p>Looks like you haven't added anything yet.</p>
        <Link to="/products" className={styles.shopBtn}>Start Shopping</Link>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <h1 className={styles.title}>Shopping Cart <span>({itemCount} item{itemCount !== 1 ? 's' : ''})</span></h1>

        <div className={styles.layout}>
          <div className={styles.itemList}>
            {items.map((item) => <CartItem key={item._id} item={item} />)}
          </div>

          <aside className={styles.summary}>
            <h2>Order Summary</h2>

            <div className={styles.summaryLine}>
              <span>Subtotal ({itemCount} items)</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className={styles.summaryLine}>
              <span>Shipping</span>
              <span className={shipping === 0 ? styles.free : ''}>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
            </div>
            {shipping > 0 && (
              <p className={styles.freeShipMsg}>
                Add ${(75 - subtotal).toFixed(2)} more for free shipping
              </p>
            )}
            <div className={styles.divider} />
            <div className={styles.totalLine}>
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>

            <button className={styles.checkoutBtn} onClick={() => navigate('/checkout')}>
              Proceed to Checkout →
            </button>
            <Link to="/products" className={styles.continueLink}>← Continue Shopping</Link>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default Cart;
