'use client';

import React, { createContext, useState, useMemo, ReactNode } from 'react';
import type { User } from '@/lib/types';
import { users } from '@/lib/data'; 
import AuthModal from '@/components/auth/AuthModal';

type ViewMode = 'worker' | 'poster';

interface AppContextType {
  mode: ViewMode;
  setMode: (mode: ViewMode) => void;
  user: User | null;
  login: (phone: string, otp: string) => boolean;
  logout: () => void;
  isAuthModalOpen: boolean;
  openAuthModal: () => void;
  closeAuthModal: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<ViewMode>('poster');
  const [user, setUser] = useState<User | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const openAuthModal = () => setIsAuthModalOpen(true);
  const closeAuthModal = () => setIsAuthModalOpen(false);

  const login = (phone: string, otp: string): boolean => {
    // Mock login logic
    if (otp === '123456') {
      const foundUser = users.find(u => u.phone?.replace(/\D/g, '') === phone.replace(/\D/g, ''));
      if (foundUser) {
        setUser(foundUser);
        return true;
      }
    }
    return false;
  };

  const logout = () => {
    setUser(null);
  };

  const contextValue = useMemo(() => ({
    mode,
    setMode,
    user,
    login,
    logout,
    isAuthModalOpen,
    openAuthModal,
    closeAuthModal,
    searchQuery,
    setSearchQuery,
  }), [mode, user, isAuthModalOpen, searchQuery]);

  return (
    <AppContext.Provider value={contextValue}>
      {children}
      <AuthModal />
    </AppContext.Provider>
  );
}
