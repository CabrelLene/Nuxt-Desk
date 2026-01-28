<script setup lang="ts">
const q = ref("");

const { data, pending, error, refresh } = await useFetch(
  "https://jsonplaceholder.typicode.com/posts"
);

const posts = computed(() => (data.value ?? []).filter((p: any) =>
  p.title.toLowerCase().includes(q.value.toLowerCase())
));

const page = ref(1);
const pageSize = 10;

const paged = computed(() => {
  const start = (page.value - 1) * pageSize;
  return posts.value.slice(start, start + pageSize);
});

const totalPages = computed(() => Math.max(1, Math.ceil(posts.value.length / pageSize)));
</script>

<template>
  <div>
    <h1>Posts</h1>

    <input v-model="q" placeholder="Search title..." style="padding:8px; width:100%; max-width:420px;" />

    <div v-if="pending" style="margin-top:12px;">Loading…</div>

    <div v-else-if="error" style="margin-top:12px;">
      <p>Erreur de chargement.</p>
      <button @click="refresh()">Retry</button>
    </div>

    <div v-else-if="paged.length === 0" style="margin-top:12px;">
      Aucun résultat.
    </div>

    <ul v-else style="margin-top:12px;">
      <li v-for="p in paged" :key="p.id">
        <NuxtLink :to="`/posts/${p.id}`">{{ p.title }}</NuxtLink>
      </li>
    </ul>

    <div style="margin-top:12px; display:flex; gap:8px; align-items:center;">
      <button :disabled="page<=1" @click="page--">Prev</button>
      <span>{{ page }} / {{ totalPages }}</span>
      <button :disabled="page>=totalPages" @click="page++">Next</button>
    </div>
  </div>
</template>
