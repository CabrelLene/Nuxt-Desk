<script setup lang="ts">
const route = useRoute();
const id = route.params.id;

const { data: post, pending, error } = await useFetch(
  () => `https://jsonplaceholder.typicode.com/posts/${id}`
);
</script>

<template>
  <div>
    <NuxtLink to="/posts">← Back</NuxtLink>

    <div v-if="pending">Loading…</div>
    <div v-else-if="error">Erreur.</div>

    <article v-else>
      <h1>{{ post?.title }}</h1>
      <p>{{ post?.body }}</p>
    </article>
  </div>
</template>
