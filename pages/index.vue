<script setup lang="ts">
import { usePosts } from '~/composables/usePosts'

// Данные запрашиваются НА СЕРВЕРЕ во время SSR-рендеринга
const { data: posts, status } = await usePosts()
</script>

<template>
  <section>
    <h1>Главная — Nuxt 3 (SSR)</h1>
    <p>
      Этот проект рендерится на сервере: список постов ниже получен через
      <code>useFetch('/api/posts')</code> до отправки HTML в браузер.
      Статус загрузки на сервере: <strong>{{ status }}</strong>.
    </p>

    <h2>Последние посты</h2>

    <p v-if="status === 'pending'">Загрузка…</p>

    <ul v-else class="posts">
      <li v-for="post in posts" :key="post.id" class="post">
        <NuxtLink :to="`/posts/${post.id}`" class="post__title">{{ post.title }}</NuxtLink>
        <p class="post__meta">{{ post.author }} · пост №{{ post.id }}</p>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.posts {
  list-style: none;
  padding: 0;
  display: grid;
  gap: 0.75rem;
}

.post {
  border: 1px solid #e4e7eb;
  border-radius: 8px;
  padding: 1rem;
  background-color: #ffffff;
}

.post__title {
  font-weight: 600;
  text-decoration: none;
}

.post__meta {
  margin: 0.5rem 0 0;
  color: #7b8794;
  font-size: 0.85rem;
}
</style>