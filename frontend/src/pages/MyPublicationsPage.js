import React, {useEffect, useState} from 'react';
import {fetchMyItems} from '../api/endpoints';
import '../styles/MyPublicationsPage.css';
import {useNavigate} from 'react-router-dom';

const MyPublicationsPage = () => {
    const [publications, setPublications] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const loadPublications = async () => {
            try {
                const response = await fetchMyItems();
                setPublications(Array.isArray(response.data) ? response.data : []);
            } catch (error) {
                console.error('Ошибка при загрузке публикаций:', error);
                setPublications([]);
            } finally {
                setLoading(false);
            }
        };

        loadPublications();
    }, []);

    if (loading) {
        return <div className="loading">Загрузка публикаций...</div>;
    }

    if (!Array.isArray(publications) || publications.length === 0) {
        return <div className="no-publications">У вас пока что нет публикаций.</div>;
    }

    const handlePublicationClick = (id) => {
        navigate(`/publication/${id}`);
    };


    return (
        <div className="my-publications-page">
            <h1>Мои публикации</h1>
            <div className="publications-container">
                {publications.map((publication) => (
                    <div
                        key={publication.id}
                        className="publication-card"
                        onClick={() => handlePublicationClick(publication.id)}
                    >
                        <img
                            src={publication.image || '/placeholder-image.png'}
                            alt={publication.name}
                            className="publication-image"
                        />
                        <div className="publication-details">
                            <h3 className="publication-name">{publication.name}</h3>
                            <p className="publication-description">{publication.description}</p>
                        </div>
                    </div>

                ))}
            </div>
        </div>
    );
};

export default MyPublicationsPage;
