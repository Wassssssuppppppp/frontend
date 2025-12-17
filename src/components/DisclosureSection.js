import React from 'react';
import { Link } from 'react-router-dom';  // Добавляем импорт для Link
import './DisclosureSection.css';


const DisclosureSection = () => {
  return (
    <div className="disclosure-container">
      <h2 className="disclosure-title">РАСКРЫТИЕ ИНФОРМАЦИИ</h2>
      <p className="disclosure-subtitle">
        Устав и внутренние документы компании, реквизиты для расчетов, финансовая отчетность, участники НФО, ссылки.
      </p>
      <Link to="/full-information">
        <button className="disclosure-button">ПОЛНАЯ ИНФОРМАЦИЯ</button>
      </Link>

      <div className="disclosure-grid">
        <div className="disclosure-column">
          <p>Полное фирменное наименование:<br/>Общество с ограниченной ответственностью «Микрокредитная компания «Beklla»</p>
          <p>Сокращенное наименование:<br/>ООО «МКК Beklla»</p>
          <p>ИНН:<br/>6234177442</p>
          <p>ОГРН:<br/>1186234003330</p>
          <p>Место нахождения:<br/>390333, Рязань, ул.Вокзальная 77, пом. Н76 ком. №1</p>
          <p>Генеральный директор:<br/>Сидоров Евгений Владимирович, назначен 03.12.2021</p>
          <p>Время работы:<br/>ПН-ПТ 9:00–19:00, СБ 10:00–16:00, ВС – Выходной</p>
          <p>Реестр МФО:<br/><a href="https://cbr.ru/microfinance/registry/" target="_blank" rel="noreferrer">cbr.ru/microfinance/registry/</a></p>
          <p>Интернет-приемная:<br/><a href="https://cbr.ru/Reception/" target="_blank" rel="noreferrer">cbr.ru/Reception/</a></p>
          <p>Сайт Банка России:<br/><a href="https://cbr.ru" target="_blank" rel="noreferrer">cbr.ru</a></p>
        </div>

        <div className="disclosure-column">
          <p>ООО «МКК Beklla» является членом СРО «МиР»</p>
          <p>Дата регистрации:<br/>09.06.2022</p>
          <p>Адрес офиса СРО:<br/>г. Москва, Орликов пер., д.10, стр.10, этаж 2, пом.11</p>
          <p>Сайт СРО:<br/><a href="https://rpmtir.ru" target="_blank" rel="noreferrer">rpmtir.ru</a></p>
          <p>Адрес:<br/>119017, г.Москва, Старомонетный пер., д.3</p>
          <p>Телефон:<br/><a href="tel:88002220010">8 (800) 222-00-10</a></p>
          <p>Сайт:<br/><a href="https://finombudsman.ru" target="_blank" rel="noreferrer">finombudsman.ru</a></p>
          <p>Банк России:</p>
          <p>Адрес:<br/>107010, г.Москва, ул.Неглинная, 10</p>
          <p>Телефон:<br/><a href="tel:88003333333">8 (800) 333-33-33</a></p>
        </div>
      </div>
    </div>
  );
};

export default DisclosureSection;
