import React, { useState } from 'react';
import './ApplySection.css';
import Modal from './Modal';

const ApplySection = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    passportDetails: '',
    carModel: '',
    carVin: '',
    carYear: '',
    loanAmount: 10000,
    loanTermMonths: 12,
  });
  const [acceptTerms, setAcceptTerms] = useState(false);

  const INTEREST_RATE = 0.89;
  const [modalMessage, setModalMessage] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleChange = (field) => (e) => {
    setFormData({ ...formData, [field]: e.target.value });
  };

  const nextStep = () => setStep((s) => Math.min(s + 1, 3));
  const prevStep = () => setStep((s) => Math.max(s - 1, 1));

  const handleSliderChange = (e) => {
    const newValue = e.target.value;
    setFormData({ ...formData, loanAmount: newValue });
    const slider = e.target;
    const percentage = ((newValue - slider.min) / (slider.max - slider.min)) * 100;
    slider.style.background = `linear-gradient(to right, #ffb703 ${percentage}%, #d3d3d3 ${percentage}%)`;
  };

  // Функция для расчета ежемесячного платежа
  const calculateMonthlyPayment = () => {
    const loanAmount = Number(formData.loanAmount);
    const loanTermMonths = Number(formData.loanTermMonths);
    const monthlyRate = INTEREST_RATE / 12;

    if (loanAmount && loanTermMonths > 0) {
      const monthlyPayment = (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, loanTermMonths)) / (Math.pow(1 + monthlyRate, loanTermMonths) - 1);
      return monthlyPayment.toFixed(2);
    }
    return '0.00';
  };

  const closeModal = () => setIsModalOpen(false);

  const handleSubmit = async () => {
    if (!acceptTerms) {
      setModalMessage('Пожалуйста, примите условия передачи информации перед отправкой заявки.');
      setIsModalOpen(true);
      return;
    }

    const payload = {
      BorrowerFio: formData.fullName,
      BorrowerPhone: formData.phone,
      BorrowerPassportDetails: formData.passportDetails,
      CarModel: formData.carModel,
      CarVinCode: formData.carVin,
      CarYearOfProduction: parseInt(formData.carYear, 10),
      LoanAmount: Number(formData.loanAmount),
      LoanTermMonths: parseInt(formData.loanTermMonths, 10),
      InterestRate: INTEREST_RATE,
    };

    try {
      const response = await fetch('https://localhost:7003/api/ExtendedLoanApplications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        setModalMessage('Заявка отправлена! В ближайшее время наши сотрудники свяжутся с вами для уточнения деталей.');
        setIsModalOpen(true);

        setFormData({
          fullName: '',
          phone: '',
          passportDetails: '',
          carModel: '',
          carVin: '',
          carYear: '',
          loanAmount: 10000,
          loanTermMonths: 12,
        });
        setAcceptTerms(false);
        setStep(1);
      } else {
        setModalMessage('Ошибка при отправке заявки');
        setIsModalOpen(true);
      }
    } catch (error) {
      console.error(error);
      setModalMessage('Ошибка соединения с сервером');
      setIsModalOpen(true);
    }
  };

  return (
    <>
      <div className="apply-section-container">
        <div className="apply-section">
          <div className="apply-header">
            <h2>ОТПРАВЬТЕ ЗАЯВКУ ПРЯМО СЕЙЧАС</h2>
            <p>Получить займ очень быстро!</p>
          </div>

          {step === 1 && (
            <div className="apply-details">
              <div className="apply-input">
                <input
                  type="text"
                  placeholder="ФИО"
                  value={formData.fullName}
                  onChange={handleChange('fullName')}
                />
              </div>
              <div className="apply-input">
                <input
                  type="tel"
                  placeholder="Телефон"
                  value={formData.phone}
                  onChange={handleChange('phone')}
                />
              </div>
              <div className="apply-input">
                <input
                  type="text"
                  placeholder="Паспортные данные"
                  value={formData.passportDetails}
                  onChange={handleChange('passportDetails')}
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="apply-details">
              <div className="apply-input">
                <input
                  type="text"
                  placeholder="Марка и модель авто"
                  value={formData.carModel}
                  onChange={handleChange('carModel')}
                />
              </div>
              <div className="apply-input">
                <input
                  type="text"
                  placeholder="VIN-код"
                  value={formData.carVin}
                  onChange={handleChange('carVin')}
                />
              </div>
              <div className="apply-input">
                <input
                  type="number"
                  placeholder="Год производства"
                  value={formData.carYear}
                  onChange={handleChange('carYear')}
                />
              </div>
            </div>
          )}

          {step === 3 && (
            <>
              <div className="apply-slider">
                <input
                  type="range"
                  min="10000"
                  max="5000000"
                  value={formData.loanAmount}
                  onChange={handleSliderChange}
                  className="slider"
                />
                <div className="apply-amount">
                  <span>{formData.loanAmount} Р</span>
                </div>
              </div>
              <div className="apply-select-wrapper">
                <label htmlFor="loanTermSelect">Срок займа:</label>
                <select
                  id="loanTermSelect"
                  value={formData.loanTermMonths}
                  onChange={handleChange('loanTermMonths')}
                  className="apply-select"
                >
                  <option value={3}>3 месяца</option>
                  <option value={6}>6 месяцев</option>
                  <option value={12}>1 год</option>
                  <option value={24}>2 года</option>
                  <option value={36}>3 года</option>
                </select>
                <p className="interest-note">
                  Предварительно процентная ставка по займу составляет <b>89% годовых</b>. Окончательный размер процентной ставки будет определён в момент заключения договора займа.
                </p>
              </div>

              {/* Добавление отображения ежемесячного платежа */}
              <div className="monthly-payment">
                <p>Ежемесячный платеж: {calculateMonthlyPayment()} Р</p>
              </div>

              <div className="apply-checkbox">
                <input
                  type="checkbox"
                  id="acceptTerms"
                  checked={acceptTerms}
                  onChange={() => setAcceptTerms(!acceptTerms)}
                />
                <label htmlFor="acceptTerms" style={{ fontSize: '18px' }}>
                  Я принимаю&nbsp;
                  <a
                    href="/условия.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="yellow-link"
                  >
                    условия передачи информации
                  </a>
                </label>
              </div>

              <p style={{ fontSize: '18px' }}>
                <a
                  href="/Порядок.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="yellow-link"
                >
                  Порядок рассмотрения обращений заемщиков
                </a>
              </p>
            </>
          )}

          <div className="apply-buttons" style={{ marginTop: 20 }}>
            {step > 1 && (
              <button
                onClick={prevStep}
                className="apply-button"
                style={{ marginRight: 10 }}
              >
                Назад
              </button>
            )}
            {step < 3 && (
              <button onClick={nextStep} className="apply-button">
                Далее
              </button>
            )}
            {step === 3 && (
              <button
                onClick={handleSubmit}
                className="apply-button"
                disabled={!acceptTerms}
                title={!acceptTerms ? 'Необходимо принять условия передачи информации' : ''}
              >
                ПОЛУЧИТЬ ДЕНЬГИ
              </button>
            )}
          </div>

          <div className="apply-info" style={{ marginTop: 30 }}>
            <p>
              Для ускорения процесса одобрения и подготовки документов на получение займа, после разговора с
              менеджером вы можете отправить фото или скан-копию свидетельства о регистрации транспортного средства
              и паспорта гражданина РФ по номеру WhatsApp/Viber/Telegram:
            </p>
            <p className="phone-number">+7 (910) 012-55-55</p>
            <p>
              Одобрение вы получите по телефону в течение 15 минут, а пока будете ехать к нам уже будут подготовлены
              все документы. Останется только получить деньги.
            </p>
          </div>
        </div>
      </div>

      {isModalOpen && <Modal message={modalMessage} onClose={closeModal} />}
    </>
  );
};

export default ApplySection;
