import React from 'react';
import './AccountingReportSection.css';

const accountingReports = [
  { title: "БАЛАНС", year: "2024 год", file: "/2024.pdf" },
  { title: "БАЛАНС", year: "2023 год", file: "/2023.pdf" },
  { title: "БАЛАНС", year: "2022 год", file: "/2022.pdf" }
];

const AccountingReportSection = () => {
  return (
    <div className="accounting-report-container">
      <h2 id="accounting">Бухгалтерская отчетность</h2>
      <div className="accounting-report-grid">
        {accountingReports.map((report, index) => (
          <div className="accounting-report-item" key={index}>
            <a href={report.file} target="_blank" rel="noopener noreferrer" className="accounting-report-button">
              {report.title} - {report.year}
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AccountingReportSection;
