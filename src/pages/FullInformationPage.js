import React, { useEffect } from 'react';  // Добавляем useEffect
import './FullInformationPage.css';  // Добавляем стили
import DocumentsSection from '../components/DocumentsSection'; 


const FullInformationPage = () => {
  useEffect(() => {
    // Когда компонент монтируется, прокручиваем страницу вверх
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="full-info-page-container">
      <h2>РАСКРЫТИЕ ИНФОРМАЦИИ</h2>
      <p>Содержание раздела:</p>

      <ul className="content-list">
        <li><a href="#documents-company">Документы компании</a></li>
        <li><a href="#general-info">Общая информация</a></li>
        <li><a href="#requisites">Реквизиты для расчетов</a></li>
        <li><a href="#links">Ссылки (Банк России и СРО)</a></li>
        <li><a href="#financial-ombudsman">Финансовый уполномоченный</a></li>
        <li><a href="#standards">Базовые стандарты</a></li>
        <li><a href="#accounting">Бухгалтерская отчетность</a></li>
        <li><a href="#nfo-list">Список участников НФО</a></li>
      </ul>
      <DocumentsSection />
    </div>
  );
};

export default FullInformationPage;
