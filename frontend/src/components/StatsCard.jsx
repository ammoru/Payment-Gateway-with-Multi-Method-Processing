import React from 'react';
import { formatCurrency } from '../utils/formatters';

export default function StatsCard({ label, value, testId, format = 'number' }) {
  let displayValue = value;

  if (format === 'currency') {
    displayValue = formatCurrency(value);
  } else if (format === 'percentage') {
    displayValue = `${value}%`;
  }

  return (
    <div className="stats-card" data-test-id={testId}>
      <label>{label}</label>
      <div className="stats-value">{displayValue}</div>
    </div>
  );
}
