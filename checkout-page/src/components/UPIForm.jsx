import React, { useState } from 'react';
import { validateVPA } from '../utils/validators';
import { formatCurrency } from '../utils/formatters';

export default function UPIForm({ onSubmit, amount, currency }) {
  const [vpa, setVpa] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!vpa) {
      setError('VPA is required');
      return;
    }

    if (!validateVPA(vpa)) {
      setError('Invalid VPA format. Example: user@paytm');
      return;
    }

    setLoading(true);
    try {
      await onSubmit(vpa);
    } catch (err) {
      setError(err.message || 'Payment failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="upi-form" onSubmit={handleSubmit} data-test-id="upi-form">
      {error && <div className="form-error">{error}</div>}

      <div className="form-group">
        <input
          type="text"
          placeholder="username@bank"
          value={vpa}
          onChange={(e) => setVpa(e.target.value)}
          data-test-id="vpa-input"
          className="form-input"
          disabled={loading}
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        data-test-id="pay-button"
        className="pay-button"
      >
        {loading ? 'Processing...' : `Pay ${formatCurrency(amount, currency)}`}
      </button>
    </form>
  );
}
