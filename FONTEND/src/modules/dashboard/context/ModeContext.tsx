"use client";

import { createContext, useContext, useState, useCallback } from "react";
import { Api } from "@/shared/global/Global";

type AppMode = "BUSINESS" | "PERSONAL";

interface UserInfo {
  id: string;
  name: string;
  lName: string;
  email: string;
  roles: string[];
}

interface ModeContextType {
  mode: AppMode;
  toggleMode: () => void;
  setMode: (mode: AppMode) => void;
  isBusiness: boolean;
  isPersonal: boolean;
  isAdmin: boolean;
  isCustomer: boolean;
  user: UserInfo | null;
}

const ModeContext = createContext<ModeContextType | undefined>(undefined);

export function ModeProvider({
  children,
  initialMode = "BUSINESS",
  user,
}: {
  children: React.ReactNode;
  initialMode?: AppMode;
  user?: UserInfo | null;
}) {
  const [mode, setModeState] = useState<AppMode>(initialMode);

  const isAdmin = user?.roles?.includes("ADMIN") || false;
  const isCustomer = !isAdmin;

  const setMode = useCallback((newMode: AppMode) => {
    setModeState(newMode);
    Api.patch("/users/mode", { mode: newMode }).catch(() => {});
  }, []);

  const toggleMode = useCallback(() => {
    setMode(mode === "BUSINESS" ? "PERSONAL" : "BUSINESS");
  }, [mode, setMode]);

  return (
    <ModeContext.Provider
      value={{
        mode,
        toggleMode,
        setMode,
        isBusiness: mode === "BUSINESS",
        isPersonal: mode === "PERSONAL",
        isAdmin,
        isCustomer,
        user: user || null,
      }}
    >
      {children}
    </ModeContext.Provider>
  );
}

export function useMode() {
  const context = useContext(ModeContext);
  if (!context) throw new Error("useMode must be used within a ModeProvider");
  return context;
}
