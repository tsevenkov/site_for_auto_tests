import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { useFormValidation } from '../hooks/useFormValidation';
import { formatPhoneNumber } from '../utils/validation';
import toast from 'react-hot-toast';
import './Pages.css';

const Profile = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [avatar, setAvatar] = useState(null);

  const profileForm = useFormValidation(
    {
      firstName: user?.firstName || '',
      lastName: user?.lastName || '',
      email: user?.email || '',
      phone: user?.phone || '',
      birthDate: user?.birthDate || '',
      city: user?.city || '',
      bio: user?.bio || ''
    },
    {
      firstName: { required: 'Имя обязательно' },
      lastName: { required: 'Фамилия обязательна' },
      email: { required: 'Email обязателен', pattern: /^[^@]+@[^@]+\.[^@]+$/, patternMessage: 'Неверный формат email' }
    }
  );

  const passwordForm = useFormValidation(
    { currentPassword: '', newPassword: '', confirmPassword: '' },
    {
      currentPassword: { required: 'Введите текущий пароль' },
      newPassword: { required: 'Введите новый пароль', minLength: 'Минимум 6 символов' },
      confirmPassword: {
        required: 'Подтвердите пароль',
        custom: (value, values) => value !== values.newPassword ? 'Пароли не совпадают' : ''
      }
    }
  );

  const [securitySettings, setSecuritySettings] = useState({
    twoFactorAuth: false,
    emailNotifications: true,
    smsNotifications: false,
    marketingEmails: true
  });

  const [sessions] = useState([
    { id: 1, device: 'Chrome на Windows', location: 'Москва, Россия', lastActive: '2025-09-15 14:30', current: true },
    { id: 2, device: 'Safari на iPhone', location: 'Москва, Россия', lastActive: '2025-09-14 09:15', current: false },
    { id: 3, device: 'Firefox на macOS', location: 'Санкт-Петербург, Россия', lastActive: '2025-09-10 18:45', current: false }
  ]);

  const handleProfileSubmit = async (formData) => {
    await new Promise(resolve => setTimeout(resolve, 1500));
    toast.success('Профиль обновлен!');
  };

  const handlePasswordSubmit = async (formData) => {
    await new Promise(resolve => setTimeout(resolve, 1500));
    toast.success('Пароль изменен!');
    passwordForm.resetForm();
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => setAvatar(e.target.result);
      reader.readAsDataURL(file);
    }
  };

  const tabs = [
    { id: 'profile', name: 'Профиль', icon: '👤' },
    { id: 'security', name: 'Безопасность', icon: '🔒' },
    { id: 'notifications', name: 'Уведомления', icon: '🔔' },
    { id: 'sessions', name: 'Сессии', icon: '📱' }
  ];

  return (
    <div className="profile-page">
      <div className="page-header">
        <h1>Профиль пользователя</h1>
        <p>Управление аккаунтом и настройками</p>
      </div>

      <div className="profile-layout">
        <div className="profile-sidebar">
          <div className="profile-card">
            <div className="profile-avatar-section">
              <div className="profile-avatar-container">
                <img
                  src={avatar || `https://ui-avatars.com/api/?name=${user?.firstName}+${user?.lastName}&size=120&background=21808d&color=fff`}
                  alt="Аватар"
                  className="profile-avatar-image"
                />
                <label className="avatar-upload">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarChange}
                    hidden
                  />
                  📷
                </label>
              </div>
              <div className="profile-info">
                <h3>{user?.firstName} {user?.lastName}</h3>
                <p className="user-email">{user?.email}</p>
                <span className={`user-role role-${user?.role}`}>{user?.role}</span>
              </div>
            </div>
          </div>

          <nav className="profile-nav">
            {tabs.map(tab => (
              <button
                key={tab.id}
                className={`nav-button ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <span className="nav-icon">{tab.icon}</span>
                <span className="nav-text">{tab.name}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="profile-content">
          {activeTab === 'profile' && (
            <div className="tab-content">
              <div className="content-header">
                <h2>Личная информация</h2>
                <p>Обновите свои персональные данные</p>
              </div>

              <form onSubmit={(e) => { e.preventDefault(); profileForm.handleSubmit(handleProfileSubmit); }}>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Имя *</label>
                    <input
                      type="text"
                      className={`form-input ${profileForm.errors.firstName ? 'error' : ''}`}
                      value={profileForm.values.firstName}
                      onChange={(e) => profileForm.handleChange('firstName', e.target.value)}
                      onBlur={() => profileForm.handleBlur('firstName')}
                    />
                    {profileForm.errors.firstName && (
                      <span className="error-message">{profileForm.errors.firstName}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label className="form-label">Фамилия *</label>
                    <input
                      type="text"
                      className={`form-input ${profileForm.errors.lastName ? 'error' : ''}`}
                      value={profileForm.values.lastName}
                      onChange={(e) => profileForm.handleChange('lastName', e.target.value)}
                      onBlur={() => profileForm.handleBlur('lastName')}
                    />
                    {profileForm.errors.lastName && (
                      <span className="error-message">{profileForm.errors.lastName}</span>
                    )}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Email *</label>
                  <input
                    type="email"
                    className={`form-input ${profileForm.errors.email ? 'error' : ''}`}
                    value={profileForm.values.email}
                    onChange={(e) => profileForm.handleChange('email', e.target.value)}
                    onBlur={() => profileForm.handleBlur('email')}
                  />
                  {profileForm.errors.email && (
                    <span className="error-message">{profileForm.errors.email}</span>
                  )}
                </div>

                <div className="form-group">
                  <label className="form-label">Телефон</label>
                  <input
                    type="tel"
                    className="form-input"
                    value={profileForm.values.phone}
                    onChange={(e) => profileForm.handleChange('phone', formatPhoneNumber(e.target.value))}
                    placeholder="+7 (900) 123-45-67"
                  />
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Дата рождения</label>
                    <input
                      type="date"
                      className="form-input"
                      value={profileForm.values.birthDate}
                      onChange={(e) => profileForm.handleChange('birthDate', e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Город</label>
                    <input
                      type="text"
                      className="form-input"
                      value={profileForm.values.city}
                      onChange={(e) => profileForm.handleChange('city', e.target.value)}
                      placeholder="Москва"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">О себе</label>
                  <textarea
                    className="form-textarea"
                    rows={4}
                    value={profileForm.values.bio}
                    onChange={(e) => profileForm.handleChange('bio', e.target.value)}
                    placeholder="Расскажите о себе..."
                  />
                </div>

                <div className="form-actions">
                  <button
                    type="submit"
                    className={`btn btn-primary ${profileForm.isSubmitting ? 'loading' : ''}`}
                    disabled={profileForm.isSubmitting}
                  >
                    {profileForm.isSubmitting ? 'Сохранение...' : 'Сохранить изменения'}
                  </button>
                </div>
              </form>
            </div>
          )}

          {activeTab === 'security' && (
            <div className="tab-content">
              <div className="content-header">
                <h2>Безопасность</h2>
                <p>Управление паролем и настройками безопасности</p>
              </div>

              <div className="security-section">
                <h3>Изменить пароль</h3>
                <form onSubmit={(e) => { e.preventDefault(); passwordForm.handleSubmit(handlePasswordSubmit); }}>
                  <div className="form-group">
                    <label className="form-label">Текущий пароль *</label>
                    <input
                      type="password"
                      className={`form-input ${passwordForm.errors.currentPassword ? 'error' : ''}`}
                      value={passwordForm.values.currentPassword}
                      onChange={(e) => passwordForm.handleChange('currentPassword', e.target.value)}
                      onBlur={() => passwordForm.handleBlur('currentPassword')}
                    />
                    {passwordForm.errors.currentPassword && (
                      <span className="error-message">{passwordForm.errors.currentPassword}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label className="form-label">Новый пароль *</label>
                    <input
                      type="password"
                      className={`form-input ${passwordForm.errors.newPassword ? 'error' : ''}`}
                      value={passwordForm.values.newPassword}
                      onChange={(e) => passwordForm.handleChange('newPassword', e.target.value)}
                      onBlur={() => passwordForm.handleBlur('newPassword')}
                    />
                    {passwordForm.errors.newPassword && (
                      <span className="error-message">{passwordForm.errors.newPassword}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label className="form-label">Подтвердите пароль *</label>
                    <input
                      type="password"
                      className={`form-input ${passwordForm.errors.confirmPassword ? 'error' : ''}`}
                      value={passwordForm.values.confirmPassword}
                      onChange={(e) => passwordForm.handleChange('confirmPassword', e.target.value)}
                      onBlur={() => passwordForm.handleBlur('confirmPassword')}
                    />
                    {passwordForm.errors.confirmPassword && (
                      <span className="error-message">{passwordForm.errors.confirmPassword}</span>
                    )}
                  </div>

                  <button
                    type="submit"
                    className={`btn btn-primary ${passwordForm.isSubmitting ? 'loading' : ''}`}
                    disabled={passwordForm.isSubmitting}
                  >
                    {passwordForm.isSubmitting ? 'Изменение...' : 'Изменить пароль'}
                  </button>
                </form>
              </div>

              <div className="security-section">
                <h3>Двухфакторная аутентификация</h3>
                <div className="security-option">
                  <div className="security-info">
                    <div className="security-title">2FA через SMS</div>
                    <div className="security-description">
                      Дополнительная защита аккаунта с помощью SMS-кодов
                    </div>
                  </div>
                  <label className="toggle">
                    <input
                      type="checkbox"
                      checked={securitySettings.twoFactorAuth}
                      onChange={(e) => setSecuritySettings(prev => ({
                        ...prev,
                        twoFactorAuth: e.target.checked
                      }))}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="tab-content">
              <div className="content-header">
                <h2>Уведомления</h2>
                <p>Настройки получения уведомлений</p>
              </div>

              <div className="notifications-settings">
                <div className="notification-option">
                  <div className="notification-info">
                    <div className="notification-title">Email уведомления</div>
                    <div className="notification-description">
                      Получать уведомления на email о важных событиях
                    </div>
                  </div>
                  <label className="toggle">
                    <input
                      type="checkbox"
                      checked={securitySettings.emailNotifications}
                      onChange={(e) => setSecuritySettings(prev => ({
                        ...prev,
                        emailNotifications: e.target.checked
                      }))}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>

                <div className="notification-option">
                  <div className="notification-info">
                    <div className="notification-title">SMS уведомления</div>
                    <div className="notification-description">
                      Получать SMS о критически важных событиях
                    </div>
                  </div>
                  <label className="toggle">
                    <input
                      type="checkbox"
                      checked={securitySettings.smsNotifications}
                      onChange={(e) => setSecuritySettings(prev => ({
                        ...prev,
                        smsNotifications: e.target.checked
                      }))}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>

                <div className="notification-option">
                  <div className="notification-info">
                    <div className="notification-title">Маркетинговые рассылки</div>
                    <div className="notification-description">
                      Получать информацию о новых возможностях и акциях
                    </div>
                  </div>
                  <label className="toggle">
                    <input
                      type="checkbox"
                      checked={securitySettings.marketingEmails}
                      onChange={(e) => setSecuritySettings(prev => ({
                        ...prev,
                        marketingEmails: e.target.checked
                      }))}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'sessions' && (
            <div className="tab-content">
              <div className="content-header">
                <h2>Активные сессии</h2>
                <p>Управление активными сеансами входа в систему</p>
              </div>

              <div className="sessions-list">
                {sessions.map(session => (
                  <div key={session.id} className={`session-item ${session.current ? 'current' : ''}`}>
                    <div className="session-info">
                      <div className="session-device">
                        📱 {session.device}
                        {session.current && <span className="current-badge">Текущая</span>}
                      </div>
                      <div className="session-location">📍 {session.location}</div>
                      <div className="session-time">🕒 {session.lastActive}</div>
                    </div>
                    {!session.current && (
                      <button className="btn btn-outline btn-sm">
                        Завершить сессию
                      </button>
                    )}
                  </div>
                ))}
              </div>

              <div className="danger-zone">
                <h3>Опасная зона</h3>
                <div className="danger-actions">
                  <button className="btn btn-outline">
                    Завершить все сессии кроме текущей
                  </button>
                  <button className="btn btn-danger">
                    Удалить аккаунт
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
