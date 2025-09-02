import { createContext, useContext, useMemo, useState } from "react";
import api from "../../api/axios";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem("token") || "");

  const login = async (userName, password) => {
    try {
      const res = await api.post("/Accounts/Login", {
        userName,
        password,
        branch_id: 1,
      });

      const t = res?.data?.apiAuthTokens?.token;
      if (!t) return false;

      localStorage.setItem("token", t);
      setToken(t);
      return true;
    } catch (err) {
      console.error(err?.response || err);
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken("");
  };

  const value = useMemo(() => ({ token, login, logout }), [token]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
