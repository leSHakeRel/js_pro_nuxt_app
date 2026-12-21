<script setup lang="ts">
import { usePosts } from '~/composables/usePosts'

// Данные с сервера (SSR): список постов
const { data: posts, status } = await usePosts()
</script>

<template>
  <section>
    <h1>Посты</h1>
    <p>
      Список получен на сервере через <code>useFetch('/api/posts')</code> —
      в исходном HTML уже есть разметка постов.
    </p>

    <p v-if="status === 'pending'">Загрузка…</p>

    <ul v-else class="post-list">
      <li v-for="post in posts" :key="post.id" class="post-item">
        <NuxtLink :to="`/posts/${post.id}`" class="post-item__link">
          {{ post.title }}
        </NuxtLink>
        <span class="post-item__author">{{ post.author }}</span>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.post-list {
  list-style: none;
  padding: 0;
  display: grid;
  gap: 0.6rem;
}

.post-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border: 1px solid #e4e7eb;
  border-radius: 8px;
  padding: 0.9rem 1rem;
  background-color: #ffffff;
}

.post-item__author {
  color: #7b8794;
  font-size: 0.85rem;
}
</style>