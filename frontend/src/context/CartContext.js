// src/context/CartContext.js
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { getCart, addToCart, updateCart, removeFromCart, clearCart } from '../services/api';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
    const [cart, setCart]           = useState(null);
    const [cartCount, setCartCount] = useState(0);
    const { token, isLoggedIn }     = useAuth();

    const syncCart = useCallback((data) => {
        setCart(data);
        setCartCount(data?.items?.reduce((sum, i) => sum + i.quantity, 0) || 0);
        return data;
    }, []);

    const fetchCart = useCallback(async () => {
        if (!token) return null;
        try {
            const res = await getCart();
            return syncCart(res.data);
        } catch (e) {
            console.error(e);
            return null;
        }
    }, [token, syncCart]);

    useEffect(() => {
        if (token) fetchCart();
        else { setCart(null); setCartCount(0); }
    }, [token, fetchCart]);

    const add = async (productId, qty = 1) => {
        if (!isLoggedIn()) throw new Error('LOGIN_REQUIRED');
        await addToCart(productId, qty);
        const res = await getCart();
        return syncCart(res.data);
    };

    const update = async (productId, qty) => {
        await updateCart(productId, qty);
        await fetchCart();
    };

    const remove = async (productId) => {
        await removeFromCart(productId);
        await fetchCart();
    };

    const clear = async () => {
        await clearCart();
        await fetchCart();
    };

    const getTotal = () =>
        cart?.items?.reduce((sum, i) => sum + Number(i.product.price) * i.quantity, 0) || 0;

    return (
        <CartContext.Provider value={{ cart, cartCount, add, update, remove, clear, getTotal, fetchCart }}>
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);
