import { useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { forgotPassword, pollJobStatus } from '../../services/authService';
import styles from './ForgotPassword.module.css';

const ForgotPassword = () => {
  const [email, setEmail]       = useState('');
  const [error, setError]       = useState('');
  const [loading, setLoading]   = useState(false);
  const [sent, setSent]         = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) { setError('Email is required'); return; }
    if (!/\S+@\S+\.\S+/.test(email)) { setError('Enter a valid email'); return; }

    setLoading(true);
    const queueToastId = toast.loading('Sending reset code...');
    try {
      const { jobId } = await forgotPassword(email);
      toast.update(queueToastId, {
        render:    'Reset code queued — checking delivery...',
        type:      'info',
        isLoading: false,
        autoClose: 4000,
      });
      setSent(true);

      pollJobStatus(jobId, {
        onComplete: () =>
          toast.success('Email delivered! Check your inbox.', { autoClose: 5000 }),
        onFailed: (reason) =>
          toast.error(`Email delivery failed: ${reason}`, { autoClose: 8000 }),
      });
    } catch (err) {
      toast.update(queueToastId, {
        render:    err.response?.data?.message || 'Something went wrong',
        type:      'error',
        isLoading: false,
        autoClose: 4000,
      });
    } finally {
      setLoading(false);
    }
  };

  if (sent) {
    return (
      <div className={styles.page}>
        <div className={styles.card}>
          <div className={styles.successIcon}>📬</div>
          <h1 className={styles.successTitle}>Check your inbox</h1>
          <p className={styles.successText}>
            We sent a 6-character reset code to <strong>{email}</strong>.
            It expires in 15 minutes.
          </p>
          <Link to="/reset-password" className={styles.submitBtn} style={{ textDecoration: 'none', display: 'block', textAlign: 'center' }}>
            Enter Reset Code →
          </Link>
          <p className={styles.switchText}>
            <button className={styles.resendBtn} onClick={() => setSent(false)}>
              Resend code
            </button>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <div className={styles.header}>
          <h1>Forgot Password?</h1>
          <p>Enter your email and we'll send you a reset code</p>
        </div>

        <form onSubmit={handleSubmit} className={styles.form} noValidate>
          <div className={styles.field}>
            <label>Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setError(''); }}
              placeholder="you@example.com"
              className={error ? styles.inputError : ''}
            />
            {error && <span className={styles.errMsg}>{error}</span>}
          </div>

          <button type="submit" className={styles.submitBtn} disabled={loading}>
            {loading ? <span className={styles.spinner} /> : 'Send Reset Code'}
          </button>
        </form>

        <p className={styles.switchText}>
          Remember it? <Link to="/login">Back to Sign In</Link>
        </p>
      </div>
    </div>
  );
};

export default ForgotPassword;
