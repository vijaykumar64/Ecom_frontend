// Background FCM message handler — runs in a service worker context.
// Firebase config must be duplicated here (no import.meta.env available in SW).
// Replace the placeholder values with your actual Firebase project config.

importScripts('https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.0/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey:            'AIzaSyA4erRfYR9X80QrsUS86utt1CE_iW4TdG0',
  authDomain:        'e-com-a208e.firebaseapp.com',
  projectId:         'e-com-a208e',
  storageBucket:     'e-com-a208e.firebasestorage.app',
  messagingSenderId: '912548121519',
  appId:             '1:912548121519:web:1f3177e79e238013c77d5a',
});

const messaging = firebase.messaging();

// Handle background messages (app minimized or tab not focused)
messaging.onBackgroundMessage((payload) => {
  console.log('[firebase-messaging-sw] Background message:', payload);

  const { title = 'ShopEase', body = 'You have a new notification' } = payload.notification || {};

  self.registration.showNotification(title, {
    body,
    icon:  '/favicon.ico',
    badge: '/favicon.ico',
    data:  payload.data || {},
  });
});

// Open the app when the user clicks the notification
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      if (clientList.length > 0) {
        return clientList[0].focus();
      }
      return clients.openWindow('/');
    })
  );
});
