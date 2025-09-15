import React, { useState } from 'react';
import './Pages.css';

const API = () => {
  const [selectedEndpoint, setSelectedEndpoint] = useState('users');
  const [method, setMethod] = useState('GET');
  const [requestBody, setRequestBody] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);
  const [requestHistory, setRequestHistory] = useState([]);

  const endpoints = {
    users: {
      path: '/api/users',
      methods: ['GET', 'POST', 'PUT', 'DELETE'],
      description: 'Управление пользователями'
    },
    products: {
      path: '/api/products',
      methods: ['GET', 'POST', 'PUT', 'DELETE'],
      description: 'Управление товарами'
    },
    orders: {
      path: '/api/orders',
      methods: ['GET', 'POST', 'PUT', 'DELETE'],
      description: 'Управление заказами'
    },
    auth: {
      path: '/api/auth',
      methods: ['POST'],
      description: 'Аутентификация'
    }
  };

  const sampleResponses = {
    'users-GET': {
      data: [
        { id: 1, name: 'Иван Иванов', email: 'ivan@test.ru', role: 'admin' },
        { id: 2, name: 'Мария Петрова', email: 'maria@test.ru', role: 'user' }
      ],
      total: 500,
      page: 1,
      limit: 10
    },
    'products-GET': {
      data: [
        { id: 1, name: 'Ноутбук Dell XPS', price: 85000, category: 'Электроника' },
        { id: 2, name: 'iPhone 15 Pro', price: 120000, category: 'Смартфоны' }
      ],
      total: 200,
      page: 1,
      limit: 10
    },
    'orders-GET': {
      data: [
        { id: 1, userId: 1, total: 85000, status: 'completed', date: '2025-09-15' },
        { id: 2, userId: 2, total: 120000, status: 'pending', date: '2025-09-16' }
      ],
      total: 2849,
      page: 1,
      limit: 10
    },
    'auth-POST': {
      token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
      user: { id: 1, email: 'admin@test.ru', role: 'admin' },
      expiresIn: 3600
    }
  };

  const sampleRequests = {
    'users-POST': JSON.stringify({
      name: 'Новый Пользователь',
      email: 'new@test.ru',
      role: 'user'
    }, null, 2),
    'products-POST': JSON.stringify({
      name: 'Новый товар',
      price: 50000,
      category: 'Электроника',
      description: 'Описание товара'
    }, null, 2),
    'orders-POST': JSON.stringify({
      userId: 1,
      items: [
        { productId: 1, quantity: 1, price: 85000 }
      ],
      shipping: {
        address: 'Москва, ул. Примерная, 1',
        method: 'courier'
      }
    }, null, 2),
    'auth-POST': JSON.stringify({
      email: 'admin@test.ru',
      password: '123456'
    }, null, 2)
  };

  const handleSendRequest = async () => {
    setLoading(true);

    // Симуляция API запроса
    const delay = Math.random() * 2000 + 500; // 0.5-2.5 секунды

    setTimeout(() => {
      const responseKey = `${selectedEndpoint}-${method}`;
      const mockResponse = sampleResponses[responseKey] || { message: 'Запрос обработан успешно' };

      const requestData = {
        id: Date.now(),
        timestamp: new Date().toISOString(),
        method,
        url: endpoints[selectedEndpoint].path,
        body: requestBody || undefined,
        response: mockResponse,
        status: method === 'DELETE' ? 204 : 200,
        duration: Math.round(delay)
      };

      setResponse(JSON.stringify(mockResponse, null, 2));
      setRequestHistory(prev => [requestData, ...prev.slice(0, 9)]);
      setLoading(false);
    }, delay);
  };

  const loadSampleRequest = () => {
    const sampleKey = `${selectedEndpoint}-${method}`;
    const sample = sampleRequests[sampleKey];
    if (sample) {
      setRequestBody(sample);
    }
  };

  return (
    <div className="api-page">
      <div className="page-header">
        <h1>API Playground</h1>
        <p>Тестирование REST API эндпоинтов</p>
      </div>

      <div className="api-layout">
        <div className="api-sidebar">
          <h3>Эндпоинты</h3>
          <div className="endpoints-list">
            {Object.entries(endpoints).map(([key, endpoint]) => (
              <div
                key={key}
                className={`endpoint-item ${selectedEndpoint === key ? 'active' : ''}`}
                onClick={() => setSelectedEndpoint(key)}
              >
                <div className="endpoint-path">{endpoint.path}</div>
                <div className="endpoint-description">{endpoint.description}</div>
                <div className="endpoint-methods">
                  {endpoint.methods.map(m => (
                    <span key={m} className={`method-badge method-${m.toLowerCase()}`}>
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="api-main">
          <div className="request-builder">
            <div className="request-header">
              <div className="method-selector">
                <select
                  value={method}
                  onChange={(e) => setMethod(e.target.value)}
                  className="form-input"
                >
                  {endpoints[selectedEndpoint].methods.map(m => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </div>
              <div className="url-input">
                <input
                  type="text"
                  className="form-input"
                  value={endpoints[selectedEndpoint].path}
                  readOnly
                />
              </div>
              <button
                onClick={handleSendRequest}
                className={`btn btn-primary ${loading ? 'loading' : ''}`}
                disabled={loading}
              >
                {loading ? 'Отправка...' : 'Отправить'}
              </button>
            </div>

            {(method === 'POST' || method === 'PUT') && (
              <div className="request-body">
                <div className="body-header">
                  <h4>Тело запроса (JSON)</h4>
                  <button
                    onClick={loadSampleRequest}
                    className="btn btn-outline btn-sm"
                  >
                    Загрузить пример
                  </button>
                </div>
                <textarea
                  className="form-textarea"
                  value={requestBody}
                  onChange={(e) => setRequestBody(e.target.value)}
                  placeholder="Введите JSON данные..."
                  rows={10}
                />
              </div>
            )}
          </div>

          <div className="response-section">
            <h4>Ответ сервера</h4>
            <div className="response-container">
              {loading ? (
                <div className="loading-response">
                  <div className="spinner"></div>
                  <p>Отправка запроса...</p>
                </div>
              ) : (
                <pre className="response-content">
                  {response || 'Ответ появится здесь после отправки запроса'}
                </pre>
              )}
            </div>
          </div>

          {requestHistory.length > 0 && (
            <div className="history-section">
              <h4>История запросов</h4>
              <div className="history-list">
                {requestHistory.map(request => (
                  <div key={request.id} className="history-item">
                    <div className="history-header">
                      <span className={`method-badge method-${request.method.toLowerCase()}`}>
                        {request.method}
                      </span>
                      <span className="history-url">{request.url}</span>
                      <span className={`status-badge status-${request.status}`}>
                        {request.status}
                      </span>
                      <span className="history-duration">{request.duration}ms</span>
                      <span className="history-time">
                        {new Date(request.timestamp).toLocaleTimeString()}
                      </span>
                    </div>
                    <div className="history-content">
                      <pre>{JSON.stringify(request.response, null, 2)}</pre>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default API;
