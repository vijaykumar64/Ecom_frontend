import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { register, clearError } from '../../redux/authSlice';
import { toast } from 'react-toastify';
import styles from './Register.module.css';

// Defined outside Register so React doesn't remount it on every keystroke
const Field = ({ label, name, type = 'text', placeholder, value, onChange, error }) => (
  <div className={styles.field}>
    <label>{label}</label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className={error ? styles.inputError : ''}
    />
    {error && <span className={styles.errMsg}>{error}</span>}
  </div>
);

const Register = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, loading, error } = useSelector((s) => s.auth);

  const [form, setForm]     = useState({ name: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [showPass, setShowPass] = useState(false);

  useEffect(() => { if (user) navigate('/'); }, [user, navigate]);
  useEffect(() => { if (error) { toast.error(error); dispatch(clearError()); } }, [error, dispatch]);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email';
    if (!form.password) e.password = 'Password is required';
    else if (form.password.length < 8) e.password = 'Minimum 8 characters';
    else if (!/[A-Z]/.test(form.password)) e.password = 'Must contain at least one uppercase letter';
    else if (!/[0-9]/.test(form.password)) e.password = 'Must contain at least one number';
    if (!form.confirm) e.confirm = 'Please confirm your password';
    else if (form.password !== form.confirm) e.confirm = 'Passwords do not match';
    return e;
  };

  const handleChange = (e) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
    setErrors((p) => ({ ...p, [e.target.name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    dispatch(register({ name: form.name, email: form.email, password: form.password })).then((res) => {
      if (!res.error) {
        toast.success('Account created! Welcome aboard');
        toast.info('Welcome email queued via BullMQ — check your inbox shortly', { autoClose: 4000 });
      }
    });
  };

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.header}>
          <h1>Create Account</h1>
          <p>Join ShopEase and start shopping today</p>
        </div>

        <form onSubmit={handleSubmit} className={styles.form} noValidate>
          <Field
            label="Full Name"
            name="name"
            placeholder="John Doe"
            value={form.name}
            onChange={handleChange}
            error={errors.name}
          />
          <Field
            label="Email Address"
            name="email"
            type="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={handleChange}
            error={errors.email}
          />

          <div className={styles.field}>
            <label>Password</label>
            <div className={styles.passWrapper}>
              <input
                type={showPass ? 'text' : 'password'}
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Min. 8 characters"
                className={errors.password ? styles.inputError : ''}
              />
              <button type="button" className={styles.eyeBtn} onClick={() => setShowPass((p) => !p)}>
                {showPass ? '🙈' : '👁'}
              </button>
            </div>
            {errors.password && <span className={styles.errMsg}>{errors.password}</span>}
          </div>

          <div className={styles.field}>
            <label>Confirm Password</label>
            <input
              type="password"
              name="confirm"
              value={form.confirm}
              onChange={handleChange}
              placeholder="Re-enter password"
              className={errors.confirm ? styles.inputError : ''}
            />
            {errors.confirm && <span className={styles.errMsg}>{errors.confirm}</span>}
          </div>

          <button type="submit" className={styles.submitBtn} disabled={loading}>
            {loading ? <span className={styles.spinner} /> : 'Create Account'}
          </button>
        </form>

        <p className={styles.switchText}>
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
