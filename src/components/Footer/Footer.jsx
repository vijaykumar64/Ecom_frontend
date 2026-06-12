import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

const Footer = () => (
  <footer className={styles.footer}>
    <div className={styles.container}>
      <div className={styles.brand}>
        <Link to="/" className={styles.logo}>🛍 ShopEase</Link>
        <p>Your trusted destination for quality products at unbeatable prices.</p>
      </div>

      <div className={styles.linksGroup}>
        <h4>Shop</h4>
        <Link to="/products">All Products</Link>
        <Link to="/products?category=Electronics">Electronics</Link>
        <Link to="/products?category=Fashion">Fashion</Link>
        <Link to="/products?category=Sports">Sports</Link>
      </div>

      <div className={styles.linksGroup}>
        <h4>Account</h4>
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
        <Link to="/orders">Orders</Link>
        <Link to="/profile">Profile</Link>
      </div>

      <div className={styles.linksGroup}>
        <h4>Support</h4>
        <a href="#faq">FAQ</a>
        <a href="#contact">Contact Us</a>
        <a href="#returns">Returns</a>
        <a href="#privacy">Privacy Policy</a>
      </div>
    </div>

    <div className={styles.bottom}>
      <p>© {new Date().getFullYear()} ShopEase. All rights reserved.</p>
      <p>Built with React &amp; ❤</p>
    </div>
  </footer>
);

export default Footer;
