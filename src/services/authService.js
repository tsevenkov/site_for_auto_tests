import axios from 'axios';

// Настройка axios
const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:3001/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Добавляем токен в заголовки запросов
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Имитация базы данных пользователей в localStorage
const USERS_STORAGE_KEY = 'testlab_users';

const getStoredUsers = () => {
  const users = localStorage.getItem(USERS_STORAGE_KEY);
  return users ? JSON.parse(users) : [];
};

const storeUsers = (users) => {
  localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));
};

// Генерация токена
const generateToken = (user) => {
  return btoa(JSON.stringify({ id: user.id, email: user.email, timestamp: Date.now() }));
};

// Валидация токена
const validateToken = (token) => {
  try {
    const decoded = JSON.parse(atob(token));
    const users = getStoredUsers();
    return users.find(user => user.id === decoded.id && user.email === decoded.email);
  } catch {
    return null;
  }
};

export const login = async (email, password) => {
  // Имитация задержки сети
  await new Promise(resolve => setTimeout(resolve, 1000));

  const users = getStoredUsers();
  const user = users.find(u => u.email === email && u.password === password);

  if (!user) {
    throw new Error('Неверный email или пароль');
  }

  if (user.status === 'blocked') {
    throw new Error('Аккаунт заблокирован');
  }

  const token = generateToken(user);
  const { password: _, ...userWithoutPassword } = user;

  return {
    user: userWithoutPassword,
    token
  };
};

export const register = async (userData) => {
  // Имитация задержки сети
  await new Promise(resolve => setTimeout(resolve, 1200));

  const users = getStoredUsers();

  // Проверка существования пользователя
  if (users.some(u => u.email === userData.email)) {
    throw new Error('Пользователь с таким email уже существует');
  }

  // Создание нового пользователя
  const newUser = {
    id: Date.now(),
    ...userData,
    role: 'user',
    status: 'active',
    createdAt: new Date().toISOString(),
    avatar: null
  };

  users.push(newUser);
  storeUsers(users);

  const token = generateToken(newUser);
  const { password: _, ...userWithoutPassword } = newUser;

  return {
    user: userWithoutPassword,
    token
  };
};

export const getCurrentUser = async () => {
  const token = localStorage.getItem('token');
  if (!token) {
    throw new Error('Токен не найден');
  }

  const user = validateToken(token);
  if (!user) {
    throw new Error('Недействительный токен');
  }

  const { password: _, ...userWithoutPassword } = user;
  return userWithoutPassword;
};

export const updateProfile = async (userId, profileData) => {
  await new Promise(resolve => setTimeout(resolve, 800));

  const users = getStoredUsers();
  const userIndex = users.findIndex(u => u.id === userId);

  if (userIndex === -1) {
    throw new Error('Пользователь не найден');
  }

  users[userIndex] = { ...users[userIndex], ...profileData };
  storeUsers(users);

  const { password: _, ...userWithoutPassword } = users[userIndex];
  return userWithoutPassword;
};

export const changePassword = async (userId, currentPassword, newPassword) => {
  await new Promise(resolve => setTimeout(resolve, 800));

  const users = getStoredUsers();
  const user = users.find(u => u.id === userId);

  if (!user) {
    throw new Error('Пользователь не найден');
  }

  if (user.password !== currentPassword) {
    throw new Error('Неверный текущий пароль');
  }

  const userIndex = users.findIndex(u => u.id === userId);
  users[userIndex].password = newPassword;
  storeUsers(users);

  return { message: 'Пароль успешно изменен' };
};

// Инициализация демо-пользователей
const initializeDemoUsers = () => {
  const users = getStoredUsers();
  if (users.length === 0) {
    const demoUsers = [
      {
        id: 1,
        firstName: 'Админ',
        lastName: 'Тестовый',
        email: 'admin@testlab.ru',
        password: '123456',
        phone: '+7 (900) 123-45-67',
        role: 'admin',
        status: 'active',
        createdAt: new Date().toISOString()
      },
      {
        id: 2,
        firstName: 'Пользователь',
        lastName: 'Демо',
        email: 'user@testlab.ru',
        password: '123456',
        phone: '+7 (900) 234-56-78',
        role: 'user',
        status: 'active',
        createdAt: new Date().toISOString()
      }
    ];
    storeUsers(demoUsers);
  }
};

// Инициализация при загрузке модуля
initializeDemoUsers();
