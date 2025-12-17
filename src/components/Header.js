import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Header.css'; // Подключаем стили

const Header = () => {
  const [region, setRegion] = useState("Рязань");
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Массив городов
  const cities = [
    "Белгород",
    "Брянск",
    "Курск",
    "Липецк",
    "Пенза",
    "Рязань",
    "Севастополь",
    "Симферополь",
    "Смоленск",
    "Тверь"
  ];

  const addresses = {
    "Белгород": "г.Белгород, ул.Студенческая д.23, оф.21а",
    "Брянск": "г.Брянск, ул.Дуки 69, оф.402, 4 этаж",
    "Курск": "г.Курск, ул.Дзержинского 9А, оф.308",
    "Липецк": "г.Липецк, пр-т Победы 29, оф.507",
    "Пенза": "г. Пенза, ул.Володарского 11, оф.2",
    "Рязань": "г.Рязань, Первомайский пр-т, д.40, корп.1, Н3",
    "Севастополь": "г.Севастополь, ул.Рыбаков 7, оф.154А",
    "Симферополь": "г.Симферополь, ул.Морозова 14, оф.9",
    "Смоленск": "г.Смоленск, ул.Нормандия-Неман 35, второй этаж",
    "Тверь": "г.Тверь, бульвар Цанова, д.1Б, оф.211",
  };

  const toggleModal = () => setIsModalOpen(!isModalOpen);


  const handleCitySelect = (city) => {
    setRegion(city);
    toggleModal();
  };

  return (
    <header className="header">
      <div className="logo">
        <Link to="/">
          <img src="/logo.png" alt="Logo" />
        </Link>
      </div>
<Link to="/login">
  <button className="login-button">Войти</button>
</Link>

      <div className="header-center">
        <span>Ваш регион: {region}</span>

        <button className="region-select" onClick={toggleModal}>
          Сменить регион
        </button>
      </div>
      <div className="header-right">
        <span>8 800 700-75-25</span>
        <p>{addresses[region]}</p>
        <span className="hours">Пн-Пт 9:00-19:00, Сб 10:00-16:00, Вс выходной</span>
      </div>


      {isModalOpen && (
        <div className="modal">
          <div className="modal-content">
            <h2>Выберите город</h2>
            <ul>
              {cities.map((city, index) => (
                <li key={index} onClick={() => handleCitySelect(city)}>
                  {city}
                </li>
              ))}
            </ul>
            <button className="close-modal" onClick={toggleModal}>
              Отмена
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
