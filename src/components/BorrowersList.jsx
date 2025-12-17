import React, { useEffect, useState } from 'react';
import api from '../api'; 

const BorrowerList = () => {
  const [borrowers, setBorrowers] = useState([]);

  useEffect(() => {
    const fetchBorrowers = async () => {
      try {
        const response = await api.get('/borrowers');
        setBorrowers(response.data);
      } catch (error) {
        console.error('Error fetching borrowers:', error);
      }
    };
    fetchBorrowers();
  }, []);

  return (
    <div>
      <h1>Список заёмщиков</h1>
      <ul>
        {borrowers.length > 0 ? (
          borrowers.map(borrower => (
            <li key={borrower.borrowerId}>
              {borrower.fio} - {borrower.phone}
            </li>
          ))
        ) : (
          <p>Займщики не найдены.</p>
        )}
      </ul>
    </div>
  );
};

export default BorrowerList;
