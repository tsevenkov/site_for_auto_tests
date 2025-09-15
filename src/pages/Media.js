import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import './Pages.css';

import defaultProductImg from '../img/original.jpeg';

const Media = () => {
  const [uploadedFiles, setUploadedFiles] = useState([]);

  // 2) Генерация галереи с использованием одного локального фото для всех
  const [gallery] = useState(
    Array.from({ length: 100 }, (_, i) => ({
      id: i + 1,
      // подставляем локальное изображение вместо picsum
      url: defaultProductImg, // единое фото для всех карточек [2][1]
      name: `Товар ${i + 1}.jpg`,
      size: Math.floor(Math.random() * 5000000) + 100000,
      uploadDate: new Date(Date.now() - Math.random() * 10000000000).toLocaleDateString('ru-RU')
    }))
  );

  const [selectedImage, setSelectedImage] = useState(null);

  const onDrop = useCallback((acceptedFiles) => {
    const newFiles = acceptedFiles.map(file => ({
      id: Date.now() + Math.random(),
      file,
      name: file.name,
      size: file.size,
      type: file.type,
      preview: URL.createObjectURL(file),
      uploadProgress: 0,
      uploaded: false
    }));
    setUploadedFiles(prev => [...prev, ...newFiles]);
    newFiles.forEach(fileObj => {
      simulateUpload(fileObj.id);
    });
  }, []);

  const simulateUpload = (fileId) => {
    const interval = setInterval(() => {
      setUploadedFiles(prev => prev.map(file => {
        if (file.id === fileId) {
          const newProgress = Math.min(file.uploadProgress + Math.random() * 30, 100);
          return {
            ...file,
            uploadProgress: newProgress,
            uploaded: newProgress === 100
          };
        }
        return file;
      }));
    }, 500);

    setTimeout(() => {
      clearInterval(interval);
      setUploadedFiles(prev => prev.map(file =>
        file.id === fileId ? { ...file, uploadProgress: 100, uploaded: true } : file
      ));
    }, 3000);
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif'],
      'video/*': ['.mp4', '.avi', '.mov'],
      'application/pdf': ['.pdf'],
      'text/*': ['.txt', '.doc', '.docx']
    },
    maxSize: 10 * 1024 * 1024,
    multiple: true
  });

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const removeFile = (fileId) => {
    setUploadedFiles(prev => prev.filter(file => file.id !== fileId));
  };

  return (
    <div className="media-page">
      <div className="page-header">
        <h1>Медиа файлы</h1>
        <p>Загрузка, управление и просмотр файлов</p>
      </div>

      {/* Зона загрузки */}
      <section className="upload-section">
        <h2>Загрузка файлов</h2>
        <div
          {...getRootProps()}
          className={`dropzone ${isDragActive ? 'active' : ''}`}
        >
          <input {...getInputProps()} />
          <div className="dropzone-content">
            <div className="dropzone-icon">📁</div>
            {isDragActive ? (
              <p>Отпустите файлы здесь...</p>
            ) : (
              <>
                <p>Перетащите файлы сюда или нажмите для выбора</p>
                <small>Поддерживаются изображения, видео, PDF и текстовые файлы до 10MB</small>
              </>
            )}
          </div>
        </div>

        {/* Загруженные файлы */}
        {uploadedFiles.length > 0 && (
          <div className="uploaded-files">
            <h3>Загруженные файлы ({uploadedFiles.length})</h3>
            <div className="files-list">
              {uploadedFiles.map(file => (
                <div key={file.id} className="file-item">
                  <div className="file-preview">
                    {file.type.startsWith('image/') ? (
                      // приоритизируем превью загруженного изображения, при его отсутствии fallback на defaultProductImg
                      <img src={file.preview || defaultProductImg} alt={file.name} /> 
                    ) : (
                      <div className="file-icon">
                        {file.type.includes('pdf') ? '📄' :
                         file.type.startsWith('video/') ? '🎥' : '📄'}
                      </div>
                    )}
                  </div>
                  <div className="file-info">
                    <div className="file-name">{file.name}</div>
                    <div className="file-size">{formatFileSize(file.size)}</div>
                    <div className="file-progress">
                      <div
                        className="progress-bar"
                        style={{ width: `${file.uploadProgress}%` }}
                      />
                      <span className="progress-text">
                        {file.uploaded ? 'Загружено' : `${Math.round(file.uploadProgress)}%`}
                      </span>
                    </div>
                  </div>
                  <button
                    className="remove-file"
                    onClick={() => removeFile(file.id)}
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Галерея */}
      <section className="gallery-section">
        <h2>Галерея изображений</h2>
        <p>Коллекция из {gallery.length} изображений для тестирования</p>

        <div className="gallery-grid">
          {gallery.map(image => (
            <div
              key={image.id}
              className="gallery-item"
              onClick={() => setSelectedImage(image)}
            >
              <img
                src={image.url} // теперь это локальное фото для всех элементов
                alt={image.name}
                loading="lazy"
              />
              <div className="gallery-overlay">
                <div className="gallery-info">
                  <div className="image-name">{image.name}</div>
                  <div className="image-size">{formatFileSize(image.size)}</div>
                  <div className="image-date">{image.uploadDate}</div>
                </div>
                <div className="gallery-actions">
                  <button className="btn btn-sm">👁️</button>
                  <button className="btn btn-sm">📥</button>
                  <button className="btn btn-sm">🗑️</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Модальное окно для просмотра изображения */}
      {selectedImage && (
        <div className="image-modal" onClick={() => setSelectedImage(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{selectedImage.name}</h3>
              <button
                className="close-button"
                onClick={() => setSelectedImage(null)}
              >
                ✕
              </button>
            </div>
            <div className="modal-body">
              <img
                src={selectedImage.url}
                alt={selectedImage.name}
                className="modal-image"
              />
              <div className="image-details">
                <div className="detail-row">
                  <strong>Размер:</strong> {formatFileSize(selectedImage.size)}
                </div>
                <div className="detail-row">
                  <strong>Дата загрузки:</strong> {selectedImage.uploadDate}
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-outline">Скачать</button>
              <button className="btn btn-primary">Использовать</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Media;