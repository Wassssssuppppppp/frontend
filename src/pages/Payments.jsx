import React, { useEffect, useState } from 'react';
import './Payments.css';

const Payments = () => {
  const [payments, setPayments] = useState([]);
  const [filteredPayments, setFilteredPayments] = useState([]);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchPayments();
  }, []);

  useEffect(() => {
    if (!searchTerm.trim()) {
      setFilteredPayments(payments);
    } else {
      const lowerSearch = searchTerm.toLowerCase();

      const filtered = payments.filter(p => {
        const borrowerFio = p.borrowerFio?.toLowerCase() || '';
        const paymentAmountStr = p.paymentAmount?.toString() || '';
        const paymentDateStr = new Date(p.paymentDate).toLocaleDateString();

        return (
          borrowerFio.includes(lowerSearch) ||
          paymentAmountStr.includes(lowerSearch) ||
          paymentDateStr.includes(lowerSearch)
        );
      });

      setFilteredPayments(filtered);
    }
  }, [searchTerm, payments]);

  const fetchPayments = async () => {
    try {
      const res = await fetch('https://localhost:7003/api/payments');
      if (!res.ok) throw new Error('Ошибка при загрузке платежей');
      const data = await res.json();
      setPayments(data);
      setFilteredPayments(data);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="payments-wrapper">
      <h2 className="title">Платежи</h2>

      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 20 }}>
        <input
          type="text"
          placeholder="Поиск по заемщику, сумме, дате платежа"
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          style={{ width: '300px', padding: '8px', fontSize: '16px', borderRadius: '5px', border: '1px solid #ccc' }}
        />
      </div>

      {error && <p className="error">{error}</p>}

      <div className="cards-grid">
        {filteredPayments.length > 0 ? (
          filteredPayments.map((payment, index) => (
            <div className="card" key={payment.paymentId || index}>
              <p><strong>Заемщик:</strong> {payment.borrowerFio}</p>
              <p><strong>Сумма платежа:</strong> {payment.paymentAmount.toLocaleString()} ₽</p>
              <p><strong>Дата платежа:</strong> {new Date(payment.paymentDate).toLocaleDateString()}</p>
            </div>
          ))
        ) : (
          <p>Платежи не найдены.</p>
        )}
      </div>
    </div>
  );
};

export default Payments;
