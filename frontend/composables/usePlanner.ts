import { useRuntimeConfig, useState, navigateTo } from '#imports'
import { $fetch } from 'ofetch'

export const usePlanner = () => {
  const config = useRuntimeConfig();

  const token = useState<string | null>('token', () => null);
  const user = useState<any>('user', () => null);
  const tasks = useState<any[]>('tasks', () => []);

  const api = async (path: string, options: any = {}) => {
    return await $fetch(config.public.apiBase + path, {
      ...options,
      headers: {
        ...(options.headers || {}),
        ...(token.value
          ? { Authorization: `Bearer ${token.value}` }
          : {})
      }
    });
  };

  const setSession = (data: any) => {
    token.value = data.token;
    user.value = data.user;

   if (typeof window !== 'undefined') {
      localStorage.setItem('csu-token', data.token);
    }
  };

  const logout = () => {
    token.value = null;
    user.value = null;
    tasks.value = [];

    if (import.meta.client) {
      localStorage.removeItem('csu-token');
    }

    navigateTo('/login');
  };

  const load = async () => {
    if (!token.value) return;

    tasks.value = await api('/tasks') as any[];
    user.value = await api('/profile');
  };

  if (import.meta.client && !token.value) {
    const saved = localStorage.getItem('csu-token');

    if (saved) {
      token.value = saved;
    }
  }

 return {
  api,
  token,
  user,
  tasks,
  setSession,
  logout,
  load
};
};