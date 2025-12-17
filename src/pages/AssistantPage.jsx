import React, { useEffect, useState } from 'react';
import './AssistantPage.css';

const AssistantPage = () => {
  const [assistants, setAssistants] = useState([]);
  const [positions, setPositions] = useState([]);
  const [error, setError] = useState(null);
  const [errorPositions, setErrorPositions] = useState(null);

  const [editingId, setEditingId] = useState(null);
  const [editFormData, setEditFormData] = useState({});

  const [creatingNew, setCreatingNew] = useState(false);
  const [createFormData, setCreateFormData] = useState({
    fio: '',
    phone: '',
    userId: null,
    positionId: null,
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [filteredAssistants, setFilteredAssistants] = useState([]);

  useEffect(() => {
    fetchAssistants();
    fetchPositions();
  }, []);

  useEffect(() => {
    if (!searchTerm.trim()) {
      setFilteredAssistants(assistants);
    } else {
      const lowerTerm = searchTerm.toLowerCase();
      setFilteredAssistants(
        assistants.filter(a =>
          (a.fio && a.fio.toLowerCase().includes(lowerTerm)) ||
          (a.phone && a.phone.toLowerCase().includes(lowerTerm)) ||
          (a.positionName && a.positionName.toLowerCase().includes(lowerTerm))
        )
      );
    }
  }, [searchTerm, assistants]);

  const fetchAssistants = async () => {
    try {
      const res = await fetch('https://localhost:7003/api/assistants');
      if (!res.ok) throw new Error('Ошибка загрузки ассистентов');
      const data = await res.json();
      setAssistants(data);
      setFilteredAssistants(data);
    } catch (err) {
      setError(err.message);
    }
  };

  const fetchPositions = async () => {
    try {
      const res = await fetch('https://localhost:7003/api/assistants/positions');
      if (!res.ok) throw new Error('Ошибка загрузки должностей');
      const data = await res.json();
      setPositions(data);
    } catch (err) {
      setErrorPositions(err.message);
    }
  };

  const handleEditClick = (assistant) => {
    setEditingId(assistant.assistantId);
    setCreatingNew(false);
    setEditFormData({
      fio: assistant.fio,
      phone: assistant.phone || '',
      userId: assistant.userId || '',
      positionId: assistant.positionId || '',
    });
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCreateChange = (e) => {
    const { name, value } = e.target;
    setCreateFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSaveEdit = async (id) => {
    try {
      const body = {
        assistantId: id,
        fio: editFormData.fio.trim(),
        phone: editFormData.phone.trim(),
        userId: editFormData.userId ? Number(editFormData.userId) : null,
        positionId: editFormData.positionId ? Number(editFormData.positionId) : null,
      };

      const res = await fetch(`https://localhost:7003/api/assistants/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      if (!res.ok) throw new Error('Ошибка при сохранении');

      setEditingId(null);
      setEditFormData({});
      fetchAssistants();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditFormData({});
  };

  const handleCreateClick = () => {
    setCreatingNew(true);
    setEditingId(null);
    setCreateFormData({
      fio: '',
      phone: '',
      userId: '',
      positionId: '',
    });
  };

  const handleSaveCreate = async () => {
    try {
      if (!createFormData.fio.trim()) {
        alert('Поле ФИО обязательно');
        return;
      }

      const body = {
        fio: createFormData.fio.trim(),
        phone: createFormData.phone.trim(),
        userId: createFormData.userId ? Number(createFormData.userId) : null,
        positionId: createFormData.positionId ? Number(createFormData.positionId) : null,
      };

      const res = await fetch('https://localhost:7003/api/assistants', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      if (!res.ok) throw new Error('Ошибка при создании');

      setCreatingNew(false);
      setCreateFormData({ fio: '', phone: '', userId: '', positionId: '' });
      fetchAssistants();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleCancelCreate = () => {
    setCreatingNew(false);
    setCreateFormData({ fio: '', phone: '', userId: '', positionId: '' });
  };

  return (
    <div className="assistant-container">
      <h2 style={{ textAlign: 'center' }}>Ассистенты</h2>
      {error && <p className="error">{error}</p>}
      {errorPositions && <p className="error">{errorPositions}</p>}

      <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
        <input
          type="text"
          placeholder="Поиск по ФИО, телефону, должности..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          style={{
            width: '300px',
            padding: '8px',
            borderRadius: '5px',
            border: '1px solid #ccc',
            fontSize: '16px',
          }}
        />
      </div>

      {!creatingNew && editingId === null && (
        <div style={{ textAlign: 'right', marginBottom: '1rem' }}>
          <button onClick={handleCreateClick}>Добавить ассистента</button>
        </div>
      )}

      {/* Форма создания ассистента — горизонтально */}
      {creatingNew && (
        <div className="assistant-form-horizontal">
          <input
            name="fio"
            value={createFormData.fio}
            onChange={handleCreateChange}
            placeholder="ФИО"
          />
          <input
            name="phone"
            value={createFormData.phone}
            onChange={handleCreateChange}
            placeholder="Телефон"
          />
          <select
            name="positionId"
            value={createFormData.positionId}
            onChange={handleCreateChange}
          >
            <option value="">Выберите должность</option>
            {positions.map(p => (
              <option key={p.positionId} value={p.positionId}>{p.positionName}</option>
            ))}
          </select>
          <div className="assistant-actions">
            <button onClick={handleSaveCreate}>Создать</button>
            <button onClick={handleCancelCreate}>Отмена</button>
          </div>
        </div>
      )}

      {/* Список ассистентов */}
      <div className="assistant-card-grid">
        {filteredAssistants.map(a => (
          <div key={a.assistantId} className="assistant-card">
            {editingId === a.assistantId ? (
              <>
                <input name="fio" value={editFormData.fio} onChange={handleEditChange} />
                <input name="phone" value={editFormData.phone} onChange={handleEditChange} />
                <select name="positionId" value={editFormData.positionId} onChange={handleEditChange}>
                  <option value="">Выберите должность</option>
                  {positions.map(p => (
                    <option key={p.positionId} value={p.positionId}>{p.positionName}</option>
                  ))}
                </select>
                <div className="assistant-actions">
                  <button onClick={() => handleSaveEdit(a.assistantId)}>Сохранить</button>
                  <button onClick={handleCancelEdit}>Отмена</button>
                </div>
              </>
            ) : (
              <>
                <h3>{a.fio}</h3>
                <p><strong>Телефон:</strong> {a.phone || '—'}</p>
                <p><strong>Должность:</strong> {a.positionName || '—'}</p>
                <div className="assistant-actions">
                  <button onClick={() => handleEditClick(a)}>Редактировать</button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AssistantPage;
