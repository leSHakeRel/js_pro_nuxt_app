<template>
  <section>
    <h1>О проекте</h1>
    <p>
      Минимальный проект на <strong>Nuxt 3</strong> для демонстрации
      серверного рендеринга (SSR) и маршрутизации.
    </p>
    <ul>
      <li>Страницы: <code>/</code>, <code>/posts</code>, <code>/posts/:id</code> (динамический), <code>/about</code></li>
      <li>Данные получаются через <code>useFetch</code>/<code>useAsyncData</code> на сервере</li>
      <li>Nitro API: <code>GET /api/posts</code>, <code>GET /api/posts/:id</code>, <code>POST /api/posts</code>, <code>GET /api/authors</code></li>
      <li>Создание поста: <code>/posts/new</code> (автор выбирается из списка)</li>
    </ul>
  </section>
</template>