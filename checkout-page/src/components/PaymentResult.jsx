import React from 'react';

export default function PaymentResult({ status, paymentId, error, onRetry }) {
  if (status === 'success') {
    return (
      <div className="success-state" data-test-id="success-state">
        <div className="success-icon">✓</div>
        <h2>Payment Successful!</h2>
        <div className="payment-details">
          <span>Payment ID:</span>
          <span data-test-id="payment-id">{paymentId}</span>
        </div>
        <span data-test-id="success-message">
          Your payment has been processed successfully
        </span>
      </div>
    );
  }

  if (status === 'failure') {
    return (
      <div className="error-state" data-test-id="error-state">
        <div className="error-icon">✕</div>
        <h2>Payment Failed</h2>
        <span data-test-id="error-message">{error}</span>
        <button
          data-test-id="retry-button"
          onClick={onRetry}
          className="retry-button"
        >
          Try Again
        </button>
      </div>
    );
  }

  return null;
}
