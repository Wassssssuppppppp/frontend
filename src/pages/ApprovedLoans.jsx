import React, { useEffect, useState } from 'react';
import './ApprovedLoansPage.css';

const ApprovedLoansPage = () => {
  const [approvedLoans, setApprovedLoans] = useState([]);
  const [filteredLoans, setFilteredLoans] = useState([]);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchApprovedLoans();
  }, []);

  useEffect(() => {
    if (!searchTerm.trim()) {
      setFilteredLoans(approvedLoans);
    } else {
      const lowerSearch = searchTerm.toLowerCase();

      const filtered = approvedLoans.filter(loan => {
        const borrowerFio = loan.borrowerFio?.toLowerCase() || '';
        const loanAmountStr = loan.loanAmount?.toString() || '';
        const loanTermStr = loan.loanTerm?.toString() || '';
        const interestRateStr = loan.interestRate?.toString() || '';
        const approvalDateStr = new Date(loan.approvalDate).toLocaleDateString();
        const statusStr = (loan.approvedLoanStatus || '').toLowerCase();

        return (
          borrowerFio.includes(lowerSearch) ||
          loanAmountStr.includes(lowerSearch) ||
          loanTermStr.includes(lowerSearch) ||
          interestRateStr.includes(lowerSearch) ||
          approvalDateStr.includes(lowerSearch) ||
          statusStr.includes(lowerSearch)
        );
      });

      setFilteredLoans(filtered);
    }
  }, [searchTerm, approvedLoans]);

  const fetchApprovedLoans = async () => {
    try {
      const res = await fetch('https://localhost:7003/api/approvedloans');
      if (!res.ok) throw new Error('Ошибка при загрузке одобренных заявок');
      const data = await res.json();
      setApprovedLoans(data);
      setFilteredLoans(data);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="approved-loans-container">
      <h2 className="centered-title">Одобренные заявки</h2>
      
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 20 }}>
        <input
          type="text"
          placeholder="Поиск по заемщику, сумме, сроку, проценту, дате одобрения, статусу"
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          style={{ width: '300px', padding: '8px', fontSize: '16px', borderRadius: '5px', border: '1px solid #ccc' }}
        />
      </div>

      {error && <p className="error">{error}</p>}

      <div className="approved-loan-grid">
        {filteredLoans.length > 0 ? (
          filteredLoans.map((loan, index) => (
            <div className="approved-loan-card" key={loan.loanId || index}>
              <div><strong>Заемщик:</strong> {loan.borrowerFio}</div>
              <div><strong>Сумма:</strong> {loan.loanAmount.toLocaleString()} ₽</div>
              <div><strong>Срок:</strong> {loan.loanTerm} мес.</div>
              <div><strong>Процент:</strong> {loan.interestRate}%</div>
              <div><strong>Дата одобрения:</strong> {new Date(loan.approvalDate).toLocaleDateString()}</div>
              <div><strong>Статус:</strong> {loan.approvedLoanStatus || 'Статус не указан'}</div>
            </div>
          ))
        ) : (
          <p>Одобренные заявки не найдены.</p>
        )}
      </div>
    </div>
  );
};

export default ApprovedLoansPage;
