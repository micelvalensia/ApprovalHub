import { useState, useEffect } from "react";
import { logout as logoutApi, getMe } from "../api/auth-api";
import { clearAuth, getToken, setToken } from "@/lib/auth-utils";
import api from "@/lib/axios";

export const useAuth = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = getToken();

        // ❌ NO TOKEN → TRY REFRESH
        if (!token) {
          try {
            const { data } = await api.post("/auth/refresh-token");
            const newToken = data.data.token;
            setToken(newToken);

            const response = await getMe();
            setIsLoggedIn(true);
            setUser(response.data);
          } catch {
            clearAuth();
            setIsLoggedIn(false);
            setUser(null);
          }
        } else {
          // ✅ TOKEN EXISTS
          const response = await getMe();
          setIsLoggedIn(true);
          setUser(response.data);
        }
      } catch {
        clearAuth();
        setIsLoggedIn(false);
        setUser(null);
      } finally {
        setIsLoading(false);
        setAuthChecked(true);
      }
    };

    checkAuth();
  }, []);

  return {
    isLoggedIn,
    isLoading,
    user,
    authChecked,
    logout: async () => {
      await logoutApi().catch(() => {});
      clearAuth();
      window.location.href = "/sign-in";
    },
  };
};
