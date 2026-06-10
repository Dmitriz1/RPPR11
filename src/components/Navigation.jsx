import React from 'react';
import { NavLink } from 'react-router-dom';
import { useFavorites } from '../contexts/FavoritesContext';

const Navigation = () => {
    const { favoritesCount } = useFavorites();

    return (
        <nav style={{
            backgroundColor: '#2c3e50',
            padding: '1rem',
            marginBottom: '2rem'
        }}>
            <div style={{
                maxWidth: '1200px',
                margin: '0 auto',
                display: 'flex',
                gap: '2rem',
                justifyContent: 'center'
            }}>
                <NavLink
                    to="/"
                    style={({ isActive }) => ({
                        color: isActive ? '#3498db' : 'white',
                        textDecoration: 'none',
                        fontSize: '18px',
                        fontWeight: isActive ? 'bold' : 'normal',
                        padding: '8px 16px',
                        borderRadius: '4px',
                        transition: 'all 0.3s'
                    })}
                >
                    🏠 Главная
                </NavLink>

                <NavLink
                    to="/list"
                    style={({ isActive }) => ({
                        color: isActive ? '#3498db' : 'white',
                        textDecoration: 'none',
                        fontSize: '18px',
                        fontWeight: isActive ? 'bold' : 'normal',
                        padding: '8px 16px',
                        borderRadius: '4px'
                    })}
                >
                    📋 Список
                </NavLink>

                <NavLink
                    to="/about"
                    style={({ isActive }) => ({
                        color: isActive ? '#3498db' : 'white',
                        textDecoration: 'none',
                        fontSize: '18px',
                        fontWeight: isActive ? 'bold' : 'normal',
                        padding: '8px 16px',
                        borderRadius: '4px'
                    })}
                >
                    ℹ️ О нас
                </NavLink>

                <div style={{
                    color: 'white',
                    padding: '8px 16px',
                    backgroundColor: '#e74c3c',
                    borderRadius: '20px'
                }}>
                    ⭐ Избранное: {favoritesCount}
                </div>
            </div>
        </nav>
    );
};

export default Navigation;