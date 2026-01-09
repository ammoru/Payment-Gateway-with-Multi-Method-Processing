import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useApi } from '../hooks/useApi';
import { formatDate, formatCurrency } from '../utils/formatters';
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
      try {
        // This would normally fetch from a transaction list endpoint
        // For now, we'll show empty state or fetch from payment records
        setTransactions([]);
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
