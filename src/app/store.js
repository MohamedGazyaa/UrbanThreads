import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import cartReducer, { saveCart } from '../features/Cart/cartSlice';
import gameballReducer from '../features/gameballLoyalty/gameballSlice';
import orderReducer from '../features/order/orderSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    cart: cartReducer,
    gameball: gameballReducer,
    order: orderReducer,
  },
});

store.subscribe(() => {
  saveCart(store.getState().cart.items);
});