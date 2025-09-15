import React, { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { useTheme } from '../../context/ThemeContext';
import toast from 'react-hot-toast';
import './Layout.css';

const Layout = () => {
  const { user, logout } = useAuth();
  const { theme, language, toggleTheme, toggleLanguage } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const navigation = [
    { name: 'Главная', path: '/', icon: '🏠' },
    { name: 'Формы', path: '/forms', icon: '📝' },
    { name: 'Компоненты', path: '/components', icon: '🧩' },
    { name: 'Таблицы', path: '/tables', icon: '📊' },
    { name: 'Магазин', path: '/shop', icon: '🛒' },
    { name: 'Медиа', path: '/media', icon: '📁' },
    { name: 'Дашборд', path: '/dashboard', icon: '📈' },
    { name: 'API', path: '/api', icon: '🔗' }
  ];

  const handleLogout = () => {
    logout();
    toast.success('Вы вышли из системы');
    navigate('/login');
  };

  const isActiveLink = (path) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <div className="layout">
      <header className="header">
        <div className="header-container">
          <div className="header-left">
            <Link to="/" className="logo">
              <span className="logo-icon">🧪</span>
              <span className="logo-text">TestLab Pro</span>
            </Link>

            <nav className="desktop-nav">
              {navigation.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`nav-link ${isActiveLink(item.path) ? 'active' : ''}`}
                >
                  <span className="nav-icon">{item.icon}</span>
                  <span className="nav-text">{item.name}</span>
                </Link>
              ))}
            </nav>
          </div>

          <div className="header-right">
            <button
              className="theme-toggle"
              onClick={toggleTheme}
              title={theme === 'light' ? 'Темная тема' : 'Светлая тема'}
            >
              {theme === 'light' ? '🌙' : '☀️'}
            </button>

            <button
              className="language-toggle"
              onClick={toggleLanguage}
              title="Изменить язык"
            >
              {language === 'ru' ? '🇷🇺' : '🇺🇸'}
            </button>

            <div className="user-menu">
              <button
                className="user-menu-trigger"
                onClick={() => setShowUserMenu(!showUserMenu)}
              >
                <div className="user-avatar">
                  {user?.firstName?.[0] || user?.email?.[0] || 'U'}
                </div>
                <span className="user-name">
                  {user?.firstName || user?.email}
                </span>
                <span className="dropdown-arrow">▼</span>
              </button>

              {showUserMenu && (
                <div className="user-menu-dropdown">
                  <div className="user-info">
                    <div className="user-avatar-large">
                      {user?.firstName?.[0] || user?.email?.[0] || 'U'}
                    </div>
                    <div className="user-details">
                      <div className="user-full-name">
                        {user?.firstName} {user?.lastName}
                      </div>
                      <div className="user-email">{user?.email}</div>
                      <div className="user-role">{user?.role}</div>
                    </div>
                  </div>

                  <div className="menu-divider"></div>

                  <Link to="/profile" className="menu-item">
                    👤 Профиль
                  </Link>
                  <button onClick={handleLogout} className="menu-item">
                    🚪 Выйти
                  </button>
                </div>
              )}
            </div>

            <button
              className="mobile-menu-toggle"
              onClick={() => setShowMobileMenu(!showMobileMenu)}
            >
              ☰
            </button>
          </div>
        </div>

        {showMobileMenu && (
          <nav className="mobile-nav">
            {navigation.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`mobile-nav-link ${isActiveLink(item.path) ? 'active' : ''}`}
                onClick={() => setShowMobileMenu(false)}
              >
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-text">{item.name}</span>
              </Link>
            ))}
            <div className="mobile-nav-divider"></div>
            <Link to="/profile" className="mobile-nav-link">
              👤 Профиль
            </Link>
            <button onClick={handleLogout} className="mobile-nav-link">
              🚪 Выйти
            </button>
          </nav>
        )}
      </header>

      <main className="main-content">
        <Outlet />
      </main>

      <footer className="footer">
        <div className="footer-container">
          <div className="footer-left">
            <span>© 2025 TestLab Pro. Все права защищены.</span>
          </div>
          <div className="footer-right">
            <span>Версия 1.0.0</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
