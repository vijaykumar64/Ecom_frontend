import { createSlice } from '@reduxjs/toolkit';

const notificationSlice = createSlice({
  name: 'notifications',
  initialState: {
    items: [],   // { id, title, body, time, read }
    unread: 0,
  },
  reducers: {
    addNotification(state, action) {
      const notif = { ...action.payload, read: false, time: Date.now() };
      state.items.unshift(notif);
      if (state.items.length > 20) state.items = state.items.slice(0, 20);
      state.unread += 1;
    },
    markAllRead(state) {
      state.items.forEach((n) => { n.read = true; });
      state.unread = 0;
    },
    clearNotifications(state) {
      state.items = [];
      state.unread = 0;
    },
  },
});

export const { addNotification, markAllRead, clearNotifications } = notificationSlice.actions;
export default notificationSlice.reducer;
