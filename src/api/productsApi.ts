import axios from 'axios';
import { Product } from '../types';

const BASE_URL = 'https://fakestoreapi.com';

export const productsApi = {
  getAll: () => axios.get<Product[]>(`${BASE_URL}/products`),
  getById: (id: number) => axios.get<Product>(`${BASE_URL}/products/${id}`),
  getCategories: () => axios.get<string[]>(`${BASE_URL}/products/categories`),
  getByCategory: (category: string) =>
    axios.get<Product[]>(`${BASE_URL}/products/category/${encodeURIComponent(category)}`),
};
