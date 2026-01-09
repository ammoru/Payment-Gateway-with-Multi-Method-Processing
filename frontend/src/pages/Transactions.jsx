import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useApi } from '../hooks/useApi';
import Header from '../components/Header';
import TransactionTable from '../components/TransactionTable';
import '../styles/transactions.css';

export default function Transactions() {
  const navigate = useNavigate();
  const { handleLogout } = useAuth();
  const { call } = useApi();
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchTransactions = async () => {
      setLoading(true);
      try {
        const data = await call('/api/v1/payments?limit=100&offset=0');
        const payments = Array.isArray(data?.payments) ? data.payments : Array.isArray(data) ? data : [];
        setTransactions(payments);
      } catch (err) {
        setError('Failed to load transactions');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, [call]);

  const handleLogoutClick = () => {
    handleLogout();
    navigate('/login');
  };

  return (
    <div className="transactions-container">
      <Header onLogout={handleLogoutClick} />

      <div className="transactions-content">
        <div className="transactions-header">
          <h1>Transactions</h1>
          <p>View all payment transactions</p>
        </div>

        {error && <div className="error-banner">{error}</div>}

        <div className="transactions-section">
          <TransactionTable transactions={transactions} loading={loading} />
        </div>
      </div>
    </div>
  );
}
