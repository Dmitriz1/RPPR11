import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import { useFavorites } from '../contexts/FavoritesContext';

const List = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { isFavorite } = useFavorites();

    const loadPosts = async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await api.getPosts();
            setPosts(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadPosts();
    }, []);

    if (loading) return <LoadingSpinner />;
    if (error) return <ErrorMessage message={error} onRetry={loadPosts} />;

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
            <h1>Список постов</h1>
            <p>Всего постов: {posts.length}</p>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
                gap: '20px',
                marginTop: '30px'
            }}>
                {posts.map(post => (
                    <div
                        key={post.id}
                        style={{
                            border: '1px solid #ddd',
                            borderRadius: '8px',
                            padding: '20px',
                            backgroundColor: 'white',
                            boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                            transition: 'transform 0.2s',
                            cursor: 'pointer'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                        onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                    >
                        <h3 style={{ marginBottom: '10px', color: '#2c3e50' }}>
                            {post.title}
                            {isFavorite(post.id) && <span style={{ marginLeft: '10px' }}>⭐</span>}
                        </h3>
                        <p style={{ color: '#666', marginBottom: '10px' }}>
                            {post.shortDescription}
                        </p>
                        <p style={{ fontSize: '12px', color: '#999', marginBottom: '15px' }}>
                            {post.metaInfo}
                        </p>
                        <Link
                            to={`/list/${post.id}`}
                            style={{
                                display: 'inline-block',
                                padding: '8px 16px',
                                backgroundColor: '#3498db',
                                color: 'white',
                                textDecoration: 'none',
                                borderRadius: '4px',
                                fontSize: '14px'
                            }}
                        >
                            Подробнее →
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default List;