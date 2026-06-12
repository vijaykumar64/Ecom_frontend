import { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../redux/authSlice';
import { clearCart } from '../../redux/cartSlice';
import { markAllRead, clearNotifications } from '../../redux/notificationSlice';
import { toast } from 'react-toastify';
import styles from './Navbar.module.css';

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((s) => s.auth);
  const cartItems = useSelector((s) => s.cart.items);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const { items: notifItems, unread } = useSelector((s) => s.notifications);
  const [notifOpen, setNotifOpen] = useState(false);
  const notifRef = useRef(null);

  const cartCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);

  // Close notification panel on outside click
  useEffect(() => {
    const handler = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleNotifOpen = () => {
    setNotifOpen((p) => !p);
    if (!notifOpen && unread > 0) dispatch(markAllRead());
  };

  const handleLogout = () => {
    dispatch(logout());
    dispatch(clearCart());
    toast.success('Logged out successfully');
    navigate('/login');
    setMenuOpen(false);
    setDropdownOpen(false);
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          <span className={styles.logoIcon}>🛍</span>
          ShopEase
        </Link>

        <div className={styles.navLinks}>
          <NavLink to="/" end className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link}>Home</NavLink>
          <NavLink to="/products" className={({ isActive }) => isActive ? `${styles.link} ${styles.active}` : styles.link}>Products</NavLink>
        </div>

        <div className={styles.actions}>
          <Link to="/cart" className={styles.cartBtn}>
            🛒
            {cartCount > 0 && <span className={styles.badge}>{cartCount}</span>}
          </Link>

          {user && (
            <div className={styles.notifWrapper} ref={notifRef}>
              <button className={styles.notifBtn} onClick={handleNotifOpen} aria-label="Notifications">
                🔔
                {unread > 0 && (
                  <span className={styles.badge}>{unread > 9 ? '9+' : unread}</span>
                )}
              </button>

              {notifOpen && (
                <div className={styles.notifDropdown}>
                  <div className={styles.notifHeader}>
                    <span>Notifications</span>
                    {notifItems.length > 0 && (
                      <button className={styles.notifClear} onClick={() => dispatch(clearNotifications())}>
                        Clear all
                      </button>
                    )}
                  </div>
                  {notifItems.length === 0 ? (
                    <div className={styles.notifEmpty}>No notifications yet</div>
                  ) : (
                    notifItems.map((n) => (
                      <div key={n.id} className={`${styles.notifItem} ${n.read ? styles.notifRead : styles.notifUnread}`}>
                        <div className={styles.notifTitle}>{n.title}</div>
                        {n.body && <div className={styles.notifBody}>{n.body}</div>}
                        <div className={styles.notifTime}>
                          {new Date(n.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          )}

          {user ? (
            <div className={styles.userMenu} onMouseLeave={() => setDropdownOpen(false)}>
              <button className={styles.userBtn} onClick={() => setDropdownOpen((p) => !p)}>
                <span className={styles.avatar}>{user.name?.charAt(0).toUpperCase()}</span>
                <span className={styles.userName}>{user.name?.split(' ')[0]}</span>
                <span>▾</span>
              </button>
              {dropdownOpen && (
                <div className={styles.dropdown}>
                  <Link to="/profile" className={styles.dropItem} onClick={() => setDropdownOpen(false)}>Profile</Link>
                  <Link to="/orders"  className={styles.dropItem} onClick={() => setDropdownOpen(false)}>My Orders</Link>
                  {user.role === 'admin' && (
                    <Link to="/admin" className={styles.dropItem} onClick={() => setDropdownOpen(false)}>Admin Panel</Link>
                  )}
                  <hr className={styles.divider} />
                  <button className={styles.dropItemLogout} onClick={handleLogout}>Logout</button>
                </div>
              )}
            </div>
          ) : (
            <div className={styles.authLinks}>
              <Link to="/login"    className={styles.loginBtn}>Login</Link>
              <Link to="/register" className={styles.registerBtn}>Sign Up</Link>
            </div>
          )}

          <button className={styles.menuToggle} onClick={() => setMenuOpen((p) => !p)} aria-label="Toggle menu">
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className={styles.mobileMenu}>
          <NavLink to="/"         end onClick={() => setMenuOpen(false)} className={styles.mobileLink}>Home</NavLink>
          <NavLink to="/products"     onClick={() => setMenuOpen(false)} className={styles.mobileLink}>Products</NavLink>
          <NavLink to="/cart"         onClick={() => setMenuOpen(false)} className={styles.mobileLink}>Cart ({cartCount})</NavLink>
          {user ? (
            <>
              <NavLink to="/profile" onClick={() => setMenuOpen(false)} className={styles.mobileLink}>Profile</NavLink>
              <NavLink to="/orders"  onClick={() => setMenuOpen(false)} className={styles.mobileLink}>Orders</NavLink>
              {user.role === 'admin' && (
                <NavLink to="/admin" onClick={() => setMenuOpen(false)} className={styles.mobileLink}>Admin</NavLink>
              )}
              <button className={styles.mobileLinkBtn} onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <NavLink to="/login"    onClick={() => setMenuOpen(false)} className={styles.mobileLink}>Login</NavLink>
              <NavLink to="/register" onClick={() => setMenuOpen(false)} className={styles.mobileLink}>Sign Up</NavLink>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
