import API from './api';

/** Save FCM device token to the backend for the authenticated user. */
export const saveFcmToken = async (token) => {
  await API.post('/users/fcm-token', { token });
};

export const loginUser = async ({ email, password }) => {
  const { data } = await API.post('/auth/login', { email, password });
  // data = { success, message, data: { user, token } }
  // Flatten so Redux state and the token interceptor both work at top level
  return { ...data.data.user, token: data.data.token };
};

export const registerUser = async (userData) => {
  const { data } = await API.post('/auth/register', userData);
  return { ...data.data.user, token: data.data.token };
};

export const updateUserProfile = async (profileData) => {
  const { data } = await API.put('/users/profile', profileData);
  return data.data.user;
};

export const forgotPassword = async (email) => {
  const { data } = await API.post('/auth/forgot-password', { email });
  // data.meta.jobId may be null if email not found (we don't reveal this)
  return { jobId: data.meta?.jobId ?? null };
};

/**
 * Poll GET /api/jobs/:id?queue=<queueName> every 2s.
 * Calls onComplete() or onFailed(reason) exactly once then stops.
 *
 * @param {string} jobId
 * @param {string} [queueName]  - BullMQ queue name (omit for email-notification default)
 * @param {{ onComplete, onFailed, timeoutMs? }} callbacks
 */
export const pollJobStatus = (jobId, queueName, { onComplete, onFailed, timeoutMs = 30000 } = {}) => {
  // Support legacy 2-arg call: pollJobStatus(jobId, { onComplete, onFailed })
  if (typeof queueName === 'object') {
    const opts = queueName;
    return pollJobStatus(jobId, null, opts);
  }
  if (!jobId) return;

  const deadline = Date.now() + timeoutMs;
  const params   = queueName ? { queue: queueName } : {};

  const tick = async () => {
    if (Date.now() > deadline) {
      onFailed?.('Timed out waiting for job completion');
      return;
    }
    try {
      const { data } = await API.get(`/jobs/${jobId}`, { params });
      const { state, failedReason } = data.data;
      if (state === 'completed') { onComplete?.(); return; }
      if (state === 'failed')    { onFailed?.(failedReason || 'Job failed'); return; }
      setTimeout(tick, 2000);
    } catch {
      setTimeout(tick, 2000); // network blip — retry silently
    }
  };

  tick();
};
