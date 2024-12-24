import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchItem, updateItem } from '../api/endpoints';
import '../styles/EditPublicationPage.css';

const EditPublicationPage = () => {
    const { id } = useParams();
    const [formData, setFormData] = useState({
        name: '',
        price: '',
        description: '',
        image: null,
    });
    const [currentImage, setCurrentImage] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const loadPublication = async () => {
            try {
                const response = await fetchItem(id);
                const { name, price, description, image } = response.data;
                setFormData({ name, price, description, image: null });
                setCurrentImage(image);
            } catch (error) {
                console.error('Ошибка при загрузке публикации:', error);
                alert('Не удалось загрузить данные публикации.');
            }
        };

        loadPublication();
    }, [id]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value,
        });
    };

    const handleFileChange = (e) => {
        setFormData({
            ...formData,
            image: e.target.files[0],
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        const data = new FormData();
        data.append('name', formData.name);
        data.append('price', formData.price);
        data.append('description', formData.description);
        if (formData.image) {
            data.append('image', formData.image);
        }

        try {
            await updateItem(id, data);
            alert('Публикация успешно обновлена!');
            navigate('/my-publications');
        } catch (error) {
            console.error('Ошибка при обновлении публикации:', error);
            alert('Не удалось обновить публикацию.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleCancel = () => {
        navigate(-1);
    };

    return (
        <div className="edit-publication-page">
            <h2>Редактировать публикацию</h2>
            <form onSubmit={handleSubmit} className="publication-form" encType="multipart/form-data">
                <div className="form-group">
                    <label>Название товара</label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Цена товара</label>
                    <input
                        type="number"
                        name="price"
                        value={formData.price}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Описание</label>
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        required
                    ></textarea>
                </div>
                <div className="form-group">
                    <label>Текущая фотография</label>
                    {currentImage && (
                        <div>
                            <img
                                src={currentImage}
                                alt="Текущая фотография"
                                style={{ width: '200px', borderRadius: '8px', marginBottom: '10px' }}
                            />
                        </div>
                    )}
                    <label>Обновить фотографию</label>
                    <input
                        type="file"
                        name="image"
                        accept="image/*"
                        onChange={handleFileChange}
                    />
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                    <button
                        type="submit"
                        className="submit-button"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? 'Обновление...' : 'Обновить'}
                    </button>
                    <button
                        type="button"
                        className="cancel-button"
                        onClick={handleCancel}
                    >
                        Отменить
                    </button>
                </div>
            </form>
        </div>
    );
};

export default EditPublicationPage;
