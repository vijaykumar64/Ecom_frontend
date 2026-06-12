import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getProducts } from '../../redux/productSlice';
import ProductCard from '../../components/ProductCard/ProductCard';
import Loader from '../../components/Loader/Loader';
import styles from './Products.module.css';

const SORT_OPTIONS = [
  { value: '',           label: 'Default' },
  { value: 'price_asc',  label: 'Price: Low → High' },
  { value: 'price_desc', label: 'Price: High → Low' },
];

const CATEGORIES = ['All', 'ELECTRONICS', 'FASHION', 'HOME', 'SPORTS', 'BOOKS'];

const Products = () => {
  const dispatch = useDispatch();
  const [searchParams, setSearchParams] = useSearchParams();
  const { items, loading, totalPages, fromCache } = useSelector((s) => s.products);

  const [search,   setSearch]   = useState(searchParams.get('search')   || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'All');
  const [sort,     setSort]     = useState('');
  const [page,     setPage]     = useState(1);

  useEffect(() => {
    const t = setTimeout(() => {
      dispatch(getProducts({ search, category, sort, page }));
      const params = {};
      if (search) params.search = search;
      if (category !== 'All') params.category = category;
      setSearchParams(params, { replace: true });
    }, 400);
    return () => clearTimeout(t);
  }, [search, category, sort, page]);

  const handleCatChange  = (cat) => { setCategory(cat); setPage(1); };
  const handleSortChange = (e)   => { setSort(e.target.value); setPage(1); };

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.topBar}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <h1>Products</h1>
            {/* Cache status badge — shows where data came from */}
            {fromCache === true && (
              <span style={{ fontSize: '0.75rem', fontWeight: 700, padding: '3px 10px', borderRadius: 20, background: '#dcfce7', color: '#15803d' }}>
                Redis Cache
              </span>
            )}
            {fromCache === false && (
              <span style={{ fontSize: '0.75rem', fontWeight: 700, padding: '3px 10px', borderRadius: 20, background: '#e0e7ff', color: '#4338ca' }}>
                Database
              </span>
            )}
          </div>
          <div className={styles.controls}>
            <div className={styles.searchBox}>
              <span>🔍</span>
              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              />
              {search && (
                <button className={styles.clearBtn} onClick={() => setSearch('')}>✕</button>
              )}
            </div>
            <select className={styles.sortSelect} value={sort} onChange={handleSortChange}>
              {SORT_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>
        </div>

        {/* Category Filter */}
        <div className={styles.catBar}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`${styles.catBtn} ${category === cat ? styles.catActive : ''}`}
              onClick={() => handleCatChange(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {loading ? (
          <Loader />
        ) : items.length === 0 ? (
          <div className={styles.empty}>
            <span>🔍</span>
            <h3>No products found</h3>
            <p>Try adjusting your search or filters</p>
            <button onClick={() => { setSearch(''); setCategory('All'); }}>Clear filters</button>
          </div>
        ) : (
          <>
            <p className={styles.resultCount}>{items.length} product{items.length !== 1 ? 's' : ''} found</p>
            <div className={styles.grid}>
              {items.map((p) => <ProductCard key={p.id || p._id} product={p} />)}
            </div>
          </>
        )}

        {totalPages > 1 && (
          <div className={styles.pagination}>
            <button disabled={page === 1} onClick={() => setPage((p) => p - 1)}>← Prev</button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                className={n === page ? styles.activePage : ''}
                onClick={() => setPage(n)}
              >
                {n}
              </button>
            ))}
            <button disabled={page === totalPages} onClick={() => setPage((p) => p + 1)}>Next →</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;
