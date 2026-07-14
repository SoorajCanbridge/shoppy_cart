import apiClient from './client';

export const fetchCart = async () => {
  const { data } = await apiClient.get('/cart');
  return data.data;
};

export const addToCart = async (productId, quantity) => {
  const { data } = await apiClient.post('/cart', { productId, quantity });
  return data.data;
};

export const updateCartItem = async (cartItemId, quantity) => {
  const { data } = await apiClient.put(`/cart/${cartItemId}`, { quantity });
  return data.data;
};

export const removeCartItem = async (cartItemId) => {
  const { data } = await apiClient.delete(`/cart/${cartItemId}`);
  return data.data;
};
