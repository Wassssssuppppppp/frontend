import React from 'react';

const Modal = ({ message, onClose }) => {
  return (
    <>
      <div
        style={{
          position: 'fixed',
          top: 0, left: 0,
          width: '100vw', height: '100vh',
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1000
        }}
        onClick={onClose}
      >
        <div
          onClick={e => e.stopPropagation()}
          style={{
            background: 'white',
            padding: '30px',
            borderRadius: '8px',
            maxWidth: '400px',
            textAlign: 'center',
            boxShadow: '0 0 10px rgba(0,0,0,0.25)',
          }}
        >
          <p style={{ fontSize: '18px', marginBottom: '20px' }}>{message}</p>
          <button
            onClick={onClose}
            style={{
              padding: '10px 25px',
              backgroundColor: '#ffb703',
              border: 'none',
              borderRadius: '5px',
              color: 'white',
              fontSize: '16px',
              cursor: 'pointer',
            }}
          >
            Закрыть
          </button>
        </div>
      </div>
    </>
  );
};

export default Modal;
