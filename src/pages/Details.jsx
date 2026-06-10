import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import { useFavorites } from '../contexts/FavoritesContext';

const Details = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { isFavorite, toggleFavorite } = useFavorites();

    const loadPost = async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await api.getPostById(id);
            setPost(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadPost();
    }, [id]);

    if (loading) return <LoadingSpinner />;
    if (error) return <ErrorMessage message={error} onRetry={loadPost} />;
    if (!post) return null;

    const favoriteStatus = isFavorite(post.id);

    return (
        <div style={{ maxWidth: '900px', margin: '0 auto', padding: '20px' }}>
            <button
                onClick={() => navigate('/list')}
                style={{
                    marginBottom: '20px',
                    padding: '8px 16px',
                    backgroundColor: '#95a5a6',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer'
                }}
            >
                ← Назад к списку
            </button>

            <div style={{
                backgroundColor: 'white',
                borderRadius: '8px',
                overflow: 'hidden',
                boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
            }}>
                {post.imageUrl && (
                    <img
                        src={post.imageUrl}
                        alt={post.title}
                        style={{
                            width: '100%',
                            height: '300px',
                            objectFit: 'cover'
                        }}
                    />
                )}

                <div style={{ padding: '30px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                        <h1 style={{ color: '#2c3e50', marginBottom: '20px' }}>{post.title}</h1>
                        <button
                            onClick={() => toggleFavorite({ id: post.id, title: post.title })}
                            style={{
                                padding: '10px 20px',
                                backgroundColor: favoriteStatus ? '#e74c3c' : '#3498db',
                                color: 'white',
                                border: 'none',
                                borderRadius: '8px',
                                cursor: 'pointer',
                                fontSize: '16px',
                                transition: 'all 0.3s'
                            }}
                        >
                            {favoriteStatus ? '⭐ В избранном' : '☆ Добавить в избранное'}
                        </button>
                    </div>

                    <div style={{ marginBottom: '20px', padding: '15px', backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
                        <h3>Метаинформация</h3>
                        <p>📝 ID поста: {post.id}</p>
                        <p>👤 ID пользователя: {post.userId}</p>
                        <p>💬 Количество комментариев: {post.commentsCount}</p>
                    </div>

                    <div style={{ marginBottom: '20px' }}>
                        <h3>Полное описание</h3>
                        <p style={{ lineHeight: '1.6', color: '#555', fontSize: '16px' }}>
                            {post.fullDescription}
                        </p>
                    </div>

                    {post.comments && post.comments.length > 0 && (
                        <div>
                            <h3>Комментарии</h3>
                            {post.comments.map(comment => (
                                <div key={comment.id} style={{
                                    marginTop: '15px',
                                    padding: '15px',
                                    backgroundColor: '#f8f9fa',
                                    borderRadius: '8px'
                                }}>
                                    <strong>{comment.name}</strong>
                                    <p style={{ marginTop: '5px', color: '#666' }}>{comment.body}</p>
                                    <small style={{ color: '#999' }}>{comment.email}</small>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Details;