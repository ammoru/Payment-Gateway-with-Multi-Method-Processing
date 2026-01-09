import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useApi } from '../hooks/useApi';
import { formatCurrency } from '../utils/formatters';
import Header from '../components/Header';
import StatsCard from '../components/StatsCard';
import '../styles/dashboard.css';

export default function Dashboard() {
  const navigate = useNavigate();
  const { auth, handleLogout } = useAuth();
  const { call } = useApi();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await call('/api/v1/dashboard');
        setStats(data);
      } catch (err) {
        setError('Failed to load dashboard data');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [call]);

  const handleLogoutClick = () => {
    handleLogout();
    navigate('/login');
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="dashboard-container">
      <Header onLogout={handleLogoutClick} />

      <div className="dashboard-content" data-test-id="dashboard">
        <div className="dashboard-header">
          <h1>Welcome to Payment Gateway</h1>
          <p>Manage your merchant account and transactions</p>
        </div>

        {error && <div className="error-banner">{error}</div>}

        <div className="credentials-section" data-test-id="api-credentials">
          <h2>API Credentials</h2>
          <div className="credentials-grid">
            <div className="credential-box">
              <label>API Key</label>
              <code data-test-id="api-key">{auth?.api_key}</code>
            </div>
            <div className="credential-box">
              <label>API Secret</label>
              <code data-test-id="api-secret">{auth?.api_secret}</code>
            </div>
          </div>
        </div>

        <div className="stats-section">
          <h2>Dashboard Statistics</h2>
          <div className="stats-grid" data-test-id="stats-container">
            <StatsCard
              label="Total Transactions"
              value={stats?.totalTransactions || 0}
              testId="total-transactions"
              format="number"
            />
            <StatsCard
              label="Total Amount"
              value={stats?.totalAmount || 0}
              testId="total-amount"
              format="currency"
            />
            <StatsCard
              label="Success Rate"
              value={stats?.successRate || 0}
              testId="success-rate"
              format="percentage"
            />
          </div>
        </div>

        <div className="actions-section">
          <button className="primary-button" onClick={() => navigate('/dashboard/transactions')}>
            View Transactions
          </button>
        </div>
      </div>
    </div>
  );
}
