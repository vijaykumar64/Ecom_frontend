import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchProducts, fetchProductById } from '../services/productService';

export const getProducts = createAsyncThunk('products/getAll', async (params, { rejectWithValue }) => {
  try {
    return await fetchProducts(params);
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

export const getProductById = createAsyncThunk('products/getById', async (id, { rejectWithValue }) => {
  try {
    return await fetchProductById(id);
  } catch (err) {
    return rejectWithValue(err.message);
  }
});

const productSlice = createSlice({
  name: 'products',
  initialState: {
    items: [],
    selectedProduct: null,
    loading: false,
    error: null,
    totalPages: 1,
    currentPage: 1,
  },
  reducers: {
    clearSelectedProduct(state) {
      state.selectedProduct = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getProducts.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(getProducts.fulfilled, (state, action) => {
        state.loading    = false;
        state.items      = action.payload.products;
        state.totalPages = action.payload.totalPages  || 1;
        state.currentPage = action.payload.currentPage || 1;
        state.fromCache  = action.payload.fromCache;
      })
      .addCase(getProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(getProductById.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(getProductById.fulfilled, (state, action) => {
        state.loading = false;
        // payload is the product object directly from fetchProductById
        state.selectedProduct = action.payload;
      })
      .addCase(getProductById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearSelectedProduct } = productSlice.actions;
export default productSlice.reducer;
