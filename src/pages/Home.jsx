import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
            <h1>Добро пожаловать в наше приложение!</h1>
            <p style={{ fontSize: '18px', lineHeight: '1.6', color: '#555' }}>
                Это демонстрационное приложение показывает работу с React Router,
                API запросами и управлением состоянием через Context API.
            </p>

            <div style={{ marginTop: '40px' }}>
                <h2>Что вы можете сделать?</h2>
                <ul style={{ fontSize: '16px', lineHeight: '1.8' }}>
                    <li>📋 Посмотреть список постов на странице /list</li>
                    <li>🔍 Открыть детальную информацию о каждом посте</li>
                    <li>⭐ Добавлять посты в избранное</li>
                    <li>💾 Избранное сохраняется в localStorage</li>
                </ul>
            </div>

            <div style={{ marginTop: '40px', textAlign: 'center' }}>
                <Link
                    to="/list"
                    style={{
                        display: 'inline-block',
                        padding: '12px 24px',
                        backgroundColor: '#3498db',
                        color: 'white',
                        textDecoration: 'none',
                        borderRadius: '8px',
                        fontSize: '18px'
                    }}
                >
                    Перейти к списку →
                </Link>
            </div>
        </div>
    );
};

export default Home;