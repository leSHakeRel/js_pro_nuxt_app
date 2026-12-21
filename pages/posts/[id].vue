<script setup lang="ts">
import { usePost } from '~/composables/usePosts'

const route = useRoute()

// Динамический маршрут /posts/:id — данные поста
// тоже подгружаются на сервере (SSR)
const { data: post, status, error } = await usePost(String(route.params.id))

const title = computed(() => post.value?.title ?? 'Пост')
useHead({ title })
</script>

<template>
  <section>
    <p><NuxtLink to="/posts">← Все посты</NuxtLink></p>

    <div v-if="status === 'pending'">
      <p>Загрузка поста…</p>
    </div>

    <div v-else-if="error">
      <h1>Пост не найден</h1>
      <p>{{ error?.statusMessage ?? 'Произошла ошибка' }}</p>
    </div>

    <article v-else-if="post" class="post">
      <h1 class="post__title">{{ post.title }}</h1>
      <p class="post__meta">{{ post.author }} · пост №{{ post.id }}</p>
      <p class="post__body">{{ post.body }}</p>
    </article>
  </section>
</template>

<style scoped>
.post {
  border: 1px solid #e4e7eb;
  border-radius: 10px;
  padding: 1.5rem;
  background-color: #ffffff;
}

.post__title {
  margin: 0 0 0.5rem;
}

.post__meta {
  color: #7b8794;
  font-size: 0.85rem;
}

.post__body {
  line-height: 1.6;
}
</style>