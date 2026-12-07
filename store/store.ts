import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './cartSlice';

// Câu 9a: tạo store bằng configureStore
export const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
