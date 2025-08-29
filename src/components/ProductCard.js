import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
    const { addToCart } = useContext(CartContext);

    const handleAddToCart = () => {
        addToCart(product.id, 1);
    };

    return (
        <div className="product-card">
            <Link to={`/products/${product.id}`}>
                <div className="product-image-container">
                    <img src={product.imageUrl || 'https://via.placeholder.com/300'} alt={product.name} className="product-image" />
                </div>
                <div className="product-info">
                    <h3 className="product-name">{product.name}</h3>
                    <p className="product-price">${product.price.toFixed(2)}</p>
                </div>
            </Link>
            <button onClick={handleAddToCart} className="add-to-cart-btn" disabled={product.stockQuantity === 0}>
                {product.stockQuantity > 0 ? 'Add to Cart' : 'Out of Stock'}
            </button>
        </div>
    );
};

export default ProductCard;