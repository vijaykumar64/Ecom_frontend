import API from './api';

// ── User-facing order operations ─────────────────────────────────────────────

/**
 * Place an order.
 * @param {Array<{ productId: string, quantity: number }>} items
 * @returns {{ orderId, status, totalAmount }}
 */
export const placeOrder = async (items) => {
  const { data } = await API.post('/orders', { items });
  // data.data = { orderId, status, totalAmount }
  // data.meta = { jobIds: { email, invoice, orderStatus, inventory } }
  return { ...data.data, jobIds: data.meta?.jobIds ?? {} };
};

/**
 * Fetch all orders for the logged-in user.
 */
export const fetchOrders = async () => {
  const { data } = await API.get('/orders');
  return data.data || [];
};

/**
 * Fetch a single order by ID.
 */
export const fetchOrderById = async (id) => {
  const { data } = await API.get(`/orders/${id}`);
  return data.data;
};

// ── Admin operations ──────────────────────────────────────────────────────────

export const fetchAllOrders = async ({ page = 1, status } = {}) => {
  const params = { page, ...(status ? { status } : {}) };
  const { data } = await API.get('/admin/orders', { params });
  return data.data || { orders: [], pagination: {} };
};

export const updateOrderStatus = async (id, status) => {
  const { data } = await API.put(`/admin/orders/${id}`, { status });
  return data.data;
};
