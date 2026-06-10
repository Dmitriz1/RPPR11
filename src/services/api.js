const API_BASE_URL = 'https://jsonplaceholder.typicode.com'; // Пример API

// Имитация задержки сети
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const api = {
    // Получение списка сущностей (постов)
    async getPosts() {
        try {
            // Для реального API: const response = await fetch(`${API_BASE_URL}/posts`);
            await delay(800); // Имитация загрузки
            const response = await fetch(`${API_BASE_URL}/posts`);

            if (!response.ok) {
                throw new Error('Ошибка загрузки списка');
            }

            const data = await response.json();
            // Добавляем дополнительные поля для демонстрации
            return data.slice(0, 10).map(post => ({
                ...post,
                shortDescription: post.body.substring(0, 100) + '...',
                metaInfo: `Пост #${post.id} | Пользователь ${post.userId}`
            }));
        } catch (error) {
            throw new Error(error.message || 'Не удалось загрузить список');
        }
    },

    // Получение детальной информации о сущности
    async getPostById(id) {
        try {
            await delay(600);
            const response = await fetch(`${API_BASE_URL}/posts/${id}`);

            if (!response.ok) {
                throw new Error('Пост не найден');
            }

            const post = await response.json();

            // Загружаем комментарии для дополнительной информации
            const commentsResponse = await fetch(`${API_BASE_URL}/posts/${id}/comments`);
            const comments = await commentsResponse.json();

            return {
                ...post,
                fullDescription: post.body,
                imageUrl: `https://picsum.photos/id/${post.id}/400/300`, // Случайное изображение
                commentsCount: comments.length,
                comments: comments.slice(0, 3)
            };
        } catch (error) {
            throw new Error(error.message || 'Не удалось загрузить детали');
        }
    }
};