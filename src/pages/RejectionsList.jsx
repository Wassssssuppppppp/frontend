import React, { useEffect, useState } from 'react';
import './Rejections.css';

const Rejections = () => {
  const [rejections, setRejections] = useState([]);
  const [filteredRejections, setFilteredRejections] = useState([]);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchRejections = async () => {
      try {
        const response = await fetch('https://localhost:7003/api/Rejections');
        if (!response.ok) {
          const text = await response.text();
          throw new Error(text || 'Ошибка при загрузке отказов');
        }
        const data = await response.json();
        setRejections(data);
        setFilteredRejections(data);
      } catch (err) {
        setError(err.message);
      }
    };

    fetchRejections();
  }, []);

  useEffect(() => {
    if (!searchTerm.trim()) {
      setFilteredRejections(rejections);
    } else {
      const lowerSearch = searchTerm.toLowerCase();
      const filtered = rejections.filter(r => {
        const fio = r.borrowerFio?.toLowerCase() || '';
        const reason = r.rejectionStatusName?.toLowerCase() || '';
        const loanAmount = r.loanAmount?.toString() || '';
        const rejectionDate = r.rejectionDate ? new Date(r.rejectionDate).toLocaleDateString().toLowerCase() : '';
        return (
          fio.includes(lowerSearch) ||
          reason.includes(lowerSearch) ||
          loanAmount.includes(lowerSearch) ||
          rejectionDate.includes(lowerSearch)
        );
      });
      setFilteredRejections(filtered);
    }
  }, [searchTerm, rejections]);

  return (
    <div className="rejections-container">
      <h2 style={{ textAlign: 'center' }}>Отклоненные заявки</h2>

      <div style={{ textAlign: 'center', marginBottom: 20 }}>
        <input
          type="text"
          placeholder="Поиск по ФИО, дате отказа, причине, сумме"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            width: '300px',
            padding: '8px',
            fontSize: '16px',
            borderRadius: '5px',
            border: '1px solid #ccc'
          }}
        />
      </div>

      {error && <p className="error">{error}</p>}

      <div className="rejections-card-grid">
        {filteredRejections.length ? (
          filteredRejections.map(r => (
            <div key={r.loanId} className="rejection-card">
              <p><strong>ФИО заемщика:</strong> {r.borrowerFio}</p>
              <p><strong>Дата отказа:</strong> {new Date(r.rejectionDate).toLocaleDateString()}</p>
              <p><strong>Причина отказа:</strong> {r.rejectionStatusName}</p>
              <p><strong>Сумма займа:</strong> {r.loanAmount.toLocaleString()} ₽</p>
            </div>
          ))
        ) : (
          <p style={{ textAlign: 'center' }}>Заявки не найдены.</p>
        )}
      </div>
    </div>
  );
};

export default Rejections;
