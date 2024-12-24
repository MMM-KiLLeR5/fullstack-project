import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { fetchProducts } from '../api/endpoints';
import SearchBar from '../components/SearchBar';
import '../styles/ProductListPage.css';

const ProductListPage = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    const location = useLocation();
    const navigate = useNavigate();
    const query = new URLSearchParams(location.search).get('query') || '';

    useEffect(() => {
        const loadProducts = async () => {
            try {
                setLoading(true);
                setError(false);
                const response = await fetchProducts(query);
                setProducts(response.data);
            } catch (error) {
                console.error('Ошибка при загрузке товаров:', error);
                setError(true);
            } finally {
                setLoading(false);
            }
        };

        loadProducts();
    }, [query]);

    return (
        <div className="product-list-page">
            <SearchBar />
            <h2>Результаты поиска для: "{query}"</h2>
            <button
                onClick={() => navigate('/')}
                style={{
                    margin: '10px 0',
                    padding: '10px 20px',
                    fontSize: '16px',
                    backgroundColor: '#007bff',
                    color: '#fff',
                    border: 'none',
                    borderRadius: '5px',
                    cursor: 'pointer',
                }}
            >
                Назад
            </button>
            {loading ? (
                <div>Загрузка товаров...</div>
            ) : error ? (
                <p>Невозможно загрузить товары. Попробуйте позже.</p>
            ) : products.length > 0 ? (
                <div className="product-list">
                    {products.map((product) => (
                        <div
                            key={product.id}
                            className="product-item"
                            onClick={() => navigate(`/products/${product.id}`)}
                        >
                            <img
                                src={product.image || '/placeholder.png'}
                                alt={product.name}
                                className="product-image"
                            />
                            <div className="product-info">
                                <h3>{product.name}</h3>
                                <p>{product.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <p>Нет результатов по запросу "{query}".</p>
            )}
        </div>
    );
};

export default ProductListPage;
