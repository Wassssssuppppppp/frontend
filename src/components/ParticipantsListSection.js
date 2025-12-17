import React from 'react';
import './ParticipantsListSection.css';

const participants = [
  { title: "СПИСОК ЛИЦ", description: "под контролем либо значительным влиянием которых находится ООО «МКК «Beklla»", file: "/lica.pdf" },
  { title: "СХЕМА ВЗАИМОСВЯЗЕЙ", description: "по состоянию на 07.09.2022", file: "/schema.pdf" }
];

const ParticipantsListSection = () => {
  return (
    <div className="participants-list-container">
      <h2 id="nfo-list">Список участников</h2>
      <div className="participants-list-grid">
        {participants.map((participant, index) => (
          <a href={participant.file} className="participant-item" key={index} target="_blank" rel="noreferrer">
            <div className="participant-content">
              <p>{participant.title}</p>
              <p>{participant.description}</p>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

export default ParticipantsListSection;
