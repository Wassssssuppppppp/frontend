import React, { useEffect, useState } from 'react';
import './LoanApplications.css';

const LoanApplications = () => {
  const [loans, setLoans] = useState([]);
  const [borrowers, setBorrowers] = useState([]);
  const [loanTerms, setLoanTerms] = useState([]);
  const [cars, setCars] = useState([]);
  const [statuses, setStatuses] = useState([]);
  const [error, setError] = useState(null);
  const [formVisible, setFormVisible] = useState(false);
  const [form, setForm] = useState({
    borrowerId: '',
    loanTermsId: '',
    carId: '',
    loanAmount: '',
    loanApplicationStatusId: ''
  });

  const role = localStorage.getItem('userRole');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchLoans();
    fetch('https://localhost:7003/api/loanapplications/borrowers').then(res => res.json()).then(setBorrowers);
    fetch('https://localhost:7003/api/loanapplications/loanterms').then(res => res.json()).then(setLoanTerms);
    fetch('https://localhost:7003/api/loanapplications/cars').then(res => res.json()).then(setCars);
    fetch('https://localhost:7003/api/loanapplications/statuses').then(res => res.json()).then(setStatuses);
  }, []);

  const fetchLoans = () => {
    fetch('https://localhost:7003/api/loanapplications')
      .then(res => {
        if (!res.ok) throw new Error('Ошибка при загрузке заявок');
        return res.json();
      })
      .then(data => setLoans(data))
      .catch(err => setError(err.message));
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    const res = await fetch('https://localhost:7003/api/loanapplications', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-User-Login': localStorage.getItem('authLogin')
      },
      body: JSON.stringify(form)
    });

    if (res.ok) {
      fetchLoans();
      setFormVisible(false);
      setForm({ borrowerId: '', loanTermsId: '', carId: '', loanAmount: '', loanApplicationStatusId: '' });
    } else {
      alert('Ошибка при добавлении');
    }
  };

  const handleApprove = async (id) => {
    const res = await fetch(`https://localhost:7003/api/loanapplications/approve/${id}`, { method: 'PATCH' });
    if (res.ok) fetchLoans();
    else alert('Ошибка при одобрении');
  };

  const handleReject = async (id) => {
    const res = await fetch(`https://localhost:7003/api/loanapplications/reject/${id}`, { method: 'PATCH' });
    if (res.ok) fetchLoans();
    else alert('Ошибка при отклонении');
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Вы уверены, что хотите удалить заявку?')) return;
    const res = await fetch(`https://localhost:7003/api/loanapplications/${id}`, { method: 'DELETE' });
    if (res.ok) fetchLoans();
    else alert('Ошибка при удалении');
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const filteredLoans = loans.filter(loan => {
    const lowerTerm = searchTerm.toLowerCase();
    return (
      loan.borrowerFio.toLowerCase().includes(lowerTerm) ||
      loan.carModel.toLowerCase().includes(lowerTerm) ||
      loan.statusName.toLowerCase().includes(lowerTerm)
    );
  });

  return (
    <div className="loan-wrapper">
      <h2 style={{ textAlign: 'center' }}>Заявки на займ</h2>
      {error && <p className="error">{error}</p>}

      {/* Поиск */}
      <div style={{ textAlign: 'center', marginBottom: 20 }}>
        <input
          type="text"
          placeholder="Поиск по заемщику, авто или статусу"
          value={searchTerm}
          onChange={handleSearchChange}
          style={{ width: '300px', padding: '6px 10px', fontSize: '16px' }}
        />
      </div>

      {/* Кнопка добавления — показываем только если роль не appraiser */}
      {role !== 'appraiser' && (
        <div style={{ textAlign: 'right', marginBottom: '1rem' }}>
          <button onClick={() => setFormVisible(!formVisible)} className="toggle-btn">
            {formVisible ? 'Скрыть форму' : 'Добавить заявку'}
          </button>
        </div>
      )}

      {/* Форма создания */}
      {role !== 'appraiser' && formVisible && (
        <form onSubmit={handleCreate} className="loan-form" style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
          <select name="borrowerId" value={form.borrowerId} onChange={handleChange} required style={{ minWidth: 150 }}>
            <option value="">Выберите заемщика</option>
            {borrowers.map(b => (
              <option key={b.borrowerId} value={b.borrowerId}>{b.fio}</option>
            ))}
          </select>

          <select name="loanTermsId" value={form.loanTermsId} onChange={handleChange} required style={{ minWidth: 130 }}>
            <option value="">Условия займа</option>
            {loanTerms.map(t => (
              <option key={t.loanTermsId} value={t.loanTermsId}>{t.loanTerm} мес. — {t.interestRate}%</option>
            ))}
          </select>

          <select name="carId" value={form.carId} onChange={handleChange} required style={{ minWidth: 130 }}>
            <option value="">Выберите авто</option>
            {cars.map(c => (
              <option key={c.carId} value={c.carId}>{c.model}</option>
            ))}
          </select>

          <select name="loanApplicationStatusId" value={form.loanApplicationStatusId} onChange={handleChange} required style={{ minWidth: 130 }}>
            <option value="">Статус заявки</option>
            {statuses.map(s => (
              <option key={s.loanApplicationStatusId} value={s.loanApplicationStatusId}>{s.statusName}</option>
            ))}
          </select>

          <input
            name="loanAmount"
            placeholder="Сумма займа"
            value={form.loanAmount}
            onChange={handleChange}
            type="number"
            required
            style={{ width: 120 }}
          />

          <button type="submit" style={{ height: 36 }}>Создать</button>
        </form>
      )}

      <div className="loan-grid">
        {filteredLoans.length > 0 ? (
          filteredLoans.map(loan => (
            <div className="loan-card" key={loan.loanId}>
              <div><strong>Заемщик:</strong> {loan.borrowerFio}</div>
              <div><strong>Авто:</strong> {loan.carModel}</div>
              <div><strong>Сумма:</strong> {loan.loanAmount.toLocaleString()} ₽</div>
              <div><strong>Срок:</strong> {loan.loanTerm} мес.</div>
              <div><strong>Процент:</strong> {loan.interestRate}%</div>
              <div><strong>Статус:</strong> {loan.statusName}</div>

              {role !== 'appraiser' && (
                <div className="loan-actions">
                  <button onClick={() => handleApprove(loan.loanId)}>Одобрить</button>
                  <button onClick={() => handleReject(loan.loanId)}>Отклонить</button>
                  <button onClick={() => handleDelete(loan.loanId)}>Удалить</button>
                </div>
              )}
            </div>
          ))
        ) : (
          <p style={{ textAlign: 'center' }}>Заявки не найдены</p>
        )}
      </div>
    </div>
  );
};

export default LoanApplications;
