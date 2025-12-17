import React from 'react';
import { useNavigate } from 'react-router-dom';
import './AppraiserDashboard.css';

const AppraiserDashboard = () => {
  const navigate = useNavigate();

  const handleClick = (page) => {
    navigate(`/${page}`);
  };

  return (
    <div className="dashboard-container">
      <h2>Добро пожаловать!</h2>
      <div className="card-grid">
        <div className="card-button" onClick={() => handleClick('view-loans')}>
          <h3>Заявки на займ</h3>
        </div>
        <div className="card-button" onClick={() => handleClick('view-collateral-cars')}>
          <h3>Залоговые авто</h3>
        </div>
      </div>
    </div>
  );
};

export default AppraiserDashboard;
