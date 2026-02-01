/* eslint-disable react-refresh/only-export-components */
import { createContext, useState, useEffect, useContext } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('progres_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [loading] = useState(false);

  useEffect(() => {
      }, []);

  const login = async (credentials) => {
    // Simulate API call
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        // Mock authentication - Replace with real API
        if (credentials.email && credentials.password) {
          const mockUser = {
            id: '12345',
            name: 'Mohamed Amine',
            email: credentials.email,
            matricule: '20233137714',
            faculty: 'Faculté des Sciences',
            level: 'Licence 3',
            avatar: 'https://ui-avatars.com/api/?name=Ahmed+Benali&background=0ea5e9&color=fff',
            gpa: 14.5,
            enrolledCourses: 8,
            unreadMessages: 5
          };
          setUser(mockUser);
          localStorage.setItem('progres_user', JSON.stringify(mockUser));
          resolve(mockUser);
        } else {
          reject(new Error('Invalid credentials'));
        }
      }, 1500);
    });
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('progres_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};