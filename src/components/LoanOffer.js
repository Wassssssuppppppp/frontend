// src/components/LoanOffer.js
import React from 'react';
import './LoanOffer.css';  // Подключаем стили для нового блока

const LoanOffer = () => {
  return (
    <div className="loan-offer">
      <div className="loan-offer-content">
        <h1>Деньги под залог авто/ПТС в вашем городе</h1>
        <p>При наличии ПТС транспортное средство остаётся у собственника!</p>
        <button className="loan-button">Получить деньги</button>
      </div>
    </div>
  );
};

export default LoanOffer;
