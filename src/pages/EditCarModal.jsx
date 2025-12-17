import React, { useState, useEffect } from 'react';

const EditCarModal = ({ carId, onClose, onSave }) => {
  const [carData, setCarData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCar = async () => {
      try {
        const response = await fetch(`https://localhost:7003/api/CarRegistry/cars/${carId}`);
        if (!response.ok) throw new Error('Ошибка при загрузке данных машины');
        const data = await response.json();
        setCarData(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchCar();
  }, [carId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCarData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`https://localhost:7003/api/CarRegistry/cars/${carId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(carData),
      });
      if (!response.ok) throw new Error('Ошибка при сохранении');
      onSave(); // обновить список после сохранения
      onClose();
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading) return <div className="modal">Загрузка...</div>;
  if (error) return <div className="modal">Ошибка: {error}</div>;
  if (!carData) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <h3>Редактировать машину ID: {carId}</h3>
        <form onSubmit={handleSubmit}>
          <label>
            Модель:<br />
            <input name="Model" value={carData.Model} onChange={handleChange} />
          </label>
          <br />
          <label>
            Год производства:<br />
            <input name="YearOfProduction" type="number" value={carData.YearOfProduction} onChange={handleChange} />
          </label>
          <br />
          <label>
            Цена:<br />
            <input name="Cost" type="number" value={carData.Cost} onChange={handleChange} />
          </label>
          <br />
          {/* Можно добавить и другие поля */}
          <button type="submit">Сохранить</button>
          <button type="button" onClick={onClose} style={{ marginLeft: '10px' }}>Отмена</button>
        </form>
      </div>
    </div>
  );
};

export default EditCarModal;
