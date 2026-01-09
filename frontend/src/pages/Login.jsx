import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import '../styles/login.css';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { handleLogin } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // For Deliverable 1, we use the test merchant credentials
      const testEmail = 'test@example.com';
      const testApiKey = 'key_test_abc123';
      const testApiSecret = 'secret_test_xyz789';

      if (email !== testEmail) {
        throw new Error('Invalid email. Use test@example.com');
      }

      // Any password is accepted for this deliverable
      handleLogin({
        email,
        api_key: testApiKey,
        api_secret: testApiSecret
      });

      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h1>Payment Gateway</h1>
        <p className="subtitle">Merchant Dashboard</p>

        <form onSubmit={handleSubmit} data-test-id="login-form">
          {error && <div className="error-message">{error}</div>}

          <div className="form-group">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              data-test-id="email-input"
              className="form-input"
            />
          </div>

          <div className="form-group">
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              data-test-id="password-input"
              className="form-input"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            data-test-id="login-button"
            className="login-button"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <p className="hint">Test Email: test@example.com</p>
      </div>
    </div>
  );
}
