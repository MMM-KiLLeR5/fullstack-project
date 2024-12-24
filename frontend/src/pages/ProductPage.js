import React, {useState, useEffect} from 'react';
import {useParams} from 'react-router-dom';
import {fetchItemById, fetchReviews, createReview} from '../api/endpoints';
import SearchBar from '../components/SearchBar';
import '../styles/ProductPage.css';

const ProductPage = () => {
    const {productId} = useParams();
    const [product, setProduct] = useState(null);
    const [comments, setComments] = useState([]);
    const [newComment, setNewComment] = useState('');
    const [rating, setRating] = useState(0);
    const [isLoading, setIsLoading] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        const loadProduct = async () => {
            setIsLoading(true);
            try {
                const productResponse = await fetchItemById(productId);
                setProduct(productResponse.data);

                const commentsResponse = await fetchReviews(productId);
                setComments(commentsResponse.data);
            } catch (error) {
                console.error('Error loading product or comments:', error);
                alert('Failed to load product details.');
            } finally {
                setIsLoading(false);
            }
        };

        loadProduct();
    }, [productId]);

    const handleCommentSubmit = async (e) => {
        e.preventDefault();
        if (!newComment.trim() || rating === 0) {
            alert('Please enter a comment and rating.');
            return;
        }

        setIsSubmitting(true);
        try {
            const reviewData = {
                comment: newComment,
                rating,
                item: productId,
            };
            await createReview(productId, reviewData);

            setComments((prev) => [
                ...prev,
                {buyer: {username: 'Вы'}, comment: newComment, rating},
            ]);
            setNewComment('');
            setRating(0);
        } catch (error) {
            console.error('Error submitting comment:', error);
            alert('Failed to submit comment.');
        } finally {
            setIsSubmitting(false);
        }
    };


    if (isLoading) {
        return <p>Loading product...</p>;
    }

    if (!product) {
        return <p>Product not found.</p>;
    }

    return (
        <div className="product-page">
            <SearchBar/>
            <h2>Детали публикации</h2>
            <div className="product-container">
                <div className="product-image">
                    <img
                        src={product.image || '/placeholder.png'}
                        alt={product.name}
                    />
                </div>
                <div className="product-details">
                    <h3>{product.name}</h3>
                    <p><strong>Описание:</strong> {product.description}</p>
                    <p><strong>Цена:</strong> {product.price ? Number(product.price).toFixed(2) : 'N/A'}</p>
                    <p><strong>Дата создания:</strong> {new Date(product.created_at).toLocaleDateString()}</p>
                    <p>Продавец: {product.seller_email || 'Информация недоступна'}</p>
                </div>
            </div>

            <div className="comments-section">
                <h3>Комментарии</h3>
                {comments.length > 0 ? (
                    comments.map((comment, index) => (
                        <div key={index} className="comment">
                            <p><strong>{comment.buyer.username}:</strong> {comment.comment}</p>
                            <p>Оценка: {comment.rating}/5</p>
                        </div>
                    ))
                ) : (
                    <p>Комментариев пока нет.</p>
                )}

                <form onSubmit={handleCommentSubmit} className="comment-form">
                    <textarea
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        placeholder="Напишите комментарий..."
                        rows="3"
                    />
                    <div className="rating-input">
                        <label>Оценка:</label>
                        <select
                            value={rating}
                            onChange={(e) => setRating(Number(e.target.value))}
                        >
                            <option value={0}>Выберите</option>
                            {[1, 2, 3, 4, 5].map((num) => (
                                <option key={num} value={num}>
                                    {num}
                                </option>
                            ))}
                        </select>
                    </div>
                    <button type="submit" disabled={isSubmitting}>
                        {isSubmitting ? 'Добавление...' : 'Добавить комментарий'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ProductPage;
