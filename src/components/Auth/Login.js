import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useFormValidation } from '../../hooks/useFormValidation';
import { validationRules } from '../../utils/validation';
import toast from 'react-hot-toast';
import './Auth.css';

const Login = () => {
  const { login, error, clearError } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const {
    values,
    errors,
    touched,
    isSubmitting,
    handleChange,
    handleBlur,
    handleSubmit
  } = useFormValidation(
    { email: '', password: '' },
    validationRules.login
  );

  useEffect(() => {
    if (error) {
      toast.error(error);
      clearError();
    }
  }, [error, clearError]);

  const onSubmit = async (formData) => {
    const result = await login(formData.email, formData.password);

    if (result.success) {
      toast.success('Вход выполнен успешно!');
    } else {
      toast.error(result.error);
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    handleSubmit(onSubmit);
  };

  const handleDemoLogin = (role) => {
    const demoCredentials = {
      admin: { email: 'admin@testlab.ru', password: '123456' },
      user: { email: 'user@testlab.ru', password: '123456' }
    };

    const creds = demoCredentials[role];
    handleChange('email', creds.email);
    handleChange('password', creds.password);
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h1 className="auth-title">Вход в TestLab Pro</h1>
          <p className="auth-subtitle">Войдите в свою учетную запись</p>
        </div>

        {/* Демо аккаунты */}
        <div className="demo-accounts">
          <h3>Демо аккаунты:</h3>
          <div className="demo-buttons">
            <button 
              type="button" 
              className="btn btn-outline btn-sm"
              onClick={() => handleDemoLogin('admin')}
            >
              Админ (admin@testlab.ru)
            </button>
            <button 
              type="button" 
              className="btn btn-outline btn-sm"
              onClick={() => handleDemoLogin('user')}
            >
              Пользователь (user@testlab.ru)
            </button>
          </div>
          <p className="demo-note">Пароль для всех: 123456</p>
        </div>

        <form onSubmit={handleFormSubmit} className="auth-form">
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
              placeholder="Введите ваш email"
              disabled={isSubmitting}
            />
            {errors.email && touched.email && (
              <span className="error-message">{errors.email}</span>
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
                placeholder="Введите ваш пароль"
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
            {errors.password && touched.password && (
              <span className="error-message">{errors.password}</span>
            )}
          </div>

          <div className="form-row">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                disabled={isSubmitting}
              />
              <span className="checkmark"></span>
              Запомнить меня
            </label>

            <Link to="/forgot-password" className="forgot-link">
              Забыли пароль?
            </Link>
          </div>

          <button 
            type="submit" 
            className={`btn btn-primary btn-full ${isSubmitting ? 'loading' : ''}`}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Входим...' : 'Войти'}
          </button>
        </form>

        <div className="auth-footer">
          <p>
            Нет аккаунта? <Link to="/register" className="auth-link">Зарегистрироваться</Link>
          </p>
        </div>

        <div className="features-preview">
          <h3>Что вас ждет:</h3>
          <ul>
            <li>✅ 30+ различных форм с валидацией</li>
            <li>✅ 50+ UI компонентов для тестирования</li>
            <li>✅ Таблицы с 500+ записями</li>
            <li>✅ Интернет-магазин с 200+ товарами</li>
            <li>✅ Дашборд с аналитикой</li>
            <li>✅ API Playground</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Login;
