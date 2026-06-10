import React, { createContext, useState, useContext, useEffect } from 'react';

const FavoritesContext = createContext();

export const useFavorites = () => {
    const context = useContext(FavoritesContext);
    if (!context) {
        throw new Error('useFavorites must be used within FavoritesProvider');
    }
    return context;
};

export const FavoritesProvider = ({ children }) => {
    const [favorites, setFavorites] = useState(() => {
        // Загрузка из localStorage
        const saved = localStorage.getItem('favorites');
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem('favorites', JSON.stringify(favorites));
    }, [favorites]);

    const addToFavorites = (item) => {
        setFavorites(prev => {
            if (!prev.find(fav => fav.id === item.id)) {
                return [...prev, { ...item, addedAt: new Date().toISOString() }];
            }
            return prev;
        });
    };

    const removeFromFavorites = (itemId) => {
        setFavorites(prev => prev.filter(item => item.id !== itemId));
    };

    const isFavorite = (itemId) => {
        return favorites.some(item => item.id === itemId);
    };

    const toggleFavorite = (item) => {
        if (isFavorite(item.id)) {
            removeFromFavorites(item.id);
        } else {
            addToFavorites(item);
        }
    };

    return (
        <FavoritesContext.Provider value={{
            favorites,
            addToFavorites,
            removeFromFavorites,
            isFavorite,
            toggleFavorite,
            favoritesCount: favorites.length
        }}>
            {children}
        </FavoritesContext.Provider>
    );
};