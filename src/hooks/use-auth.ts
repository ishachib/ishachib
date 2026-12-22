import { useState, useEffect, useCallback } from 'react';
import {
  getLocalUser,
  signOutLocal,
  STORE_CHANGE_EVENT,
  type LocalUser,
} from '@/lib/local-store';

interface AuthState {
  user: LocalUser | null;
  isLoading: boolean;
  isAdmin: boolean;
  profile: { name: string | null; email: string | null; avatar_url: string | null } | null;
}

export function useAuth() {
  const [state, setState] = useState<AuthState>({
    user: null,
    isLoading: true,
    isAdmin: false,
    profile: null,
  });

  const syncUser = useCallback(() => {
    const user = getLocalUser();
    setState({
      user,
      isLoading: false,
      isAdmin: user?.isAdmin ?? false,
      profile: user
        ? { name: user.name, email: user.email, avatar_url: null }
        : null,
    });
  }, []);

  useEffect(() => {
    syncUser();
    window.addEventListener(STORE_CHANGE_EVENT, syncUser);
    return () => window.removeEventListener(STORE_CHANGE_EVENT, syncUser);
  }, [syncUser]);

  const signOut = useCallback(async () => {
    signOutLocal();
  }, []);

  return { ...state, signOut };
}
