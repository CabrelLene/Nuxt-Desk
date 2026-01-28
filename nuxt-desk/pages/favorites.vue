<script setup lang="ts">
definePageMeta({ middleware: "auth" });
const { favorites } = useFavorites();
</script>

<template>
  <div>
    <h1>Favorites</h1>
    <p v-if="favorites.length === 0">Aucun favori.</p>
    <ul v-else>
      <li v-for="id in favorites" :key="id">
        <NuxtLink :to="`/posts/${id}`">Post #{{ id }}</NuxtLink>
      </li>
    </ul>
  </div>
</template>
