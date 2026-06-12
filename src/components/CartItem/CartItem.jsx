import { useDispatch } from 'react-redux';
import { removeFromCart, updateQuantity } from '../../redux/cartSlice';
import { toast } from 'react-toastify';
import styles from './CartItem.module.css';

const CartItem = ({ item }) => {
  const dispatch = useDispatch();

  const handleQtyChange = (val) => {
    const qty = Math.max(1, Math.min(item.stock || 99, val));
    dispatch(updateQuantity({ id: item._id, quantity: qty }));
  };

  const handleRemove = () => {
    dispatch(removeFromCart(item._id));
    toast.info(`${item.name} removed from cart`);
  };

  return (
    <div className={styles.cartItem}>
      <img src={item.image} alt={item.name} className={styles.image} />
      <div className={styles.details}>
        <span className={styles.category}>{item.category}</span>
        <h3 className={styles.name}>{item.name}</h3>
        <p className={styles.unitPrice}>${item.price.toFixed(2)} each</p>
        <div className={styles.actions}>
          <div className={styles.qtyControl}>
            <button onClick={() => handleQtyChange(item.quantity - 1)} disabled={item.quantity <= 1}>−</button>
            <span>{item.quantity}</span>
            <button onClick={() => handleQtyChange(item.quantity + 1)}>+</button>
          </div>
          <button className={styles.removeBtn} onClick={handleRemove}>Remove</button>
        </div>
      </div>
      <div className={styles.subtotal}>
        <span>${(item.price * item.quantity).toFixed(2)}</span>
      </div>
    </div>
  );
};

export default CartItem;
