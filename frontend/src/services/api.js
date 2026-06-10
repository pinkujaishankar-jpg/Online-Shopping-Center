// src/services/api.js
import axios from 'axios';

// Use relative URL so CRA dev-server proxy forwards to backend (avoids CORS on :3001, etc.)
const API = axios.create({ baseURL: process.env.REACT_APP_API_URL || '/api' });

// ── Attach JWT to every request automatically ──────────
API.interceptors.request.use(config => {
    const token = localStorage.getItem('token');
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

// ── Redirect to login on 401 ───────────────────────────
API.interceptors.response.use(
    res => res,
    err => {
        if (err.response?.status === 401) {
            localStorage.removeItem('token');
            window.location.href = '/login';
        }
        return Promise.reject(err);
    }
);

// ── AUTH ───────────────────────────────────────────────
export const register  = data => API.post('/auth/register', data);
export const login     = data => API.post('/auth/login', data);

// ── PRODUCTS ───────────────────────────────────────────
export const getProducts     = (page=0, size=10, sortBy='id') => API.get(`/products?page=${page}&size=${size}&sortBy=${sortBy}`);
export const getProductById  = id  => API.get(`/products/${id}`);
export const searchProducts  = (q, page=0) => API.get(`/products/search?q=${q}&page=${page}`);
export const getByCategory   = (catId, page=0, size=5) => API.get(`/products/category/${catId}?page=${page}&size=${size}`);
export const getFeatured     = () => API.get('/products/featured');

// ── CATEGORIES ─────────────────────────────────────────
export const getCategories   = () => API.get('/categories');

// ── CART ───────────────────────────────────────────────
export const getCart         = ()             => API.get('/cart');
export const addToCart       = (productId, quantity=1) => API.post(`/cart/add?productId=${productId}&quantity=${quantity}`);
export const updateCart      = (productId, quantity) => API.put(`/cart/update?productId=${productId}&quantity=${quantity}`);
export const removeFromCart  = productId      => API.delete(`/cart/remove?productId=${productId}`);
export const clearCart       = ()             => API.delete('/cart/clear');

// ── ORDERS ─────────────────────────────────────────────
export const placeOrder      = (addressId, paymentMethod='COD') => API.post(`/orders/place?addressId=${addressId}&paymentMethod=${paymentMethod}`);
export const getMyOrders     = (page=0) => API.get(`/orders/my?page=${page}`);
export const getOrderById    = id  => API.get(`/orders/${id}`);

// ── REVIEWS ────────────────────────────────────────────
export const getReviews      = productId => API.get(`/reviews/product/${productId}`);
export const addReview       = (productId, rating, comment) => API.post(`/reviews/product/${productId}?rating=${rating}&comment=${comment}`);

// ── ADMIN ──────────────────────────────────────────────
export const adminCreateProduct = data => API.post('/products/admin', data);
export const adminUpdateProduct = (id, data) => API.put(`/products/admin/${id}`, data);
export const adminDeleteProduct = id  => API.delete(`/products/admin/${id}`);
export const adminGetAllOrders  = (page=0) => API.get(`/orders/admin/all?page=${page}`);
export const adminUpdateOrderStatus = (id, status) => API.put(`/orders/admin/${id}/status?status=${status}`);

export default API;
