import { createContext, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(
    localStorage.getItem("access")
  );

  const [isAuth, setIsAuth] = useState(!!token);

  const login = (tokens) => {
    localStorage.setItem("access", tokens.access);
    localStorage.setItem("refresh", tokens.refresh);

    setToken(tokens.access);
    setIsAuth(true);
  };

  const logout = () => {
    localStorage.clear();
    setToken(null);
    setIsAuth(false);
  };

  return (
    <AuthContext.Provider
      value={{
        isAuth,
        token,     // ✅ IMPORTANT
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
