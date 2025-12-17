import React from 'react';
import './SiteFooterSection.css';

const SiteFooterSection = () => {
  return (
    <footer className="site-footer">
      <div className="footer-content">
        <h2 className="footer-title">РАЗДЕЛЫ САЙТА</h2>
        <p className="footer-description">
          Общая информация об оказываемых услугах представлена на <a href="/">главной странице</a> сайта, 
          также вы можете <a href="/">выбрать ваш регион</a>. Подробную информацию о компании, включая документы, 
          банковские реквизиты, отчетность вы можете узнать в <a href="/full-information">разделе раскрытия информации</a>. 
          Информацию для заемщиков, регламент по работе с обращениями и ответы на частые вопросы вы можете узнать 
          в <a href="/borrower-info">разделе для заемщиков</a>. 
        </p>

        <p className="footer-privacy">
          Информация о персональных данных авторов заявок, сообщений и обращений, направленных в электронном виде,
          хранится и обрабатывается с соблюдением требований <a href="/Персональные.pdf" target="_blank" rel="noopener noreferrer">российского законодательства о персональных данных</a>.
        </p>
      </div>

      <div className="footer-bottom">
        <p>ООО «МКК «Beklla» ©2025</p>
      </div>
    </footer>
  );
};

export default SiteFooterSection;
