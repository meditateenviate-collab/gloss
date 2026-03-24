import React, { createContext, useContext, useEffect, useState } from 'react';
import { getLogo, updateFavicon } from '../services/logoService';

interface LogoContextType {
  logoUrl: string;
  refreshLogo: () => Promise<void>;
}

const LogoContext = createContext<LogoContextType | undefined>(undefined);

export function LogoProvider({ children }: { children: React.ReactNode }) {
  const [logoUrl, setLogoUrl] = useState<string>("/logo.png");

  const loadLogo = async () => {
    const url = await getLogo();
    setLogoUrl(url);
    updateFavicon(url);
  };

  useEffect(() => {
    loadLogo();
  }, []);

  const refreshLogo = async () => {
    localStorage.removeItem('glossyautos_logo_v1');
    await loadLogo();
  };

  return (
    <LogoContext.Provider value={{ logoUrl, refreshLogo }}>
      {children}
    </LogoContext.Provider>
  );
}

export function useLogo() {
  const context = useContext(LogoContext);
  if (context === undefined) {
    throw new Error('useLogo must be used within a LogoProvider');
  }
  return context;
}
