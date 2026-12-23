/**
 * Data API for the site. Every function is async so this demo implementation
 * (browser IndexedDB) can later be replaced by a real backend such as Supabase
 * without changing the pages that call it.
 */
import { partners as defaultPartners } from '../data/partners'
import { phases } from '../data/phases'
import { project } from '../data/project'
import type { ContentInput, ContentItem, ContentStatus, ContentType, Credential, GroupLetter, Role, SiteSettings, User } from '../types/content'
import { db, notify } from './db'
import { can } from './permissions'

const SESSION_KEY = 'etwinning-session'
export const MAX_FILE_MB = 20

export type ApiErrorCode = 'invalid_credentials' | 'forbidden' | 'username_taken' | 'not_found' | 'file_too_large' | 'weak_password'

export class ApiError extends Error {
  code: ApiErrorCode
  constructor(code: ApiErrorCode) {
    super(code)
    this.code = code
  }
}

const uid = () => crypto.randomUUID()
const now = () => new Date().toISOString()

// ---- passwords --------------------------------------------------------------
async function hashPassword(password: string, salt: string) {
  const data = new TextEncoder().encode(`${salt}:${password}`)
  const buf = await crypto.subtle.digest('SHA-256', data)
  return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, '0')).join('')
}

export function generatePassword() {
  // easy to read for children: no 0/O, 1/l/I
  const words = ['troy', 'ship', 'wave', 'sail', 'myth', 'star', 'sea', 'horse', 'shell', 'map', 'sun', 'boat']
  const w = words[crypto.getRandomValues(new Uint32Array(1))[0] % words.length]
  const n = 100 + (crypto.getRandomValues(new Uint32Array(1))[0] % 900)
  const chars = 'abcdefghjkmnpqrstuvwxyz'
  const c = chars[crypto.getRandomValues(new Uint32Array(1))[0] % chars.length]
  return `${w}-${n}${c}`
}

// ---- users & session ---------------------------------------------------------
const getUsers = async () => (await db.get<User[]>('users')) ?? []
const getCreds = async () => (await db.get<Credential[]>('credentials')) ?? []

export async function hasAnyUser() {
  return (await getUsers()).length > 0
}

export async function getCurrentUser(): Promise<User | null> {
  const id = localStorage.getItem(SESSION_KEY)
  if (!id) return null
  return (await getUsers()).find((u) => u.id === id) ?? null
}

async function requireUser() {
  const u = await getCurrentUser()
  if (!u) throw new ApiError('forbidden')
  return u
}

export async function login(username: string, password: string) {
  const user = (await getUsers()).find((u) => u.username.toLowerCase() === username.trim().toLowerCase())
  const cred = user && (await getCreds()).find((c) => c.userId === user.id)
  if (!user || !cred || (await hashPassword(password, cred.salt)) !== cred.hash) throw new ApiError('invalid_credentials')
  localStorage.setItem(SESSION_KEY, user.id)
  notify('session')
  return user
}

export async function logout() {
  localStorage.removeItem(SESSION_KEY)
  notify('session')
}

export interface NewUserInput {
  username: string
  displayName: string
  password: string
  role: Role
  country: User['country']
  group: GroupLetter | null
}

async function insertUser(input: NewUserInput, createdBy: string | null) {
  if (input.password.length < 6) throw new ApiError('weak_password')
  const users = await getUsers()
  const username = input.username.trim().toLowerCase()
  if (users.some((u) => u.username === username)) throw new ApiError('username_taken')
  const user: User = {
    id: uid(),
    username,
    displayName: input.displayName.trim(),
    role: input.role,
    country: input.country,
    group: input.role === 'student' ? input.group : null,
    createdAt: now(),
    createdBy,
  }
  const salt = uid()
  await db.set('users', [...users, user])
  await db.set('credentials', [...(await getCreds()), { userId: user.id, salt, hash: await hashPassword(input.password, salt) }])
  notify('users')
  return user
}

/** First run only: creates the first teacher account and signs in. */
export async function setupFirstTeacher(input: Omit<NewUserInput, 'role' | 'group'>) {
  if (await hasAnyUser()) throw new ApiError('forbidden')
  const user = await insertUser({ ...input, role: 'teacher', group: null }, null)
  localStorage.setItem(SESSION_KEY, user.id)
  notify('session')
  return user
}

export async function listUsers() {
  if (!can.manageUsers(await requireUser())) throw new ApiError('forbidden')
  return getUsers()
}

export async function createUser(input: NewUserInput) {
  const me = await requireUser()
  if (!can.manageUsers(me)) throw new ApiError('forbidden')
  return insertUser(input, me.id)
}

export async function resetPassword(userId: string, password: string) {
  const me = await requireUser()
  if (!can.manageUsers(me) && me.id !== userId) throw new ApiError('forbidden')
  if (password.length < 6) throw new ApiError('weak_password')
  const salt = uid()
  const creds = (await getCreds()).filter((c) => c.userId !== userId)
  await db.set('credentials', [...creds, { userId, salt, hash: await hashPassword(password, salt) }])
}

