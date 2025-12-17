import React from 'react';
import './FinancialOmbudsman.css';  // Импортируем стили для этого компонента

const FinancialOmbudsman = () => {
  return (
    <div className="financial-ombudsman-container">
      <h3 id="financial-ombudsman">Финансовый уполномоченный</h3>
      <p>
        Потребитель финансовых услуг вправе направить обращение финансовому уполномоченному в соответствии со ст.ст. 15 – 19 Федерального закона от 4 июня 2018 года N 123-ФЗ "О финансовом уполномоченном по правам потребителей финансовых услуг".
      </p>
      <p><strong>Адрес:</strong> 119017, г.Москва, Старомонетный пер., д.3</p>
      <p><strong>Телефон:</strong> 8 (800) 200-00-10</p>
      <p><strong>Сайт:</strong> <a href="https://finombudsman.ru" target="_blank" rel="noopener noreferrer">finombudsman.ru</a></p>
    </div>
  );
};

export default FinancialOmbudsman;
