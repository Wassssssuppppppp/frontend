import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './SuccessPage.css';

const SuccessPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (!token) {
      navigate('/login');
    }
  }, [navigate]);

  const handleButtonClick = (page) => {
    navigate(`/${page}`);
  };


  const buttons = [
    { title: 'Залоговые авто', page: 'view-collateral-cars' },
    { title: 'Заявки', page: 'view-loans' },
    { title: 'Заемщики', page: 'view-clients' },
    { title: 'Платежи', page: 'payments' },
    { title: 'Одобренные заявки', page: 'view-approved-loans' },
    { title: 'Администраторы', page: 'admin' },
    { title: 'Отклоненные заявки', page: 'rejection' },
    { title: 'Ассистенты', page: 'assistants' },
    { title: 'Оценщики авто', page: 'appraisers' }
  ];

  return (
    <div className="dashboard-container">
      <h2>Добро пожаловать!</h2>
      <div className="card-grid">
        {buttons.map(({ title, page }, index) => (
          <div
            key={index}
            className="card-button"
            onClick={() => handleButtonClick(page)}
          >
            <h3>{title}</h3>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SuccessPage;