export async function deleteUser(userId: string) {
  const me = await requireUser()
  if (!can.manageUsers(me) || me.id === userId) throw new ApiError('forbidden')
  await db.set('users', (await getUsers()).filter((u) => u.id !== userId))
  await db.set('credentials', (await getCreds()).filter((c) => c.userId !== userId))
  notify('users')
}

// ---- content -----------------------------------------------------------------
const getItems = async () => (await db.get<ContentItem[]>('items')) ?? []

export interface ItemQuery {
  type?: ContentType
  status?: ContentStatus
  phase?: number
  mine?: boolean
}

/** Public: only approved content. */
export async function listPublished(query: Omit<ItemQuery, 'status' | 'mine'> = {}) {
  return (await getItems())
    .filter((i) => i.status === 'approved' && (!query.type || i.type === query.type) && (!query.phase || i.phase === query.phase))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
}

/** Panel: teachers see everything, students see only their own work. */
export async function listForPanel(query: ItemQuery = {}) {
  const me = await requireUser()
  return (await getItems())
    .filter(
      (i) =>
        (me.role === 'teacher' ? !query.mine || i.authorId === me.id : i.authorId === me.id) &&
        (!query.type || i.type === query.type) &&
        (!query.status || i.status === query.status),
    )
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
}

async function storeFile(file: File) {
  if (file.size > MAX_FILE_MB * 1024 * 1024) throw new ApiError('file_too_large')
  const fileId = uid()
  await db.set(`file:${fileId}`, file)
  return { fileId, fileName: file.name, mimeType: file.type, fileSize: file.size }
}

export async function getFile(fileId: string) {
  return db.get<Blob>(`file:${fileId}`)
}

export async function saveItem(input: ContentInput, file: File | null, existingId?: string) {
  const me = await requireUser()
  const items = await getItems()
  const status: ContentStatus = can.publishDirectly(me) ? 'approved' : 'pending'

  if (existingId) {
    const idx = items.findIndex((i) => i.id === existingId)
    if (idx < 0) throw new ApiError('not_found')
    const prev = items[idx]
    if (!can.edit(me, prev)) throw new ApiError('forbidden')
    let fileMeta = {}
    if (file) {
      if (prev.fileId) await db.del(`file:${prev.fileId}`)
      fileMeta = await storeFile(file)
    }
    // a student's edit goes back to review; a teacher keeps the current status
    items[idx] = { ...prev, ...input, ...fileMeta, status: me.role === 'teacher' ? prev.status : 'pending', feedback: me.role === 'teacher' ? prev.feedback : undefined, updatedAt: now() }
    await db.set('items', items)
    notify('items')
    return items[idx]
  }

  if (!can.create(me)) throw new ApiError('forbidden')
  const item: ContentItem = {
    id: uid(),
    ...input,
    ...(file ? await storeFile(file) : {}),
    authorId: me.id,
    authorName: me.displayName,
    authorRole: me.role,
    status,
    createdAt: now(),
    updatedAt: now(),
    ...(status === 'approved' ? { reviewedBy: me.displayName, reviewedAt: now() } : {}),
  }
  await db.set('items', [...items, item])
  notify('items')
  return item
}

export async function deleteItem(id: string) {
  const me = await requireUser()
  const items = await getItems()
  const item = items.find((i) => i.id === id)
  if (!item) throw new ApiError('not_found')
  if (!can.remove(me, item)) throw new ApiError('forbidden')
  if (item.fileId) await db.del(`file:${item.fileId}`)
  await db.set('items', items.filter((i) => i.id !== id))
  notify('items')
}

export async function reviewItem(id: string, decision: 'approved' | 'rejected', feedback?: string) {
  const me = await requireUser()
  if (!can.review(me)) throw new ApiError('forbidden')
  const items = await getItems()
  const idx = items.findIndex((i) => i.id === id)
  if (idx < 0) throw new ApiError('not_found')
  items[idx] = { ...items[idx], status: decision, feedback: feedback?.trim() || undefined, reviewedBy: me.displayName, reviewedAt: now() }
  await db.set('items', items)
  notify('items')
}

// ---- site settings -------------------------------------------------------------
export const defaultSettings = (): SiteSettings => ({
  year: project.year,
  phaseDates: Object.fromEntries(phases.map((p) => [p.key, p.date])),
  partners: structuredClone(defaultPartners),
  updatedAt: null,
})

export async function getSettings(): Promise<SiteSettings> {
  const saved = await db.get<SiteSettings>('settings')
  return saved ? { ...defaultSettings(), ...saved } : defaultSettings()
}

export async function updateSettings(settings: SiteSettings) {
  if (!can.editSettings(await requireUser())) throw new ApiError('forbidden')
  await db.set('settings', { ...settings, updatedAt: now() })
  notify('settings')
}
