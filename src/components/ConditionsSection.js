import React from 'react';
import './ConditionsSection.css';  
import { Link } from 'react-router-dom';

const ConditionsSection = () => {
  return (
    <div className="conditions-container">
      <div className="conditions-column">
        <h3>Условия займа</h3>
        <ul>
          <li>Сумма займа: от 10 тыс. до 5 млн. рублей</li>
          <li>Срок займа: 1/36 месяцев</li>
          <li>Досрочное погашение в любой день без комиссии и штрафов</li>
        </ul>
      </div>

      <div className="conditions-column">
        <h3>Требования к заемщику</h3>
        <ul>
          <li>Гражданство РФ</li>
          <li>Возраст 18-70 лет</li>
        </ul>
      </div>

      <div className="conditions-column">
        <h3>Документы</h3>
        <ul>
          <li>Паспорт РФ</li>
          <li>Паспорт транспортного средства (ПТС)</li>
          <li>Свидетельство о регистрации транспортного средства (СТС)</li>
        </ul>
      </div>


      <div className="transport-container">
        <h2 className="section-title">Возможности</h2>
        <div className="transport-images">
          <img src="/Transport.png" alt="Транспорт" className="transport-image" />
        </div>
        <div className="transport-labels">
          <p className="transport-label">Легковое авто</p>
          <p className="transport-label">Мототехника</p>
          <p className="transport-label">Водный транспорт</p>
          <p className="transport-label">Спецтехника</p>
        </div>
        

<Link to="/borrower-info" className="info-btn">
  Информация для заемщиков
</Link>
      </div>
    </div>
  );
};

export default ConditionsSection;
