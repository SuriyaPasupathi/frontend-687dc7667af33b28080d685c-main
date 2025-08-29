import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import api from '../services/api';
import ProductCard from '../components/ProductCard';
import Spinner from '../components/Spinner';
import CategoryFilter from '../components/CategoryFilter';
import './HomePage.css';

const HomePage = () => {
    const [products, setProducts] = useState([]);
    const [filteredProducts, setFilteredProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [activeCategory, setActiveCategory] = useState(null);

    const location = useLocation();
    const searchParams = new URLSearchParams(location.search);
    const searchTerm = searchParams.get('search') || '';

    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            try {
                const response = await api.get('/api/v1/products');
                setProducts(response.data);
            } catch (err) {
                setError('Failed to fetch products.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    useEffect(() => {
        let tempProducts = [...products];

        // Filter by category
        if (activeCategory !== null) {
            tempProducts = tempProducts.filter(p => p.categoryId === activeCategory);
        }

        // Filter by search term
        if (searchTerm) {
            tempProducts = tempProducts.filter(p =>
                p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                (p.description && p.description.toLowerCase().includes(searchTerm.toLowerCase()))
            );
        }

        setFilteredProducts(tempProducts);
    }, [products, activeCategory, searchTerm]);

    const handleCategoryChange = (categoryId) => {
        // This will set the active category, and the useEffect above will handle the filtering
        setActiveCategory(categoryId);
    };

    if (loading) {
        return <div className="spinner-container"><Spinner /></div>;
    }

    if (error) {
        return <p className="error-message">{error}</p>;
    }

    return (
        <div className="home-page">
            <CategoryFilter onCategoryChange={handleCategoryChange} />
            <div className="product-grid">
                {filteredProducts.length > 0 ? (
                    filteredProducts.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))
                ) : (
                    <p className="no-products-message">No products found.</p>
                )}
            </div>
        </div>
    );
};

export default HomePage;