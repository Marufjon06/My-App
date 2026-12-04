import React from 'react';

const StatusBadge =({ isOnline, onToggleStatus }) => {
  return (
    <div style={{ margin: '10px 0' }}>
      <span className={`status-badge ${isOnline ? 'online' : 'offline'}`}>
        {isOnline ? '🟢 Online' : '🔴 Offline'}
      </span>
      <br />
      <button onClick={onToggleStatus} className="small-btn" style={{ marginTop: '5px' }}>
        Statusni o'zgartirish
      </button>
      <p style={{ fontSize: '12px', margin: '4px 0', opacity: 0.8 }}>
        {isOnline ? 'User is currently online' : 'User is currently offline'}
      </p>
    </div>
  );
}

export default StatusBadge