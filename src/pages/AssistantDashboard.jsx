import React from 'react';
import { useNavigate } from 'react-router-dom';
import './AssistantDashboard.css';

const AssistantDashboard = () => {
  const navigate = useNavigate();

  const handleNavigate = (path) => {
    navigate(`/${path}`);
  };

  // Таблицы, к которым ассистент имеет доступ
  const tables = [
    { title: 'Заявки на займ', path: 'view-loans' },
    { title: 'Заемщики', path: 'view-clients' },
    { title: 'Отклоненные заявки', path: 'rejection' },
    { title: 'Одобренные заявки', path: 'view-approved-loans' },
    { title: 'Платежи', path: 'payments' },
  ];

  return (
    <div className="dashboard-container">
      <h2>Добро пожаловать !</h2>
      <div className="card-grid">
        {tables.map(({ title, path }) => (
          <div
            key={path}
            className="card-button"
            onClick={() => handleNavigate(path)}
          >
            <h3>{title}</h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AssistantDashboard;
