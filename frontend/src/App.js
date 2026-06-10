// src/App.js
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'react-toastify/dist/ReactToastify.css';
import './App.css';

import { AuthProvider, useAuth } from './context/AuthContext';
import { CartProvider } from './context/CartContext';

import Navbar       from './components/Navbar';
import Footer       from './components/Footer';
import HomePage     from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import LoginPage    from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import CartPage     from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import OrdersPage   from './pages/OrdersPage';
import AdminPage    from './pages/AdminPage';

// ── Protected Route ───────────────────────────────────
const PrivateRoute = ({ children }) => {
    const { isLoggedIn } = useAuth();
    return isLoggedIn() ? children : <Navigate to="/login" replace />;
};

const AdminRoute = ({ children }) => {
    const { isAdmin } = useAuth();
    return isAdmin() ? children : <Navigate to="/" replace />;
};

// ── App Inner (needs AuthContext) ─────────────────────
const AppInner = () => (
    <BrowserRouter>
        <Navbar />
        <main style={{ minHeight: '80vh' }}>
            <Routes>
                <Route path="/"          element={<HomePage />} />
                <Route path="/products"  element={<ProductsPage />} />
                <Route path="/products/:id" element={<ProductDetailPage />} />
                <Route path="/login"     element={<LoginPage />} />
                <Route path="/register"  element={<RegisterPage />} />

                <Route path="/cart" element={
                    <PrivateRoute><CartPage /></PrivateRoute>
                }/>
                <Route path="/checkout" element={
                    <PrivateRoute><CheckoutPage /></PrivateRoute>
                }/>
                <Route path="/orders" element={
                    <PrivateRoute><OrdersPage /></PrivateRoute>
                }/>
                <Route path="/admin" element={
                    <AdminRoute><AdminPage /></AdminRoute>
                }/>
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </main>
        <Footer />
        <ToastContainer position="bottom-right" autoClose={3000} />
    </BrowserRouter>
);

// ── Root App ──────────────────────────────────────────
const App = () => (
    <AuthProvider>
        <CartProvider>
            <AppInner />
        </CartProvider>
    </AuthProvider>
);

export default App;
