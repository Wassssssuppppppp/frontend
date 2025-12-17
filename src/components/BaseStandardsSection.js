import React from 'react';
import './BaseStandardsSection.css';

const baseStandards = [
  { title: "БАЗОВЫЙ СТАНДАРТ совершенствования микрофинансовой организации", file: "/baza.pdf" },
  { title: "БАЗОВЫЙ СТАНДАРТ по управлению рисками", file: "/standart.pdf" },
  { title: "БАЗОВЫЙ СТАНДАРТ защиты прав и интересов физических и юридических лиц", file: "/standart2.pdf" }
];

const BaseStandardsSection = () => {
  return (
    <div className="base-standards-container">
      <h2 id="standards">Базовые стандарты</h2>
      <div className="base-standards-grid">
        {baseStandards.map((standard, index) => (
          <div className="base-standard-item" key={index}>
            <a href={standard.file} target="_blank" rel="noreferrer">
              <div className="base-standard-button">
                {standard.title}
              </div>
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BaseStandardsSection;
