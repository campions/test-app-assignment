import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import productsReducer from '../features/products/productSlice';
import cartReducer from '../features/cart/cartSlice';
import wishlistReducer from '../features/wishlist/wishlistSlice';
import { CartItem, Product } from '../types';

interface AuthState {
  user: { id: string; name: string; email: string } | null;
  isAuthenticated: boolean;
}

function saveToStorage(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const item = localStorage.getItem(key);
    return item ? (JSON.parse(item) as T) : fallback;
  } catch {
    return fallback;
  }
}

const preloadedState = {
  cart: { items: loadFromStorage<CartItem[]>('cart', []) },
  wishlist: { items: loadFromStorage<Product[]>('wishlist', []) },
  auth: loadFromStorage<AuthState>('auth', { user: null, isAuthenticated: false }),
};

export const store = configureStore({
  reducer: {
    auth: authReducer,
    products: productsReducer,
    cart: cartReducer,
    wishlist: wishlistReducer,
  },
  preloadedState,
});

store.subscribe(() => {
  const state = store.getState();
  saveToStorage('cart', state.cart.items);
  saveToStorage('wishlist', state.wishlist.items);
  saveToStorage('auth', state.auth);
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
