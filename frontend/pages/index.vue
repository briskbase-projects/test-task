<template>
  <div></div>
</template>

<script setup lang="ts">
const authStore = useAuthStore();

onMounted(() => {
  if (authStore.isAuthenticated) {
    navigateTo('/tasks');
  } else {
    navigateTo('/login');
  }
});
</script>
