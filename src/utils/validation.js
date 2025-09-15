// Регулярные выражения для валидации
export const patterns = {
  email: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
  phone: /^\+7\s\(\d{3}\)\s\d{3}-\d{2}-\d{2}$/,
  password: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{8,}$/,
  name: /^[a-zA-Zа-яёА-ЯЁ\s-]+$/,
  url: /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/
};

// Правила валидации
export const validationRules = {
  register: {
    firstName: {
      required: 'Имя обязательно для заполнения',
      minLength: 'Имя должно содержать минимум 2 символа',
      pattern: patterns.name,
      patternMessage: 'Имя может содержать только буквы, пробелы и дефисы'
    },
    lastName: {
      required: 'Фамилия обязательна для заполнения',
      minLength: 'Фамилия должна содержать минимум 2 символа',
      pattern: patterns.name,
      patternMessage: 'Фамилия может содержать только буквы, пробелы и дефисы'
    },
    email: {
      required: 'Email обязателен для заполнения',
      pattern: patterns.email,
      patternMessage: 'Введите корректный email адрес'
    },
    phone: {
      required: 'Телефон обязателен для заполнения',
      pattern: patterns.phone,
      patternMessage: 'Введите телефон в формате +7 (900) 123-45-67'
    },
    password: {
      required: 'Пароль обязателен для заполнения',
      minLength: 'Пароль должен содержать минимум 8 символов',
      pattern: patterns.password,
      patternMessage: 'Пароль должен содержать минимум 8 символов, включая заглавную букву, строчную букву и цифру'
    },
    confirmPassword: {
      required: 'Подтверждение пароля обязательно',
      custom: (value, values) => {
        if (value !== values.password) {
          return 'Пароли не совпадают';
        }
        return '';
      }
    },
    birthDate: {
      required: 'Дата рождения обязательна',
      custom: (value) => {
        const today = new Date();
        const birth = new Date(value);
        const age = today.getFullYear() - birth.getFullYear();

        if (age < 16) {
          return 'Возраст должен быть не менее 16 лет';
        }
        if (age > 100) {
          return 'Проверьте корректность даты рождения';
        }
        return '';
      }
    },
    gender: {
      required: 'Выберите пол'
    },
    city: {
      required: 'Выберите город'
    },
    agreeTerms: {
      custom: (value) => {
        if (!value) {
          return 'Необходимо согласие с условиями использования';
        }
        return '';
      }
    }
  },

  login: {
    email: {
      required: 'Email обязателен для заполнения',
      pattern: patterns.email,
      patternMessage: 'Введите корректный email адрес'
    },
    password: {
      required: 'Пароль обязателен для заполнения',
      minLength: 'Пароль должен содержать минимум 6 символов'
    }
  },

  feedback: {
    name: {
      required: 'Имя обязательно для заполнения',
      minLength: 'Имя должно содержать минимум 2 символа'
    },
    email: {
      required: 'Email обязателен для заполнения',
      pattern: patterns.email,
      patternMessage: 'Введите корректный email адрес'
    },
    subject: {
      required: 'Тема сообщения обязательна',
      minLength: 'Тема должна содержать минимум 5 символов'
    },
    message: {
      required: 'Сообщение обязательно для заполнения',
      minLength: 'Сообщение должно содержать минимум 10 символов',
      maxLength: 'Сообщение не должно превышать 1000 символов'
    }
  }
};

// Функция для форматирования телефона
export const formatPhoneNumber = (value) => {
  if (!value) return '';

  const phoneNumber = value.replace(/[^\d]/g, '');

  if (phoneNumber.length <= 1) return '+7 ';
  if (phoneNumber.length <= 4) return `+7 (${phoneNumber.slice(1)}`;
  if (phoneNumber.length <= 7) return `+7 (${phoneNumber.slice(1, 4)}) ${phoneNumber.slice(4)}`;
  if (phoneNumber.length <= 9) return `+7 (${phoneNumber.slice(1, 4)}) ${phoneNumber.slice(4, 7)}-${phoneNumber.slice(7)}`;
  return `+7 (${phoneNumber.slice(1, 4)}) ${phoneNumber.slice(4, 7)}-${phoneNumber.slice(7, 9)}-${phoneNumber.slice(9, 11)}`;
};

// Функция для проверки силы пароля
export const getPasswordStrength = (password) => {
  if (!password) return { score: 0, text: '', color: '' };

  let score = 0;
  let feedback = [];

  if (password.length >= 8) score += 1;
  else feedback.push('минимум 8 символов');

  if (/[a-z]/.test(password)) score += 1;
  else feedback.push('строчная буква');

  if (/[A-Z]/.test(password)) score += 1;
  else feedback.push('заглавная буква');

  if (/[0-9]/.test(password)) score += 1;
  else feedback.push('цифра');

  if (/[^a-zA-Z0-9]/.test(password)) score += 1;
  else feedback.push('специальный символ');

  const strength = {
    0: { text: 'Очень слабый', color: '#ff4757' },
    1: { text: 'Слабый', color: '#ff6b7a' },
    2: { text: 'Средний', color: '#ffa726' },
    3: { text: 'Хороший', color: '#66bb6a' },
    4: { text: 'Сильный', color: '#4caf50' },
    5: { text: 'Очень сильный', color: '#2e7d32' }
  };

  return {
    score,
    ...strength[score],
    feedback: feedback.join(', ')
  };
};
