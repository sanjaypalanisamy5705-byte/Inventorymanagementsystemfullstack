import axios from 'axios';

const api = axios.create({ baseURL: '/api' });

// Attach token on every request
api.interceptors.request.use(config => {
  const token = localStorage.getItem('ims_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Global 401 handler
api.interceptors.response.use(
  res => res,
  err => {
    if (err.response?.status === 401) {
      localStorage.removeItem('ims_token');
      localStorage.removeItem('ims_user');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

export const productService = {
  getAll:      (params) => api.get('/products', { params }),
  getById:     (id)     => api.get(`/products/${id}`),
  create:      (data)   => api.post('/products', data),
  update:      (id, d)  => api.put(`/products/${id}`, d),
  delete:      (id)     => api.delete(`/products/${id}`),
  getLowStock: ()       => api.get('/products/low-stock'),
  getCategories:()      => api.get('/products/categories'),
  getStats:    ()       => api.get('/products/dashboard/stats'),
};

export const transactionService = {
  getAll:    (params) => api.get('/transactions', { params }),
  getRecent: (limit)  => api.get('/transactions/recent', { params: { limit } }),
  byProduct: (id)     => api.get(`/transactions/product/${id}`),
};

export default api;
