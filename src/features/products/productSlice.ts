import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Product, SortOption } from '../../types';
import { fetchProducts } from './productThunks';

interface ProductsState {
  items: Product[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  categories: string[];
  selectedCategory: string;
  searchQuery: string;
  sortBy: SortOption;
}

const initialState: ProductsState = {
  items: [],
  status: 'idle',
  error: null,
  categories: [],
  selectedCategory: 'all',
  searchQuery: '',
  sortBy: 'default',
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setCategory: (state, action: PayloadAction<string>) => {
      state.selectedCategory = action.payload;
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    setSortBy: (state, action: PayloadAction<SortOption>) => {
      state.sortBy = action.payload;
    },
    resetFilters: (state) => {
      state.selectedCategory = 'all';
      state.searchQuery = '';
      state.sortBy = 'default';
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload.products;
        state.categories = action.payload.categories;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message ?? 'Failed to fetch products';
      });
  },
});

export const { setCategory, setSearchQuery, setSortBy, resetFilters } = productsSlice.actions;
export default productsSlice.reducer;
