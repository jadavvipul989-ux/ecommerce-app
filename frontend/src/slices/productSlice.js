import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../utils/api';

export const fetchProducts = createAsyncThunk('product/fetchAll', async ({ keyword = '', pageNumber = 1, category = '' } = {}, { rejectWithValue }) => {
  try {
    const { data } = await api.get(`/products?keyword=${keyword}&pageNumber=${pageNumber}&category=${category}`);
    return data;
  } catch (err) { return rejectWithValue(err.message); }
});

export const fetchProductById = createAsyncThunk('product/fetchById', async (id, { rejectWithValue }) => {
  try {
    const { data } = await api.get(`/products/${id}`);
    return data;
  } catch (err) { return rejectWithValue(err.message); }
});

export const createProduct = createAsyncThunk('product/create', async (_, { rejectWithValue }) => {
  try {
    const { data } = await api.post('/products');
    return data;
  } catch (err) { return rejectWithValue(err.message); }
});

export const updateProduct = createAsyncThunk('product/update', async (product, { rejectWithValue }) => {
  try {
    const { data } = await api.put(`/products/${product._id}`, product);
    return data;
  } catch (err) { return rejectWithValue(err.message); }
});

export const deleteProduct = createAsyncThunk('product/delete', async (id, { rejectWithValue }) => {
  try {
    await api.delete(`/products/${id}`);
    return id;
  } catch (err) { return rejectWithValue(err.message); }
});

export const createReview = createAsyncThunk('product/review', async ({ id, review }, { rejectWithValue }) => {
  try {
    await api.post(`/products/${id}/reviews`, review);
  } catch (err) { return rejectWithValue(err.message); }
});

const productSlice = createSlice({
  name: 'product',
  initialState: {
    products: [], product: null, page: 1, pages: 1,
    loading: false, error: null, success: false,
  },
  reducers: {
    resetProductState: (state) => { state.success = false; state.error = null; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending,    (state) => { state.loading = true; })
      .addCase(fetchProducts.fulfilled,  (state, action) => { state.loading = false; state.products = action.payload.products; state.page = action.payload.page; state.pages = action.payload.pages; })
      .addCase(fetchProducts.rejected,   (state, action) => { state.loading = false; state.error = action.payload; })
      .addCase(fetchProductById.pending,   (state) => { state.loading = true; state.product = null; })
      .addCase(fetchProductById.fulfilled, (state, action) => { state.loading = false; state.product = action.payload; })
      .addCase(fetchProductById.rejected,  (state, action) => { state.loading = false; state.error = action.payload; })
      .addCase(createProduct.fulfilled, (state, action) => { state.success = true; state.products.push(action.payload); })
      .addCase(updateProduct.fulfilled, (state, action) => { state.success = true; state.products = state.products.map(p => p._id === action.payload._id ? action.payload : p); })
      .addCase(deleteProduct.fulfilled, (state, action) => { state.products = state.products.filter(p => p._id !== action.payload); })
      .addCase(createReview.fulfilled,  (state) => { state.success = true; });
  },
});

export const { resetProductState } = productSlice.actions;
export default productSlice.reducer;
