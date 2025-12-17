import React from 'react';
import './LinksSection.css';

const LinksSection = () => {
  return (
    <div className="links-container">
      <h3 id="links">Ссылки на сайт Банка России и СРО</h3>
      <p>
        <strong>Реестр субъектов рынка микрофинансирования:</strong>
        <a href="https://cbr.ru/microfinance/registry/" target="_blank" rel="noopener noreferrer">
          cbr.ru/microfinance/registry/
        </a>
      </p>
      <p>
        <strong>Интернет-приемная Банка России:</strong>
        <a href="https://cbr.ru/Reception/" target="_blank" rel="noopener noreferrer">
          cbr.ru/Reception/
        </a>
      </p>
      <p>
        <strong>ООО «МКК Звонкая монета» является членом саморегулируемой организации «Микрофинансирование и Развитие» (СРО «МиР»):</strong>
        <a href="http://rpmir.ru" target="_blank" rel="noopener noreferrer">
          rpmir.ru
        </a>
      </p>
    </div>
  );
};

export default LinksSection;
