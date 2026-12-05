import { createContext, useContext, useState } from 'react';

const UserModeContext = createContext();

export function UserModeProvider({ children }) {
  const [mode, setModeState] = useState(() => {
    return localStorage.getItem('dorm_deals_mode') || 'buyer';
  });

  const setMode = (newMode) => {
    setModeState(newMode);
    localStorage.setItem('dorm_deals_mode', newMode);
  };

  const toggleMode = () => {
    setMode(mode === 'buyer' ? 'seller' : 'buyer');
  };

  return (
    <UserModeContext.Provider
      value={{
        mode,
        setMode,
        toggleMode,
        isBuyer: mode === 'buyer',
        isSeller: mode === 'seller',
      }}
    >
      {children}
    </UserModeContext.Provider>
  );
}

export function useUserMode() {
  return useContext(UserModeContext);
}