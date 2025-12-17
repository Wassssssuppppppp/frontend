import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AdminPanel = () => {
    const [applications, setApplications] = useState([]);
    const [selectedApplication, setSelectedApplication] = useState(null);
    
    useEffect(() => {
        // Получаем заявки с сервера
        axios.get('https://localhost:7003/api/loanapplications', {
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}` // Токен из localStorage
            }
        })
        .then(response => {
            setApplications(response.data);
        })
        .catch(error => {
            console.error("There was an error fetching the loan applications!", error);
        });
    }, []);

    const handleApprove = (loanId) => {
        axios.put(`https://localhost:7003/api/loanapplications/${loanId}/approve`, {}, {
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        })
        .then(response => {
            alert('Заявка одобрена');
            // Обновить список заявок
            setApplications(applications.map(app => app.loanId === loanId ? { ...app, status: 'Одобрена' } : app));
        })
        .catch(error => {
            alert('Ошибка при одобрении заявки');
            console.error("Error approving the loan:", error);
        });
    };

    const handleReject = (loanId) => {
        axios.put(`https://localhost:7003/api/loanapplications/${loanId}/reject`, {}, {
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        })
        .then(response => {
            alert('Заявка отклонена');
            setApplications(applications.map(app => app.loanId === loanId ? { ...app, status: 'Отклонена' } : app));
        })
        .catch(error => {
            alert('Ошибка при отклонении заявки');
            console.error("Error rejecting the loan:", error);
        });
    };

    return (
        <div>
            <h1>Панель администратора</h1>
            <table>
                <thead>
                    <tr>
                        <th>Заявка ID</th>
                        <th>Сумма</th>
                        <th>Статус</th>
                        <th>Действия</th>
                    </tr>
                </thead>
                <tbody>
                    {applications.map((application) => (
                        <tr key={application.loanId}>
                            <td>{application.loanId}</td>
                            <td>{application.loanAmount}</td>
                            <td>{application.status}</td>
                            <td>
                                <button onClick={() => handleApprove(application.loanId)}>Одобрить</button>
                                <button onClick={() => handleReject(application.loanId)}>Отклонить</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default AdminPanel;
