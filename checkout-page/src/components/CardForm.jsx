import React, { useState } from 'react';
import { validateCardNumber, validateExpiry } from '../utils/validators';
import { formatCurrency } from '../utils/formatters';

export default function CardForm({ onSubmit, amount, currency }) {
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [holderName, setHolderName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validate card number
    if (!cardNumber) {
      setError('Card number is required');
      return;
    }

    if (!validateCardNumber(cardNumber)) {
      setError('Invalid card number');
      return;
    }

    // Validate expiry
    if (!expiry) {
      setError('Expiry date is required');
      return;
    }

    const [month, year] = expiry.split('/');
    if (!validateExpiry(month, year)) {
      setError('Card has expired');
      return;
    }

    // Validate CVV
    if (!cvv || cvv.length < 3) {
      setError('Invalid CVV');
      return;
    }

    // Validate holder name
    if (!holderName) {
      setError('Cardholder name is required');
      return;
    }

    setLoading(true);
    try {
      await onSubmit({
        number: cardNumber,
        expiry_month: month,
        expiry_year: year,
        cvv,
        holder_name: holderName
      });
    } catch (err) {
      setError(err.message || 'Payment failed');
    } finally {
      setLoading(false);
    }
  };

  const handleExpiryChange = (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length >= 2) {
      value = value.slice(0, 2) + '/' + value.slice(2, 4);
    }
    setExpiry(value);
  };

  const handleCvvChange = (e) => {
    setCvv(e.target.value.replace(/\D/g, '').slice(0, 4));
  };

  const handleCardNumberChange = (e) => {
    const value = e.target.value.replace(/\D/g, '');
    const formattedValue = value.replace(/(\d{4})/g, '$1 ').trim();
    setCardNumber(formattedValue);
  };

  return (
    <form className="card-form" onSubmit={handleSubmit} data-test-id="card-form">
      {error && <div className="form-error">{error}</div>}

      <div className="form-group">
        <input
          type="text"
          placeholder="Card Number"
          value={cardNumber}
          onChange={handleCardNumberChange}
          data-test-id="card-number-input"
          className="form-input"
          disabled={loading}
          maxLength="19"
        />
      </div>

      <div className="form-row">
        <div className="form-group">
          <input
            type="text"
            placeholder="MM/YY"
            value={expiry}
            onChange={handleExpiryChange}
            data-test-id="expiry-input"
            className="form-input"
            disabled={loading}
            maxLength="5"
          />
        </div>

        <div className="form-group">
          <input
            type="text"
            placeholder="CVV"
            value={cvv}
            onChange={handleCvvChange}
            data-test-id="cvv-input"
            className="form-input"
            disabled={loading}
            maxLength="4"
          />
        </div>
      </div>

      <div className="form-group">
        <input
          type="text"
          placeholder="Name on Card"
          value={holderName}
          onChange={(e) => setHolderName(e.target.value)}
          data-test-id="cardholder-name-input"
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
