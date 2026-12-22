import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    if (typeof window !== "undefined") {
      try {
        const saved = localStorage.getItem("terralux_user");
        if (saved) return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse stored user", e);
      }
    }
    return {
      email: "agriculteur@terralux.ai",
      role: "agriculteur",
      name: "Jean Agriculteur",
      isAuthenticated: true,
    };
  });

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState("login"); // "login" | "register"

  const openAuthModal = (mode = "login") => {
    setAuthMode(mode);
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
  };

  const login = (email, password, role = "agriculteur") => {
    const newUser = {
      email,
      role,
      name: email.split("@")[0],
      isAuthenticated: true,
    };
    setUser(newUser);
    if (typeof window !== "undefined") {
      localStorage.setItem("terralux_user", JSON.stringify(newUser));
    }
    setIsAuthModalOpen(false);
    return newUser;
  };

  const register = (email, password, role = "agriculteur") => {
    const newUser = {
      email,
      role,
      name: email.split("@")[0],
      isAuthenticated: true,
    };
    setUser(newUser);
    if (typeof window !== "undefined") {
      localStorage.setItem("terralux_user", JSON.stringify(newUser));
    }
    setIsAuthModalOpen(false);
    return newUser;
  };

  const logout = () => {
    const guestUser = {
      email: "",
      role: "agriculteur",
      name: "Invité",
      isAuthenticated: false,
    };
    setUser(guestUser);
    if (typeof window !== "undefined") {
      localStorage.removeItem("terralux_user");
    }
  };

  const setRole = (newRole) => {
    setUser((prev) => {
      const updated = { ...prev, role: newRole };
      if (typeof window !== "undefined") {
        localStorage.setItem("terralux_user", JSON.stringify(updated));
      }
      return updated;
    });
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        role: user.role,
        setRole,
        isAuthModalOpen,
        authMode,
        setAuthMode,
        openAuthModal,
        closeAuthModal,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    return {
      user: { email: "", role: "agriculteur", isAuthenticated: false },
      role: "agriculteur",
      setRole: () => {},
      isAuthModalOpen: false,
      authMode: "login",
      setAuthMode: () => {},
      openAuthModal: () => {},
      closeAuthModal: () => {},
      login: () => {},
      register: () => {},
      logout: () => {},
    };
  }
  return context;
}

export default AuthContext;
