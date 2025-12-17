import React, { useEffect, useState } from 'react';
import './CollateralCars.css';

const CollateralCars = () => {
  const [cars, setCars] = useState([]);
  const [appraisers, setAppraisers] = useState([]);
  const [statuses, setStatuses] = useState([]);
  const [borrowers, setBorrowers] = useState([]);
  const [error, setError] = useState(null);
  const [editingCarId, setEditingCarId] = useState(null);
  const [editFormData, setEditFormData] = useState({});
  const [creatingNew, setCreatingNew] = useState(false);
  const [createFormData, setCreateFormData] = useState({
    Model: '',
    VINCode: '',
    YearOfProduction: '',
    Cost: '',
    AppraiserId: 0,
    CarStatusId: 0,
    BorrowerId: 0,
  });

  // Одно поле для поиска
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchCars();
    fetchAppraisers();
    fetchStatuses();
    fetchBorrowers();
  }, []);

  const fetchCars = async () => {
    try {
      const response = await fetch('https://localhost:7003/api/CarRegistry/cars');
      const text = await response.text();
      if (!response.ok) throw new Error(text || 'Ошибка при загрузке машин');
      const data = text ? JSON.parse(text) : [];
      const carsArray = data.$values || data;

      setCars(carsArray.map(car => ({
        CarId: car.carId,
        Model: car.model,
        VINCode: car.vinCode,
        YearOfProduction: car.yearOfProduction,
        Cost: car.cost,
        Appraiser: car.appraiser,
        CarStatus: car.carStatus,
        BorrowerFio: car.borrowerFio || '—',
        BorrowerId: car.loanApplications?.[0]?.borrowerId || 0,
      })));
    } catch (err) {
      setError('Ошибка при загрузке машин: ' + err.message);
    }
  };

  const fetchAppraisers = async () => {
    try {
      const res = await fetch('https://localhost:7003/api/appraisers');
      if (!res.ok) throw new Error('Ошибка при загрузке оценщиков');
      const text = await res.text();
      const data = text ? JSON.parse(text) : [];
      setAppraisers(data.$values || data);
    } catch (err) {
      console.error('Ошибка при загрузке оценщиков:', err);
      setError('Ошибка при загрузке оценщиков');
    }
  };

  const fetchStatuses = async () => {
    try {
      const response = await fetch('https://localhost:7003/api/carstatuses');
      const text = await response.text();
      if (!response.ok) throw new Error(text || 'Ошибка при загрузке статусов');
      const data = text ? JSON.parse(text) : [];
      setStatuses(data.$values || data);
    } catch (err) {
      setError('Ошибка при загрузке статусов: ' + err.message);
      setStatuses([]);
    }
  };

  const fetchBorrowers = async () => {
    try {
      const response = await fetch('https://localhost:7003/api/borrowers');
      const text = await response.text();
      if (!response.ok) throw new Error(text || 'Ошибка при загрузке заемщиков');
      const data = text ? JSON.parse(text) : [];
      setBorrowers(data.$values || data);
    } catch (err) {
      setError('Ошибка при загрузке заемщиков: ' + err.message);
      setBorrowers([]);
    }
  };

  const handleEditClick = (car) => {
    setEditingCarId(car.CarId);
    setCreatingNew(false);
    setEditFormData({
      Model: car.Model,
      VINCode: car.VINCode,
      YearOfProduction: car.YearOfProduction,
      Cost: car.Cost,
      AppraiserId: car.Appraiser?.appraiserId || 0,
      CarStatusId: car.CarStatus?.carStatusId || 0,
      BorrowerId: car.BorrowerId || 0,
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCreateInputChange = (e) => {
    const { name, value } = e.target;
    setCreateFormData(prev => ({ ...prev, [name]: value }));
  };

  // Парсим диапазон цены из строки, например "100000-500000"
  const parsePriceRange = (str) => {
    const parts = str.split('-').map(p => p.trim());
    let min = NaN, max = NaN;
    if (parts.length === 2) {
      min = parseFloat(parts[0]);
      max = parseFloat(parts[1]);
    }
    return { min, max };
  };

  // Фильтрация машин по одному поисковому полю
  const filteredCars = cars.filter(car => {
    const term = searchTerm.toLowerCase();

    if (!term) return true; // если строка пустая — показываем все

    // Проверяем диапазон цены
    const { min, max } = parsePriceRange(term);

    const modelMatch = car.Model?.toLowerCase().includes(term);
    const borrowerMatch = car.BorrowerFio?.toLowerCase().includes(term);
    const appraiserName = car.Appraiser?.fio || '';
    const appraiserMatch = appraiserName.toLowerCase().includes(term);
    const statusName = car.CarStatus?.statusName || '';
    const statusMatch = statusName.toLowerCase().includes(term);
    const yearMatch = car.YearOfProduction.toString().includes(term);
    const cost = Number(car.Cost);
    const costInRange = !isNaN(min) && !isNaN(max) ? cost >= min && cost <= max : cost.toString().includes(term);

    // Совмещаем логику: либо совпадение по тексту, либо цена в диапазоне, либо год
    return modelMatch || borrowerMatch || appraiserMatch || statusMatch || yearMatch || costInRange;
  });

  const handleSaveClick = async (carId) => {
    try {
      const appraiser = appraisers.find(a => a.appraiserId === Number(editFormData.AppraiserId));
      const carStatus = statuses.find(s => s.carStatusId === Number(editFormData.CarStatusId));

      if (!appraiser) throw new Error('Оценщик не выбран');
      if (!carStatus) throw new Error('Статус не выбран');

      const body = {
        carId,
        model: editFormData.Model,
        vinCode: editFormData.VINCode,
        yearOfProduction: Number(editFormData.YearOfProduction),
        cost: Number(editFormData.Cost),
        appraiser,
        carStatus,
        loanApplications: [],
      };

      const response = await fetch(`https://localhost:7003/api/CarRegistry/cars/${carId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });

      if (!response.ok) throw new Error(await response.text());

      setEditingCarId(null);
      setEditFormData({});
      fetchCars();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleCancelClick = () => {
    setEditingCarId(null);
    setCreatingNew(false);
    setEditFormData({});
    setCreateFormData({
      Model: '',
      VINCode: '',
      YearOfProduction: '',
      Cost: '',
      AppraiserId: 0,
      CarStatusId: 0,
      BorrowerId: 0,
    });
  };

  const handleCreateClick = () => {
    setCreatingNew(true);
    setEditingCarId(null);
    setCreateFormData({
      Model: '',
      VINCode: '',
      YearOfProduction: '',
      Cost: '',
      AppraiserId: 0,
      CarStatusId: 0,
      BorrowerId: 0,
    });
  };

  const handleCreateSaveClick = async () => {
    try {
      const appraiser = appraisers.find(a => a.appraiserId === Number(createFormData.AppraiserId));
      const carStatus = statuses.find(s => s.carStatusId === Number(createFormData.CarStatusId));

      if (!appraiser) {
        alert('Оценщик не выбран');
        return;
      }
      if (!carStatus) {
        alert('Статус не выбран');
        return;
      }
      if (!createFormData.Model.trim()) {
        alert('Поле Модель обязательно');
        return;
      }

      const body = {
        model: createFormData.Model.trim(),
        vinCode: createFormData.VINCode.trim(),
        yearOfProduction: Number(createFormData.YearOfProduction),
        cost: Number(createFormData.Cost),
        appraiser,
        carStatus,
        loanApplications: [],
      };

      const response = await fetch('https://localhost:7003/api/CarRegistry/cars', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      if (!response.ok) {
        const text = await response.text();
        throw new Error(text || 'Ошибка при создании авто');
      }

      setCreatingNew(false);
      setCreateFormData({
        Model: '',
        VINCode: '',
        YearOfProduction: '',
        Cost: '',
        AppraiserId: 0,
        CarStatusId: 0,
        BorrowerId: 0,
      });

      fetchCars();
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="collateral-container">
      <h2 style={{ textAlign: 'center' }}>Залоговые авто</h2>
      {error && <p className="error">{error}</p>}

      {/* Одно поле для поиска */}
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 20 }}>
  <input
    type="text"
    placeholder="Поиск по марке, заемщику, оценщику, статусу, году или цене (для диапазона цены используйте 'мин-макс')"
    value={searchTerm}
    onChange={e => setSearchTerm(e.target.value)}
    style={{ width: '300px', padding: '8px', fontSize: '16px', borderRadius: '5px', border: '1px solid #ccc' }}
  />
</div>


      {/* Кнопка добавления */}
      {!creatingNew && editingCarId === null && (
        <div style={{ textAlign: 'right', marginBottom: '1rem' }}>
          <button onClick={handleCreateClick}>Добавить новое авто</button>
        </div>
      )}

      {/* Форма создания нового авто */}
      {creatingNew && (
        <div className="car-card" style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
          <input
            name="Model"
            value={createFormData.Model}
            onChange={handleCreateInputChange}
            placeholder="Модель"
            style={{ minWidth: 120 }}
          />
          <input
            name="VINCode"
            value={createFormData.VINCode}
            onChange={handleCreateInputChange}
            placeholder="VIN"
            style={{ minWidth: 120 }}
          />
          <input
            type="number"
            name="YearOfProduction"
            value={createFormData.YearOfProduction}
            onChange={handleCreateInputChange}
            placeholder="Год"
            style={{ minWidth: 80 }}
          />
          <input
            type="number"
            name="Cost"
            value={createFormData.Cost}
            onChange={handleCreateInputChange}
            placeholder="Цена"
            style={{ minWidth: 100 }}
          />

          <select
            name="AppraiserId"
            value={createFormData.AppraiserId}
            onChange={handleCreateInputChange}
            style={{ minWidth: 150 }}
          >
            <option value={0}>Выберите оценщика</option>
            {appraisers.map(app => (
              <option key={app.appraiserId} value={app.appraiserId}>{app.fio}</option>
            ))}
          </select>

          <select
            name="CarStatusId"
            value={createFormData.CarStatusId}
            onChange={handleCreateInputChange}
            style={{ minWidth: 150 }}
          >
            <option value={0}>Выберите статус</option>
            {statuses.map(status => (
              <option key={status.carStatusId} value={status.carStatusId}>{status.statusName}</option>
            ))}
          </select>

          <div className="car-actions" style={{ display: 'flex', gap: '10px' }}>
            <button onClick={handleCreateSaveClick}>Создать</button>
            <button onClick={handleCancelClick}>Отмена</button>
          </div>
        </div>
      )}

      {/* Список авто */}
      <div className="car-card-grid">
        {filteredCars.map(car => (
          <div key={car.CarId} className="car-card">
            {editingCarId === car.CarId ? (
              <>
                <input name="Model" value={editFormData.Model} onChange={handleInputChange} placeholder="Модель" />
                <input name="VINCode" value={editFormData.VINCode} onChange={handleInputChange} placeholder="VIN" />
                <input type="number" name="YearOfProduction" value={editFormData.YearOfProduction} onChange={handleInputChange} placeholder="Год" />
                <input type="number" name="Cost" value={editFormData.Cost} onChange={handleInputChange} placeholder="Цена" />

                <select name="AppraiserId" value={editFormData.AppraiserId} onChange={handleInputChange}>
                  <option value={0}>Выберите оценщика</option>
                  {appraisers.map(app => (
                    <option key={app.appraiserId} value={app.appraiserId}>{app.fio}</option>
                  ))}
                </select>

                <select name="CarStatusId" value={editFormData.CarStatusId} onChange={handleInputChange}>
                  <option value={0}>Выберите статус</option>
                  {statuses.map(status => (
                    <option key={status.carStatusId} value={status.carStatusId}>{status.statusName}</option>
                  ))}
                </select>

                <select name="BorrowerId" value={editFormData.BorrowerId} onChange={handleInputChange}>
                  <option value={0}>Выберите заемщика</option>
                  {borrowers.map(b => (
                    <option key={b.borrowerId} value={b.borrowerId}>{b.fio}</option>
                  ))}
                </select>

                <div className="car-actions">
                  <button onClick={() => handleSaveClick(car.CarId)}>Сохранить</button>
                  <button onClick={handleCancelClick}>Отмена</button>
                </div>
              </>
            ) : (
              <>
                <h3>{car.Model}</h3>
                <p><strong>VIN:</strong> {car.VINCode}</p>
                <p><strong>Год:</strong> {car.YearOfProduction}</p>
                <p><strong>Цена:</strong> {car.Cost.toLocaleString()} ₽</p>
                <p><strong>Оценщик:</strong> {car.Appraiser?.fio || '—'}</p>
                <p><strong>Статус:</strong> {car.CarStatus?.statusName || '—'}</p>
                <p><strong>Заемщик:</strong> {car.BorrowerFio}</p>
                <div className="car-actions">
                  <button onClick={() => handleEditClick(car)}>Редактировать</button>
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CollateralCars;
