import { createAsyncThunk } from '@reduxjs/toolkit';
import { productsApi } from '../../api/productsApi';

export const fetchProducts = createAsyncThunk('products/fetchAll', async () => {
  const [productsRes, categoriesRes] = await Promise.all([
    productsApi.getAll(),
    productsApi.getCategories(),
  ]);
  return { products: productsRes.data, categories: categoriesRes.data };
});
