import React from 'react';

export default function Header({ onLogout }) {
  return (
    <header className="header">
      <div className="header-content">
        <div className="header-logo">
          <h1>💳 Payment Gateway</h1>
        </div>
        <button className="logout-button" onClick={onLogout}>
          Logout
        </button>
      </div>
    </header>
  );
}
