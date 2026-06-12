import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getProductById, clearSelectedProduct } from '../../redux/productSlice';
import { addToCart } from '../../redux/cartSlice';
import { toast } from 'react-toastify';
import Loader from '../../components/Loader/Loader';
import styles from './ProductDetails.module.css';

const StarRating = ({ rating }) =>
  Array.from({ length: 5 }, (_, i) => (
    <span key={i} style={{ color: i < Math.round(rating) ? '#f59e0b' : '#cbd5e1', fontSize: '1.2rem' }}>★</span>
  ));

const ProductDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { selectedProduct: product, loading, error } = useSelector((s) => s.products);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    dispatch(getProductById(id));
    return () => dispatch(clearSelectedProduct());
  }, [id, dispatch]);

  if (loading) return <Loader />;
  if (error) return (
    <div className={styles.errorState}>
      <span>❌</span>
      <h3>Product not found</h3>
      <button onClick={() => navigate('/products')}>Back to Products</button>
    </div>
  );
  if (!product) return null;

  // Prisma returns Decimal as string — normalise to number
  const price         = Number(product.price);
  const originalPrice = product.originalPrice ? Number(product.originalPrice) : null;
  const discount      = originalPrice && originalPrice > price
    ? Math.round(((originalPrice - price) / originalPrice) * 100)
    : 0;

  const handleAddToCart = () => {
    dispatch(addToCart({ ...product, price, quantity: qty }));
    toast.success(`${qty} × ${product.name} added to cart!`);
  };

  const handleBuyNow = () => {
    dispatch(addToCart({ ...product, price, quantity: qty }));
    navigate('/cart');
  };

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <button className={styles.backBtn} onClick={() => navigate(-1)}>← Back</button>

        <div className={styles.content}>
          {/* Left: Image */}
          <div className={styles.imageSection}>
            <div className={styles.imageWrapper}>
              <img src={product.image} alt={product.name} className={styles.image} />
              {discount > 0 && <span className={styles.badge}>-{discount}% OFF</span>}
            </div>
          </div>

          {/* Right: Details */}
          <div className={styles.details}>
            <span className={styles.category}>{product.category}</span>
            <h1 className={styles.name}>{product.name}</h1>

            <div className={styles.ratingRow}>
              <StarRating rating={product.rating} />
              <span className={styles.ratingVal}>{product.rating}</span>
              <span className={styles.reviews}>({product.reviews} reviews)</span>
            </div>

            <div className={styles.priceRow}>
              <span className={styles.price}>${price.toFixed(2)}</span>
              {originalPrice && originalPrice > price && (
                <span className={styles.originalPrice}>${originalPrice.toFixed(2)}</span>
              )}
              {discount > 0 && <span className={styles.discountBadge}>Save {discount}%</span>}
            </div>

            <div className={styles.stockRow}>
              {product.stock > 0 ? (
                <span className={styles.inStock}>✓ In Stock ({product.stock} available)</span>
              ) : (
                <span className={styles.outOfStock}>✗ Out of Stock</span>
              )}
            </div>

            <p className={styles.description}>{product.description}</p>

            {product.stock > 0 && (
              <div className={styles.qtyRow}>
                <label>Quantity:</label>
                <div className={styles.qtyControl}>
                  <button onClick={() => setQty((q) => Math.max(1, q - 1))} disabled={qty <= 1}>−</button>
                  <span>{qty}</span>
                  <button onClick={() => setQty((q) => Math.min(product.stock, q + 1))} disabled={qty >= product.stock}>+</button>
                </div>
              </div>
            )}

            <div className={styles.btnRow}>
              <button className={styles.cartBtn} onClick={handleAddToCart} disabled={product.stock === 0}>
                🛒 Add to Cart
              </button>
              <button className={styles.buyBtn} onClick={handleBuyNow} disabled={product.stock === 0}>
                ⚡ Buy Now
              </button>
            </div>

            {/* Features */}
            <div className={styles.featureList}>
              {['Free delivery on orders over $75', '30-day easy returns', 'Secure payment guaranteed'].map((f) => (
                <div key={f} className={styles.featureItem}><span>✓</span> {f}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
