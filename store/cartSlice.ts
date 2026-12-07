import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { Drink } from '../components/DrinkCard';
import type { RootState } from './store';

export interface CartState {
  items: Drink[];
}

const initialState: CartState = {
  items: [],
};

// Câu 9a: slice cart với createSlice, state items: Drink[]
const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    // Thêm vào giỏ, không thêm trùng
    addToCart(state, action: PayloadAction<Drink>) {
      if (!state.items.some((item) => item.id === action.payload.id)) {
        state.items.push(action.payload);
      }
    },
    // Xóa khỏi giỏ theo id
    removeFromCart(state, action: PayloadAction<string>) {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
  },
});

export const { addToCart, removeFromCart } = cartSlice.actions;

// Câu 10a: selectors
export const selectCartCount = (state: RootState) => state.cart.items.length;
export const selectCartTotal = (state: RootState) =>
  state.cart.items.reduce((sum, item) => sum + item.price, 0);

export default cartSlice.reducer;
