import type { ApiResponse, LoginResponse, Task } from '@/types/api';

export const useApi = () => {
  const config = useRuntimeConfig();
  const authStore = useAuthStore();
  const router = useRouter();

  const baseURL = config.public.apiBase;

  const request = async <T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> => {
    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      ...options.headers,
    };

    const token = authStore.token;
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    try {
      const response = await fetch(`${baseURL}${endpoint}`, {
        ...options,
        headers,
      });

      const data = await response.json();

      if (response.status === 401) {
        authStore.logout();
        router.push('/login');
        throw new Error('Unauthorized');
      }

      if (!response.ok) {
        throw new Error(data.message || 'Request failed');
      }

      return data;
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  };

  return {
    login: (email: string, password: string) =>
      request<LoginResponse>('/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      }),

    getTasks: () => request<Task[]>('/tasks', { method: 'GET' }),

    createTask: (title: string) =>
      request<Task>('/tasks', {
        method: 'POST',
        body: JSON.stringify({ title }),
      }),

    updateTask: (id: number, completed: boolean) =>
      request<Task>(`/tasks/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ completed }),
      }),

    deleteTask: (id: number) =>
      request<void>(`/tasks/${id}`, { method: 'DELETE' }),
  };
};
