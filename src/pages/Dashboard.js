import React, { useState, useEffect } from 'react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import './Pages.css';

const Dashboard = () => {
  const [dateRange, setDateRange] = useState('7d');
  const [kpiData] = useState({
    users: { value: 15487, change: +12.5, trend: 'up' },
    orders: { value: 2849, change: +8.3, trend: 'up' },
    revenue: { value: 1247300, change: -2.1, trend: 'down' },
    conversion: { value: 3.2, change: +0.5, trend: 'up' },
    pageviews: { value: 89234, change: +15.7, trend: 'up' },
    bounceRate: { value: 45.8, change: -3.2, trend: 'down' },
    avgSession: { value: 245, change: +12.1, trend: 'up' },
    satisfaction: { value: 4.6, change: +0.3, trend: 'up' }
  });

  const [chartData] = useState([
    { name: 'Пн', users: 4000, orders: 240, revenue: 124000 },
    { name: 'Вт', users: 3000, orders: 139, revenue: 98000 },
    { name: 'Ср', users: 2000, orders: 980, revenue: 156000 },
    { name: 'Чт', users: 2780, orders: 390, revenue: 187000 },
    { name: 'Пт', users: 1890, orders: 480, revenue: 234000 },
    { name: 'Сб', users: 2390, orders: 380, revenue: 198000 },
    { name: 'Вс', users: 3490, orders: 430, revenue: 176000 }
  ]);

  const [pieData] = useState([
    { name: 'Электроника', value: 35, color: '#21808d' },
    { name: 'Одежда', value: 25, color: '#a84b2f' },
    { name: 'Дом', value: 20, color: '#4caf50' },
    { name: 'Спорт', value: 12, color: '#ff9800' },
    { name: 'Книги', value: 8, color: '#9c27b0' }
  ]);

  const [tasks, setTasks] = useState([
    { id: 1, title: 'Обновить каталог товаров', priority: 'high', status: 'pending', assignee: 'Иван И.', dueDate: '2025-09-20' },
    { id: 2, title: 'Провести A/B тест кнопки покупки', priority: 'medium', status: 'in-progress', assignee: 'Мария С.', dueDate: '2025-09-18' },
    { id: 3, title: 'Написать автотесты для корзины', priority: 'high', status: 'pending', assignee: 'Алексей К.', dueDate: '2025-09-22' },
    { id: 4, title: 'Оптимизировать загрузку изображений', priority: 'low', status: 'completed', assignee: 'Елена Р.', dueDate: '2025-09-15' },
    { id: 5, title: 'Добавить новые фильтры в каталог', priority: 'medium', status: 'in-progress', assignee: 'Дмитрий Л.', dueDate: '2025-09-25' }
  ]);

  const [notifications] = useState([
    { id: 1, type: 'success', message: 'Заказ #12847 успешно обработан', time: '2 мин назад' },
    { id: 2, type: 'warning', message: 'Низкий остаток товара "iPhone 15"', time: '15 мин назад' },
    { id: 3, type: 'info', message: 'Новый пользователь зарегистрировался', time: '1 час назад' },
    { id: 4, type: 'error', message: 'Ошибка в платежном модуле', time: '2 часа назад' },
    { id: 5, type: 'success', message: 'Резервное копирование завершено', time: '3 часа назад' }
  ]);

  const formatNumber = (num) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
  };

  const formatCurrency = (num) => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(num);
  };

  return (
    <div className="dashboard-page">
      <div className="page-header">
        <h1>Дашборд аналитики</h1>
        <p>Ключевые метрики и показатели эффективности</p>

        <div className="dashboard-controls">
          <select 
            value={dateRange} 
            onChange={(e) => setDateRange(e.target.value)}
            className="form-input"
          >
            <option value="1d">Последний день</option>
            <option value="7d">Последние 7 дней</option>
            <option value="30d">Последние 30 дней</option>
            <option value="90d">Последние 3 месяца</option>
          </select>

          <button className="btn btn-outline">📊 Экспорт отчета</button>
          <button className="btn btn-primary">🔄 Обновить данные</button>
        </div>
      </div>

      {/* KPI Cards */}
      <section className="kpi-section">
        <div className="kpi-grid">
          <div className="kpi-card">
            <div className="kpi-header">
              <h3>Пользователи</h3>
              <span className="kpi-icon">👥</span>
            </div>
            <div className="kpi-value">{formatNumber(kpiData.users.value)}</div>
            <div className={`kpi-change ${kpiData.users.trend}`}>
              {kpiData.users.change > 0 ? '↗️' : '↘️'} {Math.abs(kpiData.users.change)}%
            </div>
          </div>

          <div className="kpi-card">
            <div className="kpi-header">
              <h3>Заказы</h3>
              <span className="kpi-icon">📦</span>
            </div>
            <div className="kpi-value">{formatNumber(kpiData.orders.value)}</div>
            <div className={`kpi-change ${kpiData.orders.trend}`}>
              {kpiData.orders.change > 0 ? '↗️' : '↘️'} {Math.abs(kpiData.orders.change)}%
            </div>
          </div>

          <div className="kpi-card">
            <div className="kpi-header">
              <h3>Выручка</h3>
              <span className="kpi-icon">💰</span>
            </div>
            <div className="kpi-value">{formatCurrency(kpiData.revenue.value)}</div>
            <div className={`kpi-change ${kpiData.revenue.trend}`}>
              {kpiData.revenue.change > 0 ? '↗️' : '↘️'} {Math.abs(kpiData.revenue.change)}%
            </div>
          </div>

          <div className="kpi-card">
            <div className="kpi-header">
              <h3>Конверсия</h3>
              <span className="kpi-icon">🎯</span>
            </div>
            <div className="kpi-value">{kpiData.conversion.value}%</div>
            <div className={`kpi-change ${kpiData.conversion.trend}`}>
              {kpiData.conversion.change > 0 ? '↗️' : '↘️'} {Math.abs(kpiData.conversion.change)}%
            </div>
          </div>

          <div className="kpi-card">
            <div className="kpi-header">
              <h3>Просмотры</h3>
              <span className="kpi-icon">👁️</span>
            </div>
            <div className="kpi-value">{formatNumber(kpiData.pageviews.value)}</div>
            <div className={`kpi-change ${kpiData.pageviews.trend}`}>
              {kpiData.pageviews.change > 0 ? '↗️' : '↘️'} {Math.abs(kpiData.pageviews.change)}%
            </div>
          </div>

          <div className="kpi-card">
            <div className="kpi-header">
              <h3>Отказы</h3>
              <span className="kpi-icon">🚪</span>
            </div>
            <div className="kpi-value">{kpiData.bounceRate.value}%</div>
            <div className={`kpi-change ${kpiData.bounceRate.trend}`}>
              {kpiData.bounceRate.change > 0 ? '↗️' : '↘️'} {Math.abs(kpiData.bounceRate.change)}%
            </div>
          </div>

          <div className="kpi-card">
            <div className="kpi-header">
              <h3>Сессия</h3>
              <span className="kpi-icon">⏱️</span>
            </div>
            <div className="kpi-value">{kpiData.avgSession.value}с</div>
            <div className={`kpi-change ${kpiData.avgSession.trend}`}>
              {kpiData.avgSession.change > 0 ? '↗️' : '↘️'} {Math.abs(kpiData.avgSession.change)}%
            </div>
          </div>

          <div className="kpi-card">
            <div className="kpi-header">
              <h3>Рейтинг</h3>
              <span className="kpi-icon">⭐</span>
            </div>
            <div className="kpi-value">{kpiData.satisfaction.value}/5</div>
            <div className={`kpi-change ${kpiData.satisfaction.trend}`}>
              {kpiData.satisfaction.change > 0 ? '↗️' : '↘️'} {Math.abs(kpiData.satisfaction.change)}
            </div>
          </div>
        </div>
      </section>

      {/* Charts */}
      <section className="charts-section">
        <div className="charts-grid">
          <div className="chart-card">
            <div className="chart-header">
              <h3>Трафик по дням</h3>
              <div className="chart-legend">
                <span className="legend-item">
                  <span className="legend-color" style={{backgroundColor: '#21808d'}}></span>
                  Пользователи
                </span>
                <span className="legend-item">
                  <span className="legend-color" style={{backgroundColor: '#a84b2f'}}></span>
                  Заказы
                </span>
              </div>
            </div>
            <div className="chart-content">
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="users" stroke="#21808d" strokeWidth={2} />
                  <Line type="monotone" dataKey="orders" stroke="#a84b2f" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="chart-card">
            <div className="chart-header">
              <h3>Выручка по дням</h3>
            </div>
            <div className="chart-content">
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip formatter={(value) => formatCurrency(value)} />
                  <Bar dataKey="revenue" fill="#21808d" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="chart-card">
            <div className="chart-header">
              <h3>Продажи по категориям</h3>
            </div>
            <div className="chart-content">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </section>

      {/* Tasks and Notifications */}
      <section className="dashboard-widgets">
        <div className="widgets-grid">
          <div className="widget-card">
            <div className="widget-header">
              <h3>Задачи</h3>
              <button className="btn btn-sm">+ Добавить</button>
            </div>
            <div className="tasks-list">
              {tasks.map(task => (
                <div key={task.id} className={`task-item priority-${task.priority} status-${task.status}`}>
                  <div className="task-content">
                    <div className="task-title">{task.title}</div>
                    <div className="task-meta">
                      <span className="task-assignee">👤 {task.assignee}</span>
                      <span className="task-date">📅 {task.dueDate}</span>
                    </div>
                  </div>
                  <div className={`task-status status-${task.status}`}>
                    {task.status === 'completed' ? '✅' : 
                     task.status === 'in-progress' ? '🔄' : '⏳'}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="widget-card">
            <div className="widget-header">
              <h3>Уведомления</h3>
              <button className="btn btn-sm">Все прочитано</button>
            </div>
            <div className="notifications-list">
              {notifications.map(notification => (
                <div key={notification.id} className={`notification-item type-${notification.type}`}>
                  <div className={`notification-icon type-${notification.type}`}>
                    {notification.type === 'success' ? '✅' :
                     notification.type === 'warning' ? '⚠️' :
                     notification.type === 'error' ? '❌' : 'ℹ️'}
                  </div>
                  <div className="notification-content">
                    <div className="notification-message">{notification.message}</div>
                    <div className="notification-time">{notification.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
