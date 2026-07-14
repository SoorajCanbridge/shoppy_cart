import axios from 'axios';

const apiClient = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.data) {
      const payload = error.response.data;
      const enriched = new Error(
        payload.message || 'Something went wrong. Please try again.'
      );
      enriched.status = error.response.status;
      enriched.errors = payload.errors || null;
      enriched.data = payload;
      return Promise.reject(enriched);
    }

    if (error.code === 'ECONNABORTED') {
      return Promise.reject(
        new Error('Request timed out. Please try again.')
      );
    }

    if (!error.response) {
      return Promise.reject(
        new Error('Unable to reach the server. Check your connection.')
      );
    }

    return Promise.reject(error);
  }
);

export default apiClient;
