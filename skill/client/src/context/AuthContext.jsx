import { createContext, useContext, useMemo, useState } from "react";
import { api } from "../api/client.js";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("skill-market-user");
    return saved ? JSON.parse(saved) : null;
  });

  const saveUser = (nextUser) => {
    setUser(nextUser);
    localStorage.setItem("skill-market-user", JSON.stringify(nextUser));
  };

  const login = async (email, password) => {
    saveUser(await api("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password })
    }));
  };

  const register = async (payload) => {
    saveUser(await api("/auth/register", {
      method: "POST",
      body: JSON.stringify(payload)
    }));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("skill-market-user");
  };

  const value = useMemo(() => ({ user, token: user?.token, login, register, logout, setUser: saveUser }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
