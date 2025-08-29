import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import Spinner from '../components/Spinner';
import './CartPage.css';

const CartPage = () => {
    const { cart, loading, updateCartItem, removeCartItem, createOrder } = useContext(CartContext);
    const navigate = useNavigate();

    if (loading) {
        return <div className="spinner-container"><Spinner /></div>;
    }

    if (!cart || cart.items.length === 0) {
        return (
            <div className="cart-page">
                <h1>Your Shopping Cart</h1>
                <p className="cart-empty">Your cart is empty.</p>
            </div>
        );
    }

    const handleCheckout = async () => {
        try {
            const order = await createOrder();
            alert(`Order created successfully! Order ID: ${order.id}`);
            navigate('/orders');
        } catch (error) {
            alert('Failed to create order. Your cart might be empty.');
        }
    };

    return (
        <div className="cart-page">
            <h1>Your Shopping Cart</h1>
            <div className="cart-items">
                {cart.items.map(item => (
                    <div key={item.productId} className="cart-item">
                        <img src={item.imageUrl || 'https://via.placeholder.com/80'} alt={item.name} className="cart-item-image" />
                        <div className="cart-item-details">
                            <h3>{item.name}</h3>
                            <p>Price: ${item.price.toFixed(2)}</p>
                        </div>
                        <div className="cart-item-actions">
                            <input
                                type="number"
                                value={item.quantity}
                                onChange={(e) => updateCartItem(item.productId, parseInt(e.target.value))}
                                min="1"
                            />
                            <p>Total: ${(item.price * item.quantity).toFixed(2)}</p>
                            <button onClick={() => removeCartItem(item.productId)}>
                                &times;
                            </button>
                        </div>
                    </div>
                ))}
            </div>
            <div className="cart-summary">
                <h2>Total: ${cart.totalPrice.toFixed(2)}</h2>
                <button onClick={handleCheckout} className="checkout-btn">
                    Proceed to Checkout
                </button>
            </div>
        </div>
    );
};

export default CartPage;