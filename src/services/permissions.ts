import type { ContentItem, User } from '../types/content'

/**
 * Who may do what. In demo mode these checks run in the browser;
 * with a real backend the same rules must also be enforced on the server.
 */
export const can = {
  manageUsers: (u: User | null) => u?.role === 'teacher',
  editSettings: (u: User | null) => u?.role === 'teacher',
  review: (u: User | null) => u?.role === 'teacher',
  create: (u: User | null) => !!u,
  /** Students edit only their own work, and only until it is approved. */
  edit: (u: User | null, item: ContentItem) =>
    !!u && (u.role === 'teacher' || (item.authorId === u.id && item.status !== 'approved')),
  remove: (u: User | null, item: ContentItem) =>
    !!u && (u.role === 'teacher' || (item.authorId === u.id && item.status !== 'approved')),
  /** Teachers' own content is published directly; students' content waits for review. */
  publishDirectly: (u: User | null) => u?.role === 'teacher',
}
