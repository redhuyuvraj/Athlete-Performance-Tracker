import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [authState, setAuthState] = useState(() => {
    const stored = localStorage.getItem("auth");
    return stored ? JSON.parse(stored) : { token: null, user: null, role: null };
  });

  useEffect(() => {
    localStorage.setItem("auth", JSON.stringify(authState));
  }, [authState]);

  const login = ({ token, user }) => {
    setAuthState({
      token,
      user,
      role: user?.role ?? null
    });
  };

  const logout = () => {
    setAuthState({ token: null, user: null, role: null });
    localStorage.removeItem("auth");
  };

  const value = {
    token: authState.token,
    user: authState.user,
    role: authState.role,
    isAuthenticated: Boolean(authState.token),
    login,
    logout
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
