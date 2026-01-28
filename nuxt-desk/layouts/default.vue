<template>
  <div>
    <header style="display:flex; gap:12px; padding:12px; border-bottom:1px solid #ddd;">
      <NuxtLink to="/posts">Posts</NuxtLink>
      <NuxtLink to="/favorites">Favorites</NuxtLink>
    </header>

    <main style="padding:16px;">
      <slot />
    </main>
  </div>
</template>
