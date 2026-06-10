console.log("Синхронный код 1");
setTimeout(() => console.log('setTimeout 1'), 0);
Promise.resolve().then(() => console.log('Promise 1'));
console.log('Синхронный код 2');

function fetchData(url) {
    return new Promise((resolve, reject) => {
        console.log(`Запрос к ${url}...`);
        setTimeout(() => {
            // Имитация успешного или неудачного ответа
            if (url === 'https://api.example.com/users') {
                const mockData = {
                    users: [
                        { id: 1, name: 'Анна', email: 'anna@example.com' },
                        { id: 2, name: 'Иван', email: 'ivan@example.com' }
                    ]
                };
                resolve(mockData);
            } else if (url.includes('/users/1')) {
                const mockUser = { id: 1, name: 'Анна', email: 'anna@example.com', age: 28 };
                resolve(mockUser);
            } else {
                reject(new Error('API не найден'));
            }
        }, 2000);
    });
}

// Цепочка вызовов Promise
fetchData('https://api.example.com/users')
    .then(data => {
        console.log('Получен список пользователей:', data.users);
        const firstUserId = data.users[0].id;
        return fetchData(`https://api.example.com/users/${firstUserId}`);
    })
    .then(user => {
        console.log('Информация о первом пользователе:', user);
        console.log('✅ Цепочка выполнена успешно!');
    })
    .catch(error => {
        console.error('❌ Ошибка:', error.message);
    });
// Функция задержки (уже дана в условии)
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Функция fetchData с задержкой (аналогична заданию 2)
async function fetchData(url) {
    console.log(`Запрос к ${url}...`);
    await delay(2000); // задержка 2 секунды

    // Имитация ответа API
    if (url === 'https://api.example.com/users') {
        return {
            users: [
                { id: 1, name: 'Анна', email: 'anna@example.com' },
                { id: 2, name: 'Иван', email: 'ivan@example.com' }
            ]
        };
    } else if (url.includes('/users/1')) {
        return { id: 1, name: 'Анна', email: 'anna@example.com', age: 28 };
    } else {
        throw new Error('API не найден');
    }
}

// Главная асинхронная функция
async function loadUserInfo() {
    try {
        const usersData = await fetchData('https://api.example.com/users');
        console.log('Получен список пользователей:', usersData.users);

        const firstUserId = usersData.users[0].id;
        const userInfo = await fetchData(`https://api.example.com/users/${firstUserId}`);

        console.log('Информация о первом пользователе:', userInfo);
        console.log('✅ Асинхронная операция завершена!');
    } catch (error) {
        console.error('❌ Ошибка:', error.message);
    }
}

// Запуск
loadUserInfo();
