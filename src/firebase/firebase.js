import { initializeApp } from 'firebase/app';
import { getMessaging, getToken, onMessage } from 'firebase/messaging';

// Firebase project config — get from Firebase Console → Project Settings → General → Your apps
const firebaseConfig = {
  apiKey:            import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain:        import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId:         import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket:     import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId:             import.meta.env.VITE_FIREBASE_APP_ID,
};

const app       = initializeApp(firebaseConfig);
const messaging = getMessaging(app);

/**
 * Request notification permission and retrieve the FCM registration token.
 * Returns the token string, or null if permission is denied / config missing.
 */
export async function requestFcmToken() {
  // Abort early if the env vars are not configured
  if (!import.meta.env.VITE_FIREBASE_API_KEY) {
    console.warn('[FCM] Firebase env vars not set — push notifications disabled');
    return null;
  }

  try {
    const permission = await Notification.requestPermission();
    if (permission !== 'granted') {
      console.info('[FCM] Notification permission denied');
      return null;
    }

    const token = await getToken(messaging, {
      vapidKey: import.meta.env.VITE_FIREBASE_VAPID_KEY,
    });

    if (!token) {
      console.warn('[FCM] No registration token — check VAPID key and service worker');
      return null;
    }

    return token;
  } catch (err) {
    console.warn('[FCM] getToken failed:', err.message);
    return null;
  }
}

/**
 * Listen for foreground messages (app is open and focused).
 * Background messages are handled by firebase-messaging-sw.js.
 */
export function onForegroundMessage(callback) {
  return onMessage(messaging, callback);
}

export { messaging };
