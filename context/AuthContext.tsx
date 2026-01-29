
import { useRouter, useSegments } from 'expo-router';
import React, { createContext, useContext, useEffect, useState } from 'react';

type UserRole = 'parent' | 'teacher' | 'admin' | null;

interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

interface AuthContextType {
  user: User | null;
  signIn: (role: UserRole) => void;
  signOut: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  signIn: () => {},
  signOut: () => {},
  isLoading: false,
});

export function useAuth() {
  return useContext(AuthContext);
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const segments = useSegments();

  const signIn = (role: UserRole) => {
    setIsLoading(true);
    // Mock login
    setTimeout(() => {
      setUser({
        id: '1',
        name: role === 'parent' ? 'John Doe' : (role === 'teacher' ? 'Ms. Smith' : 'Principal Skinner'),
        email: 'test@doer.com',
        role: role,
      });
      setIsLoading(false);
      router.replace('/(tabs)');
    }, 1000);
  };

  const signOut = () => {
    setUser(null);
    router.replace('/login');
  };

  useEffect(() => {
    const first = segments[0] as string;
    const isPublic = first === 'onboarding' || first === 'login' || first === 'signup';
    if (!user && !isPublic) {
      router.replace('/login');
    } else if (user && (first === 'login' || first === 'onboarding')) {
      router.replace('/(tabs)');
    }
  }, [user, segments]);

  return (
    <AuthContext.Provider value={{ user, signIn, signOut, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}
