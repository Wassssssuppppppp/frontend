import React, { useState } from 'react';
import './AccessibilityBar.css';  // Подключаем стили для панели доступности

const AccessibilityBar = () => {
  const [isActive, setIsActive] = useState(false);

  const toggleAccessibility = () => {
    setIsActive(!isActive);

    // Включаем/выключаем доступность
    if (!isActive) {
      document.body.classList.add('accessibility-mode');
    } else {
      document.body.classList.remove('accessibility-mode');
    }
  };

  return (
    <div className="accessibility-bar">
      <button className="accessibility-toggle" onClick={toggleAccessibility}>
        Режим для слабовидящих
      </button>

      {isActive && (
        <div className="accessibility-settings active">
          <div className="settings-section">
            <h4>Размер шрифта</h4>
            <button onClick={() => document.body.style.fontSize = '20px'}>Увеличить</button>
            <button onClick={() => document.body.style.fontSize = '16px'}>Сбросить</button>
          </div>
          <div className="settings-section">
            <h4>Цвет сайта</h4>
            <button onClick={() => document.body.classList.add('bw-mode')}>Черно-белый</button>
            <button onClick={() => document.body.classList.remove('bw-mode')}>Цветной</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccessibilityBar;
