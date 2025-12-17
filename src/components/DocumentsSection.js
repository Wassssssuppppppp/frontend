import React from 'react';
import './DocumentsSection.css';  // Стили для компонента
import GeneralInformation from './GeneralInformation';
import PaymentDetails from '../components/PaymentDetails';
import LinksSection from '../components/LinksSection';
import FinancialOmbudsman from '../components/FinancialOmbudsman';
import BaseStandardsSection from '../components/BaseStandardsSection';
import AccountingReportSection from '../components/AccountingReportSection';
import ParticipantsListSection from '../components/ParticipantsListSection';



const documents = [
  { title: "Устав (новая редакция ноябрь 2021)", file: "/ustav_november_2021.pdf" },
  { title: "Устав (новая редакция май 2022)", file: "/ustav_may_2022.pdf" },
  { title: "Устав (новая редакция декабрь 2023)", file: "/ustav_december_2023.pdf" },
  { title: "Свидетельство о постановке на учет", file: "/svidetelstvo.pdf" },
  { title: "Выписка из государственного реестра МФО", file: "/vypiska_mfo.pdf" },
  { title: "Протокол собрания", file: "/protokol.pdf" },
  { title: "Правила (редакция 2)", file: "/pravila_2.pdf" },
  { title: "Правила (редакция 3)", file: "/pravila_3.pdf" },
  { title: "Правила (редакция 4)", file: "/pravila_4.pdf" },
  { title: "Информация об условиях", file: "/informaciya_ob_usloviyah.pdf" },
  { title: "Общие условия договора потребительского займа", file: "/obshchie_usloviya.pdf" },
  { title: "Индивидуальные условия договора потребительского займа", file: "/individualnye_usloviya.pdf" },
  { title: "Приказ об утверждении программ займов", file: "/prikazi.pdf" },
  { title: "Политика в отношении обработки и защиты персональных данных", file: "/politika.pdf" },
  { title: "Свидетельство о регистрации доменного имени", file: "/domen.pdf" },
  { title: "Товарный знак Группа компаний Четвертак", file: "/znak.pdf" },
  { title: "Товарный знак Автоломбард Четвертак", file: "/tovari.pdf" }
];

const DocumentsSection = () => {
  return (
    <div className="documents-container">
      <h2 id="documents-company">Документы компании</h2>
      <div className="documents-grid">
        {documents.map((doc, index) => (
          <div className="document-item" key={index}>
            <a href={doc.file} target="_blank" rel="noreferrer">
              <p className="document-title">{doc.title}</p>
            </a>
          </div>
        ))}
      </div>
      <GeneralInformation />
      <PaymentDetails />
      <LinksSection />
      <FinancialOmbudsman />
      <BaseStandardsSection />
      <AccountingReportSection />
      <ParticipantsListSection />
    </div>
  );
};

export default DocumentsSection;
