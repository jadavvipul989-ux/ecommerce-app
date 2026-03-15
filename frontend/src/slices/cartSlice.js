import { createSlice } from '@reduxjs/toolkit';

const cartFromStorage = localStorage.getItem('cart')
  ? JSON.parse(localStorage.getItem('cart'))
  : { cartItems: [], shippingAddress: {}, paymentMethod: 'PayPal' };

const saveToStorage = (state) =>
  localStorage.setItem('cart', JSON.stringify(state));

const addDecimals = (num) => Math.round(num * 100) / 100;

const calcPrices = (cartItems) => {
  const itemsPrice    = addDecimals(cartItems.reduce((acc, item) => acc + item.price * item.qty, 0));
  const shippingPrice = addDecimals(itemsPrice > 100 ? 0 : 10);
  const taxPrice      = addDecimals(itemsPrice * 0.15);
  const totalPrice    = addDecimals(itemsPrice + shippingPrice + taxPrice);
  return { itemsPrice, shippingPrice, taxPrice, totalPrice };
};

const cartSlice = createSlice({
  name: 'cart',
  initialState: cartFromStorage,
  reducers: {
    addToCart: (state, action) => {
      const item    = action.payload;
      const existing = state.cartItems.find((x) => x._id === item._id);

      if (existing) {
        state.cartItems = state.cartItems.map((x) => x._id === existing._id ? item : x);
      } else {
        state.cartItems = [...state.cartItems, item];
      }

      Object.assign(state, calcPrices(state.cartItems));
      saveToStorage(state);
    },
    removeFromCart: (state, action) => {
      state.cartItems = state.cartItems.filter((x) => x._id !== action.payload);
      Object.assign(state, calcPrices(state.cartItems));
      saveToStorage(state);
    },
    saveShippingAddress: (state, action) => {
      state.shippingAddress = action.payload;
      saveToStorage(state);
    },
    savePaymentMethod: (state, action) => {
      state.paymentMethod = action.payload;
      saveToStorage(state);
    },
    clearCartItems: (state) => {
      state.cartItems = [];
      Object.assign(state, calcPrices([]));
      saveToStorage(state);
    },
  },
});

export const { addToCart, removeFromCart, saveShippingAddress, savePaymentMethod, clearCartItems } = cartSlice.actions;
export default cartSlice.reducer;
