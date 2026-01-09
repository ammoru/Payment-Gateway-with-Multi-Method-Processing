import React from 'react';
import { formatCurrency } from '../utils/formatters';

export default function OrderSummary({ orderId, amount, currency }) {
  return (
    <div className="order-summary" data-test-id="order-summary">
      <h2>Complete Payment</h2>
      <div className="summary-item">
        <span>Order ID:</span>
        <span data-test-id="order-id">{orderId}</span>
      </div>
      <div className="summary-item">
        <span>Amount:</span>
        <span data-test-id="order-amount">{formatCurrency(amount, currency)}</span>
      </div>
    </div>
  );
}
