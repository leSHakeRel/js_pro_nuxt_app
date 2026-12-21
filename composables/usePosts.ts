import type { CreatePostPayload, Post } from '~/server/data/posts'

/**
 * Список постов. Выполняется на сервере при SSR (useFetch),
 * результат попадает в HTML, затем «гидрируется» на клиенте.
 */
export function usePosts() {
  return useFetch<Post[]>('/api/posts')
}

/**
 * Один пост по id (динамический маршрут /posts/:id).
 */
export function usePost(id: string | number) {
  return useFetch<Post>(`/api/posts/${id}`)
}

/**
 * Создание поста: POST /api/posts.
 */
export function useCreatePost() {
  return (payload: CreatePostPayload) =>
    $fetch<Post>('/api/posts', { method: 'POST', body: payload })
}