import React, { createContext, useState, useEffect, useContext, useCallback } from 'react';
import api from '../services/api';
import { AuthContext } from './AuthContext';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const { isAuthenticated } = useContext(AuthContext);

    const fetchCart = useCallback(async () => {
        if (isAuthenticated) {
            setLoading(true);
            try {
                const response = await api.get('/api/v1/cart');
                setCart(response.data);
            } catch (err) {
                console.error('Failed to fetch cart:', err);
                setError('Could not load cart.');
            } finally {
                setLoading(false);
            }
        } else {
            setCart(null); // Clear cart if user logs out
        }
    }, [isAuthenticated]);

    useEffect(() => {
        fetchCart();
    }, [fetchCart]);

    const addToCart = async (productId, quantity) => {
        try {
            const response = await api.post('/api/v1/cart/items', { productId, quantity });
            setCart(response.data);
            alert('Item added to cart!');
        } catch (err) {
            console.error('Failed to add to cart:', err);
            alert('Failed to add item to cart.');
        }
    };

    const updateCartItem = async (productId, quantity) => {
        try {
            const response = await api.put(`/api/v1/cart/items/${productId}`, { quantity });
            setCart(response.data);
        } catch (err) {
            console.error('Failed to update cart item:', err);
        }
    };

    const removeCartItem = async (productId) => {
        try {
            const response = await api.delete(`/api/v1/cart/items/${productId}`);
            setCart(response.data);
        } catch (err) {
            console.error('Failed to remove cart item:', err);
        }
    };

    const clearCart = async () => {
        try {
            await api.delete('/api/v1/cart');
            setCart({ items: [], totalPrice: 0 });
        } catch (err) {
            console.error('Failed to clear cart:', err);
        }
    };

    const createOrder = async () => {
        try {
            const response = await api.post('/api/v1/orders');
            await fetchCart(); // Refresh cart (should be empty)
            return response.data;
        } catch (err) {
            console.error('Failed to create order:', err);
            throw err;
        }
    };

    return (
        <CartContext.Provider value={{ cart, loading, error, fetchCart, addToCart, updateCartItem, removeCartItem, clearCart, createOrder }}>
            {children}
        </CartContext.Provider>
    );
};