import React, { useState } from 'react';
import { createItem } from '../api/endpoints';
import '../styles/CreatePublicationPage.css';
const CreatePublicationPage = () => {
    const [formData, setFormData] = useState({
        name: '',
        price: '',
        description: '',
        image: null,
    });

    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value,
        });
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setFormData({
                ...formData,
                image: file,
            });
        }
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

        console.log('Отправляемые данные:', [...data.entries()]);

        try {
            await createItem(data);
            alert('Публикация успешно создана!');
            setFormData({ name: '', price: '', description: '', image: null });
        } catch (error) {
            console.error('Ошибка при создании публикации:', error.response?.data || error);
            alert('Не удалось создать публикацию. Убедитесь, что все данные введены правильно.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleCancel = () => {
        window.history.back();
    };

    return (
        <div className="create-publication-page">
            <h2>Создать публикацию товара</h2>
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
                    <label>Информация про товар</label>
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        required
                    ></textarea>
                </div>
                <div className="form-group">
                    <label>Загрузить фотографию</label>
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
                        {isSubmitting ? 'Создание...' : 'Создать'}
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

export default CreatePublicationPage;
