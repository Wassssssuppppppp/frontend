import React from 'react';
import './BorrowerInfoPage.css';  // Добавьте стили для этой страницы

const BorrowerInfoPage = () => {
  return (
    <div className="borrower-info-page">
      <h1>Информация для заемщиков</h1>
      <p className="back-to-home">
        <a href="/">Главная</a>
      </p>

      <div className="borrower-documents">
        <div className="document-item">
          <a href="/infobo.pdf" target="_blank" rel="noopener noreferrer">
            <div className="document-preview">
            </div>
            <p className="document-title">Информация для заемщиков</p>
          </a>
        </div>

        <div className="document-item">
          <a href="/regl.pdf" target="_blank" rel="noopener noreferrer">
            <div className="document-preview">
            </div>
            <p className="document-title">Регламент рассмотрения обращений заемщиков</p>
          </a>
        </div>

        <div className="document-item">
          <a href="/otv.pdf" target="_blank" rel="noopener noreferrer">
            <div className="document-preview">
            </div>
            <p className="document-title">Ответы на часто задаваемые вопросы</p>
          </a>
        </div>
      </div>
    </div>
  );
};

export default BorrowerInfoPage;
