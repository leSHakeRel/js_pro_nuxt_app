/** Фиксированный список авторов, доступных при создании поста. */
export const authors = ['Алиса', 'Борис', 'Герман', 'Игнат'] as const

export type Author = (typeof authors)[number]

export function isAuthor(value: unknown): value is Author {
  return typeof value === 'string' && (authors as readonly string[]).includes(value)
}
