import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { AppUser, HeroVariant, Commission } from '../data';
import { appUsers, commissions as initialCommissions } from '../data';

interface AppContextValue {
  currentUser: AppUser | null;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  isAuthenticated: boolean;
  heroVariant: HeroVariant;
  setHeroVariant: (v: HeroVariant) => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
  commissions: Commission[];
  addCommission: (c: Commission) => void;
  updateCommissionStatus: (id: string, status: Commission['status']) => void;
  addCommissionMessage: (id: string, msg: { from: 'client' | 'admin'; text: string; date: string }) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

function getSavedCommissions(): Commission[] {
  try {
    const saved = localStorage.getItem('carballo_commissions');
    if (saved) return JSON.parse(saved) as Commission[];
  } catch { /* ignore */ }
  return initialCommissions;
}

function getSavedUser(): AppUser | null {
  try {
    const saved = localStorage.getItem('carballo_user');
    if (saved) return JSON.parse(saved) as AppUser;
  } catch { /* ignore */ }
  return null;
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<AppUser | null>(getSavedUser);
  const [heroVariant, setHeroVariantState] = useState<HeroVariant>('editorial');
  const [darkMode, setDarkMode] = useState(false);
  const [commissions, setCommissions] = useState<Commission[]>(getSavedCommissions);

  useEffect(() => {
    localStorage.setItem('carballo_commissions', JSON.stringify(commissions));
  }, [commissions]);

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [darkMode]);

  const login = (email: string, password: string): boolean => {
    const user = appUsers.find(u => u.email === email && u.password === password);
    if (user) {
      setCurrentUser(user);
      localStorage.setItem('carballo_user', JSON.stringify(user));
      return true;
    }
    return false;
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('carballo_user');
  };

  const setHeroVariant = (v: HeroVariant) => {
    setHeroVariantState(v);
    localStorage.setItem('carballo_hero_variant', v);
  };

  const addCommission = (c: Commission) => {
    setCommissions(prev => [c, ...prev]);
  };

  const updateCommissionStatus = (id: string, status: Commission['status']) => {
    setCommissions(prev =>
      prev.map(c => c.id === id ? { ...c, status, updatedAt: new Date().toISOString() } : c)
    );
  };

  const addCommissionMessage = (
    id: string,
    msg: { from: 'client' | 'admin'; text: string; date: string }
  ) => {
    setCommissions(prev =>
      prev.map(c => c.id === id ? { ...c, messages: [...c.messages, msg] } : c)
    );
  };

  return (
    <AppContext.Provider value={{
      currentUser,
      login,
      logout,
      isAuthenticated: !!currentUser,
      heroVariant,
      setHeroVariant,
      darkMode,
      toggleDarkMode: () => setDarkMode(d => !d),
      commissions,
      addCommission,
      updateCommissionStatus,
      addCommissionMessage,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
