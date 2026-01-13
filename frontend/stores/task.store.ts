import { defineStore } from 'pinia';
import type { Task } from '@/types/api';

export const useTaskStore = defineStore('task', () => {
  const tasks = ref<Task[]>([]);
  const loading = ref(false);
  const error = ref<string | null>(null);

  const fetchTasks = async () => {
    loading.value = true;
    error.value = null;

    try {
      const api = useApi();
      const response = await api.getTasks();

      if (response.success && response.data) {
        tasks.value = response.data;
      }
    } catch (err: any) {
      error.value = err.message || 'Failed to fetch tasks';
    } finally {
      loading.value = false;
    }
  };

  const addTask = async (title: string) => {
    if (!title.trim()) return;

    loading.value = true;
    error.value = null;

    try {
      const api = useApi();
      const response = await api.createTask(title);

      if (response.success && response.data) {
        tasks.value.push(response.data);
      }
    } catch (err: any) {
      error.value = err.message || 'Failed to create task';
    } finally {
      loading.value = false;
    }
  };

  const toggleTask = async (id: number) => {
    const task = tasks.value.find(t => t.id === id);
    if (!task) return;

    const originalCompleted = task.completed;

    task.completed = !task.completed;

    try {
      const api = useApi();
      const response = await api.updateTask(id, task.completed);

      if (response.success && response.data) {
        const index = tasks.value.findIndex(t => t.id === id);
        if (index !== -1) {
          tasks.value[index] = response.data;
        }
      }
    } catch (err: any) {
      task.completed = originalCompleted;
      error.value = err.message || 'Failed to update task';
    }
  };

  const deleteTask = async (id: number) => {
    const originalTasks = [...tasks.value];

    tasks.value = tasks.value.filter(t => t.id !== id);

    try {
      const api = useApi();
      await api.deleteTask(id);
    } catch (err: any) {
      tasks.value = originalTasks;
      error.value = err.message || 'Failed to delete task';
    }
  };

  return {
    tasks,
    loading,
    error,
    fetchTasks,
    addTask,
    toggleTask,
    deleteTask,
  };
});
