import React, { createContext, useState, useContext } from 'react';
import { Session, User } from '@supabase/supabase-js';
import { Profile, AuthContextType } from '../types';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [isMockUser, setIsMockUser] = useState(false);
  const loading = false; // Always false in mock mode

  const createFakeUser = (email: string, name: string, phone: string = '99 99999-9999') => {
    const fakeUser: User = {
      id: `fake-user-${Date.now()}`,
      app_metadata: { provider: 'email' },
      user_metadata: { full_name: name },
      aud: 'authenticated',
      created_at: new Date().toISOString(),
      email: email,
    } as any;

    const fakeProfile: Profile = {
      id: fakeUser.id,
      full_name: name,
      phone: phone,
      balance: 0, // Novo usuário sempre começa com saldo zero
    };

    setUser(fakeUser);
    setProfile(fakeProfile);
    setIsMockUser(true);
  }

  const signIn = (email: string) => {
    createFakeUser(email, 'Usuário Fictício');
  };

  const signUp = (email: string, name: string, phone: string) => {
    createFakeUser(email, name, phone);
  };

  const signOut = () => {
    setUser(null);
    setProfile(null);
    setIsMockUser(false);
  };

  const value: AuthContextType = {
    session: user ? { user } as Session : null, // Fake session
    user,
    profile,
    loading,
    isMockUser,
    signOut,
    signIn,
    signUp,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
