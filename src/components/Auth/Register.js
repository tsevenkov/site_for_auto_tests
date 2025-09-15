import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useFormValidation } from '../../hooks/useFormValidation';
import { validationRules, formatPhoneNumber, getPasswordStrength } from '../../utils/validation';
import toast from 'react-hot-toast';
import './Auth.css';

const Register = () => {
  const { register, error, clearError } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 3;

  const cities = [
    'Москва', 'Санкт-Петербург', 'Новосибирск', 'Екатеринбург', 'Нижний Новгород',
    'Казань', 'Челябинск', 'Омск', 'Самара', 'Ростов-на-Дону', 'Уфа', 'Красноярск',
    'Воронеж', 'Пермь', 'Волгоград', 'Краснодар', 'Саратов', 'Тюмень', 'Тольятти',
    'Ижевск', 'Барнаул', 'Ульяновск', 'Иркутск', 'Хабаровск', 'Ярославль'
  ];

  const {
    values,
    errors,
    touched,
    isSubmitting,
    handleChange,
    handleBlur,
    handleSubmit,
    setValues
  } = useFormValidation(
    {
      firstName: '',
      lastName: '',
      patronymic: '',
      email: '',
      phone: '',
      password: '',
      confirmPassword: '',
      birthDate: '',
      gender: '',
      city: '',
      agreeTerms: false,
      subscribeNews: false
    },
    validationRules.register
  );

  useEffect(() => {
    if (error) {
      toast.error(error);
      clearError();
    }
  }, [error, clearError]);

  const onSubmit = async (formData) => {
    const result = await register(formData);

    if (result.success) {
      toast.success('Регистрация прошла успешно!');
    } else {
      toast.error(result.error);
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (currentStep < totalSteps) {
      validateAndNextStep();
    } else {
      handleSubmit(onSubmit);
    }
  };

  const validateAndNextStep = () => {
    const stepFields = {
      1: ['firstName', 'lastName', 'patronymic', 'email'],
      2: ['phone', 'password', 'confirmPassword'],
      3: ['birthDate', 'gender', 'city', 'agreeTerms']
    };

    const fieldsToValidate = stepFields[currentStep];
    let hasErrors = false;

    fieldsToValidate.forEach(field => {
      handleBlur(field);
      if (errors[field]) hasErrors = true;
    });

    if (!hasErrors) {
      setCurrentStep(currentStep + 1);
    } else {
      toast.error('Пожалуйста, исправьте ошибки на текущем шаге');
    }
  };

  const handlePhoneChange = (e) => {
    const formatted = formatPhoneNumber(e.target.value);
    handleChange('phone', formatted);
  };

  const passwordStrength = getPasswordStrength(values.password);

  const renderStep1 = () => (
    <div className="form-step">
      <h3>Шаг 1: Основная информация</h3>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="lastName" className="form-label">
            Фамилия <span className="required">*</span>
          </label>
          <input
            type="text"
            id="lastName"
            className={`form-input ${errors.lastName && touched.lastName ? 'error' : ''}`}
            value={values.lastName}
            onChange={(e) => handleChange('lastName', e.target.value)}
            onBlur={() => handleBlur('lastName')}
            placeholder="Введите фамилию"
            disabled={isSubmitting}
          />
          {errors.lastName && touched.lastName && (
            <span className="error-message">{errors.lastName}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="firstName" className="form-label">
            Имя <span className="required">*</span>
          </label>
          <input
            type="text"
            id="firstName"
            className={`form-input ${errors.firstName && touched.firstName ? 'error' : ''}`}
            value={values.firstName}
            onChange={(e) => handleChange('firstName', e.target.value)}
            onBlur={() => handleBlur('firstName')}
            placeholder="Введите имя"
            disabled={isSubmitting}
          />
          {errors.firstName && touched.firstName && (
            <span className="error-message">{errors.firstName}</span>
          )}
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="patronymic" className="form-label">
          Отчество
        </label>
        <input
          type="text"
          id="patronymic"
          className="form-input"
          value={values.patronymic}
          onChange={(e) => handleChange('patronymic', e.target.value)}
          placeholder="Введите отчество (необязательно)"
          disabled={isSubmitting}
        />
      </div>

      <div className="form-group">
        <label htmlFor="email" className="form-label">
          Email <span className="required">*</span>
        </label>
        <input
          type="email"
          id="email"
          className={`form-input ${errors.email && touched.email ? 'error' : ''}`}
          value={values.email}
          onChange={(e) => handleChange('email', e.target.value)}
          onBlur={() => handleBlur('email')}
          placeholder="Введите email адрес"
          disabled={isSubmitting}
        />
        {errors.email && touched.email && (
          <span className="error-message">{errors.email}</span>
        )}
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="form-step">
      <h3>Шаг 2: Контактные данные и пароль</h3>

      <div className="form-group">
        <label htmlFor="phone" className="form-label">
          Телефон <span className="required">*</span>
        </label>
        <input
          type="tel"
          id="phone"
          className={`form-input ${errors.phone && touched.phone ? 'error' : ''}`}
          value={values.phone}
          onChange={handlePhoneChange}
          onBlur={() => handleBlur('phone')}
          placeholder="+7 (900) 123-45-67"
          disabled={isSubmitting}
        />
        {errors.phone && touched.phone && (
          <span className="error-message">{errors.phone}</span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="password" className="form-label">
          Пароль <span className="required">*</span>
        </label>
        <div className="password-input-wrapper">
          <input
            type={showPassword ? 'text' : 'password'}
            id="password"
            className={`form-input ${errors.password && touched.password ? 'error' : ''}`}
            value={values.password}
            onChange={(e) => handleChange('password', e.target.value)}
            onBlur={() => handleBlur('password')}
            placeholder="Введите пароль"
            disabled={isSubmitting}
          />
          <button
            type="button"
            className="password-toggle"
            onClick={() => setShowPassword(!showPassword)}
            disabled={isSubmitting}
          >
            {showPassword ? '👁️‍🗨️' : '👁️'}
          </button>
        </div>
        {values.password && (
          <div className="password-strength">
            <div 
              className="password-strength-bar"
              style={{ 
                width: `${(passwordStrength.score / 5) * 100}%`,
                backgroundColor: passwordStrength.color 
              }}
            />
            <span className="password-strength-text" style={{ color: passwordStrength.color }}>
              {passwordStrength.text}
            </span>
          </div>
        )}
        {errors.password && touched.password && (
          <span className="error-message">{errors.password}</span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="confirmPassword" className="form-label">
          Подтвердите пароль <span className="required">*</span>
        </label>
        <div className="password-input-wrapper">
          <input
            type={showConfirmPassword ? 'text' : 'password'}
            id="confirmPassword"
            className={`form-input ${errors.confirmPassword && touched.confirmPassword ? 'error' : ''}`}
            value={values.confirmPassword}
            onChange={(e) => handleChange('confirmPassword', e.target.value)}
            onBlur={() => handleBlur('confirmPassword')}
            placeholder="Повторите пароль"
            disabled={isSubmitting}
          />
          <button
            type="button"
            className="password-toggle"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            disabled={isSubmitting}
          >
            {showConfirmPassword ? '👁️‍🗨️' : '👁️'}
          </button>
        </div>
        {errors.confirmPassword && touched.confirmPassword && (
          <span className="error-message">{errors.confirmPassword}</span>
        )}
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="form-step">
      <h3>Шаг 3: Дополнительная информация</h3>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="birthDate" className="form-label">
            Дата рождения <span className="required">*</span>
          </label>
          <input
            type="date"
            id="birthDate"
            className={`form-input ${errors.birthDate && touched.birthDate ? 'error' : ''}`}
            value={values.birthDate}
            onChange={(e) => handleChange('birthDate', e.target.value)}
            onBlur={() => handleBlur('birthDate')}
            max={new Date().toISOString().split('T')[0]}
            disabled={isSubmitting}
          />
          {errors.birthDate && touched.birthDate && (
            <span className="error-message">{errors.birthDate}</span>
          )}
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
                checked={values.gender === 'male'}
                onChange={(e) => handleChange('gender', e.target.value)}
                disabled={isSubmitting}
              />
              <span className="radio-custom"></span>
              Мужской
            </label>
            <label className="radio-label">
              <input
                type="radio"
                name="gender"
                value="female"
                checked={values.gender === 'female'}
                onChange={(e) => handleChange('gender', e.target.value)}
                disabled={isSubmitting}
              />
              <span className="radio-custom"></span>
              Женский
            </label>
          </div>
          {errors.gender && touched.gender && (
            <span className="error-message">{errors.gender}</span>
          )}
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="city" className="form-label">
          Город <span className="required">*</span>
        </label>
        <select
          id="city"
          className={`form-input ${errors.city && touched.city ? 'error' : ''}`}
          value={values.city}
          onChange={(e) => handleChange('city', e.target.value)}
          onBlur={() => handleBlur('city')}
          disabled={isSubmitting}
        >
          <option value="">Выберите город</option>
          {cities.map(city => (
            <option key={city} value={city}>{city}</option>
          ))}
        </select>
        {errors.city && touched.city && (
          <span className="error-message">{errors.city}</span>
        )}
      </div>

      <div className="form-group">
        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={values.agreeTerms}
            onChange={(e) => handleChange('agreeTerms', e.target.checked)}
            disabled={isSubmitting}
          />
          <span className="checkmark"></span>
          Я согласен с <Link to="/terms" target="_blank">условиями использования</Link> <span className="required">*</span>
        </label>
        {errors.agreeTerms && touched.agreeTerms && (
          <span className="error-message">{errors.agreeTerms}</span>
        )}
      </div>

      <div className="form-group">
        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={values.subscribeNews}
            onChange={(e) => handleChange('subscribeNews', e.target.checked)}
            disabled={isSubmitting}
          />
          <span className="checkmark"></span>
          Подписаться на новости и обновления
        </label>
      </div>
    </div>
  );

  return (
    <div className="auth-container">
      <div className="auth-card register-card">
        <div className="auth-header">
          <h1 className="auth-title">Регистрация в TestLab Pro</h1>
          <p className="auth-subtitle">Создайте учетную запись</p>
        </div>

        <div className="progress-bar">
          <div 
            className="progress-fill" 
            style={{ width: `${(currentStep / totalSteps) * 100}%` }}
          />
        </div>

        <div className="step-indicator">
          <span>Шаг {currentStep} из {totalSteps}</span>
        </div>

        <form onSubmit={handleFormSubmit} className="auth-form">
          {currentStep === 1 && renderStep1()}
          {currentStep === 2 && renderStep2()}
          {currentStep === 3 && renderStep3()}

          <div className="form-actions">
            {currentStep > 1 && (
              <button 
                type="button"
                className="btn btn-outline"
                onClick={() => setCurrentStep(currentStep - 1)}
                disabled={isSubmitting}
              >
                Назад
              </button>
            )}

            <button 
              type="submit" 
              className={`btn btn-primary ${isSubmitting ? 'loading' : ''}`}
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Регистрируем...' : 
               currentStep < totalSteps ? 'Далее' : 'Зарегистрироваться'}
            </button>
          </div>
        </form>

        <div className="auth-footer">
          <p>
            Уже есть аккаунт? <Link to="/login" className="auth-link">Войти</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
