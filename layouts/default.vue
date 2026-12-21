<script setup lang="ts">
const links = [
  { to: '/', label: 'Главная' },
  { to: '/posts', label: 'Посты' },
  { to: '/posts/new', label: 'Новый пост' },
  { to: '/about', label: 'О проекте' }
]
</script>

<template>
  <div class="layout">
    <header class="layout__header">
      <nav class="nav">
        <NuxtLink v-for="link in links" :key="link.to" :to="link.to" class="nav__link">
          {{ link.label }}
        </NuxtLink>
      </nav>
    </header>

    <main class="layout__main">
      <slot />
    </main>

    <footer class="layout__footer">
      <p>Nuxt 3 — SSR: данные подгружаются на сервере через useAsyncData/useFetch</p>
    </footer>
  </div>
</template>

<style scoped>
.layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  font-family: system-ui, sans-serif;
  color: #1f2933;
  background-color: #f8fafc;
}

.layout__header {
  background-color: #ffffff;
  border-bottom: 1px solid #e4e7eb;
}

.nav {
  display: flex;
  gap: 0.75rem;
  padding: 1rem 1.5rem;
  max-width: 960px;
  margin: 0 auto;
}

.nav__link {
  color: #323f4b;
  text-decoration: none;
  padding: 0.35rem 0.75rem;
  border-radius: 6px;
}

.nav__link.router-link-active {
  background-color: #108043;
  color: #ffffff;
}

.layout__main {
  flex: 1;
  width: 100%;
  max-width: 960px;
  margin: 0 auto;
  padding: 2rem 1.5rem;
  box-sizing: border-box;
}

.layout__footer {
  padding: 1rem;
  text-align: center;
  font-size: 0.85rem;
  color: #7b8794;
  border-top: 1px solid #e4e7eb;
}
</style>