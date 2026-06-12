import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { login, clearError } from '../../redux/authSlice';
import { toast } from 'react-toastify';
import styles from './Login.module.css';

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, loading, error } = useSelector((s) => s.auth);

  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [showPass, setShowPass] = useState(false);

  useEffect(() => {
    if (user) navigate('/', { replace: true });
  }, [user, navigate]);

  useEffect(() => {
    if (error) { toast.error(error); dispatch(clearError()); }
  }, [error, dispatch]);

  const validate = () => {
    const e = {};
    if (!form.email) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email';
    if (!form.password) e.password = 'Password is required';
    else if (form.password.length < 6) e.password = 'Minimum 6 characters';
    return e;
  };

  const handleChange = (e) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
    setErrors((p) => ({ ...p, [e.target.name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length) { setErrors(e2); return; }
    dispatch(login(form)).then((res) => {
      if (!res.error) {
        toast.success(`Welcome back, ${res.payload.name}!`);
        toast.info('JWT token saved — valid for 7 days', { autoClose: 3000 });
      }
    });
  };

  const fillDemo = (role) => {
    if (role === 'admin') setForm({ email: 'admin@example.com', password: 'admin123' });
    else                  setForm({ email: 'john@example.com',  password: 'password123' });
    setErrors({});
  };

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.header}>
          <h1>Welcome back 👋</h1>
          <p>Sign in to your ShopEase account</p>
        </div>

        <div className={styles.demoBtns}>
          <button className={styles.demoBtn} onClick={() => fillDemo('user')}>Fill Demo User</button>
          <button className={styles.demoBtn} onClick={() => fillDemo('admin')}>Fill Demo Admin</button>
        </div>

        <form onSubmit={handleSubmit} className={styles.form} noValidate>
          <div className={styles.field}>
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className={errors.email ? styles.inputError : ''}
            />
            {errors.email && <span className={styles.errMsg}>{errors.email}</span>}
          </div>

          <div className={styles.field}>
            <label>Password</label>
            <div className={styles.passWrapper}>
              <input
                type={showPass ? 'text' : 'password'}
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="••••••••"
                className={errors.password ? styles.inputError : ''}
              />
              <button type="button" className={styles.eyeBtn} onClick={() => setShowPass((p) => !p)}>
                {showPass ? '🙈' : '👁'}
              </button>
            </div>
            {errors.password && <span className={styles.errMsg}>{errors.password}</span>}
          </div>

          <p style={{ textAlign: 'right', margin: '-8px 0 0' }}>
            <Link to="/forgot-password" style={{ fontSize: '0.82rem', color: '#6366f1', textDecoration: 'none', fontWeight: 600 }}>
              Forgot password?
            </Link>
          </p>

          <button type="submit" className={styles.submitBtn} disabled={loading}>
            {loading ? <span className={styles.spinner} /> : 'Sign In'}
          </button>
        </form>

        <p className={styles.switchText}>
          Don't have an account? <Link to="/register">Create one</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
