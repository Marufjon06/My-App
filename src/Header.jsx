import React from 'react';

const Header = ({ darkMode, setDarkMode }) => {
  return (
    <header className="header">
      <h3 style={{ margin: 0 }}>👤 Profil Boshqaruvi</h3>
      <button 
        onClick={() => setDarkMode(!darkMode)} 
        className="custom-btn"
      >
        {darkMode ? '🌙 Dark Mode' : '🌞 Light Mode'}
      </button>
    </header>
  );
}

export default Header