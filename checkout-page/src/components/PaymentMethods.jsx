import React from 'react';

export default function PaymentMethods({ selectedMethod, onSelectMethod }) {
  return (
    <div className="payment-methods" data-test-id="payment-methods">
      <h3>Select Payment Method</h3>
      <div className="methods-grid">
        <button
          className={`method-button ${selectedMethod === 'upi' ? 'active' : ''}`}
          onClick={() => onSelectMethod('upi')}
          data-test-id="method-upi"
          data-method="upi"
        >
          💳 UPI
        </button>
        <button
          className={`method-button ${selectedMethod === 'card' ? 'active' : ''}`}
          onClick={() => onSelectMethod('card')}
          data-test-id="method-card"
          data-method="card"
        >
          💰 Card
        </button>
      </div>
    </div>
  );
}
