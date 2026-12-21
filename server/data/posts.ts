import type { Author } from './authors'

export interface Post {
  id: number
  title: string
  body: string
  author: Author
}

export interface CreatePostPayload {
  title: string
  body: string
  author: Author
}

export const posts: Post[] = [
  {
    id: 1,
    title: 'Vue 3: композиция API и Composition API',
    body: 'Разбираемся, как думать в терминах композиции: composables, ref/reactive и жизненный цикл компонентов.',
    author: 'Алиса'
  },
  {
    id: 2,
    title: 'vue-router: динамические и вложенные маршруты',
    body: 'Параметры :id, дочерние маршруты и вложенные RouterView. Практический разбор на примере профиля пользователя.',
    author: 'Борис'
  },
  {
    id: 3,
    title: 'Nuxt 3 и серверный рендеринг',
    body: 'Почему SSR важен: скорость первого отображения, SEO и передача данных с сервера в готовую HTML-разметку.',
    author: 'Герман'
  },
  {
    id: 4,
    title: 'useAsyncData и useFetch в Nuxt',
    body: 'Серверный fetch данных до рендеринга страницы: ключи кэширования, дедупликация и гидрация на клиенте.',
    author: 'Игнат'
  }
]

export function findPost(id: number): Post | undefined {
  return posts.find((post) => post.id === id)
}