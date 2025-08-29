import React, { useState, useEffect } from 'react';
import api from '../services/api';
import './CategoryFilter.css';

const CategoryFilter = ({ onCategoryChange }) => {
    const [categories, setCategories] = useState([]);
    const [activeCategory, setActiveCategory] = useState(null);

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await api.get('/api/v1/categories');
                setCategories(response.data);
            } catch (error) {
                console.error('Failed to fetch categories:', error);
            }
        };
        fetchCategories();
    }, []);

    const handleCategoryClick = (categoryId) => {
        const newActiveCategory = activeCategory === categoryId ? null : categoryId;
        setActiveCategory(newActiveCategory);
        onCategoryChange(newActiveCategory);
    };

    return (
        <div className="category-filter">
            <h3>Categories</h3>
            <ul>
                <li>
                    <button
                        onClick={() => handleCategoryClick(null)}
                        className={activeCategory === null ? 'active' : ''}
                    >
                        All
                    </button>
                </li>
                {categories.map((category) => (
                    <li key={category.id}>
                        <button
                            onClick={() => handleCategoryClick(category.id)}
                            className={activeCategory === category.id ? 'active' : ''}
                        >
                            {category.name}
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default CategoryFilter;