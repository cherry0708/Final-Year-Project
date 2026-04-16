import React, { createContext, useState, useContext } from 'react';

const KidModeContext = createContext();

export const KidModeProvider = ({ children }) => {
  const [isKidMode, setIsKidMode] = useState(false);

  const toggleKidMode = () => {
    setIsKidMode(!isKidMode);
  };

  return (
    <KidModeContext.Provider value={{ isKidMode, toggleKidMode }}>
      <div className={`kid-mode-container ${isKidMode ? 'kid-mode-active' : ''}`}>
        {children}
      </div>
    </KidModeContext.Provider>
  );
};

export const useKidMode = () => {
  const context = useContext(KidModeContext);
  if (!context) {
    throw new Error('useKidMode must be used within KidModeProvider');
  }
  return context;
};

