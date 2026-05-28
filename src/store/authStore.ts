import { create } from 'zustand';
import { api } from '../api/mockApi';
import type { Permission, User } from '../types/domain';

const STORAGE_KEY = 'elevator-control-v2-session';

type StoredSession = {
  token: string;
  user: User;
};

type AuthState = {
  token: string | null;
  user: User | null;
  loading: boolean;
  login: (account: string, password: string) => Promise<void>;
  logout: () => void;
  hasPermission: (permission: Permission) => boolean;
};

const readStoredSession = (): StoredSession | null => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as StoredSession) : null;
  } catch {
    return null;
  }
};

const stored = readStoredSession();

export const useAuthStore = create<AuthState>((set, get) => ({
  token: stored?.token ?? null,
  user: stored?.user ?? null,
  loading: false,

  async login(account, password) {
    set({ loading: true });
    try {
      const session = await api.login({ account, password });
      localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
      set({ token: session.token, user: session.user, loading: false });
    } catch (error) {
      set({ loading: false });
      throw error;
    }
  },

  logout() {
    localStorage.removeItem(STORAGE_KEY);
    set({ token: null, user: null });
  },

  hasPermission(permission) {
    return get().user?.permissions.includes(permission) ?? false;
  },
}));
