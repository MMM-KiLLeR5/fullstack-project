import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchItem } from '../api/endpoints';
import '../styles/PublicationDetailsPage.css';

const PublicationDetailsPage = () => {
    const { id } = useParams();
    const [publication, setPublication] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const loadPublication = async () => {
            try {
                const response = await fetchItem(id);
                setPublication(response.data);
            } catch (error) {
                console.error('Ошибка при загрузке публикации:', error);
            } finally {
                setLoading(false);
            }
        };

        loadPublication();
    }, [id]);

    if (loading) {
        return <div>Загрузка публикации...</div>;
    }

    if (!publication) {
        return <div>Публикация не найдена.</div>;
    }

    return (
        <div className="publication-details-page">
            <h1>Детали публикации</h1>
            <div className="publication-details">
                <img
                    src={publication.image || '/placeholder-image.png'}
                    alt={publication.name}
                    className="publication-details-image"
                />
                <div className="publication-info">
                    <h2>{publication.name}</h2>
                    <p><strong>Описание:</strong> {publication.description}</p>
                    <p><strong>Цена:</strong> {publication.price}</p>
                    <p><strong>Дата создания:</strong> {new Date(publication.created_at).toLocaleDateString()}</p>
                </div>
            </div>
            <button
                className="edit-button"
                onClick={() => navigate(`/edit-publication/${publication.id}`)}
            >
                Изменить
            </button>
        </div>
    );
};

export default PublicationDetailsPage;
