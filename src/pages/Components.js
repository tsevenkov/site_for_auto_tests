import React, { useState } from 'react';
import './Pages.css';

const Components = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('tab1');
  const [accordionOpen, setAccordionOpen] = useState({});
  const [progress, setProgress] = useState(50);
  const [selectedFiles, setSelectedFiles] = useState([]);

  const toggleAccordion = (id) => {
    setAccordionOpen(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="components-page">
      <div className="page-header">
        <h1>UI Компоненты</h1>
        <p>Коллекция интерактивных элементов интерфейса для тестирования</p>
      </div>

      {/* Модальные окна */}
      <section className="component-section">
        <h2>Модальные окна</h2>
        <div className="component-grid">
          <button 
            className="btn btn-primary" 
            onClick={() => setModalOpen(true)}
          >
            Открыть модальное окно
          </button>
        </div>
      </section>

      {/* Вкладки */}
      <section className="component-section">
        <h2>Вкладки</h2>
        <div className="tabs">
          <div className="tabs-list">
            <button 
              className={`tab-button ${activeTab === 'tab1' ? 'active' : ''}`}
              onClick={() => setActiveTab('tab1')}
            >
              Вкладка 1
            </button>
            <button 
              className={`tab-button ${activeTab === 'tab2' ? 'active' : ''}`}
              onClick={() => setActiveTab('tab2')}
            >
              Вкладка 2
            </button>
            <button 
              className={`tab-button ${activeTab === 'tab3' ? 'active' : ''}`}
              onClick={() => setActiveTab('tab3')}
            >
              Вкладка 3
            </button>
          </div>
          <div className="tab-content">
            {activeTab === 'tab1' && <div>Содержимое первой вкладки</div>}
            {activeTab === 'tab2' && <div>Содержимое второй вкладки</div>}
            {activeTab === 'tab3' && <div>Содержимое третьей вкладки</div>}
          </div>
        </div>
      </section>

      {/* Аккордеон */}
      <section className="component-section">
        <h2>Аккордеон</h2>
        <div className="accordion">
          {[1, 2, 3].map(num => (
            <div key={num} className="accordion-item">
              <button 
                className="accordion-header"
                onClick={() => toggleAccordion(`accordion${num}`)}
              >
                Аккордеон {num}
                <span className={`accordion-icon ${accordionOpen[`accordion${num}`] ? 'open' : ''}`}>
                  ▼
                </span>
              </button>
              {accordionOpen[`accordion${num}`] && (
                <div className="accordion-content">
                  Содержимое аккордеона {num}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Прогресс бары */}
      <section className="component-section">
        <h2>Прогресс бары</h2>
        <div className="progress-container">
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{width: `${progress}%`}}
            />
          </div>
          <div className="progress-controls">
            <button onClick={() => setProgress(Math.max(0, progress - 10))}>
              -10%
            </button>
            <span>{progress}%</span>
            <button onClick={() => setProgress(Math.min(100, progress + 10))}>
              +10%
            </button>
          </div>
        </div>
      </section>

      {/* Модальное окно */}
      {modalOpen && (
        <div className="modal-overlay" onClick={() => setModalOpen(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Модальное окно</h3>
              <button onClick={() => setModalOpen(false)}>✕</button>
            </div>
            <div className="modal-body">
              <p>Это пример модального окна для тестирования.</p>
            </div>
            <div className="modal-footer">
              <button className="btn btn-outline" onClick={() => setModalOpen(false)}>
                Отмена
              </button>
              <button className="btn btn-primary" onClick={() => setModalOpen(false)}>
                OK
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Components;
