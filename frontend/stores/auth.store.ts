import { defineStore } from 'pinia';

export const useAuthStore = defineStore('auth', () => {
  const token = ref<string | null>(null);
  const loading = ref(false);
  const error = ref<string | null>(null);

  const isAuthenticated = computed(() => !!token.value);

  const login = async (email: string, password: string) => {
    loading.value = true;
    error.value = null;

    try {
      const api = useApi();
      const response = await api.login(email, password);

      if (response.success && response.data?.token) {
        token.value = response.data.token;

        if (import.meta.client) {
          localStorage.setItem('auth_token', response.data.token);
        }

        return true;
      }

      throw new Error('Invalid response from server');
    } catch (err: any) {
      error.value = err.message || 'Login failed';
      return false;
    } finally {
      loading.value = false;
    }
  };

  const logout = () => {
    token.value = null;
    error.value = null;

    if (import.meta.client) {
      localStorage.removeItem('auth_token');
    }

    navigateTo('/login');
  };

  const setToken = (newToken: string) => {
    token.value = newToken;
  };

  return {
    token,
    loading,
    error,
    isAuthenticated,
    login,
    logout,
    setToken,
  };
});
