// src/components/GeneralInformation.js
import React from 'react';
import './GeneralInformation.css';  // Стили для нового компонента

const GeneralInformation = () => {
  return (
    <div className="general-info-container">
      <h3 id="general-info">Общая информация</h3>
      
      <p><strong>Полное фирменное наименование:</strong> Общество с ограниченной ответственностью «Микрокредитная компания «Beklla»</p>
      <p><strong>Сокращенное наименование:</strong> ООО «МКК Beklla»</p>
      <p><strong>Регистрационный номер записи Банка России в реестре МФО:</strong> 2203555009857 от 04.05.2022</p>
      <p><strong>ОГРН:</strong> 1186234003330</p>
      <p><strong>ИНН:</strong> 623417742</p>
      <p><strong>Место нахождения:</strong> 390333, Рязань, ул.Вокзальная 77, пом. H76 ком.1</p>
      <p><strong>Генеральный директор:</strong> Сидоров Евгений Владимирович, назначен на должность 03.12.2021</p>
    </div>
  );
};

export default GeneralInformation;
