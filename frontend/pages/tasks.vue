<template>
  <div class="tasks-container">
    <header>
      <h1>Task Manager</h1>
      <button @click="authStore.logout" class="logout-btn">
        Logout
      </button>
    </header>

    <div class="tasks-content">
      <form @submit.prevent="handleAddTask" class="add-task-form">
        <input
          v-model="newTaskTitle"
          type="text"
          placeholder="Enter a new task..."
          :disabled="taskStore.loading"
        />
        <button
          type="submit"
          :disabled="taskStore.loading || !newTaskTitle.trim()"
        >
          Add Task
        </button>
      </form>

      <div class="filter-buttons">
        <button
          v-for="f in filters"
          :key="f.value"
          :class="{ active: currentFilter === f.value }"
          @click="currentFilter = f.value"
        >
          {{ f.label }} ({{ f.count }})
        </button>
      </div>

      <div v-if="taskStore.loading && taskStore.tasks.length === 0" class="loading">
        Loading tasks...
      </div>

      <div v-if="taskStore.error" class="error">
        {{ taskStore.error }}
      </div>

      <div v-if="filteredTasks.length > 0" class="task-list">
        <div
          v-for="task in filteredTasks"
          :key="task.id"
          class="task-item"
          :class="{ completed: task.completed }"
        >
          <input
            type="checkbox"
            :checked="task.completed"
            @change="taskStore.toggleTask(task.id)"
          />
          <span class="task-title">{{ task.title }}</span>
          <button
            @click="taskStore.deleteTask(task.id)"
            class="delete-btn"
          >
            Delete
          </button>
        </div>
      </div>

      <div v-else-if="!taskStore.loading" class="empty-state">
        <p v-if="currentFilter === 'all'">No tasks yet. Add one above!</p>
        <p v-else>No {{ currentFilter }} tasks.</p>
      </div>

      <div class="task-summary">
        {{ taskSummary }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { TaskFilter } from '@/types/task';

definePageMeta({
  middleware: 'auth',
});

const authStore = useAuthStore();
const taskStore = useTaskStore();

const newTaskTitle = ref('');
const currentFilter = ref<TaskFilter>('all');

const filteredTasks = computed(() => {
  switch (currentFilter.value) {
    case 'completed':
      return taskStore.tasks.filter(t => t.completed);
    case 'pending':
      return taskStore.tasks.filter(t => !t.completed);
    default:
      return taskStore.tasks;
  }
});

const filters = computed(() => {
  const all = taskStore.tasks.length;
  const completed = taskStore.tasks.filter(t => t.completed).length;
  const pending = all - completed;

  return [
    { label: 'All', value: 'all' as TaskFilter, count: all },
    { label: 'Completed', value: 'completed' as TaskFilter, count: completed },
    { label: 'Pending', value: 'pending' as TaskFilter, count: pending },
  ];
});

const taskSummary = computed(() => {
  const total = taskStore.tasks.length;
  const completed = taskStore.tasks.filter(t => t.completed).length;
  const pending = total - completed;

  return `Total: ${total} | Completed: ${completed} | Pending: ${pending}`;
});

watch(currentFilter, (newFilter, oldFilter) => {
  console.log(`Filter changed from ${oldFilter} to ${newFilter}`);
});

watchEffect(() => {
  console.log('Task count changed:', taskStore.tasks.length);
});

const handleAddTask = async () => {
  await taskStore.addTask(newTaskTitle.value);
  newTaskTitle.value = '';
};

onMounted(() => {
  taskStore.fetchTasks();
});
</script>

<style scoped>
.tasks-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem;
}

header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

h1 {
  color: #333;
  margin: 0;
}

.logout-btn {
  padding: 0.5rem 1rem;
  background: #f44336;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 500;
}

.logout-btn:hover {
  background: #da190b;
}

.add-task-form {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
}

.add-task-form input {
  flex: 1;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
}

.add-task-form button {
  padding: 0.75rem 1.5rem;
  background: #4caf50;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 500;
}

.add-task-form button:hover:not(:disabled) {
  background: #45a049;
}

.add-task-form button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.filter-buttons {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
}

.filter-buttons button {
  padding: 0.5rem 1rem;
  background: #f5f5f5;
  border: 1px solid #ddd;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.875rem;
}

.filter-buttons button:hover {
  background: #e0e0e0;
}

.filter-buttons button.active {
  background: #2196f3;
  color: white;
  border-color: #2196f3;
}

.task-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.task-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem;
  background: white;
  border: 1px solid #ddd;
  border-radius: 4px;
}

.task-item.completed .task-title {
  text-decoration: line-through;
  opacity: 0.6;
}

.task-title {
  flex: 1;
  font-size: 1rem;
}

.delete-btn {
  padding: 0.25rem 0.75rem;
  background: #f44336;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.875rem;
}

.delete-btn:hover {
  background: #da190b;
}

.loading,
.error,
.empty-state {
  text-align: center;
  padding: 2rem;
  color: #666;
}

.error {
  color: #f44336;
  background: #ffebee;
  border-radius: 4px;
}

.task-summary {
  margin-top: 1.5rem;
  padding: 1rem;
  background: #e3f2fd;
  border-radius: 4px;
  text-align: center;
  font-weight: 500;
  color: #1976d2;
}
</style>
