import { isAuthor } from '../../data/authors'
import { posts, type CreatePostPayload, type Post } from '../../data/posts'

const MAX_TITLE_LENGTH = 120
const MAX_BODY_LENGTH = 2000

export default defineEventHandler(async (event): Promise<Post> => {
  const payload = await readBody<CreatePostPayload>(event)

  const title = typeof payload?.title === 'string' ? payload.title.trim() : ''
  const body = typeof payload?.body === 'string' ? payload.body.trim() : ''
  const author = payload?.author

  if (!title || title.length > MAX_TITLE_LENGTH) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Invalid title',
      data: { message: 'Некорректный заголовок' }
    })
  }

  if (!body || body.length > MAX_BODY_LENGTH) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Invalid body',
      data: { message: 'Некорректный текст поста' }
    })
  }

  if (!isAuthor(author)) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Invalid author',
      data: { message: 'Автор не найден в списке' }
    })
  }

  const id = posts.reduce((max, post) => Math.max(max, post.id), 0) + 1
  const post: Post = { id, title, body, author }
  posts.push(post)

  setResponseStatus(event, 201)
  return post
})
