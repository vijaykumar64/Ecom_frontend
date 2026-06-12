import API from './api';
import { toast } from 'react-toastify';

export const fetchProducts = async ({ search = '', category = 'All', sort = '', page = 1 } = {}) => {
  // Split "price_asc" → sort=price&order=asc (backend expects separate params)
  const [sortField, sortOrder] = sort ? sort.split('_') : ['createdAt', 'desc'];

  const params = {
    search:   search   || undefined,
    category: category === 'All' ? undefined : category,
    sort:     sortField || 'createdAt',
    order:    sortOrder || 'desc',
    page,
  };

  const { data } = await API.get('/products', { params });
  // data.message = "Products fetched (cache hit)" or "Products fetched (cache miss)"
  const fromCache = data.meta?.fromCache;
  if (fromCache === true)  toast.info('Products loaded from Redis cache', { toastId: 'cache-hit',  autoClose: 2000 });
  if (fromCache === false) toast.info('Products loaded from database',    { toastId: 'cache-miss', autoClose: 2000 });
  return {
    products:    data.data    || [],
    totalPages:  data.meta?.totalPages  || 1,
    currentPage: data.meta?.page        || 1,
    fromCache,
  };
};

export const fetchProductById = async (id) => {
  const { data } = await API.get(`/products/${id}`);
  return data.data;
};

export const createProduct = async (productData) => {
  const { data } = await API.post('/products', productData);
  toast.success('Product created — cache cleared automatically');
  return data.data;
};

export const updateProduct = async (id, productData) => {
  const { data } = await API.put(`/products/${id}`, productData);
  toast.success('Product updated — cache cleared automatically');
  return data.data;
};

export const deleteProduct = async (id) => {
  const { data } = await API.delete(`/products/${id}`);
  toast.success('Product deleted — cache cleared automatically');
  return data;
};
