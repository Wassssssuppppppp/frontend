import React, { useEffect, useState } from 'react';
import './Admins.css';

const Admins = () => {
  const [admins, setAdmins] = useState([]);
  const [filteredAdmins, setFilteredAdmins] = useState([]);
  const [positions, setPositions] = useState([]);
  const [error, setError] = useState(null);
  const [errorPositions, setErrorPositions] = useState(null);

  const [editId, setEditId] = useState(null);
  const [editFormData, setEditFormData] = useState({
    fio: '',
    phone: '',
    positionId: ''
  });

  const [addFormVisible, setAddFormVisible] = useState(false);
  const [addFormData, setAddFormData] = useState({
    fio: '',
    phone: '',
    positionId: ''
  });

  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchAdmins();
    fetchPositions();
  }, []);

  useEffect(() => {
    if (!searchTerm.trim()) {
      setFilteredAdmins(admins);
    } else {
      const lowerSearch = searchTerm.toLowerCase();
      const filtered = admins.filter(admin => {
        const fio = admin.fio?.toLowerCase() || '';
        const phone = admin.phone?.toLowerCase() || '';
        const position = admin.positionName?.toLowerCase() || '';
        return fio.includes(lowerSearch) || phone.includes(lowerSearch) || position.includes(lowerSearch);
      });
      setFilteredAdmins(filtered);
    }
  }, [searchTerm, admins]);

  const fetchAdmins = async () => {
    try {
      const res = await fetch('https://localhost:7003/api/administrators');
      if (!res.ok) throw new Error('Ошибка при загрузке администраторов');
      const data = await res.json();
      setAdmins(data);
      setFilteredAdmins(data);
    } catch (err) {
      setError(err.message);
    }
  };

  const fetchPositions = async () => {
    try {
      const res = await fetch('https://localhost:7003/api/administrators/positions');
      if (!res.ok) throw new Error('Ошибка при загрузке должностей');
      const data = await res.json();
      setPositions(data);
    } catch (err) {
      setErrorPositions(err.message);
    }
  };

  const startEdit = (admin) => {
    setEditId(admin.administratorId);
    setEditFormData({
      fio: admin.fio || '',
      phone: admin.phone || '',
      positionId: admin.positionId || ''
    });
  };

  const cancelEdit = () => {
    setEditId(null);
    setEditFormData({ fio: '', phone: '', positionId: '' });
  };

  const handleInputChange = (e, isAddForm = false) => {
    const { name, value } = e.target;
    if (isAddForm) {
      setAddFormData(prev => ({ ...prev, [name]: value }));
    } else {
      setEditFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const saveEdit = async () => {
    try {
      const body = {
        fio: editFormData.fio,
        phone: editFormData.phone,
        positionId: editFormData.positionId ? Number(editFormData.positionId) : null,
        administratorId: editId
      };
      const res = await fetch(`https://localhost:7003/api/administrators/${editId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      if (!res.ok) throw new Error('Ошибка при сохранении администратора');
      await fetchAdmins();
      cancelEdit();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Вы уверены, что хотите удалить администратора?')) return;
    try {
      const res = await fetch(`https://localhost:7003/api/administrators/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Ошибка при удалении администратора');
      await fetchAdmins();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleAddSubmit = async (e) => {
    e.preventDefault();
    try {
      const body = {
        fio: addFormData.fio,
        phone: addFormData.phone,
        positionId: addFormData.positionId ? Number(addFormData.positionId) : null
      };
      const res = await fetch('https://localhost:7003/api/administrators', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      if (!res.ok) throw new Error('Ошибка при добавлении администратора');
      await fetchAdmins();
      setAddFormVisible(false);
      setAddFormData({ fio: '', phone: '', positionId: '' });
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="admins-wrapper">
      <h2 className="admins-centered-title">Администраторы</h2>

      <div style={{ textAlign: 'center', marginBottom: 20 }}>
        <input
          type="text"
          placeholder="Поиск по ФИО, телефону, должности"
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          style={{
            width: '300px',
            padding: '8px',
            fontSize: '16px',
            borderRadius: '5px',
            border: '1px solid #ccc'
          }}
        />
      </div>

      <div className="admins-form-toggle-wrapper">
        <button
          className="admins-btn-toggle-form"
          onClick={() => setAddFormVisible(!addFormVisible)}
        >
          {addFormVisible ? 'Скрыть форму' : 'Добавить администратора'}
        </button>
      </div>

      {addFormVisible && (
        <form className="admins-admin-form" onSubmit={handleAddSubmit}>
          <input
            type="text"
            name="fio"
            placeholder="ФИО"
            value={addFormData.fio}
            onChange={(e) => handleInputChange(e, true)}
            required
          />
          <input
            type="text"
            name="phone"
            placeholder="Телефон"
            value={addFormData.phone}
            onChange={(e) => handleInputChange(e, true)}
          />
          <select
            name="positionId"
            value={addFormData.positionId}
            onChange={(e) => handleInputChange(e, true)}
            required
          >
            <option value="">Выберите должность</option>
            {positions.map(pos => (
              <option key={pos.positionId} value={pos.positionId}>{pos.positionName}</option>
            ))}
          </select>
          <button type="submit" className="admins-btn-submit">Создать</button>
        </form>
      )}

      {error && <p className="admins-error">{error}</p>}
      {errorPositions && <p className="admins-error">Ошибка загрузки должностей: {errorPositions}</p>}

      <div className="admins-grid">
        {filteredAdmins.length ? filteredAdmins.map(admin => (
          <div className="admin-card" key={admin.administratorId}>
            {editId === admin.administratorId ? (
              <>
                <input
                  type="text"
                  name="fio"
                  value={editFormData.fio}
                  onChange={handleInputChange}
                  placeholder="ФИО"
                  required
                />
                <input
                  type="text"
                  name="phone"
                  value={editFormData.phone}
                  onChange={handleInputChange}
                  placeholder="Телефон"
                />
                <select
                  name="positionId"
                  value={editFormData.positionId}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Выберите должность</option>
                  {positions.map(pos => (
                    <option key={pos.positionId} value={pos.positionId}>{pos.positionName}</option>
                  ))}
                </select>

                <div className="admins-card-actions">
                  <button className="admins-btn-edit" onClick={saveEdit}>Сохранить</button>
                  <button
                    className="admins-btn-delete"
                    onClick={cancelEdit}
                    style={{ backgroundColor: '#ccc', color: '#333' }}
                  >
                    Отмена
                  </button>
                </div>
              </>
            ) : (
              <>
                <p><strong>ФИО:</strong> {admin.fio}</p>
                <p><strong>Телефон:</strong> {admin.phone || '—'}</p>
                <p><strong>Должность:</strong> {admin.positionName || '—'}</p>

                <div className="admins-card-actions">
                  <button className="admins-btn-edit" onClick={() => startEdit(admin)}>Редактировать</button>
                  <button className="admins-btn-delete" onClick={() => handleDelete(admin.administratorId)}>Удалить</button>
                </div>
              </>
            )}
          </div>
        )) : <p style={{ textAlign: 'center' }}>Администраторы не найдены.</p>}
      </div>
    </div>
  );
};

export default Admins;
