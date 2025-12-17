import React, { useEffect, useState } from 'react';
import './CollateralCars.css';

const ViewClients = () => {
  const [borrowers, setBorrowers] = useState([]);
  const [filteredBorrowers, setFilteredBorrowers] = useState([]);
  const [bkiStatuses, setBkiStatuses] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [creatingNew, setCreatingNew] = useState(false);
  const [editFormData, setEditFormData] = useState({});
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchClients();
    fetchBkiStatuses();
  }, []);

  useEffect(() => {
    if (!searchTerm.trim()) {
      setFilteredBorrowers(borrowers);
    } else {
      const lowerSearch = searchTerm.toLowerCase();
      const filtered = borrowers.filter(b =>
        (b.fio?.toLowerCase().includes(lowerSearch)) ||
        (b.bkiStatus?.toLowerCase().includes(lowerSearch)) ||
        (b.passportDetails?.toLowerCase().includes(lowerSearch)) ||
        (b.phone?.toLowerCase().includes(lowerSearch))
      );
      setFilteredBorrowers(filtered);
    }
  }, [searchTerm, borrowers]);

  const fetchClients = async () => {
    try {
      const res = await fetch('https://localhost:7003/api/borrowers');
      if (!res.ok) throw new Error('Ошибка при получении клиентов');
      const data = await res.json();
      setBorrowers(data);
      setFilteredBorrowers(data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchBkiStatuses = async () => {
    try {
      const res = await fetch('https://localhost:7003/api/bkistatuses');
      if (!res.ok) throw new Error('Ошибка при получении статусов БКИ');
      const data = await res.json();
      setBkiStatuses(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Удалить клиента?')) return;

    try {
      const res = await fetch(`https://localhost:7003/api/borrowers/${id}`, {
        method: 'DELETE',
      });
      if (!res.ok) throw new Error('Ошибка при удалении клиента');
      const updatedBorrowers = borrowers.filter(b => b.borrowerId !== id);
      setBorrowers(updatedBorrowers);
      setFilteredBorrowers(updatedBorrowers);
    } catch (err) {
      alert(err.message);
    }
  };

  const handleEditClick = (borrower) => {
    setEditingId(borrower.borrowerId);
    setCreatingNew(false);
    setEditFormData({
      fio: borrower.fio || '',
      phone: borrower.phone || '',
      passportDetails: borrower.passportDetails || '',
      bkiId: borrower.bkiId || '',
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCancelClick = () => {
    setEditingId(null);
    setCreatingNew(false);
    setEditFormData({});
  };

  const handleSaveClick = async (id) => {
    try {
      const bkiIdValue = editFormData.bkiId ? Number(editFormData.bkiId) : null;

      const body = {
        BorrowerId: id,
        Fio: editFormData.fio.trim(),
        Phone: editFormData.phone.trim(),
        PassportDetails: editFormData.passportDetails.trim(),
        BkiId: bkiIdValue,
      };

      if (!body.Fio) {
        alert('Поле ФИО обязательно для заполнения');
        return;
      }
      if (!body.PassportDetails) {
        alert('Поле Паспорт обязательно для заполнения');
        return;
      }

      const res = await fetch(`https://localhost:7003/api/borrowers/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      if (!res.ok) {
        const errorData = await res.json();
        const message = errorData?.title || 'Ошибка при сохранении';
        throw new Error(message);
      }

      const updatedBorrowers = borrowers.map(b =>
        b.borrowerId === id
          ? { ...b, fio: body.Fio, phone: body.Phone, passportDetails: body.PassportDetails, bkiId: body.BkiId }
          : b
      );
      setBorrowers(updatedBorrowers);
      setFilteredBorrowers(updatedBorrowers);
      setEditingId(null);
      setEditFormData({});
    } catch (err) {
      alert(err.message);
    }
  };

  const handleCreateClick = () => {
    setCreatingNew(true);
    setEditingId(null);
    setEditFormData({
      fio: '',
      phone: '',
      passportDetails: '',
      bkiId: '',
    });
  };

  const handleCreateSaveClick = async () => {
    try {
      const bkiIdValue = editFormData.bkiId ? Number(editFormData.bkiId) : 0;

      const body = {
        Fio: editFormData.fio.trim(),
        Phone: editFormData.phone.trim(),
        PassportDetails: editFormData.passportDetails.trim(),
        BkiId: bkiIdValue,
      };

      if (!body.Fio) {
        alert('Поле ФИО обязательно для заполнения');
        return;
      }
      if (!body.PassportDetails) {
        alert('Поле Паспорт обязательно для заполнения');
        return;
      }

      const res = await fetch('https://localhost:7003/api/borrowers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      if (!res.ok) {
        const errorData = await res.json();
        const message = errorData?.title || 'Ошибка при создании';
        throw new Error(message);
      }

      const newId = await res.json();

      const newBorrower = {
        borrowerId: newId,
        fio: body.Fio,
        phone: body.Phone,
        passportDetails: body.PassportDetails,
        bkiId: body.BkiId,
        bkiStatus: '—',
      };

      const updatedBorrowers = [...borrowers, newBorrower];
      setBorrowers(updatedBorrowers);
      setFilteredBorrowers(updatedBorrowers);
      setCreatingNew(false);
      setEditFormData({});
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="collateral-container">
      <h2 style={{ textAlign: 'center' }}>Заемщики</h2>

      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 20 }}>
        <input
          type="text"
          placeholder="Поиск по ФИО, статусу БКИ, паспорту, телефону"
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          style={{ width: '300px', padding: '8px', fontSize: '16px', borderRadius: '5px', border: '1px solid #ccc' }}
        />
      </div>

      {!creatingNew && editingId === null && (
        <div style={{ textAlign: 'right', marginBottom: '1rem' }}>
          <button onClick={handleCreateClick}>Добавить нового клиента</button>
        </div>
      )}

      {creatingNew && (
        <div className="car-card" style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
          <input
            name="fio"
            value={editFormData.fio}
            onChange={handleInputChange}
            placeholder="ФИО"
            style={{ minWidth: 150 }}
          />
          <input
            name="phone"
            value={editFormData.phone}
            onChange={handleInputChange}
            placeholder="Телефон"
            style={{ minWidth: 120 }}
          />
          <input
            name="passportDetails"
            value={editFormData.passportDetails}
            onChange={handleInputChange}
            placeholder="Паспорт"
            style={{ minWidth: 120 }}
          />

          <label htmlFor="bkiId" style={{ margin: 0, whiteSpace: 'nowrap' }}>Статус БКИ:</label>
          <select
            id="bkiId"
            name="bkiId"
            value={editFormData.bkiId || ''}
            onChange={handleInputChange}
            style={{ minWidth: 150 }}
          >
            <option value="">Выберите статус</option>
            {bkiStatuses.map(status => (
              <option key={status.bkiStatusId} value={status.bkiStatusId}>
                {status.statusName}
              </option>
            ))}
          </select>

          <div className="car-actions" style={{ display: 'flex', gap: '10px' }}>
            <button onClick={handleCreateSaveClick}>Создать</button>
            <button onClick={handleCancelClick}>Отмена</button>
          </div>
        </div>
      )}

      <div className="car-card-grid">
        {filteredBorrowers.map(b => (
          <div key={b.borrowerId} className="car-card">
            {editingId === b.borrowerId ? (
              <>
                <input
                  name="fio"
                  value={editFormData.fio}
                  onChange={handleInputChange}
                  placeholder="ФИО"
                />
                <input
                  name="phone"
                  value={editFormData.phone}
                  onChange={handleInputChange}
                  placeholder="Телефон"
                />
                <input
                  name="passportDetails"
                  value={editFormData.passportDetails}
                  onChange={handleInputChange}
                  placeholder="Паспорт"
                />

                <label>Статус БКИ:</label>
                <select
                  name="bkiId"
                  value={editFormData.bkiId || ''}
                  onChange={handleInputChange}
                >
                  <option value="">Выберите статус</option>
                  {bkiStatuses.map(status => (
                    <option key={status.bkiStatusId} value={status.bkiStatusId}>
                      {status.statusName}
                    </option>
                  ))}
                </select>

                <p><strong>Текущий статус БКИ:</strong> {b.bkiStatus || '—'}</p>

                <div className="car-actions">
                  <button onClick={() => handleSaveClick(b.borrowerId)}>Сохранить</button>
                  <button onClick={handleCancelClick}>Отмена</button>
                </div>
              </>
            ) : (
              <>
                <h3>{b.fio}</h3>
                <p><strong>Телефон:</strong> {b.phone || '—'}</p>
                <p><strong>Паспорт:</strong> {b.passportDetails}</p>
                <p><strong>Статус БКИ:</strong> {b.bkiStatus || '—'}</p>
                <div className="car-actions">
                  <button onClick={() => handleEditClick(b)}>Редактировать</button>
                  <button onClick={() => handleDelete(b.borrowerId)}>Удалить</button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ViewClients;
