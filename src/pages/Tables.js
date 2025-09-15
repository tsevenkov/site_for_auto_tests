import React, { useState, useEffect, useMemo } from 'react';
import './Pages.css';

const Tables = () => {
  const [users, setUsers] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [sortField, setSortField] = useState('');
  const [sortDirection, setSortDirection] = useState('asc');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUsers, setSelectedUsers] = useState(new Set());

  // Генерация тестовых данных
  useEffect(() => {
    const generateUsers = () => {
      const names = ['Александр', 'Елена', 'Дмитрий', 'Анна', 'Сергей', 'Мария', 'Андрей', 'Ольга'];
      const surnames = ['Иванов', 'Петров', 'Сидоров', 'Козлов', 'Волков', 'Смирнов', 'Попов'];
      const cities = ['Москва', 'СПб', 'Новосибирск', 'Екатеринбург', 'Казань', 'Челябинск'];
      const roles = ['Пользователь', 'Модератор', 'Администратор'];
      const statuses = ['Активен', 'Неактивен', 'Заблокирован'];

      return Array.from({ length: 500 }, (_, i) => ({
        id: i + 1,
        name: `${names[Math.floor(Math.random() * names.length)]} ${surnames[Math.floor(Math.random() * surnames.length)]}`,
        email: `user${i + 1}@test.ru`,
        role: roles[Math.floor(Math.random() * roles.length)],
        status: statuses[Math.floor(Math.random() * statuses.length)],
        city: cities[Math.floor(Math.random() * cities.length)],
        registrationDate: new Date(2023 + Math.random() * 2, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28)).toLocaleDateString('ru-RU')
      }));
    };

    setUsers(generateUsers());
  }, []);

  // Фильтрация и поиск
  const filteredUsers = useMemo(() => {
    let filtered = users;

    if (searchTerm) {
      filtered = filtered.filter(user =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.city.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (sortField) {
      filtered.sort((a, b) => {
        if (sortDirection === 'asc') {
          return a[sortField] > b[sortField] ? 1 : -1;
        } else {
          return a[sortField] < b[sortField] ? 1 : -1;
        }
      });
    }

    return filtered;
  }, [users, searchTerm, sortField, sortDirection]);

  // Пагинация
  const paginatedUsers = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredUsers.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredUsers, currentPage, itemsPerPage]);

  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedUsers(new Set(paginatedUsers.map(user => user.id)));
    } else {
      setSelectedUsers(new Set());
    }
  };

  const handleSelectUser = (userId, checked) => {
    const newSelected = new Set(selectedUsers);
    if (checked) {
      newSelected.add(userId);
    } else {
      newSelected.delete(userId);
    }
    setSelectedUsers(newSelected);
  };

  return (
    <div className="tables-page">
      <div className="page-header">
        <h1>Таблицы данных</h1>
        <p>Интерактивные таблицы с сортировкой, фильтрацией и пагинацией</p>
      </div>

      {/* Панель управления */}
      <div className="table-controls">
        <div className="search-group">
          <input
            type="text"
            className="form-input"
            placeholder="Поиск пользователей..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="items-per-page">
          <label>Показать:</label>
          <select
            value={itemsPerPage}
            onChange={(e) => setItemsPerPage(Number(e.target.value))}
            className="form-input"
          >
            <option value={10}>10</option>
            <option value={25}>25</option>
            <option value={50}>50</option>
            <option value={100}>100</option>
          </select>
        </div>

        {selectedUsers.size > 0 && (
          <div className="bulk-actions">
            <span>Выбрано: {selectedUsers.size}</span>
            <button className="btn btn-outline btn-sm">Удалить</button>
            <button className="btn btn-outline btn-sm">Экспорт</button>
          </div>
        )}
      </div>

      {/* Таблица */}
      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>
                <input
                  type="checkbox"
                  checked={selectedUsers.size === paginatedUsers.length && paginatedUsers.length > 0}
                  onChange={handleSelectAll}
                />
              </th>
              <th 
                className="sortable"
                onClick={() => handleSort('id')}
              >
                ID {sortField === 'id' && (sortDirection === 'asc' ? '↑' : '↓')}
              </th>
              <th 
                className="sortable"
                onClick={() => handleSort('name')}
              >
                Имя {sortField === 'name' && (sortDirection === 'asc' ? '↑' : '↓')}
              </th>
              <th 
                className="sortable"
                onClick={() => handleSort('email')}
              >
                Email {sortField === 'email' && (sortDirection === 'asc' ? '↑' : '↓')}
              </th>
              <th 
                className="sortable"
                onClick={() => handleSort('role')}
              >
                Роль {sortField === 'role' && (sortDirection === 'asc' ? '↑' : '↓')}
              </th>
              <th 
                className="sortable"
                onClick={() => handleSort('status')}
              >
                Статус {sortField === 'status' && (sortDirection === 'asc' ? '↑' : '↓')}
              </th>
              <th 
                className="sortable"
                onClick={() => handleSort('city')}
              >
                Город {sortField === 'city' && (sortDirection === 'asc' ? '↑' : '↓')}
              </th>
              <th>Дата регистрации</th>
              <th>Действия</th>
            </tr>
          </thead>
          <tbody>
            {paginatedUsers.map(user => (
              <tr key={user.id}>
                <td>
                  <input
                    type="checkbox"
                    checked={selectedUsers.has(user.id)}
                    onChange={(e) => handleSelectUser(user.id, e.target.checked)}
                  />
                </td>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>
                  <span className={`badge badge-${user.role.toLowerCase()}`}>
                    {user.role}
                  </span>
                </td>
                <td>
                  <span className={`status status-${user.status.toLowerCase().replace('ё', 'е')}`}>
                    {user.status}
                  </span>
                </td>
                <td>{user.city}</td>
                <td>{user.registrationDate}</td>
                <td>
                  <div className="action-buttons">
                    <button className="btn btn-sm">✏️</button>
                    <button className="btn btn-sm">🗑️</button>
                    <button className="btn btn-sm">👁️</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Пагинация */}
      <div className="pagination">
        <button 
          className="btn btn-outline"
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
        >
          Предыдущая
        </button>

        <div className="page-numbers">
          {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
            let pageNum;
            if (totalPages <= 5) {
              pageNum = i + 1;
            } else if (currentPage <= 3) {
              pageNum = i + 1;
            } else if (currentPage >= totalPages - 2) {
              pageNum = totalPages - 4 + i;
            } else {
              pageNum = currentPage - 2 + i;
            }

            return (
              <button
                key={pageNum}
                className={`btn ${currentPage === pageNum ? 'btn-primary' : 'btn-outline'}`}
                onClick={() => setCurrentPage(pageNum)}
              >
                {pageNum}
              </button>
            );
          })}
        </div>

        <button 
          className="btn btn-outline"
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(currentPage + 1)}
        >
          Следующая
        </button>
      </div>

      <div className="table-info">
        Показано {paginatedUsers.length} из {filteredUsers.length} записей
        {searchTerm && ` (отфильтровано из ${users.length})`}
      </div>
    </div>
  );
};

export default Tables;
