import { useEffect, useRef } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import AppRoutes from './routes/AppRoutes';
import { requestFcmToken, onForegroundMessage } from './firebase/firebase';
import { saveFcmToken } from './services/authService';
import { addNotification } from './redux/notificationSlice';

function FcmSetup() {
  const dispatch    = useDispatch();
  const { user }   = useSelector((s) => s.auth);
  const tokenSaved  = useRef(false);

  useEffect(() => {
    if (!user || tokenSaved.current) return;

    (async () => {
      try {
        const token = await requestFcmToken();
        if (!token) return;
        await saveFcmToken(token);
        tokenSaved.current = true;
        console.info('[FCM] Token registered with backend');
      } catch (err) {
        console.warn('[FCM] Setup failed:', err.message);
      }
    })();
  }, [user]);

  useEffect(() => {
    if (!user) return;
    const unsub = onForegroundMessage((payload) => {
      const { title, body } = payload.notification || {};

      // Store in Redux notification center
      dispatch(addNotification({ id: Date.now(), title: title || 'ShopEase', body: body || '' }));

      // Also show as toast
      toast.info(
        <div>
          <div style={{ fontWeight: 700 }}>🔔 {title || 'ShopEase'}</div>
          {body && <div style={{ fontSize: '0.85em' }}>{body}</div>}
        </div>,
        { autoClose: 6000 }
      );
    });
    return () => unsub?.();
  }, [user, dispatch]);

  return null;
}

const App = () => (
  <BrowserRouter>
    <FcmSetup />
    <AppRoutes />
    <ToastContainer
      position="top-right"
      autoClose={3000}
      hideProgressBar={false}
      newestOnTop={false}
      closeOnClick
      pauseOnFocusLoss={false}
      draggable
      pauseOnHover
      theme="light"
      limit={10}
    />
  </BrowserRouter>
);

export default App;
