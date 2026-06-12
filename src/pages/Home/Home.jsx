import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ProductCard from '../../components/ProductCard/ProductCard';
import Loader from '../../components/Loader/Loader';
import { dummyProducts, dummyCategories } from '../../services/dummyData';
import styles from './Home.module.css';

const HERO_SLIDES = [
  { title: 'Summer Sale is Live', sub: 'Up to 50% off on Electronics', cta: 'Shop Electronics', cat: 'Electronics', bg: '#6366f1' },
  { title: 'New Fashion Arrivals', sub: 'Trendy styles for every occasion', cta: 'Shop Fashion', cat: 'Fashion', bg: '#0ea5e9' },
  { title: 'Sports & Fitness', sub: 'Gear up for your best performance', cta: 'Shop Sports', cat: 'Sports', bg: '#10b981' },
];

const Home = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [activeSlide, setActiveSlide] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => setActiveSlide((p) => (p + 1) % HERO_SLIDES.length), 4000);
    return () => clearInterval(interval);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) navigate(`/products?search=${encodeURIComponent(search.trim())}`);
  };

  const featured  = dummyProducts.filter((p) => p.featured);
  const trending  = dummyProducts.filter((p) => p.trending);
  const slide     = HERO_SLIDES[activeSlide];

  if (loading) return <Loader />;

  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.hero} style={{ background: slide.bg }}>
        <div className={styles.heroContent}>
          <span className={styles.heroEyebrow}>✨ Limited Time Offer</span>
          <h1 className={styles.heroTitle}>{slide.title}</h1>
          <p className={styles.heroSub}>{slide.sub}</p>
          <form onSubmit={handleSearch} className={styles.searchBar}>
            <input
              type="text"
              placeholder="Search for products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className={styles.searchInput}
            />
            <button type="submit" className={styles.searchBtn}>Search</button>
          </form>
          <button className={styles.heroCta} onClick={() => navigate(`/products?category=${slide.cat}`)}>
            {slide.cta} →
          </button>
        </div>
        <div className={styles.heroSlides}>
          {HERO_SLIDES.map((_, i) => (
            <button
              key={i}
              className={`${styles.dot} ${i === activeSlide ? styles.dotActive : ''}`}
              onClick={() => setActiveSlide(i)}
            />
          ))}
        </div>
      </section>

      {/* Category pills */}
      <section className={styles.categories}>
        <div className={styles.container}>
          {dummyCategories.map((cat) => (
            <button key={cat} className={styles.catPill} onClick={() => navigate(`/products?category=${cat}`)}>
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2>Featured Products</h2>
            <button className={styles.viewAll} onClick={() => navigate('/products')}>View all →</button>
          </div>
          <div className={styles.grid}>
            {featured.map((p) => <ProductCard key={p._id} product={p} />)}
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <section className={styles.promoBanner}>
        <div className={styles.container}>
          <div className={styles.promoCard}>
            <div>
              <h3>Free Shipping on Orders Over $75</h3>
              <p>Use code <strong>FREESHIP</strong> at checkout</p>
            </div>
            <button className={styles.promoBtn} onClick={() => navigate('/products')}>Shop Now</button>
          </div>
        </div>
      </section>

      {/* Trending Products */}
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2>🔥 Trending Now</h2>
            <button className={styles.viewAll} onClick={() => navigate('/products')}>View all →</button>
          </div>
          <div className={styles.grid}>
            {trending.map((p) => <ProductCard key={p._id} product={p} />)}
          </div>
        </div>
      </section>

      {/* Features strip */}
      <section className={styles.features}>
        <div className={styles.container}>
          {[
            { icon: '🚚', title: 'Free Delivery', desc: 'On orders over $75' },
            { icon: '🔄', title: 'Easy Returns', desc: '30-day return policy' },
            { icon: '🔒', title: 'Secure Payment', desc: '100% secure transactions' },
            { icon: '🎧', title: '24/7 Support', desc: 'We\'re always here to help' },
          ].map(({ icon, title, desc }) => (
            <div key={title} className={styles.featureCard}>
              <span className={styles.featureIcon}>{icon}</span>
              <div>
                <strong>{title}</strong>
                <p>{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
