import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import './Pages.css';

const Home = () => {
  const { user } = useAuth();

  const features = [
    {
      icon: '📝',
      title: 'Формы и валидация',
      description: 'Регистрация 15+ полей, логин с 2FA, заказ, обратная связь, многошаговые анкеты.',
      count: '30+ форм',
      link: '/forms'
    },
    {
      icon: '🧩',
      title: 'UI Компоненты',
      description: '50+ компонентов: модалки, вкладки, селекты, drag&drop, прогрессы, скелетоны.',
      count: '50+ компонентов',
      link: '/components'
    },
    {
      icon: '📊',
      title: 'Таблицы данных',
      description: 'Сортировка, фильтры, массовые действия, экспорт CSV.',
      count: '500+ записей',
      link: '/tables'
    },
    {
      icon: '🛒',
      title: 'Интернет-магазин',
      description: 'Каталог, фильтры, корзина, промокоды.',
      count: '200+ товаров',
      link: '/shop'
    },
    {
      icon: '📁',
      title: 'Медиа файлы',
      description: 'Загрузка, предпросмотр, ограничения, прогресс.',
      count: '500+ изображений',
      link: '/media'
    },
    {
      icon: '📈',
      title: 'Дашборд',
      description: 'Метрики, графики, задачи, календарь, фильтры.',
      count: '12 KPI',
      link: '/dashboard'
    },
    {
      icon: '🔗',
      title: 'API Playground',
      description: 'Имитации состояний загрузки, ошибок, ретраи и кэш.',
      count: 'REST API',
      link: '/api'
    },
    {
      icon: '👤',
      title: 'Профиль пользователя',
      description: 'Управление аккаунтом, настройки, безопасность.',
      count: 'Персонализация',
      link: '/profile'
    }
  ];

  const testimonials = [
    {
      text: "Отличная платформа для отработки автотестов. Все элементы работают стабильно.",
      author: "QA Engineer",
      role: "Senior"
    },
    {
      text: "Множество сценариев для тестирования. Очень помогает в работе.",
      author: "Automation Tester",
      role: "Middle"
    },
    {
      text: "Удобный интерфейс и широкий функционал для обучения тестированию.",
      author: "QA Lead",
      role: "Lead"
    }
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-badge">
            ✨ Добро пожаловать, {user?.firstName || user?.email}!
          </div>
          <h1 className="hero-title">
            TestLab Pro
            <span className="hero-subtitle">
              Платформа для автотестирования
            </span>
          </h1>
          <p className="hero-description">
            Максимальный набор элементов для автотестов и ручного тестирования. 
            Более 500 компонентов, форм и сценариев для комплексного тестирования веб-приложений.
          </p>
          <div className="hero-stats">
            <div className="stat">
              <div className="stat-number">500+</div>
              <div className="stat-label">Компонентов</div>
            </div>
            <div className="stat">
              <div className="stat-number">30+</div>
              <div className="stat-label">Форм</div>
            </div>
            <div className="stat">
              <div className="stat-number">200+</div>
              <div className="stat-label">Товаров</div>
            </div>
            <div className="stat">
              <div className="stat-number">100%</div>
              <div className="stat-label">Функциональность</div>
            </div>
          </div>
          <div className="hero-actions">
            <Link to="/forms" className="btn btn-primary btn-lg">
              Начать тестирование
            </Link>
            <Link to="/components" className="btn btn-outline btn-lg">
              Обзор компонентов
            </Link>
          </div>
        </div>
        <div className="hero-animation">
          <div className="floating-card card-1">
            <div className="card-icon">📝</div>
            <div className="card-text">Формы</div>
          </div>
          <div className="floating-card card-2">
            <div className="card-icon">🧩</div>
            <div className="card-text">Компоненты</div>
          </div>
          <div className="floating-card card-3">
            <div className="card-icon">📊</div>
            <div className="card-text">Таблицы</div>
          </div>
          <div className="floating-card card-4">
            <div className="card-icon">🛒</div>
            <div className="card-text">Магазин</div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="features">
        <div className="section-header">
          <h2>Возможности платформы</h2>
          <p>Комплексные инструменты для тестирования всех аспектов веб-приложений</p>
        </div>
        <div className="features-grid">
          {features.map((feature, index) => (
            <Link to={feature.link} key={index} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <div className="feature-content">
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
                <div className="feature-count">{feature.count}</div>
              </div>
              <div className="feature-arrow">→</div>
            </Link>
          ))}
        </div>
      </section>

      {/* News Section */}
      <section className="news">
        <div className="section-header">
          <h2>Последние обновления</h2>
          <p>Новые возможности и улучшения платформы</p>
        </div>
        <div className="news-grid">
          <div className="news-card featured">
            <div className="news-badge">Новое</div>
            <div className="news-date">15 сентября 2025</div>
            <h3 className="news-title">Внедрены новые меры защиты данных пользователей</h3>
            <p className="news-excerpt">
              Улучшена аутентификация и добавлены дополнительные уровни безопасности для защиты персональных данных.
            </p>
            <a href="#" className="news-link">Читать далее</a>
          </div>
          <div className="news-card">
            <div className="news-date">10 сентября 2025</div>
            <h3 className="news-title">Полноценный магазин с корзиной</h3>
            <p className="news-excerpt">
              Добавлен интернет-магазин с оформлением заказов и системой промокодов.
            </p>
            <a href="#" className="news-link">Читать далее</a>
          </div>
          <div className="news-card">
            <div className="news-date">5 сентября 2025</div>
            <h3 className="news-title">Новые API эндпоинты</h3>
            <p className="news-excerpt">
              Расширен API Playground с дополнительными методами и документацией.
            </p>
            <a href="#" className="news-link">Читать далее</a>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <div className="section-header">
          <h2>Отзывы пользователей</h2>
          <p>Что говорят о платформе QA инженеры</p>
        </div>
        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-card">
              <div className="testimonial-content">
                <div className="testimonial-quote">"</div>
                <p className="testimonial-text">{testimonial.text}</p>
                <div className="testimonial-author">
                  <div className="author-avatar">
                    {testimonial.author[0]}
                  </div>
                  <div className="author-info">
                    <div className="author-name">{testimonial.author}</div>
                    <div className="author-role">{testimonial.role}</div>
                  </div>
                </div>
              </div>
              <div className="testimonial-stars">★★★★★</div>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Start */}
      <section className="quick-start">
        <div className="quick-start-content">
          <h2>Быстрый старт</h2>
          <p>Начните тестирование прямо сейчас с наших готовых сценариев</p>
          <div className="quick-start-grid">
            <div className="quick-start-item">
              <div className="step-number">1</div>
              <h4>Выберите раздел</h4>
              <p>Перейдите в нужный раздел для тестирования</p>
            </div>
            <div className="quick-start-item">
              <div className="step-number">2</div>
              <h4>Изучите элементы</h4>
              <p>Ознакомьтесь с доступными компонентами</p>
            </div>
            <div className="quick-start-item">
              <div className="step-number">3</div>
              <h4>Начните тестирование</h4>
              <p>Используйте элементы для создания автотестов</p>
            </div>
          </div>
          <div className="quick-start-actions">
            <Link to="/forms" className="btn btn-primary">
              Начать с форм
            </Link>
            <Link to="/components" className="btn btn-outline">
              Посмотреть компоненты
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
