import React, { useState, useEffect, useCallback } from 'react';
import Auth from './components/Auth';
import Dashboard from './components/Dashboard';
import type { User } from './types';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('algoUser');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = useCallback((loggedInUser: User) => {
    localStorage.setItem('algoUser', JSON.stringify(loggedInUser));
    // Simulate JWT token
    localStorage.setItem('algoToken', `jwt_token_for_${loggedInUser.email}`);
    setUser(loggedInUser);
    setIsAuthenticated(true);
  }, []);

  const handleLogout = useCallback(() => {
    localStorage.removeItem('algoUser');
    localStorage.removeItem('algoToken');
    localStorage.removeItem('quizHistory');
    setUser(null);
    setIsAuthenticated(false);
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      {isAuthenticated && user ? (
        <Dashboard user={user} onLogout={handleLogout} />
      ) : (
        <Auth onLogin={handleLogin} />
      )}
    </div>
  );
};

export default App;