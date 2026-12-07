import React, { createContext, useState, useEffect, useCallback, useRef } from "react";
import axios from "axios";

const AuthContext = createContext({
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: true,
  logout: () => {},
});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const didRun = useRef(false);

  const logout = useCallback(() => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("user");
    setUser(null);
    setToken(null);
    window.location.href = "http://localhost:3000/login";
  }, []);

  useEffect(() => {
    // Guard against StrictMode double-execution
    if (didRun.current) return;
    didRun.current = true;

    const verifyAuth = async () => {
      // 1. Check if token was passed via URL (cross-origin redirect from frontend)
      const urlParams = new URLSearchParams(window.location.search);
      const urlToken = urlParams.get("token");

      let activeToken = null;

      if (urlToken) {
        // Store the token from URL into dashboard's own localStorage
        activeToken = urlToken;
        localStorage.setItem("authToken", urlToken);
        // Clean the token from the address bar
        window.history.replaceState({}, document.title, window.location.pathname);
      } else {
        // 2. Fall back to localStorage (returning user)
        activeToken = localStorage.getItem("authToken");
      }

      // 3. No token at all — not authenticated
      if (!activeToken) {
        setIsLoading(false);
        return;
      }

      // 4. Verify the token with the backend
      try {
        const res = await axios.get("http://localhost:3002/api/auth/verify", {
          headers: {
            Authorization: `Bearer ${activeToken}`,
          },
        });

        setUser(res.data.user);
        setToken(activeToken);
      } catch (err) {
        console.error("Token verification failed:", err);
        localStorage.removeItem("authToken");
        localStorage.removeItem("user");
      } finally {
        setIsLoading(false);
      }
    };

    verifyAuth();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!user,
        isLoading,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
