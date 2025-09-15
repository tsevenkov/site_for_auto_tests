import React, { useState } from 'react';
import { useFormValidation } from '../hooks/useFormValidation';
import { validationRules, formatPhoneNumber, getPasswordStrength } from '../utils/validation';
import toast from 'react-hot-toast';
import './Pages.css';

const Forms = () => {
  const [activeTab, setActiveTab] = useState('register');
  const [surveyStep, setSurveyStep] = useState(1);
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [orderTotal, setOrderTotal] = useState(0);

  // Регистрация
  const registerForm = useFormValidation(
    {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      password: '',
      confirmPassword: '',
      birthDate: '',
      gender: '',
      city: '',
      agreeTerms: false
    },
    validationRules.register
  );

  // Логин
  const loginForm = useFormValidation(
    { email: '', password: '', rememberMe: false },
    validationRules.login
  );

  // Обратная связь
  const feedbackForm = useFormValidation(
    { 
      name: '', 
      email: '', 
      phone: '',
      subject: '', 
      message: '', 
      priority: 'medium',
      category: '',
      attachFile: null
    },
    {
      name: { required: 'Имя обязательно' },
      email: { required: 'Email обязателен', pattern: /^[^@]+@[^@]+\.[^@]+$/, patternMessage: 'Неверный формат email' },
      subject: { required: 'Тема обязательна' },
      message: { required: 'Сообщение обязательно', minLength: 'Минимум 10 символов' },
      category: { required: 'Выберите категорию' }
    }
  );

  // Многошаговая анкета
  const surveyForm = useFormValidation(
    {
      // Шаг 1: Личная информация
      fullName: '', 
      age: '', 
      occupation: '',
      education: '',
      location: '',

      // Шаг 2: Опыт работы
      experience: '', 
      skills: '', 
      currentRole: '',
      previousCompany: '',
      achievements: '',

      // Шаг 3: Предпочтения
      workFormat: '', 
      salary: '', 
      workLocation: '',
      startDate: '',
      benefits: [],

      // Шаг 4: Дополнительно
      aboutYourself: '', 
      portfolio: '', 
      references: '',
      languages: [],
      hobbies: ''
    },
    {
      fullName: { required: 'Имя обязательно' },
      age: { required: 'Возраст обязателен' },
      occupation: { required: 'Профессия обязательна' },
      experience: { required: 'Опыт работы обязателен' },
      workFormat: { required: 'Формат работы обязателен' }
    }
  );

  // Форма заказа
  const orderForm = useFormValidation(
    {
      // Личные данные
      customerName: '',
      customerEmail: '',
      customerPhone: '',

      // Доставка
      deliveryType: 'courier',
      deliveryAddress: '',
      deliveryCity: '',
      deliveryDate: '',
      deliveryTime: '',

      // Оплата
      paymentMethod: 'card',
      cardNumber: '',
      cardExpiry: '',
      cardCvc: '',
      promoCode: '',

      // Дополнительно
      orderComment: '',
      newsletter: false
    },
    {
      customerName: { required: 'Имя обязательно' },
      customerEmail: { required: 'Email обязателен', pattern: /^[^@]+@[^@]+\.[^@]+$/ },
      customerPhone: { required: 'Телефон обязателен' },
      deliveryAddress: { required: 'Адрес доставки обязателен' },
      deliveryCity: { required: 'Город доставки обязателен' }
    }
  );

  // Поиск работы
  const jobSearchForm = useFormValidation(
    {
      // Основные критерии
      jobTitle: '',
      jobCategory: '',
      experienceLevel: '',
      salaryFrom: '',
      salaryTo: '',
      currency: 'RUB',

      // Местоположение
      workLocation: '',
      remoteWork: false,
      relocation: false,

      // Тип работы
      employmentType: [],
      schedule: [],

      // Профессиональные данные
      resume: null,
      coverLetter: '',
      keySkills: '',

      // Предпочтения
      companySize: '',
      industry: '',
      benefits: [],

      // Контакты
      contactEmail: '',
      contactPhone: '',
      availableFrom: ''
    },
    {
      jobTitle: { required: 'Должность обязательна' },
      jobCategory: { required: 'Категория обязательна' },
      contactEmail: { required: 'Email обязателен', pattern: /^[^@]+@[^@]+\.[^@]+$/ }
    }
  );

  const cities = [
    'Москва', 'Санкт-Петербург', 'Новосибирск', 'Екатеринбург', 
    'Нижний Новгород', 'Казань', 'Челябинск', 'Омск', 'Самара'
  ];

  const sampleProducts = [
    { id: 1, name: 'Ноутбук Dell XPS 13', price: 85000, quantity: 1 },
    { id: 2, name: 'iPhone 15 Pro', price: 120000, quantity: 1 },
    { id: 3, name: 'AirPods Pro', price: 25000, quantity: 2 }
  ];

  React.useEffect(() => {
    if (activeTab === 'order') {
      setSelectedProducts(sampleProducts);
      const total = sampleProducts.reduce((sum, product) => sum + (product.price * product.quantity), 0);
      setOrderTotal(total);
    }
  }, [activeTab]);

  const handleRegisterSubmit = async (formData) => {
    await new Promise(resolve => setTimeout(resolve, 2000));
    toast.success('Регистрация прошла успешно!');
    registerForm.resetForm();
  };

  const handleLoginSubmit = async (formData) => {
    await new Promise(resolve => setTimeout(resolve, 1500));
    toast.success('Вход выполнен успешно!');
    loginForm.resetForm();
  };

  const handleFeedbackSubmit = async (formData) => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    toast.success('Сообщение отправлено! Мы свяжемся с вами в течение 24 часов.');
    feedbackForm.resetForm();
  };

  const handleSurveySubmit = async (formData) => {
    await new Promise(resolve => setTimeout(resolve, 1500));
    toast.success('Анкета заполнена успешно! Спасибо за участие.');
    surveyForm.resetForm();
    setSurveyStep(1);
  };

  const handleOrderSubmit = async (formData) => {
    await new Promise(resolve => setTimeout(resolve, 2000));
    const orderNumber = Math.floor(Math.random() * 100000);
    const deliveryCost = formData.deliveryType === 'courier' ? 300 : formData.deliveryType === 'post' ? 500 : 0;
    const finalTotal = orderTotal + deliveryCost;
    toast.success(`Заказ #${orderNumber} оформлен! Сумма: ${finalTotal.toLocaleString()} ₽`);
    orderForm.resetForm();
  };

  const handleJobSearchSubmit = async (formData) => {
    await new Promise(resolve => setTimeout(resolve, 1800));
    const jobsFound = Math.floor(Math.random() * 50) + 10;
    toast.success(`Найдено ${jobsFound} подходящих вакансий!`);
    jobSearchForm.resetForm();
  };

  const nextSurveyStep = () => {
    if (surveyStep < 4) setSurveyStep(surveyStep + 1);
  };

  const prevSurveyStep = () => {
    if (surveyStep > 1) setSurveyStep(surveyStep - 1);
  };

  const tabs = [
    { id: 'register', name: 'Регистрация', icon: '📝' },
    { id: 'login', name: 'Вход', icon: '🔐' },
    { id: 'feedback', name: 'Обратная связь', icon: '💬' },
    { id: 'survey', name: 'Многошаговая анкета', icon: '📋' },
    { id: 'order', name: 'Форма заказа', icon: '🛒' },
    { id: 'job', name: 'Поиск работы', icon: '💼' }
  ];

  return (
    <div className="forms-page">
      <div className="page-header">
        <h1>Формы и валидация</h1>
        <p>Коллекция форм с комплексной валидацией для тестирования различных сценариев</p>
      </div>

      <div className="tabs">
        <div className="tabs-list">
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <span className="tab-icon">{tab.icon}</span>
              <span className="tab-name">{tab.name}</span>
            </button>
          ))}
        </div>

        <div className="tab-content">
          {/* Регистрация */}
          {activeTab === 'register' && (
            <div className="form-section">
              <div className="form-header">
                <h2>Форма регистрации</h2>
                <p>15+ полей с различными типами валидации</p>
              </div>

              <form onSubmit={(e) => { e.preventDefault(); registerForm.handleSubmit(handleRegisterSubmit); }} 
                    className="form">
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">
                      Имя <span className="required">*</span>
                    </label>
                    <input
                      type="text"
                      className={`form-input ${registerForm.errors.firstName && registerForm.touched.firstName ? 'error' : ''}`}
                      value={registerForm.values.firstName}
                      onChange={(e) => registerForm.handleChange('firstName', e.target.value)}
                      onBlur={() => registerForm.handleBlur('firstName')}
                      placeholder="Введите имя"
                    />
                    {registerForm.errors.firstName && registerForm.touched.firstName && (
                      <span className="error-message">{registerForm.errors.firstName}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label className="form-label">
                      Фамилия <span className="required">*</span>
                    </label>
                    <input
                      type="text"
                      className={`form-input ${registerForm.errors.lastName && registerForm.touched.lastName ? 'error' : ''}`}
                      value={registerForm.values.lastName}
                      onChange={(e) => registerForm.handleChange('lastName', e.target.value)}
                      onBlur={() => registerForm.handleBlur('lastName')}
                      placeholder="Введите фамилию"
                    />
                    {registerForm.errors.lastName && registerForm.touched.lastName && (
                      <span className="error-message">{registerForm.errors.lastName}</span>
                    )}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">
                    Email <span className="required">*</span>
                  </label>
                  <input
                    type="email"
                    className={`form-input ${registerForm.errors.email && registerForm.touched.email ? 'error' : ''}`}
                    value={registerForm.values.email}
                    onChange={(e) => registerForm.handleChange('email', e.target.value)}
                    onBlur={() => registerForm.handleBlur('email')}
                    placeholder="example@mail.ru"
                  />
                  {registerForm.errors.email && registerForm.touched.email && (
                    <span className="error-message">{registerForm.errors.email}</span>
                  )}
                </div>

                <div className="form-group">
                  <label className="form-label">
                    Телефон <span className="required">*</span>
                  </label>
                  <input
                    type="tel"
                    className={`form-input ${registerForm.errors.phone && registerForm.touched.phone ? 'error' : ''}`}
                    value={registerForm.values.phone}
                    onChange={(e) => registerForm.handleChange('phone', formatPhoneNumber(e.target.value))}
                    onBlur={() => registerForm.handleBlur('phone')}
                    placeholder="+7 (900) 123-45-67"
                  />
                  {registerForm.errors.phone && registerForm.touched.phone && (
                    <span className="error-message">{registerForm.errors.phone}</span>
                  )}
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">
                      Дата рождения <span className="required">*</span>
                    </label>
                    <input
                      type="date"
                      className={`form-input ${registerForm.errors.birthDate && registerForm.touched.birthDate ? 'error' : ''}`}
                      value={registerForm.values.birthDate}
                      onChange={(e) => registerForm.handleChange('birthDate', e.target.value)}
                      onBlur={() => registerForm.handleBlur('birthDate')}
                    />
                    {registerForm.errors.birthDate && registerForm.touched.birthDate && (
                      <span className="error-message">{registerForm.errors.birthDate}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label className="form-label">
                      Город <span className="required">*</span>
                    </label>
                    <select
                      className={`form-input ${registerForm.errors.city && registerForm.touched.city ? 'error' : ''}`}
                      value={registerForm.values.city}
                      onChange={(e) => registerForm.handleChange('city', e.target.value)}
                      onBlur={() => registerForm.handleBlur('city')}
                    >
                      <option value="">Выберите город</option>
                      {cities.map(city => (
                        <option key={city} value={city}>{city}</option>
                      ))}
                    </select>
                    {registerForm.errors.city && registerForm.touched.city && (
                      <span className="error-message">{registerForm.errors.city}</span>
                    )}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">
                    Пол <span className="required">*</span>
                  </label>
                  <div className="radio-group">
                    <label className="radio-label">
                      <input
                        type="radio"
                        name="gender"
                        value="male"
                        checked={registerForm.values.gender === 'male'}
                        onChange={(e) => registerForm.handleChange('gender', e.target.value)}
                      />
                      <span className="radio-custom"></span>
                      Мужской
                    </label>
                    <label className="radio-label">
                      <input
                        type="radio"
                        name="gender"
                        value="female"
                        checked={registerForm.values.gender === 'female'}
                        onChange={(e) => registerForm.handleChange('gender', e.target.value)}
                      />
                      <span className="radio-custom"></span>
                      Женский
                    </label>
                  </div>
                  {registerForm.errors.gender && registerForm.touched.gender && (
                    <span className="error-message">{registerForm.errors.gender}</span>
                  )}
                </div>

                <div className="form-group">
                  <label className="form-label">
                    Пароль <span className="required">*</span>
                  </label>
                  <div className="password-input-wrapper">
                    <input
                      type="password"
                      className={`form-input ${registerForm.errors.password && registerForm.touched.password ? 'error' : ''}`}
                      value={registerForm.values.password}
                      onChange={(e) => registerForm.handleChange('password', e.target.value)}
                      onBlur={() => registerForm.handleBlur('password')}
                      placeholder="Введите пароль"
                    />
                  </div>
                  {registerForm.values.password && (
                    <div className="password-strength">
                      <div className="password-strength-bar">
                        <div 
                          className="password-strength-fill"
                          style={{ 
                            width: `${(getPasswordStrength(registerForm.values.password).score / 5) * 100}%`,
                            backgroundColor: getPasswordStrength(registerForm.values.password).color 
                          }}
                        />
                      </div>
                      <span className="password-strength-text">
                        {getPasswordStrength(registerForm.values.password).text}
                      </span>
                    </div>
                  )}
                  {registerForm.errors.password && registerForm.touched.password && (
                    <span className="error-message">{registerForm.errors.password}</span>
                  )}
                </div>

                <div className="form-group">
                  <label className="form-label">
                    Подтверждение пароля <span className="required">*</span>
                  </label>
                  <input
                    type="password"
                    className={`form-input ${registerForm.errors.confirmPassword && registerForm.touched.confirmPassword ? 'error' : ''}`}
                    value={registerForm.values.confirmPassword}
                    onChange={(e) => registerForm.handleChange('confirmPassword', e.target.value)}
                    onBlur={() => registerForm.handleBlur('confirmPassword')}
                    placeholder="Повторите пароль"
                  />
                  {registerForm.errors.confirmPassword && registerForm.touched.confirmPassword && (
                    <span className="error-message">{registerForm.errors.confirmPassword}</span>
                  )}
                </div>

                <div className="form-group">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={registerForm.values.agreeTerms}
                      onChange={(e) => registerForm.handleChange('agreeTerms', e.target.checked)}
                    />
                    <span className="checkmark"></span>
                    Я согласен с условиями использования <span className="required">*</span>
                  </label>
                  {registerForm.errors.agreeTerms && registerForm.touched.agreeTerms && (
                    <span className="error-message">{registerForm.errors.agreeTerms}</span>
                  )}
                </div>

                <button 
                  type="submit" 
                  className={`btn btn-primary btn-full ${registerForm.isSubmitting ? 'loading' : ''}`}
                  disabled={registerForm.isSubmitting}
                >
                  {registerForm.isSubmitting ? 'Регистрируем...' : 'Зарегистрироваться'}
                </button>
              </form>
            </div>
          )}

          {/* Логин */}
          {activeTab === 'login' && (
            <div className="form-section">
              <div className="form-header">
                <h2>Форма входа</h2>
                <p>Простая форма авторизации с валидацией</p>
              </div>

              <form onSubmit={(e) => { e.preventDefault(); loginForm.handleSubmit(handleLoginSubmit); }} 
                    className="form login-form">
                <div className="form-group">
                  <label className="form-label">Email <span className="required">*</span></label>
                  <input
                    type="email"
                    className={`form-input ${loginForm.errors.email && loginForm.touched.email ? 'error' : ''}`}
                    value={loginForm.values.email}
                    onChange={(e) => loginForm.handleChange('email', e.target.value)}
                    onBlur={() => loginForm.handleBlur('email')}
                    placeholder="Введите email"
                  />
                  {loginForm.errors.email && loginForm.touched.email && (
                    <span className="error-message">{loginForm.errors.email}</span>
                  )}
                </div>

                <div className="form-group">
                  <label className="form-label">Пароль <span className="required">*</span></label>
                  <input
                    type="password"
                    className={`form-input ${loginForm.errors.password && loginForm.touched.password ? 'error' : ''}`}
                    value={loginForm.values.password}
                    onChange={(e) => loginForm.handleChange('password', e.target.value)}
                    onBlur={() => loginForm.handleBlur('password')}
                    placeholder="Введите пароль"
                  />
                  {loginForm.errors.password && loginForm.touched.password && (
                    <span className="error-message">{loginForm.errors.password}</span>
                  )}
                </div>

                <div className="form-group">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={loginForm.values.rememberMe}
                      onChange={(e) => loginForm.handleChange('rememberMe', e.target.checked)}
                    />
                    <span className="checkmark"></span>
                    Запомнить меня
                  </label>
                </div>

                <button 
                  type="submit" 
                  className={`btn btn-primary btn-full ${loginForm.isSubmitting ? 'loading' : ''}`}
                  disabled={loginForm.isSubmitting}
                >
                  {loginForm.isSubmitting ? 'Входим...' : 'Войти'}
                </button>
              </form>
            </div>
          )}

          {/* Обратная связь */}
          {activeTab === 'feedback' && (
            <div className="form-section">
              <div className="form-header">
                <h2>💬 Форма обратной связи</h2>
                <p>Свяжитесь с нами - мы ответим в течение 24 часов</p>
              </div>

              <form onSubmit={(e) => { e.preventDefault(); feedbackForm.handleSubmit(handleFeedbackSubmit); }} 
                    className="form">
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">
                      Имя <span className="required">*</span>
                    </label>
                    <input
                      type="text"
                      className={`form-input ${feedbackForm.errors.name && feedbackForm.touched.name ? 'error' : ''}`}
                      value={feedbackForm.values.name}
                      onChange={(e) => feedbackForm.handleChange('name', e.target.value)}
                      onBlur={() => feedbackForm.handleBlur('name')}
                      placeholder="Ваше имя"
                    />
                    {feedbackForm.errors.name && feedbackForm.touched.name && (
                      <span className="error-message">{feedbackForm.errors.name}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label className="form-label">
                      Email <span className="required">*</span>
                    </label>
                    <input
                      type="email"
                      className={`form-input ${feedbackForm.errors.email && feedbackForm.touched.email ? 'error' : ''}`}
                      value={feedbackForm.values.email}
                      onChange={(e) => feedbackForm.handleChange('email', e.target.value)}
                      onBlur={() => feedbackForm.handleBlur('email')}
                      placeholder="your@email.com"
                    />
                    {feedbackForm.errors.email && feedbackForm.touched.email && (
                      <span className="error-message">{feedbackForm.errors.email}</span>
                    )}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Телефон</label>
                  <input
                    type="tel"
                    className="form-input"
                    value={feedbackForm.values.phone}
                    onChange={(e) => feedbackForm.handleChange('phone', formatPhoneNumber(e.target.value))}
                    placeholder="+7 (900) 123-45-67"
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">
                      Категория <span className="required">*</span>
                    </label>
                    <select
                      className={`form-input ${feedbackForm.errors.category && feedbackForm.touched.category ? 'error' : ''}`}
                      value={feedbackForm.values.category}
                      onChange={(e) => feedbackForm.handleChange('category', e.target.value)}
                      onBlur={() => feedbackForm.handleBlur('category')}
                    >
                      <option value="">Выберите категорию</option>
                      <option value="general">Общие вопросы</option>
                      <option value="technical">Техническая поддержка</option>
                      <option value="billing">Биллинг и оплата</option>
                      <option value="feature">Предложение функции</option>
                      <option value="bug">Сообщить об ошибке</option>
                      <option value="partnership">Партнерство</option>
                    </select>
                    {feedbackForm.errors.category && feedbackForm.touched.category && (
                      <span className="error-message">{feedbackForm.errors.category}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label className="form-label">Приоритет</label>
                    <select
                      className="form-input"
                      value={feedbackForm.values.priority}
                      onChange={(e) => feedbackForm.handleChange('priority', e.target.value)}
                    >
                      <option value="low">🟢 Низкий</option>
                      <option value="medium">🟡 Средний</option>
                      <option value="high">🟠 Высокий</option>
                      <option value="urgent">🔴 Срочный</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">
                    Тема сообщения <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    className={`form-input ${feedbackForm.errors.subject && feedbackForm.touched.subject ? 'error' : ''}`}
                    value={feedbackForm.values.subject}
                    onChange={(e) => feedbackForm.handleChange('subject', e.target.value)}
                    onBlur={() => feedbackForm.handleBlur('subject')}
                    placeholder="Кратко опишите вопрос"
                  />
                  {feedbackForm.errors.subject && feedbackForm.touched.subject && (
                    <span className="error-message">{feedbackForm.errors.subject}</span>
                  )}
                </div>

                <div className="form-group">
                  <label className="form-label">
                    Сообщение <span className="required">*</span>
                  </label>
                  <textarea
                    className={`form-textarea ${feedbackForm.errors.message && feedbackForm.touched.message ? 'error' : ''}`}
                    value={feedbackForm.values.message}
                    onChange={(e) => feedbackForm.handleChange('message', e.target.value)}
                    onBlur={() => feedbackForm.handleBlur('message')}
                    placeholder="Подробно опишите ваш вопрос или проблему..."
                    rows={6}
                  />
                  {feedbackForm.errors.message && feedbackForm.touched.message && (
                    <span className="error-message">{feedbackForm.errors.message}</span>
                  )}
                  <div className="character-count">
                    {feedbackForm.values.message.length}/1000 символов
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Прикрепить файл</label>
                  <input
                    type="file"
                    className="form-input"
                    onChange={(e) => feedbackForm.handleChange('attachFile', e.target.files[0])}
                    accept=".jpg,.jpeg,.png,.pdf,.doc,.docx"
                  />
                  <small className="form-hint">
                    Допустимые форматы: JPG, PNG, PDF, DOC, DOCX. Максимальный размер: 5 МБ
                  </small>
                </div>

                <button 
                  type="submit" 
                  className={`btn btn-primary btn-full ${feedbackForm.isSubmitting ? 'loading' : ''}`}
                  disabled={feedbackForm.isSubmitting}
                >
                  {feedbackForm.isSubmitting ? 'Отправляем...' : '📤 Отправить сообщение'}
                </button>

                <div className="feedback-info">
                  <h4>📞 Другие способы связи:</h4>
                  <ul>
                    <li>📧 Email: support@testlab.ru</li>
                    <li>📱 Телефон: +7 (495) 123-45-67</li>
                    <li>💬 Telegram: @testlab_support</li>
                    <li>🕐 Режим работы: Пн-Пт 9:00-18:00 (МСК)</li>
                  </ul>
                </div>
              </form>
            </div>
          )}

          {/* Многошаговая анкета */}
          {activeTab === 'survey' && (
            <div className="form-section">
              <div className="form-header">
                <h2>📋 Многошаговая анкета кандидата</h2>
                <p>Пройдите анкетирование для участия в нашей программе стажировок</p>
              </div>

              <div className="progress-bar">
                <div 
                  className="progress-fill" 
                  style={{ width: `${(surveyStep / 4) * 100}%` }}
                />
              </div>

              <div className="step-indicator">
                <span>Шаг {surveyStep} из 4</span>
              </div>

              <form onSubmit={(e) => { 
                e.preventDefault(); 
                if (surveyStep < 4) {
                  nextSurveyStep();
                } else {
                  surveyForm.handleSubmit(handleSurveySubmit);
                }
              }} className="form">

                {/* Шаг 1: Личная информация */}
                {surveyStep === 1 && (
                  <div className="form-step">
                    <h3>👤 Личная информация</h3>

                    <div className="form-group">
                      <label className="form-label">
                        ФИО <span className="required">*</span>
                      </label>
                      <input
                        type="text"
                        className={`form-input ${surveyForm.errors.fullName && surveyForm.touched.fullName ? 'error' : ''}`}
                        value={surveyForm.values.fullName}
                        onChange={(e) => surveyForm.handleChange('fullName', e.target.value)}
                        onBlur={() => surveyForm.handleBlur('fullName')}
                        placeholder="Иванов Иван Иванович"
                      />
                      {surveyForm.errors.fullName && surveyForm.touched.fullName && (
                        <span className="error-message">{surveyForm.errors.fullName}</span>
                      )}
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label className="form-label">
                          Возраст <span className="required">*</span>
                        </label>
                        <input
                          type="number"
                          className={`form-input ${surveyForm.errors.age && surveyForm.touched.age ? 'error' : ''}`}
                          value={surveyForm.values.age}
                          onChange={(e) => surveyForm.handleChange('age', e.target.value)}
                          onBlur={() => surveyForm.handleBlur('age')}
                          min="18"
                          max="65"
                          placeholder="25"
                        />
                        {surveyForm.errors.age && surveyForm.touched.age && (
                          <span className="error-message">{surveyForm.errors.age}</span>
                        )}
                      </div>

                      <div className="form-group">
                        <label className="form-label">
                          Текущая профессия <span className="required">*</span>
                        </label>
                        <input
                          type="text"
                          className={`form-input ${surveyForm.errors.occupation && surveyForm.touched.occupation ? 'error' : ''}`}
                          value={surveyForm.values.occupation}
                          onChange={(e) => surveyForm.handleChange('occupation', e.target.value)}
                          onBlur={() => surveyForm.handleBlur('occupation')}
                          placeholder="Frontend разработчик"
                        />
                        {surveyForm.errors.occupation && surveyForm.touched.occupation && (
                          <span className="error-message">{surveyForm.errors.occupation}</span>
                        )}
                      </div>
                    </div>

                    <div className="form-group">
                      <label className="form-label">Образование</label>
                      <select
                        className="form-input"
                        value={surveyForm.values.education}
                        onChange={(e) => surveyForm.handleChange('education', e.target.value)}
                      >
                        <option value="">Выберите уровень образования</option>
                        <option value="secondary">Среднее</option>
                        <option value="vocational">Среднее профессиональное</option>
                        <option value="bachelor">Высшее (бакалавриат)</option>
                        <option value="master">Высшее (магистратура)</option>
                        <option value="phd">Кандидат наук</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label className="form-label">Местоположение</label>
                      <select
                        className="form-input"
                        value={surveyForm.values.location}
                        onChange={(e) => surveyForm.handleChange('location', e.target.value)}
                      >
                        <option value="">Выберите город</option>
                        {cities.map(city => (
                          <option key={city} value={city}>{city}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                )}

                {/* Шаг 2: Опыт работы */}
                {surveyStep === 2 && (
                  <div className="form-step">
                    <h3>💼 Опыт работы</h3>

                    <div className="form-group">
                      <label className="form-label">
                        Общий опыт работы <span className="required">*</span>
                      </label>
                      <select
                        className={`form-input ${surveyForm.errors.experience && surveyForm.touched.experience ? 'error' : ''}`}
                        value={surveyForm.values.experience}
                        onChange={(e) => surveyForm.handleChange('experience', e.target.value)}
                        onBlur={() => surveyForm.handleBlur('experience')}
                      >
                        <option value="">Выберите опыт</option>
                        <option value="no-experience">Без опыта</option>
                        <option value="1-year">До 1 года</option>
                        <option value="1-3-years">1-3 года</option>
                        <option value="3-6-years">3-6 лет</option>
                        <option value="6-plus-years">Более 6 лет</option>
                      </select>
                      {surveyForm.errors.experience && surveyForm.touched.experience && (
                        <span className="error-message">{surveyForm.errors.experience}</span>
                      )}
                    </div>

                    <div className="form-group">
                      <label className="form-label">Ключевые навыки</label>
                      <textarea
                        className="form-textarea"
                        value={surveyForm.values.skills}
                        onChange={(e) => surveyForm.handleChange('skills', e.target.value)}
                        placeholder="React, JavaScript, TypeScript, Node.js, Python..."
                        rows={3}
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">Текущая должность</label>
                      <input
                        type="text"
                        className="form-input"
                        value={surveyForm.values.currentRole}
                        onChange={(e) => surveyForm.handleChange('currentRole', e.target.value)}
                        placeholder="Senior Frontend Developer"
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">Предыдущая компания</label>
                      <input
                        type="text"
                        className="form-input"
                        value={surveyForm.values.previousCompany}
                        onChange={(e) => surveyForm.handleChange('previousCompany', e.target.value)}
                        placeholder="Yandex"
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">Основные достижения</label>
                      <textarea
                        className="form-textarea"
                        value={surveyForm.values.achievements}
                        onChange={(e) => surveyForm.handleChange('achievements', e.target.value)}
                        placeholder="Опишите ваши главные профессиональные достижения..."
                        rows={4}
                      />
                    </div>
                  </div>
                )}

                {/* Шаг 3: Предпочтения */}
                {surveyStep === 3 && (
                  <div className="form-step">
                    <h3>⚙️ Предпочтения по работе</h3>

                    <div className="form-row">
                      <div className="form-group">
                        <label className="form-label">
                          Формат работы <span className="required">*</span>
                        </label>
                        <select
                          className={`form-input ${surveyForm.errors.workFormat && surveyForm.touched.workFormat ? 'error' : ''}`}
                          value={surveyForm.values.workFormat}
                          onChange={(e) => surveyForm.handleChange('workFormat', e.target.value)}
                          onBlur={() => surveyForm.handleBlur('workFormat')}
                        >
                          <option value="">Выберите формат</option>
                          <option value="office">🏢 Офис</option>
                          <option value="remote">🏠 Удаленно</option>
                          <option value="hybrid">🔄 Гибридный</option>
                        </select>
                        {surveyForm.errors.workFormat && surveyForm.touched.workFormat && (
                          <span className="error-message">{surveyForm.errors.workFormat}</span>
                        )}
                      </div>

                      <div className="form-group">
                        <label className="form-label">Желаемая зарплата (₽)</label>
                        <input
                          type="number"
                          className="form-input"
                          value={surveyForm.values.salary}
                          onChange={(e) => surveyForm.handleChange('salary', e.target.value)}
                          placeholder="150000"
                          min="0"
                          step="5000"
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label className="form-label">Предпочитаемое местоположение</label>
                      <select
                        className="form-input"
                        value={surveyForm.values.workLocation}
                        onChange={(e) => surveyForm.handleChange('workLocation', e.target.value)}
                      >
                        <option value="">Выберите город для работы</option>
                        {cities.map(city => (
                          <option key={city} value={city}>{city}</option>
                        ))}
                      </select>
                    </div>

                    <div className="form-group">
                      <label className="form-label">Желаемая дата начала работы</label>
                      <input
                        type="date"
                        className="form-input"
                        value={surveyForm.values.startDate}
                        onChange={(e) => surveyForm.handleChange('startDate', e.target.value)}
                        min={new Date().toISOString().split('T')[0]}
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">Важные льготы и бенефиты</label>
                      <div className="checkbox-group">
                        {['ДМС', 'Спортзал', 'Обучение', 'Гибкий график', 'Отпуск 28+ дней', 'Корпоративные мероприятия'].map(benefit => (
                          <label key={benefit} className="checkbox-label">
                            <input
                              type="checkbox"
                              checked={surveyForm.values.benefits.includes(benefit)}
                              onChange={(e) => {
                                const currentBenefits = surveyForm.values.benefits || [];
                                if (e.target.checked) {
                                  surveyForm.handleChange('benefits', [...currentBenefits, benefit]);
                                } else {
                                  surveyForm.handleChange('benefits', currentBenefits.filter(b => b !== benefit));
                                }
                              }}
                            />
                            <span className="checkmark"></span>
                            {benefit}
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Шаг 4: Дополнительная информация */}
                {surveyStep === 4 && (
                  <div className="form-step">
                    <h3>📄 Дополнительная информация</h3>

                    <div className="form-group">
                      <label className="form-label">Расскажите о себе</label>
                      <textarea
                        className="form-textarea"
                        value={surveyForm.values.aboutYourself}
                        onChange={(e) => surveyForm.handleChange('aboutYourself', e.target.value)}
                        placeholder="Опишите себя, ваши интересы, мотивацию..."
                        rows={5}
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">Ссылка на портфолио</label>
                      <input
                        type="url"
                        className="form-input"
                        value={surveyForm.values.portfolio}
                        onChange={(e) => surveyForm.handleChange('portfolio', e.target.value)}
                        placeholder="https://github.com/username"
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">Рекомендации</label>
                      <textarea
                        className="form-textarea"
                        value={surveyForm.values.references}
                        onChange={(e) => surveyForm.handleChange('references', e.target.value)}
                        placeholder="Контактные данные людей, которые могут дать рекомендацию..."
                        rows={3}
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">Иностранные языки</label>
                      <div className="checkbox-group">
                        {['Английский', 'Немецкий', 'Французский', 'Испанский', 'Китайский', 'Японский'].map(language => (
                          <label key={language} className="checkbox-label">
                            <input
                              type="checkbox"
                              checked={surveyForm.values.languages.includes(language)}
                              onChange={(e) => {
                                const currentLanguages = surveyForm.values.languages || [];
                                if (e.target.checked) {
                                  surveyForm.handleChange('languages', [...currentLanguages, language]);
                                } else {
                                  surveyForm.handleChange('languages', currentLanguages.filter(l => l !== language));
                                }
                              }}
                            />
                            <span className="checkmark"></span>
                            {language}
                          </label>
                        ))}
                      </div>
                    </div>

                    <div className="form-group">
                      <label className="form-label">Хобби и интересы</label>
                      <input
                        type="text"
                        className="form-input"
                        value={surveyForm.values.hobbies}
                        onChange={(e) => surveyForm.handleChange('hobbies', e.target.value)}
                        placeholder="Программирование, спорт, чтение, путешествия..."
                      />
                    </div>
                  </div>
                )}

                <div className="form-actions">
                  {surveyStep > 1 && (
                    <button 
                      type="button"
                      className="btn btn-outline"
                      onClick={prevSurveyStep}
                      disabled={surveyForm.isSubmitting}
                    >
                      ← Назад
                    </button>
                  )}

                  <button 
                    type="submit" 
                    className={`btn btn-primary ${surveyForm.isSubmitting ? 'loading' : ''}`}
                    disabled={surveyForm.isSubmitting}
                  >
                    {surveyForm.isSubmitting ? 'Отправляем...' : 
                     surveyStep < 4 ? 'Далее →' : '✅ Отправить анкету'}
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Форма заказа */}
          {activeTab === 'order' && (
            <div className="form-section">
              <div className="form-header">
                <h2>🛒 Оформление заказа</h2>
                <p>Заполните данные для оформления заказа на сумму {orderTotal.toLocaleString()} ₽</p>
              </div>

              <div className="order-summary">
                <h3>📦 Ваш заказ:</h3>
                <div className="order-items">
                  {selectedProducts.map(product => (
                    <div key={product.id} className="order-item">
                      <span className="item-name">{product.name}</span>
                      <span className="item-quantity">×{product.quantity}</span>
                      <span className="item-price">{(product.price * product.quantity).toLocaleString()} ₽</span>
                    </div>
                  ))}
                </div>
                <div className="order-total">
                  <strong>Итого: {orderTotal.toLocaleString()} ₽</strong>
                </div>
              </div>

              <form onSubmit={(e) => { e.preventDefault(); orderForm.handleSubmit(handleOrderSubmit); }} 
                    className="form">

                <h3>👤 Контактные данные</h3>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">
                      Имя <span className="required">*</span>
                    </label>
                    <input
                      type="text"
                      className={`form-input ${orderForm.errors.customerName && orderForm.touched.customerName ? 'error' : ''}`}
                      value={orderForm.values.customerName}
                      onChange={(e) => orderForm.handleChange('customerName', e.target.value)}
                      onBlur={() => orderForm.handleBlur('customerName')}
                      placeholder="Иван Иванов"
                    />
                    {orderForm.errors.customerName && orderForm.touched.customerName && (
                      <span className="error-message">{orderForm.errors.customerName}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label className="form-label">
                      Email <span className="required">*</span>
                    </label>
                    <input
                      type="email"
                      className={`form-input ${orderForm.errors.customerEmail && orderForm.touched.customerEmail ? 'error' : ''}`}
                      value={orderForm.values.customerEmail}
                      onChange={(e) => orderForm.handleChange('customerEmail', e.target.value)}
                      onBlur={() => orderForm.handleBlur('customerEmail')}
                      placeholder="ivan@example.com"
                    />
                    {orderForm.errors.customerEmail && orderForm.touched.customerEmail && (
                      <span className="error-message">{orderForm.errors.customerEmail}</span>
                    )}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">
                    Телефон <span className="required">*</span>
                  </label>
                  <input
                    type="tel"
                    className={`form-input ${orderForm.errors.customerPhone && orderForm.touched.customerPhone ? 'error' : ''}`}
                    value={orderForm.values.customerPhone}
                    onChange={(e) => orderForm.handleChange('customerPhone', formatPhoneNumber(e.target.value))}
                    onBlur={() => orderForm.handleBlur('customerPhone')}
                    placeholder="+7 (900) 123-45-67"
                  />
                  {orderForm.errors.customerPhone && orderForm.touched.customerPhone && (
                    <span className="error-message">{orderForm.errors.customerPhone}</span>
                  )}
                </div>

                <h3>🚚 Доставка</h3>
                <div className="form-group">
                  <label className="form-label">Способ доставки</label>
                  <div className="radio-group">
                    <label className="radio-label">
                      <input
                        type="radio"
                        name="deliveryType"
                        value="courier"
                        checked={orderForm.values.deliveryType === 'courier'}
                        onChange={(e) => orderForm.handleChange('deliveryType', e.target.value)}
                      />
                      <span className="radio-custom"></span>
                      🚴 Курьером (300 ₽)
                    </label>
                    <label className="radio-label">
                      <input
                        type="radio"
                        name="deliveryType"
                        value="pickup"
                        checked={orderForm.values.deliveryType === 'pickup'}
                        onChange={(e) => orderForm.handleChange('deliveryType', e.target.value)}
                      />
                      <span className="radio-custom"></span>
                      🏪 Самовывоз (бесплатно)
                    </label>
                    <label className="radio-label">
                      <input
                        type="radio"
                        name="deliveryType"
                        value="post"
                        checked={orderForm.values.deliveryType === 'post'}
                        onChange={(e) => orderForm.handleChange('deliveryType', e.target.value)}
                      />
                      <span className="radio-custom"></span>
                      📮 Почтой России (500 ₽)
                    </label>
                  </div>
                </div>

                {orderForm.values.deliveryType !== 'pickup' && (
                  <>
                    <div className="form-group">
                      <label className="form-label">
                        Город доставки <span className="required">*</span>
                      </label>
                      <select
                        className={`form-input ${orderForm.errors.deliveryCity && orderForm.touched.deliveryCity ? 'error' : ''}`}
                        value={orderForm.values.deliveryCity}
                        onChange={(e) => orderForm.handleChange('deliveryCity', e.target.value)}
                        onBlur={() => orderForm.handleBlur('deliveryCity')}
                      >
                        <option value="">Выберите город</option>
                        {cities.map(city => (
                          <option key={city} value={city}>{city}</option>
                        ))}
                      </select>
                      {orderForm.errors.deliveryCity && orderForm.touched.deliveryCity && (
                        <span className="error-message">{orderForm.errors.deliveryCity}</span>
                      )}
                    </div>

                    <div className="form-group">
                      <label className="form-label">
                        Адрес доставки <span className="required">*</span>
                      </label>
                      <textarea
                        className={`form-textarea ${orderForm.errors.deliveryAddress && orderForm.touched.deliveryAddress ? 'error' : ''}`}
                        value={orderForm.values.deliveryAddress}
                        onChange={(e) => orderForm.handleChange('deliveryAddress', e.target.value)}
                        onBlur={() => orderForm.handleBlur('deliveryAddress')}
                        placeholder="Улица, дом, квартира..."
                        rows={2}
                      />
                      {orderForm.errors.deliveryAddress && orderForm.touched.deliveryAddress && (
                        <span className="error-message">{orderForm.errors.deliveryAddress}</span>
                      )}
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label className="form-label">Желаемая дата доставки</label>
                        <input
                          type="date"
                          className="form-input"
                          value={orderForm.values.deliveryDate}
                          onChange={(e) => orderForm.handleChange('deliveryDate', e.target.value)}
                          min={new Date().toISOString().split('T')[0]}
                        />
                      </div>

                      <div className="form-group">
                        <label className="form-label">Время доставки</label>
                        <select
                          className="form-input"
                          value={orderForm.values.deliveryTime}
                          onChange={(e) => orderForm.handleChange('deliveryTime', e.target.value)}
                        >
                          <option value="">Любое время</option>
                          <option value="9-12">09:00 - 12:00</option>
                          <option value="12-15">12:00 - 15:00</option>
                          <option value="15-18">15:00 - 18:00</option>
                          <option value="18-21">18:00 - 21:00</option>
                        </select>
                      </div>
                    </div>
                  </>
                )}

                <h3>💳 Оплата</h3>
                <div className="form-group">
                  <label className="form-label">Способ оплаты</label>
                  <div className="radio-group">
                    <label className="radio-label">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="card"
                        checked={orderForm.values.paymentMethod === 'card'}
                        onChange={(e) => orderForm.handleChange('paymentMethod', e.target.value)}
                      />
                      <span className="radio-custom"></span>
                      💳 Банковской картой
                    </label>
                    <label className="radio-label">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="cash"
                        checked={orderForm.values.paymentMethod === 'cash'}
                        onChange={(e) => orderForm.handleChange('paymentMethod', e.target.value)}
                      />
                      <span className="radio-custom"></span>
                      💰 Наличными при получении
                    </label>
                    <label className="radio-label">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="online"
                        checked={orderForm.values.paymentMethod === 'online'}
                        onChange={(e) => orderForm.handleChange('paymentMethod', e.target.value)}
                      />
                      <span className="radio-custom"></span>
                      🌐 Онлайн-банкинг
                    </label>
                  </div>
                </div>

                {orderForm.values.paymentMethod === 'card' && (
                  <>
                    <div className="form-group">
                      <label className="form-label">Номер карты</label>
                      <input
                        type="text"
                        className="form-input"
                        value={orderForm.values.cardNumber}
                        onChange={(e) => {
                          const value = e.target.value.replace(/\D/g, '').replace(/(\d{4})(?=\d)/g, '$1 ');
                          orderForm.handleChange('cardNumber', value);
                        }}
                        placeholder="1234 5678 9012 3456"
                        maxLength="19"
                      />
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label className="form-label">Срок действия</label>
                        <input
                          type="text"
                          className="form-input"
                          value={orderForm.values.cardExpiry}
                          onChange={(e) => {
                            const value = e.target.value.replace(/\D/g, '').replace(/(\d{2})(\d)/, '$1/$2');
                            orderForm.handleChange('cardExpiry', value);
                          }}
                          placeholder="12/25"
                          maxLength="5"
                        />
                      </div>

                      <div className="form-group">
                        <label className="form-label">CVC</label>
                        <input
                          type="text"
                          className="form-input"
                          value={orderForm.values.cardCvc}
                          onChange={(e) => {
                            const value = e.target.value.replace(/\D/g, '');
                            orderForm.handleChange('cardCvc', value);
                          }}
                          placeholder="123"
                          maxLength="3"
                        />
                      </div>
                    </div>
                  </>
                )}

                <div className="form-group">
                  <label className="form-label">Промокод</label>
                  <div className="promo-input">
                    <input
                      type="text"
                      className="form-input"
                      value={orderForm.values.promoCode}
                      onChange={(e) => orderForm.handleChange('promoCode', e.target.value.toUpperCase())}
                      placeholder="Введите промокод"
                    />
                    <button type="button" className="btn btn-outline btn-sm">
                      Применить
                    </button>
                  </div>
                </div>

                <h3>📝 Дополнительно</h3>
                <div className="form-group">
                  <label className="form-label">Комментарий к заказу</label>
                  <textarea
                    className="form-textarea"
                    value={orderForm.values.orderComment}
                    onChange={(e) => orderForm.handleChange('orderComment', e.target.value)}
                    placeholder="Особые пожелания, этаж, домофон..."
                    rows={3}
                  />
                </div>

                <div className="form-group">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={orderForm.values.newsletter}
                      onChange={(e) => orderForm.handleChange('newsletter', e.target.checked)}
                    />
                    <span className="checkmark"></span>
                    Подписаться на рассылку со скидками и акциями
                  </label>
                </div>

                <div className="order-final-total">
                  <div className="total-line">
                    <span>Товары:</span>
                    <span>{orderTotal.toLocaleString()} ₽</span>
                  </div>
                  <div className="total-line">
                    <span>Доставка:</span>
                    <span>
                      {orderForm.values.deliveryType === 'courier' ? '300 ₽' :
                       orderForm.values.deliveryType === 'post' ? '500 ₽' : 'Бесплатно'}
                    </span>
                  </div>
                  <div className="total-line final">
                    <span><strong>К оплате:</strong></span>
                    <span><strong>
                      {(orderTotal + 
                        (orderForm.values.deliveryType === 'courier' ? 300 :
                         orderForm.values.deliveryType === 'post' ? 500 : 0)
                      ).toLocaleString()} ₽
                    </strong></span>
                  </div>
                </div>

                <button 
                  type="submit" 
                  className={`btn btn-primary btn-full btn-lg ${orderForm.isSubmitting ? 'loading' : ''}`}
                  disabled={orderForm.isSubmitting}
                >
                  {orderForm.isSubmitting ? 'Оформляем заказ...' : '🛒 Оформить заказ'}
                </button>
              </form>
            </div>
          )}

          {/* Поиск работы */}
          {activeTab === 'job' && (
            <div className="form-section">
              <div className="form-header">
                <h2>💼 Поиск работы</h2>
                <p>Найдите работу своей мечты - заполните критерии поиска</p>
              </div>

              <form onSubmit={(e) => { e.preventDefault(); jobSearchForm.handleSubmit(handleJobSearchSubmit); }} 
                    className="form">

                <h3>🎯 Основные критерии</h3>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">
                      Должность <span className="required">*</span>
                    </label>
                    <input
                      type="text"
                      className={`form-input ${jobSearchForm.errors.jobTitle && jobSearchForm.touched.jobTitle ? 'error' : ''}`}
                      value={jobSearchForm.values.jobTitle}
                      onChange={(e) => jobSearchForm.handleChange('jobTitle', e.target.value)}
                      onBlur={() => jobSearchForm.handleBlur('jobTitle')}
                      placeholder="Frontend разработчик, QA инженер..."
                    />
                    {jobSearchForm.errors.jobTitle && jobSearchForm.touched.jobTitle && (
                      <span className="error-message">{jobSearchForm.errors.jobTitle}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label className="form-label">
                      Категория <span className="required">*</span>
                    </label>
                    <select
                      className={`form-input ${jobSearchForm.errors.jobCategory && jobSearchForm.touched.jobCategory ? 'error' : ''}`}
                      value={jobSearchForm.values.jobCategory}
                      onChange={(e) => jobSearchForm.handleChange('jobCategory', e.target.value)}
                      onBlur={() => jobSearchForm.handleBlur('jobCategory')}
                    >
                      <option value="">Выберите категорию</option>
                      <option value="it">💻 IT и разработка</option>
                      <option value="design">🎨 Дизайн</option>
                      <option value="marketing">📢 Маркетинг</option>
                      <option value="sales">💰 Продажи</option>
                      <option value="management">👔 Менеджмент</option>
                      <option value="hr">👥 HR</option>
                      <option value="finance">💳 Финансы</option>
                      <option value="education">📚 Образование</option>
                    </select>
                    {jobSearchForm.errors.jobCategory && jobSearchForm.touched.jobCategory && (
                      <span className="error-message">{jobSearchForm.errors.jobCategory}</span>
                    )}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Уровень опыта</label>
                  <select
                    className="form-input"
                    value={jobSearchForm.values.experienceLevel}
                    onChange={(e) => jobSearchForm.handleChange('experienceLevel', e.target.value)}
                  >
                    <option value="">Любой опыт</option>
                    <option value="intern">🌱 Стажер</option>
                    <option value="junior">👶 Junior (до 1 года)</option>
                    <option value="middle">👨‍💻 Middle (1-3 года)</option>
                    <option value="senior">👨‍🏫 Senior (3-6 лет)</option>
                    <option value="lead">👑 Lead (6+ лет)</option>
                  </select>
                </div>

                <h3>💰 Зарплатные ожидания</h3>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">От</label>
                    <input
                      type="number"
                      className="form-input"
                      value={jobSearchForm.values.salaryFrom}
                      onChange={(e) => jobSearchForm.handleChange('salaryFrom', e.target.value)}
                      placeholder="50000"
                      min="0"
                      step="5000"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">До</label>
                    <input
                      type="number"
                      className="form-input"
                      value={jobSearchForm.values.salaryTo}
                      onChange={(e) => jobSearchForm.handleChange('salaryTo', e.target.value)}
                      placeholder="200000"
                      min="0"
                      step="5000"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Валюта</label>
                    <select
                      className="form-input"
                      value={jobSearchForm.values.currency}
                      onChange={(e) => jobSearchForm.handleChange('currency', e.target.value)}
                    >
                      <option value="RUB">₽ Рубли</option>
                      <option value="USD">$ Доллары</option>
                      <option value="EUR">€ Евро</option>
                    </select>
                  </div>
                </div>

                <h3>📍 Местоположение</h3>
                <div className="form-group">
                  <label className="form-label">Город работы</label>
                  <select
                    className="form-input"
                    value={jobSearchForm.values.workLocation}
                    onChange={(e) => jobSearchForm.handleChange('workLocation', e.target.value)}
                  >
                    <option value="">Любой город</option>
                    {cities.map(city => (
                      <option key={city} value={city}>{city}</option>
                    ))}
                  </select>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={jobSearchForm.values.remoteWork}
                        onChange={(e) => jobSearchForm.handleChange('remoteWork', e.target.checked)}
                      />
                      <span className="checkmark"></span>
                      🏠 Рассматриваю удаленную работу
                    </label>
                  </div>

                  <div className="form-group">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={jobSearchForm.values.relocation}
                        onChange={(e) => jobSearchForm.handleChange('relocation', e.target.checked)}
                      />
                      <span className="checkmark"></span>
                      ✈️ Готов к переезду
                    </label>
                  </div>
                </div>

                <h3>⏰ Тип занятости</h3>
                <div className="form-group">
                  <label className="form-label">Тип работы</label>
                  <div className="checkbox-group">
                    {['Полная занятость', 'Частичная занятость', 'Проектная работа', 'Стажировка', 'Фриланс'].map(type => (
                      <label key={type} className="checkbox-label">
                        <input
                          type="checkbox"
                          checked={jobSearchForm.values.employmentType.includes(type)}
                          onChange={(e) => {
                            const currentTypes = jobSearchForm.values.employmentType || [];
                            if (e.target.checked) {
                              jobSearchForm.handleChange('employmentType', [...currentTypes, type]);
                            } else {
                              jobSearchForm.handleChange('employmentType', currentTypes.filter(t => t !== type));
                            }
                          }}
                        />
                        <span className="checkmark"></span>
                        {type}
                      </label>
                    ))}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">График работы</label>
                  <div className="checkbox-group">
                    {['Полный день', 'Сменный график', 'Гибкий график', 'Удаленная работа', 'Вахтовый метод'].map(schedule => (
                      <label key={schedule} className="checkbox-label">
                        <input
                          type="checkbox"
                          checked={jobSearchForm.values.schedule.includes(schedule)}
                          onChange={(e) => {
                            const currentSchedules = jobSearchForm.values.schedule || [];
                            if (e.target.checked) {
                              jobSearchForm.handleChange('schedule', [...currentSchedules, schedule]);
                            } else {
                              jobSearchForm.handleChange('schedule', currentSchedules.filter(s => s !== schedule));
                            }
                          }}
                        />
                        <span className="checkmark"></span>
                        {schedule}
                      </label>
                    ))}
                  </div>
                </div>

                <h3>📄 Профессиональная информация</h3>
                <div className="form-group">
                  <label className="form-label">Резюме</label>
                  <input
                    type="file"
                    className="form-input"
                    onChange={(e) => jobSearchForm.handleChange('resume', e.target.files[0])}
                    accept=".pdf,.doc,.docx"
                  />
                  <small className="form-hint">
                    Загрузите резюме в формате PDF, DOC или DOCX
                  </small>
                </div>

                <div className="form-group">
                  <label className="form-label">Сопроводительное письмо</label>
                  <textarea
                    className="form-textarea"
                    value={jobSearchForm.values.coverLetter}
                    onChange={(e) => jobSearchForm.handleChange('coverLetter', e.target.value)}
                    placeholder="Расскажите, почему вы подходите для этой позиции..."
                    rows={4}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Ключевые навыки</label>
                  <textarea
                    className="form-textarea"
                    value={jobSearchForm.values.keySkills}
                    onChange={(e) => jobSearchForm.handleChange('keySkills', e.target.value)}
                    placeholder="JavaScript, React, Node.js, Python, SQL..."
                    rows={3}
                  />
                </div>

                <h3>🏢 Предпочтения по компании</h3>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Размер компании</label>
                    <select
                      className="form-input"
                      value={jobSearchForm.values.companySize}
                      onChange={(e) => jobSearchForm.handleChange('companySize', e.target.value)}
                    >
                      <option value="">Любой размер</option>
                      <option value="startup">🚀 Стартап (до 50 чел.)</option>
                      <option value="small">🏪 Малая (50-200 чел.)</option>
                      <option value="medium">🏢 Средняя (200-1000 чел.)</option>
                      <option value="large">🏦 Крупная (1000+ чел.)</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Отрасль</label>
                    <select
                      className="form-input"
                      value={jobSearchForm.values.industry}
                      onChange={(e) => jobSearchForm.handleChange('industry', e.target.value)}
                    >
                      <option value="">Любая отрасль</option>
                      <option value="tech">💻 IT и технологии</option>
                      <option value="finance">💰 Финансы и банки</option>
                      <option value="ecommerce">🛒 E-commerce</option>
                      <option value="education">📚 Образование</option>
                      <option value="healthcare">🏥 Здравоохранение</option>
                      <option value="media">📺 Медиа и реклама</option>
                      <option value="gaming">🎮 Игровая индустрия</option>
                      <option value="consulting">📊 Консалтинг</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Важные льготы</label>
                  <div className="checkbox-group">
                    {['ДМС', 'Оплата спортзала', 'Обучение за счет компании', 'Гибкий график', 'Удаленная работа', 'Корпоративные мероприятия', 'Бесплатное питание', 'Дополнительный отпуск'].map(benefit => (
                      <label key={benefit} className="checkbox-label">
                        <input
                          type="checkbox"
                          checked={jobSearchForm.values.benefits.includes(benefit)}
                          onChange={(e) => {
                            const currentBenefits = jobSearchForm.values.benefits || [];
                            if (e.target.checked) {
                              jobSearchForm.handleChange('benefits', [...currentBenefits, benefit]);
                            } else {
                              jobSearchForm.handleChange('benefits', currentBenefits.filter(b => b !== benefit));
                            }
                          }}
                        />
                        <span className="checkmark"></span>
                        {benefit}
                      </label>
                    ))}
                  </div>
                </div>

                <h3>📞 Контактная информация</h3>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">
                      Email для связи <span className="required">*</span>
                    </label>
                    <input
                      type="email"
                      className={`form-input ${jobSearchForm.errors.contactEmail && jobSearchForm.touched.contactEmail ? 'error' : ''}`}
                      value={jobSearchForm.values.contactEmail}
                      onChange={(e) => jobSearchForm.handleChange('contactEmail', e.target.value)}
                      onBlur={() => jobSearchForm.handleBlur('contactEmail')}
                      placeholder="your@email.com"
                    />
                    {jobSearchForm.errors.contactEmail && jobSearchForm.touched.contactEmail && (
                      <span className="error-message">{jobSearchForm.errors.contactEmail}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label className="form-label">Телефон</label>
                    <input
                      type="tel"
                      className="form-input"
                      value={jobSearchForm.values.contactPhone}
                      onChange={(e) => jobSearchForm.handleChange('contactPhone', formatPhoneNumber(e.target.value))}
                      placeholder="+7 (900) 123-45-67"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Готов приступить к работе</label>
                  <input
                    type="date"
                    className="form-input"
                    value={jobSearchForm.values.availableFrom}
                    onChange={(e) => jobSearchForm.handleChange('availableFrom', e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>

                <div className="job-search-summary">
                  <h4>🎯 Ваш поисковый запрос:</h4>
                  <div className="search-summary">
                    <span className="summary-item">
                      <strong>Должность:</strong> {jobSearchForm.values.jobTitle || 'Не указано'}
                    </span>
                    <span className="summary-item">
                      <strong>Категория:</strong> {jobSearchForm.values.jobCategory || 'Любая'}
                    </span>
                    <span className="summary-item">
                      <strong>Зарплата:</strong> 
                      {jobSearchForm.values.salaryFrom || jobSearchForm.values.salaryTo ? 
                        ` ${jobSearchForm.values.salaryFrom || '0'} - ${jobSearchForm.values.salaryTo || '∞'} ${jobSearchForm.values.currency}` :
                        ' Не указана'
                      }
                    </span>
                    <span className="summary-item">
                      <strong>Локация:</strong> {jobSearchForm.values.workLocation || 'Любой город'}
                    </span>
                  </div>
                </div>

                <button 
                  type="submit" 
                  className={`btn btn-primary btn-full btn-lg ${jobSearchForm.isSubmitting ? 'loading' : ''}`}
                  disabled={jobSearchForm.isSubmitting}
                >
                  {jobSearchForm.isSubmitting ? 'Ищем вакансии...' : '🔍 Найти работу'}
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Forms;
