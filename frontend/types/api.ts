export interface Task {
  id: number;
  title: string;
  completed: boolean;
  user_id?: number;
  created_at?: string;
  updated_at?: string;
}

export interface LoginResponse {
  token: string;
  user?: {
    id: number;
    email: string;
    name?: string;
  };
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: Record<string, string[]>;
}
