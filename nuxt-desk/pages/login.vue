<script setup lang="ts">
const name = ref("");
const user = useState<string | null>("user", () => null);
const login = async () => {
  user.value = name.value || "dev";
  await navigateTo("/favorites");
};
</script>

<template>
  <div>
    <h1>Login</h1>
    <input v-model="name" placeholder="name" />
    <button @click="login">Login</button>
  </div>
</template>
