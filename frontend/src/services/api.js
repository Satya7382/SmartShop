import axios from 'axios';

const API = axios.create({
  baseURL: '/api',
});

// Attach JWT token to every request if available
API.interceptors.request.use((config) => {
  const userInfo = localStorage.getItem('userInfo');
  if (userInfo) {
    const { token } = JSON.parse(userInfo);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

// Auth APIs
export const loginAPI = (data) => API.post('/auth/login', data);
export const registerAPI = (data) => API.post('/auth/register', data);
export const getProfileAPI = () => API.get('/auth/profile');
export const updateProfileAPI = (data) => API.put('/auth/profile', data);

// Shop APIs
export const getShopsAPI = () => API.get('/shops');
export const getNearbyShopsAPI = (lat, lng, radius = 5) =>
  API.get(`/shops/nearby?lat=${lat}&lng=${lng}&radius=${radius}`);
export const getShopByIdAPI = (id) => API.get(`/shops/${id}`);
export const getMyShopAPI = () => API.get('/shops/my-shop');
export const updateShopAPI = (id, data) => API.put(`/shops/${id}`, data);
export const updateShopStatusAPI = (id, status) =>
  API.put(`/shops/${id}/status`, { status });

// Product APIs
export const getProductsByShopAPI = (shopId) => API.get(`/products/shop/${shopId}`);
export const addProductAPI = (data) => API.post('/products', data);
export const updateProductAPI = (id, data) => API.put(`/products/${id}`, data);
export const deleteProductAPI = (id) => API.delete(`/products/${id}`);
export const toggleStockAPI = (id) => API.put(`/products/${id}/stock`);

// Favorite APIs
export const getFavoritesAPI = () => API.get('/favorites');
export const toggleFavoriteAPI = (shopId) => API.post(`/favorites/${shopId}`);
export const checkFavoriteAPI = (shopId) => API.get(`/favorites/check/${shopId}`);

// Admin APIs
export const getAdminUsersAPI = () => API.get('/admin/users');
export const getAdminVendorsAPI = () => API.get('/admin/vendors');
export const getAdminShopsAPI = () => API.get('/admin/shops');
export const getAdminStatsAPI = () => API.get('/admin/stats');
export const approveVendorAPI = (id, isApproved) =>
  API.put(`/admin/vendors/${id}/approve`, { isApproved });
export const adminDeleteShopAPI = (id) => API.delete(`/admin/shops/${id}`);
export const adminDeleteProductAPI = (id) => API.delete(`/admin/products/${id}`);

// Notification APIs
export const getNotificationsAPI = () => API.get('/notifications');
export const markNotificationReadAPI = (id) => API.put(`/notifications/${id}/read`);
export const getUnreadCountAPI = () => API.get('/notifications/unread-count');

export default API;
