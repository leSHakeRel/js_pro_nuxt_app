<script setup lang="ts">
import { useCreatePost } from '~/composables/usePosts'
import type { Author } from '~/server/data/authors'
import type { CreatePostPayload } from '~/server/data/posts'

const { data: authors, status: authorsStatus } = await useFetch<Author[]>('/api/authors')
const createPost = useCreatePost()

const form = reactive({
  title: '',
  body: '',
  author: '' as Author | ''
})

const submitting = ref(false)
const errorMessage = ref('')

const canSubmit = computed(
  () => form.title.trim().length > 0 && form.body.trim().length > 0 && form.author !== ''
)

function getErrorMessage(error: unknown): string {
  const fetchError = error as {
    statusMessage?: string
    message?: string
    data?: { statusMessage?: string; message?: string }
  }

  return (
    fetchError?.data?.message ||
    fetchError?.data?.statusMessage ||
    fetchError?.statusMessage ||
    fetchError?.message ||
    'Не удалось создать пост'
  )
}

async function submit() {
  if (!canSubmit.value || submitting.value) return

  submitting.value = true
  errorMessage.value = ''

  try {
    const payload: CreatePostPayload = {
      title: form.title.trim(),
      body: form.body.trim(),
      author: form.author as Author
    }

    const post = await createPost(payload)
    await navigateTo(`/posts/${post.id}`)
  } catch (error) {
    errorMessage.value = getErrorMessage(error)
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <section>
    <p><NuxtLink to="/posts">← Все посты</NuxtLink></p>

    <h1>Новый пост</h1>
    <p>Заполните форму и выберите автора из списка.</p>

    <form class="post-form" @submit.prevent="submit">
      <label class="field">
        <span class="field__label">Заголовок</span>
        <input v-model="form.title" type="text" name="title" maxlength="120" required />
      </label>

      <label class="field">
        <span class="field__label">Текст</span>
        <textarea v-model="form.body" name="body" rows="6" maxlength="2000" required></textarea>
      </label>

      <label class="field">
        <span class="field__label">Автор</span>
        <select v-model="form.author" name="author" required>
          <option value="" disabled>Выберите автора</option>
          <option v-for="author in authors ?? []" :key="author" :value="author">
            {{ author }}
          </option>
        </select>
        <span v-if="authorsStatus === 'pending'" class="field__hint">Загрузка авторов…</span>
      </label>

      <p v-if="errorMessage" class="form-error" role="alert">{{ errorMessage }}</p>

      <button class="submit" type="submit" :disabled="!canSubmit || submitting">
        {{ submitting ? 'Создание…' : 'Создать пост' }}
      </button>
    </form>
  </section>
</template>

<style scoped>
.post-form {
  display: grid;
  gap: 1rem;
  max-width: 640px;
}

.field {
  display: grid;
  gap: 0.35rem;
}

.field__label {
  font-weight: 600;
}

.field__hint {
  color: #7b8794;
  font-size: 0.85rem;
}

input,
textarea,
select {
  width: 100%;
  box-sizing: border-box;
  padding: 0.6rem 0.75rem;
  border: 1px solid #e4e7eb;
  border-radius: 8px;
  font: inherit;
  background-color: #ffffff;
}

textarea {
  resize: vertical;
}

.form-error {
  margin: 0;
  color: #b42318;
}

.submit {
  justify-self: start;
  padding: 0.6rem 1.2rem;
  border: 0;
  border-radius: 8px;
  background-color: #108043;
  color: #ffffff;
  font: inherit;
  cursor: pointer;
}

.submit:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}
</style>
