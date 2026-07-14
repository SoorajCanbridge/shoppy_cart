import apiClient from './client';

export const fetchProducts = async () => {
  const { data } = await apiClient.get('/products');
  return data.data;
};

export const fetchProductById = async (id) => {
  const { data } = await apiClient.get(`/products/${id}`);
  return data.data;
};
