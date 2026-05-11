import React, { createContext, useContext, useState, useEffect } from 'react';

interface AuthContextType {
  email: string | null;
  isAdmin: boolean;
  isLoading: boolean;
  login: (password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [authData, setAuthData] = useState<{ email: string | null; isAdmin: boolean }>({
    email: null,
    isAdmin: false
  });
  const [isLoading, setIsLoading] = useState(true);

  const fetchUser = async (token?: string | null) => {
    setIsLoading(true);
    try {
      const activeToken = token !== undefined ? token : localStorage.getItem('admin_passkey');
      const headers: HeadersInit = {};
      if (activeToken) {
        headers['Authorization'] = `Bearer ${activeToken}`;
      }

      const response = await fetch(`/api/user?t=${Date.now()}`, { headers });
      if (response.ok) {
        const data = await response.json();
        setAuthData(data);
      }
    } catch (error) {
      console.error('Failed to fetch user:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  const login = async (password: string) => {
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });

      let data;
      try {
        data = await response.json();
      } catch (e) {
        console.error('Non-JSON response from server during login');
        return { success: false, error: 'Server returned an invalid response. Please try again.' };
      }

      if (response.ok) {
        if (data.token) {
          localStorage.setItem('admin_passkey', data.token);
        }
        if (data.user) {
          setAuthData(data.user);
        }
        return { success: true };
      }
      return { success: false, error: data.error || 'Invalid password' };
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, error: 'Network error. Please check your connection and try again.' };
    }
  };

  const logout = () => {
    localStorage.removeItem('admin_passkey');
    setAuthData(prev => ({ email: prev.email, isAdmin: false }));
    // Force a re-fetch to clear server-side session headers if they exist
    fetchUser(null);
  };

  return (
    <AuthContext.Provider value={{ ...authData, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
