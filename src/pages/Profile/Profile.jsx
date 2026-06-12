import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { updateProfile } from '../../redux/authSlice';
import { toast } from 'react-toastify';
import styles from './Profile.module.css';

const Profile = () => {
  const dispatch = useDispatch();
  const { user, loading } = useSelector((s) => s.auth);

  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    name:    user?.name    || '',
    email:   user?.email   || '',
    phone:   user?.phone   || '',
    address: user?.address || '',
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email';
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
    const res = await dispatch(updateProfile(form));
    if (!res.error) {
      toast.success('Profile updated successfully!');
      setEditing(false);
    } else {
      toast.error('Failed to update profile');
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.card}>
          {/* Avatar & name */}
          <div className={styles.avatarSection}>
            <div className={styles.avatar}>{user?.name?.charAt(0).toUpperCase()}</div>
            <div>
              <h2>{user?.name}</h2>
              <span className={styles.roleBadge}>{user?.role === 'admin' ? '⚙ Admin' : '👤 Customer'}</span>
            </div>
          </div>

          {!editing ? (
            <div className={styles.infoGrid}>
              {[
                { label: 'Full Name',     val: user?.name },
                { label: 'Email Address', val: user?.email },
                { label: 'Phone Number',  val: user?.phone   || '—' },
                { label: 'Address',       val: user?.address || '—' },
              ].map(({ label, val }) => (
                <div key={label} className={styles.infoItem}>
                  <span className={styles.infoLabel}>{label}</span>
                  <span className={styles.infoVal}>{val}</span>
                </div>
              ))}
              <button className={styles.editBtn} onClick={() => setEditing(true)}>
                ✏ Edit Profile
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className={styles.form} noValidate>
              {[
                { label: 'Full Name',    name: 'name',    type: 'text',  ph: 'John Doe' },
                { label: 'Email',        name: 'email',   type: 'email', ph: 'you@example.com' },
                { label: 'Phone',        name: 'phone',   type: 'tel',   ph: '+1 555-0000' },
                { label: 'Address',      name: 'address', type: 'text',  ph: '123 Main St, City, State' },
              ].map(({ label, name, type, ph }) => (
                <div key={name} className={styles.field}>
                  <label>{label}</label>
                  <input
                    type={type}
                    name={name}
                    value={form[name]}
                    onChange={handleChange}
                    placeholder={ph}
                    className={errors[name] ? styles.inputError : ''}
                  />
                  {errors[name] && <span className={styles.errMsg}>{errors[name]}</span>}
                </div>
              ))}
              <div className={styles.formBtns}>
                <button type="submit" className={styles.saveBtn} disabled={loading}>
                  {loading ? 'Saving...' : 'Save Changes'}
                </button>
                <button type="button" className={styles.cancelBtn} onClick={() => { setEditing(false); setErrors({}); }}>
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
