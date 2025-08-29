import React, { useState, useEffect, useContext } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';
import Spinner from '../components/Spinner';
import { CartContext } from '../context/CartContext';
import './ProductDetailPage.css';

const ProductDetailPage = () => {
    const { productId } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const { addToCart } = useContext(CartContext);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await api.get(`/api/v1/products/${productId}`);
                setProduct(response.data);
            } catch (err) {
                setError('Failed to fetch product details.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [productId]);

    const handleAddToCart = (e) => {
        e.preventDefault();
        addToCart(product.id, quantity);
    };

    if (loading) {
        return <div className="spinner-container"><Spinner /></div>;
    }

    if (error) {
        return <p className="error-message">{error}</p>;
    }

    if (!product) {
        return <p>Product not found.</p>;
    }

    return (
        <div className="product-detail-page">
            <div className="product-detail-image-container">
                <img src={product.imageUrl || 'https://via.placeholder.com/500'} alt={product.name} className="product-detail-image" />
            </div>
            <div className="product-detail-info">
                <h1>{product.name}</h1>
                <p className="product-detail-price">${product.price.toFixed(2)}</p>
                <p className="product-detail-sku">SKU: {product.sku}</p>
                <p className="product-detail-description">{product.description}</p>
                <p className="product-detail-stock">
                    {product.stockQuantity > 0 ? (
                        <span className="stock-available">{product.stockQuantity} in stock</span>
                    ) : (
                        <span className="stock-unavailable">Out of Stock</span>
                    )}
                </p>
                <form onSubmit={handleAddToCart} className="add-to-cart-form">
                    <input
                        type="number"
                        value={quantity}
                        onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value)))}
                        min="1"
                        max={product.stockQuantity}
                        disabled={product.stockQuantity === 0}
                    />
                    <button type="submit" disabled={product.stockQuantity === 0}>
                        Add to Cart
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ProductDetailPage;