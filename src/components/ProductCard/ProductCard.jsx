import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../redux/cartSlice';
import { toast } from 'react-toastify';
import styles from './ProductCard.module.css';

const StarRating = ({ rating }) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    stars.push(
      <span key={i} className={i <= Math.round(rating) ? styles.starFilled : styles.starEmpty}>★</span>
    );
  }
  return <div className={styles.stars}>{stars}</div>;
};

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  // Prisma returns Decimal as string — normalise to number
  const price         = Number(product.price);
  const originalPrice = product.originalPrice ? Number(product.originalPrice) : null;
  const discount      = originalPrice && originalPrice > price
    ? Math.round(((originalPrice - price) / originalPrice) * 100)
    : 0;

  // Real DB uses `id`, dummy data uses `_id`
  const productId = product.id || product._id;

  const handleAddToCart = (e) => {
    e.preventDefault();
    dispatch(addToCart({ ...product, price, quantity: 1 }));
    toast.success(`${product.name} added to cart!`);
  };

  return (
    <Link to={`/products/${productId}`} className={styles.card}>
      <div className={styles.imageWrapper}>
        <img
          src={product.image || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500'}
          alt={product.name}
          className={styles.image}
          loading="lazy"
        />
        {discount > 0 && <span className={styles.badge}>-{discount}%</span>}
        {product.stock <= 5 && product.stock > 0 && (
          <span className={styles.lowStock}>Only {product.stock} left!</span>
        )}
        {product.stock === 0 && <span className={styles.outOfStock}>Out of Stock</span>}
      </div>
      <div className={styles.info}>
        <span className={styles.category}>{product.category}</span>
        <h3 className={styles.name}>{product.name}</h3>
        {product.rating != null && (
          <div className={styles.ratingRow}>
            <StarRating rating={product.rating} />
            <span className={styles.reviews}>({product.reviews ?? 0})</span>
          </div>
        )}
        <div className={styles.priceRow}>
          <span className={styles.price}>${price.toFixed(2)}</span>
          {originalPrice && originalPrice > price && (
            <span className={styles.originalPrice}>${originalPrice.toFixed(2)}</span>
          )}
        </div>
        <button
          className={styles.addBtn}
          onClick={handleAddToCart}
          disabled={product.stock === 0}
        >
          {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
        </button>
      </div>
    </Link>
  );
};

export default ProductCard;
