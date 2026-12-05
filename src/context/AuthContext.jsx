import { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('dorm_deals_user');
    return saved ? JSON.parse(saved) : null;
  });

  const login = (userData) => {
    setUser(userData);
    localStorage.setItem('dorm_deals_user', JSON.stringify(userData));
  };

  const register = ({ name, collegeEmail, college, hostel }) => {
    const newUser = {
      id: Date.now().toString(),
      name,
      collegeEmail,
      college,
      hostel,
      isVerified: false,
      rating: 0,
      completedTransactions: 0,
    };
    setUser(newUser);
    localStorage.setItem('dorm_deals_user', JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('dorm_deals_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}