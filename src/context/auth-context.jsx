import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { fetchCurrentUser } from "../api/auth.api.js";
import { getToken, setToken, removeToken } from "../utils/local-storage.js";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setTokenState] = useState(getToken());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      const storedToken = getToken();
      if (!storedToken) {
        setLoading(false);
        return;
      }

      try {
        const response = await fetchCurrentUser();
        setUser(response.data.data);
      } catch (error) {
        removeToken();
        setTokenState(null);
      } finally {
        setLoading(false);
      }
    };

    loadUser();
  }, []);

  const login = (nextToken, nextUser) => {
    setToken(nextToken);
    setTokenState(nextToken);
    setUser(nextUser);
  };

  const logout = () => {
    removeToken();
    setTokenState(null);
    setUser(null);
  };

  const value = useMemo(
    () => ({ user, token, loading, login, logout, setUser }),
    [user, token, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
