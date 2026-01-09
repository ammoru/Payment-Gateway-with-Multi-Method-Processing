import React from 'react';

export default function ProcessingState() {
  return (
    <div className="processing-state" data-test-id="processing-state">
      <div className="spinner"></div>
      <span data-test-id="processing-message">Processing payment...</span>
    </div>
  );
}
