import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../utils/api';

export const createOrder = createAsyncThunk('order/create', async (order, { rejectWithValue }) => {
  try {
    const { data } = await api.post('/orders', order);
    return data;
  } catch (err) { return rejectWithValue(err.message); }
});

export const fetchOrderById = createAsyncThunk('order/fetchById', async (id, { rejectWithValue }) => {
  try {
    const { data } = await api.get(`/orders/${id}`);
    return data;
  } catch (err) { return rejectWithValue(err.message); }
});

export const fetchMyOrders = createAsyncThunk('order/fetchMine', async (_, { rejectWithValue }) => {
  try {
    const { data } = await api.get('/orders/myorders');
    return data;
  } catch (err) { return rejectWithValue(err.message); }
});

export const fetchAllOrders = createAsyncThunk('order/fetchAll', async (_, { rejectWithValue }) => {
  try {
    const { data } = await api.get('/orders');
    return data;
  } catch (err) { return rejectWithValue(err.message); }
});

export const deliverOrder = createAsyncThunk('order/deliver', async (id, { rejectWithValue }) => {
  try {
    const { data } = await api.put(`/orders/${id}/deliver`, {});
    return data;
  } catch (err) { return rejectWithValue(err.message); }
});

const orderSlice = createSlice({
  name: 'order',
  initialState: {
    order: null, orders: [], myOrders: [],
    loading: false, error: null, success: false,
  },
  reducers: {
    resetOrderState: (state) => { state.success = false; state.error = null; state.order = null; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createOrder.pending,    (state) => { state.loading = true; })
      .addCase(createOrder.fulfilled,  (state, action) => { state.loading = false; state.success = true; state.order = action.payload; })
      .addCase(createOrder.rejected,   (state, action) => { state.loading = false; state.error = action.payload; })
      .addCase(fetchOrderById.pending,   (state) => { state.loading = true; })
      .addCase(fetchOrderById.fulfilled, (state, action) => { state.loading = false; state.order = action.payload; })
      .addCase(fetchOrderById.rejected,  (state, action) => { state.loading = false; state.error = action.payload; })
      .addCase(fetchMyOrders.fulfilled,  (state, action) => { state.myOrders = action.payload; })
      .addCase(fetchAllOrders.fulfilled, (state, action) => { state.orders = action.payload; })
      .addCase(deliverOrder.fulfilled,   (state, action) => { state.order = action.payload; });
  },
});

export const { resetOrderState } = orderSlice.actions;
export default orderSlice.reducer;
