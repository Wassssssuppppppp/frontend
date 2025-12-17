// src/components/PaymentDetails.js
import React from 'react';
import './PaymentDetails.css'; // Стили для компонента

const PaymentDetails = () => {
  return (
    <div className="payment-details-container">
      <h3 id="requisites">Реквизиты для расчетов</h3>

      <p><strong>Реквизиты:</strong> ПАО СБЕРБАНК</p>
      <p><strong>Расчетный счет:</strong> 407018104530000000075</p>
      <p><strong>БИК:</strong> 046126614</p>
      <p><strong>Корреспондентский счет:</strong> 30101810500000000614 в РЯЗАНСКОЕ ОТДЕЛЕНИЕ №8600 ПАО СБЕРБАНК</p>
    </div>
  );
};

export default PaymentDetails;
