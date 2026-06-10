import React from 'react';

const About = () => {
    return (
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
            <h1>О проекте</h1>

            <div style={{
                backgroundColor: '#ecf0f1',
                padding: '20px',
                borderRadius: '8px',
                marginTop: '20px'
            }}>
                <h2>Технологии</h2>
                <ul>
                    <li>⚛️ React 18</li>
                    <li>🔄 React Router v6</li>
                    <li>🎣 Context API для управления состоянием</li>
                    <li>📡 Fetch API для работы с сетью</li>
                    <li>💾 LocalStorage для сохранения избранного</li>
                </ul>
            </div>

            <div style={{ marginTop: '30px' }}>
                <h2>Функциональность</h2>
                <ul>
                    <li>✅ Маршрутизация с активными состояниями</li>
                    <li>✅ Загрузка данных из API с обработкой ошибок</li>
                    <li>✅ Индикатор загрузки (спиннер)</li>
                    <li>✅ Добавление/удаление из избранного</li>
                    <li>✅ Детальная информация с изображениями</li>
                    <li>✅ Адаптивный дизайн</li>
                </ul>
            </div>

            <div style={{
                marginTop: '30px',
                padding: '20px',
                backgroundColor: '#d5f4e6',
                borderRadius: '8px',
                textAlign: 'center'
            }}>
                <p>📅 Создано в рамках учебного модуля по React</p>
                <p>🔗 API: JSONPlaceholder (демонстрационные данные)</p>
            </div>
        </div>
    );
};

export default About;