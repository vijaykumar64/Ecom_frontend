import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import API from '../../services/api';
import styles from './ResetPassword.module.css';

const ResetPassword = () => {
  const navigate = useNavigate();
  const [form, setForm]     = useState({ email: '', token: '', newPassword: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.email) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email';
    if (!form.token.trim()) e.token = 'Reset code is required';
    if (!form.newPassword) e.newPassword = 'Password is required';
    else if (form.newPassword.length < 8) e.newPassword = 'Minimum 8 characters';
    else if (!/[A-Z]/.test(form.newPassword)) e.newPassword = 'Must contain an uppercase letter';
    else if (!/[0-9]/.test(form.newPassword)) e.newPassword = 'Must contain a number';
    if (!form.confirm) e.confirm = 'Please confirm your password';
    else if (form.newPassword !== form.confirm) e.confirm = 'Passwords do not match';
    return e;
  };

  const handleChange = (e) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
    setErrors((p) => ({ ...p, [e.target.name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setLoading(true);
    try {
      await API.post('/auth/reset-password', {
        email:       form.email,
        token:       form.token.trim().toUpperCase(),
        newPassword: form.newPassword,
      });
      toast.success('Password reset! Please sign in.');
      navigate('/login');
    } catch (err) {
      toast.error(err.message || 'Invalid or expired reset code');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.header}>
          <h1>Reset Password</h1>
          <p>Enter the code from your email and choose a new password</p>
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
            <label>Reset Code</label>
            <input
              type="text"
              name="token"
              value={form.token}
              onChange={handleChange}
              placeholder="e.g. A3F9C2"
              maxLength={6}
              className={`${styles.codeInput} ${errors.token ? styles.inputError : ''}`}
            />
            {errors.token && <span className={styles.errMsg}>{errors.token}</span>}
          </div>

          <div className={styles.field}>
            <label>New Password</label>
            <div className={styles.passWrapper}>
              <input
                type={showPass ? 'text' : 'password'}
                name="newPassword"
                value={form.newPassword}
                onChange={handleChange}
                placeholder="Min. 8 characters"
                className={errors.newPassword ? styles.inputError : ''}
              />
              <button type="button" className={styles.eyeBtn} onClick={() => setShowPass((p) => !p)}>
                {showPass ? '🙈' : '👁'}
              </button>
            </div>
            {errors.newPassword && <span className={styles.errMsg}>{errors.newPassword}</span>}
          </div>

          <div className={styles.field}>
            <label>Confirm Password</label>
            <input
              type="password"
              name="confirm"
              value={form.confirm}
              onChange={handleChange}
              placeholder="Re-enter new password"
              className={errors.confirm ? styles.inputError : ''}
            />
            {errors.confirm && <span className={styles.errMsg}>{errors.confirm}</span>}
          </div>

          <button type="submit" className={styles.submitBtn} disabled={loading}>
            {loading ? <span className={styles.spinner} /> : 'Reset Password'}
          </button>
        </form>

        <p className={styles.switchText}>
          <Link to="/forgot-password">Resend code</Link>
          {' · '}
          <Link to="/login">Back to Sign In</Link>
        </p>
      </div>
    </div>
  );
};

export default ResetPassword;
