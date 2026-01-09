import React from 'react';
import { formatDate, formatCurrency } from '../utils/formatters';

export default function TransactionTable({ transactions, loading }) {
  return (
    <table className="transactions-table" data-test-id="transactions-table">
      <thead>
        <tr>
          <th>Payment ID</th>
          <th>Order ID</th>
          <th>Amount</th>
          <th>Method</th>
          <th>Status</th>
          <th>Created</th>
        </tr>
      </thead>
      <tbody>
        {loading && (
          <tr>
            <td colSpan="6" className="loading">Loading transactions...</td>
          </tr>
        )}

        {!loading && transactions.length === 0 && (
          <tr>
            <td colSpan="6" className="empty-state">No transactions found</td>
          </tr>
        )}

        {!loading && transactions.map((transaction) => (
          <tr key={transaction.id} data-test-id="transaction-row" data-payment-id={transaction.id}>
            <td data-test-id="payment-id">{transaction.id}</td>
            <td data-test-id="order-id">{transaction.order_id}</td>
            <td data-test-id="amount">{formatCurrency(transaction.amount)}</td>
            <td data-test-id="method">{transaction.method}</td>
            <td data-test-id="status">
              <span className={`status-badge status-${transaction.status}`}>
                {transaction.status}
              </span>
            </td>
            <td data-test-id="created-at">{formatDate(transaction.created_at)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
