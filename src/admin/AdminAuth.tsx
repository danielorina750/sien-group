import { createContext, useContext, useEffect, useState, ReactNode } from "react";

interface AdminAuthContextValue {
  isAuthed: boolean;
  login: (email: string, password: string) => boolean;
  logout: () => void;
}

const AdminAuthContext = createContext<AdminAuthContextValue | undefined>(undefined);

const STORAGE_KEY = "sien_admin_authed";
// NOTE: This is a UI-only mock. Replace with real auth when wiring backend.
const MOCK_EMAIL = "admin@sien.group";
const MOCK_PASSWORD = "sien-admin";

export const AdminAuthProvider = ({ children }: { children: ReactNode }) => {
  const [isAuthed, setIsAuthed] = useState(false);

  useEffect(() => {
    setIsAuthed(localStorage.getItem(STORAGE_KEY) === "1");
  }, []);

  const login = (email: string, password: string) => {
    if (email.trim().toLowerCase() === MOCK_EMAIL && password === MOCK_PASSWORD) {
      localStorage.setItem(STORAGE_KEY, "1");
      setIsAuthed(true);
      return true;
    }
    return false;
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY);
    setIsAuthed(false);
  };

  return (
    <AdminAuthContext.Provider value={{ isAuthed, login, logout }}>
      {children}
    </AdminAuthContext.Provider>
  );
};

export const useAdminAuth = () => {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) throw new Error("useAdminAuth must be used inside AdminAuthProvider");
  return ctx;
};

export const ADMIN_DEMO_CREDENTIALS = { email: MOCK_EMAIL, password: MOCK_PASSWORD };
