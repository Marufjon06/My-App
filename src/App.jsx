import React, { useState } from 'react';
import Header from './Header';
import Profile from './Profile';

const App = () => {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className="app-container">
      <Header darkMode={darkMode} setDarkMode={setDarkMode} />
      <Profile darkMode={darkMode} />
    </div>
  );
};

export default App