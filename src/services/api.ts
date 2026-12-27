/**
 * Data API for the site. Every function is async so this local IndexedDB
 * implementation can be backed by Supabase when VITE_SUPABASE_URL and
 * VITE_SUPABASE_ANON_KEY are configured (see supabase/schema.sql).
 */
import { partners as defaultPartners } from '../data/partners'
import { phases } from '../data/phases'
import { project } from '../data/project'
import type {
  ApprovalStatus,
  ContentInput,
  ContentItem,
  ContentStatus,
  ContentType,
  Credential,
  CustomRole,
  GroupLetter,
  LeaderboardEntry,
  QuestionStat,
  QuickLink,
  QuickLinkSlot,
  QuizAttempt,
  Role,
  SiteSettings,
  TeacherOtpCode,
  User,
} from '../types/content'
import { db, notify } from './db'
import { can, isStaffRole } from './permissions'

const SESSION_KEY = 'etwinning-session'
export const MAX_FILE_MB = 20

export type ApiErrorCode =
  | 'invalid_credentials'
  | 'forbidden'
  | 'username_taken'
  | 'not_found'
  | 'file_too_large'
  | 'weak_password'
  | 'account_pending'
  | 'account_rejected'
  | 'otp_invalid'
  | 'otp_expired'
  | 'otp_used'
  | 'slot_required'
  | 'slot_locked'
  | 'invalid_url'

export class ApiError extends Error {
  code: ApiErrorCode
  constructor(code: ApiErrorCode) {
    super(code)
    this.code = code
  }
}

const uid = () => crypto.randomUUID()
const now = () => new Date().toISOString()

// ---- default Discord-style roles --------------------------------------------
export function defaultRoles(): CustomRole[] {
  const ts = now()
  return [
    {
      id: 'teacher_manager',
      name: 'Teacher Manager',
      color: '#b42336',
      priority: 100,
      pointMultiplier: 1.5,
      flatBonus: 25,
      isSystem: true,
      createdAt: ts,
      permissions: {
        manageRoles: true,
        manageUsers: true,
        approveAccounts: true,
        manageQuickLinkSlots: true,
        manageQuickLinks: true,
        editSettings: true,
        review: true,
        publishDirectly: true,
        generateOtp: true,
      },
    },
    {
      id: 'student_manager',
      name: 'Student Manager',
      color: '#c96f4a',
      priority: 80,
      pointMultiplier: 1.35,
      flatBonus: 15,
      isSystem: true,
      createdAt: ts,
      permissions: {
        manageRoles: false,
        manageUsers: true,
        approveAccounts: true,
        manageQuickLinkSlots: false,
        manageQuickLinks: true,
        editSettings: false,
        review: true,
        publishDirectly: true,
        generateOtp: false,
      },
    },
    {
      id: 'teacher',
      name: 'Teacher',
      color: '#277da1',
      priority: 60,
      pointMultiplier: 1.25,
      flatBonus: 10,
      isSystem: true,
      createdAt: ts,
      permissions: {
        manageRoles: true,
        manageUsers: true,
        approveAccounts: true,
        manageQuickLinkSlots: true,
        manageQuickLinks: true,
        editSettings: true,
        review: true,
        publishDirectly: true,
        generateOtp: true,
      },
    },
    {
      id: 'student',
      name: 'Student',
      color: '#1e5b43',
      priority: 20,
      pointMultiplier: 1.0,
      flatBonus: 0,
      isSystem: true,
      createdAt: ts,
      permissions: {
        manageRoles: false,
        manageUsers: false,
        approveAccounts: false,
        manageQuickLinkSlots: false,
        manageQuickLinks: false,
        editSettings: false,
        review: false,
        publishDirectly: false,
        generateOtp: false,
      },
    },
    {
      id: 'steam_captain',
      name: 'STEAM Explorer',
      color: '#d4a64e',
      priority: 40,
      pointMultiplier: 1.15,
      flatBonus: 5,
      isSystem: false,
      createdAt: ts,
      permissions: {
        manageRoles: false,
        manageUsers: false,
        approveAccounts: false,
        manageQuickLinkSlots: false,
        manageQuickLinks: false,
        editSettings: false,
        review: false,
        publishDirectly: false,
        generateOtp: false,
      },
    },
  ]
}

async function ensureRoles(): Promise<CustomRole[]> {
  const existing = await db.get<CustomRole[]>('roles')
  if (existing && existing.length > 0) return existing
  const seed = defaultRoles()
  await db.set('roles', seed)
  return seed
}

export async function listRoles(): Promise<CustomRole[]> {
  const roles = await ensureRoles()
  return [...roles].sort((a, b) => b.priority - a.priority || a.name.localeCompare(b.name))
}

export async function createRole(input: Omit<CustomRole, 'id' | 'createdAt' | 'isSystem'>) {
  const me = await requireUser()
  if (!can.manageRoles(me)) throw new ApiError('forbidden')
  const roles = await ensureRoles()
  const role: CustomRole = {
    ...input,
    id: `role_${uid().slice(0, 8)}`,
    name: input.name.trim(),
    pointMultiplier: Math.max(0.5, Math.min(5, Number(input.pointMultiplier) || 1)),
    flatBonus: Math.max(0, Math.min(500, Math.round(Number(input.flatBonus) || 0))),
    isSystem: false,
    createdAt: now(),
  }
  await db.set('roles', [...roles, role])
  notify('roles')
  return role
}

export async function updateRole(id: string, patch: Partial<Omit<CustomRole, 'id' | 'createdAt' | 'isSystem'>>) {
  const me = await requireUser()
  if (!can.manageRoles(me)) throw new ApiError('forbidden')
  const roles = await ensureRoles()
  const idx = roles.findIndex((r) => r.id === id)
  if (idx < 0) throw new ApiError('not_found')
  roles[idx] = {
    ...roles[idx],
    ...patch,
    name: patch.name !== undefined ? patch.name.trim() : roles[idx].name,
    pointMultiplier: patch.pointMultiplier !== undefined ? Math.max(0.5, Math.min(5, Number(patch.pointMultiplier) || 1)) : roles[idx].pointMultiplier,
    flatBonus: patch.flatBonus !== undefined ? Math.max(0, Math.min(500, Math.round(Number(patch.flatBonus) || 0))) : roles[idx].flatBonus,
  }
  await db.set('roles', roles)
  notify('roles')
  notify('quiz')
  return roles[idx]
}

export async function deleteRole(id: string) {
  const me = await requireUser()
  if (!can.manageRoles(me)) throw new ApiError('forbidden')
  const roles = await ensureRoles()
  const target = roles.find((r) => r.id === id)
  if (!target) throw new ApiError('not_found')
  if (target.isSystem) throw new ApiError('forbidden')
  await db.set('roles', roles.filter((r) => r.id !== id))
  // Strip removed role from users
  const users = await getUsers()
  await db.set(
    'users',
    users.map((u) => ({ ...u, roleIds: (u.roleIds ?? [u.role]).filter((rid) => rid !== id) })),
  )
  notify('roles')
  notify('users')
  notify('quiz')
}

export function computeRoleModifier(roleIds: string[], roles: CustomRole[]) {
  const matched = roles.filter((r) => roleIds.includes(r.id))
  if (matched.length === 0) return { multiplier: 1.0, bonus: 0, primaryRole: null as CustomRole | null }
  const sorted = [...matched].sort((a, b) => b.priority - a.priority)
  const multiplier = Math.max(...matched.map((r) => r.pointMultiplier || 1))
  const bonus = Math.max(...matched.map((r) => r.flatBonus || 0))
  return { multiplier, bonus, primaryRole: sorted[0] }
}

// ---- passwords --------------------------------------------------------------
async function hashPassword(password: string, salt: string) {
  const data = new TextEncoder().encode(`${salt}:${password}`)
  const buf = await crypto.subtle.digest('SHA-256', data)
  return Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, '0')).join('')
}

export function generatePassword() {
  const words = ['troy', 'ship', 'wave', 'sail', 'myth', 'star', 'sea', 'horse', 'shell', 'map', 'sun', 'boat']
  const w = words[crypto.getRandomValues(new Uint32Array(1))[0] % words.length]
  const n = 100 + (crypto.getRandomValues(new Uint32Array(1))[0] % 900)
  const chars = 'abcdefghjkmnpqrstuvwxyz'
  const c = chars[crypto.getRandomValues(new Uint32Array(1))[0] % chars.length]
  return `${w}-${n}${c}`
}

export function generateOtpToken() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  const bytes = crypto.getRandomValues(new Uint8Array(8))
  const code = Array.from(bytes, (b) => chars[b % chars.length]).join('')
  return `OTP-${code.slice(0, 4)}-${code.slice(4)}`
}

// ---- users & session ---------------------------------------------------------
function normalizeUser(u: User): User {
  return {
    ...u,
    roleIds: u.roleIds && u.roleIds.length > 0 ? u.roleIds : [u.role],
    approvalStatus: u.approvalStatus ?? 'approved',
  }
}

const getUsers = async () => ((await db.get<User[]>('users')) ?? []).map(normalizeUser)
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
  const trimmed = username.trim().toLowerCase()
  const user = (await getUsers()).find((u) => u.username.toLowerCase() === trimmed)
  const cred = user && (await getCreds()).find((c) => c.userId === user.id)
  if (!user || !cred || (await hashPassword(password, cred.salt)) !== cred.hash) {
    throw new ApiError('invalid_credentials')
  }
  if (user.approvalStatus === 'pending') throw new ApiError('account_pending')
  if (user.approvalStatus === 'rejected') throw new ApiError('account_rejected')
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
  roleIds?: string[]
  country: User['country']
  schoolName?: string
  group: GroupLetter | null
  approvalStatus?: ApprovalStatus
  mustCompleteSetup?: boolean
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
    roleIds: input.roleIds && input.roleIds.length > 0 ? input.roleIds : [input.role],
    country: input.country,
    schoolName: input.schoolName?.trim() || undefined,
    group: input.role === 'student' ? input.group : null,
    approvalStatus: input.approvalStatus ?? 'approved',
    mustCompleteSetup: input.mustCompleteSetup ?? false,
    createdAt: now(),
    createdBy,
  }
  const salt = uid()
  await db.set('users', [...users, user])
  await db.set('credentials', [...(await getCreds()), { userId: user.id, salt, hash: await hashPassword(input.password, salt) }])
  notify('users')
  return user
}

/** First run only: creates the first Teacher Manager account and signs in. */
export async function setupFirstTeacher(input: Omit<NewUserInput, 'role' | 'group' | 'approvalStatus' | 'roleIds'>) {
  if (await hasAnyUser()) throw new ApiError('forbidden')
  await ensureRoles()
  const user = await insertUser(
    { ...input, role: 'teacher_manager', roleIds: ['teacher_manager'], group: null, approvalStatus: 'approved' },
    null,
  )
  localStorage.setItem(SESSION_KEY, user.id)
  notify('session')
  return user
}

/** Public self-registration request — placed in Pending Approval until reviewed. */
export async function requestAccount(input: Omit<NewUserInput, 'approvalStatus' | 'roleIds'>) {
  await ensureRoles()
  const assignedRole: Role = input.role === 'teacher' ? 'teacher' : 'student'
  return insertUser(
    {
      ...input,
      role: assignedRole,
      roleIds: [assignedRole],
      approvalStatus: 'pending',
    },
    null,
  )
}

export async function listUsers() {
  if (!can.manageUsers(await requireUser())) throw new ApiError('forbidden')
  return getUsers()
}

export async function createUser(input: NewUserInput) {
  const me = await requireUser()
  if (!can.manageUsers(me)) throw new ApiError('forbidden')
  return insertUser({ ...input, approvalStatus: input.approvalStatus ?? 'approved' }, me.id)
}

export async function updateUserApproval(userId: string, status: ApprovalStatus) {
  const me = await requireUser()
  if (!can.manageUsers(me)) throw new ApiError('forbidden')
  const users = await getUsers()
  const idx = users.findIndex((u) => u.id === userId)
  if (idx < 0) throw new ApiError('not_found')
  users[idx] = { ...users[idx], approvalStatus: status }
  await db.set('users', users)
  notify('users')
  return users[idx]
}

export async function assignUserRoles(userId: string, roleIds: string[]) {
  const me = await requireUser()
  if (!can.manageRoles(me)) throw new ApiError('forbidden')
  const users = await getUsers()
  const idx = users.findIndex((u) => u.id === userId)
  if (idx < 0) throw new ApiError('not_found')
  const nextIds = roleIds.length > 0 ? roleIds : ['student']
  users[idx] = { ...users[idx], roleIds: nextIds }
  await db.set('users', users)
  notify('users')
  notify('session')
  notify('quiz')
  return users[idx]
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

// ---- One-Time Password (OTP) Teacher Onboarding -----------------------------
const getOtps = async () => (await db.get<TeacherOtpCode[]>('otps')) ?? []

export async function listTeacherOtps() {
  const me = await requireUser()
  if (!can.manageUsers(me)) throw new ApiError('forbidden')
  return (await getOtps()).sort((a, b) => b.createdAt.localeCompare(a.createdAt))
}

export async function generateTeacherOtp(input: {
  displayName: string
  country: 'italy' | 'turkiye'
  schoolName?: string
  expiresInHours?: number
  roleIds?: string[]
}) {
  const me = await requireUser()
  if (!can.manageUsers(me)) throw new ApiError('forbidden')
  const hours = input.expiresInHours ?? 72
  const otp: TeacherOtpCode = {
    id: uid(),
    code: generateOtpToken(),
    displayName: input.displayName.trim(),
    country: input.country,
    schoolName: input.schoolName?.trim() || undefined,
    roleIds: input.roleIds && input.roleIds.length > 0 ? input.roleIds : ['teacher'],
    expiresAt: new Date(Date.now() + hours * 3600 * 1000).toISOString(),
    createdBy: me.id,
    createdAt: now(),
  }
  const otps = await getOtps()
  await db.set('otps', [otp, ...otps])
  notify('otp')
  return otp
}

export async function revokeTeacherOtp(id: string) {
  const me = await requireUser()
  if (!can.manageUsers(me)) throw new ApiError('forbidden')
  const otps = await getOtps()
  await db.set(
    'otps',
    otps.map((o) => (o.id === id ? { ...o, revoked: true } : o)),
  )
  notify('otp')
}

/** Redeem a single-use teacher OTP and enter the Initial Setup Wizard. */
export async function loginWithOtp(codeInput: string) {
  const normalized = codeInput.trim().toUpperCase()
  const otps = await getOtps()
  const otp = otps.find((o) => o.code.toUpperCase() === normalized)
  if (!otp || otp.revoked) throw new ApiError('otp_invalid')
  if (otp.usedAt) throw new ApiError('otp_used')
  if (new Date(otp.expiresAt).getTime() < Date.now()) throw new ApiError('otp_expired')

  await ensureRoles()
  const tempUsername = `pending_${uid().slice(0, 8)}`
  const tempUser = await insertUser(
    {
      username: tempUsername,
      displayName: otp.displayName || 'New Teacher',
      password: generatePassword() + '9x',
      role: 'teacher',
      roleIds: otp.roleIds.length > 0 ? otp.roleIds : ['teacher'],
      country: otp.country,
      schoolName: otp.schoolName,
      group: null,
      approvalStatus: 'approved',
      mustCompleteSetup: true,
    },
    otp.createdBy,
  )

  // Save pending OTP id in sessionStorage so completing wizard invalidates it strictly
  sessionStorage.setItem('etwinning-active-otp', otp.id)
  localStorage.setItem(SESSION_KEY, tempUser.id)
  notify('session')
  return { user: tempUser, otp }
}

export async function completeTeacherSetup(input: {
  username: string
  displayName: string
  password: string
  schoolName?: string
}) {
  const me = await requireUser()
  if (!me.mustCompleteSetup) throw new ApiError('forbidden')
  if (input.password.length < 6) throw new ApiError('weak_password')

  const users = await getUsers()
  const username = input.username.trim().toLowerCase()
  if (users.some((u) => u.id !== me.id && u.username === username)) {
    throw new ApiError('username_taken')
  }

  const idx = users.findIndex((u) => u.id === me.id)
  if (idx < 0) throw new ApiError('not_found')
  users[idx] = {
    ...users[idx],
    username,
    displayName: input.displayName.trim(),
    schoolName: input.schoolName?.trim() || users[idx].schoolName,
    mustCompleteSetup: false,
  }
  await db.set('users', users)

  const salt = uid()
  const creds = (await getCreds()).filter((c) => c.userId !== me.id)
  await db.set('credentials', [...creds, { userId: me.id, salt, hash: await hashPassword(input.password, salt) }])

  // Strictly invalidate the OTP once redeemed
  const activeOtpId = sessionStorage.getItem('etwinning-active-otp')
  if (activeOtpId) {
    const otps = await getOtps()
    await db.set(
      'otps',
      otps.map((o) => (o.id === activeOtpId ? { ...o, usedAt: now(), usedByUserId: me.id } : o)),
    )
    sessionStorage.removeItem('etwinning-active-otp')
    notify('otp')
  }

  notify('users')
  notify('session')
  return users[idx]
}

// ---- Slot-Based Quick Links -------------------------------------------------
const getSlots = async () => (await db.get<QuickLinkSlot[]>('quick_link_slots')) ?? []
const getQuickLinks = async () => (await db.get<QuickLink[]>('quick_links')) ?? []

function validateSafeUrl(raw: string): string {
  const trimmed = raw.trim()
  if (!trimmed) throw new ApiError('invalid_url')
  if (trimmed.startsWith('/')) return trimmed
  try {
    const parsed = new URL(trimmed)
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') throw new ApiError('invalid_url')
    return parsed.toString()
  } catch {
    throw new ApiError('invalid_url')
  }
}

export async function listQuickLinkSlots() {
  return (await getSlots()).sort((a, b) => a.sortOrder - b.sortOrder || a.createdAt.localeCompare(b.createdAt))
}

export async function listQuickLinks() {
  return getQuickLinks()
}

export async function createQuickLinkSlot(label: string) {
  const me = await requireUser()
  if (!can.manageQuickLinks(me)) throw new ApiError('forbidden')
  const slots = await getSlots()
  const slot: QuickLinkSlot = {
    id: uid(),
    label: label.trim() || `Slot ${slots.length + 1}`,
    isOpen: true,
    sortOrder: slots.length,
    createdBy: me.id,
    createdAt: now(),
  }
  await db.set('quick_link_slots', [...slots, slot])
  notify('quick_links')
  return slot
}

export async function toggleQuickLinkSlot(slotId: string, isOpen: boolean) {
  const me = await requireUser()
  if (!can.manageQuickLinks(me)) throw new ApiError('forbidden')
  const slots = await getSlots()
  await db.set(
    'quick_link_slots',
    slots.map((s) => (s.id === slotId ? { ...s, isOpen } : s)),
  )
  notify('quick_links')
}

export async function deleteQuickLinkSlot(slotId: string) {
  const me = await requireUser()
  if (!can.manageQuickLinks(me)) throw new ApiError('forbidden')
  await db.set('quick_link_slots', (await getSlots()).filter((s) => s.id !== slotId))
  await db.set('quick_links', (await getQuickLinks()).filter((l) => l.slotId !== slotId))
  notify('quick_links')
}

export async function upsertQuickLink(input: {
  slotId: string
  title: string
  description: string
  url: string
  icon: QuickLink['icon']
}) {
  const me = await requireUser()
  if (!can.manageQuickLinks(me)) throw new ApiError('forbidden')
  const slots = await getSlots()
  const slot = slots.find((s) => s.id === input.slotId)
  if (!slot) throw new ApiError('slot_required')
  if (!slot.isOpen) throw new ApiError('slot_locked')
  const safeUrl = validateSafeUrl(input.url)

  const links = await getQuickLinks()
  const existingIdx = links.findIndex((l) => l.slotId === input.slotId)
  if (existingIdx >= 0) {
    links[existingIdx] = {
      ...links[existingIdx],
      title: input.title.trim(),
      description: input.description.trim(),
      url: safeUrl,
      icon: input.icon,
      updatedAt: now(),
    }
    await db.set('quick_links', links)
    notify('quick_links')
    return links[existingIdx]
  }
  const link: QuickLink = {
    id: uid(),
    slotId: input.slotId,
    title: input.title.trim(),
    description: input.description.trim(),
    url: safeUrl,
    icon: input.icon,
    createdBy: me.id,
    createdAt: now(),
    updatedAt: now(),
  }
  await db.set('quick_links', [...links, link])
  notify('quick_links')
  return link
}

export async function deleteQuickLink(linkId: string) {
  const me = await requireUser()
  if (!can.manageQuickLinks(me)) throw new ApiError('forbidden')
  await db.set('quick_links', (await getQuickLinks()).filter((l) => l.id !== linkId))
  notify('quick_links')
}

// ---- Quiz & Dynamic Leaderboard ---------------------------------------------
const getAttempts = async () => (await db.get<QuizAttempt[]>('quiz_attempts')) ?? []
const getQuestionStatsMap = async () => (await db.get<Record<string, QuestionStat>>('question_stats')) ?? {}

export async function submitQuizAttempt(input: {
  nickname: string
  category: string
  difficulty: QuizAttempt['difficulty']
  totalQuestions: number
  correctAnswers: number
  durationSeconds?: number
  questionResults: { questionId: string; correct: boolean }[]
}) {
  const me = await getCurrentUser()
  const roles = await ensureRoles()
  const roleIds = me?.roleIds && me.roleIds.length > 0 ? me.roleIds : ['student']
  const { multiplier, bonus } = computeRoleModifier(roleIds, roles)

  const accuracyPct =
    input.totalQuestions > 0 ? Math.round((input.correctAnswers / input.totalQuestions) * 10000) / 100 : 0
  const rawPoints = input.correctAnswers * 100
  const adjustedPoints = Math.round(rawPoints * multiplier) + (input.totalQuestions > 0 ? bonus : 0)

  const attempt: QuizAttempt = {
    id: uid(),
    userId: me?.id ?? null,
    nickname: input.nickname.trim().slice(0, 28) || 'Explorer',
    roleIds,
    category: input.category,
    difficulty: input.difficulty,
    totalQuestions: input.totalQuestions,
    correctAnswers: input.correctAnswers,
    accuracyPct,
    rawPoints,
    adjustedPoints,
    durationSeconds: input.durationSeconds,
    createdAt: now(),
  }

  const attempts = await getAttempts()
  await db.set('quiz_attempts', [attempt, ...attempts])

  const stats = await getQuestionStatsMap()
  for (const res of input.questionResults) {
    const prev = stats[res.questionId] ?? { questionId: res.questionId, attempts: 0, correctCount: 0 }
    stats[res.questionId] = {
      questionId: res.questionId,
      attempts: prev.attempts + 1,
      correctCount: prev.correctCount + (res.correct ? 1 : 0),
    }
  }
  await db.set('question_stats', stats)
  notify('quiz')
  return attempt
}

export async function getMyQuizAttempts() {
  return (await getAttempts()).sort((a, b) => b.createdAt.localeCompare(a.createdAt))
}

export async function getQuestionStats() {
  return getQuestionStatsMap()
}

export async function listLeaderboard(): Promise<LeaderboardEntry[]> {
  const attempts = await getAttempts()
  const roles = await ensureRoles()
  const map = new Map<string, LeaderboardEntry & { totalRaw: number; categoryCounts: Record<string, number> }>()

  for (const a of attempts) {
    const key = a.nickname.toLowerCase()
    const prev = map.get(key)
    const mod = computeRoleModifier(a.roleIds, roles)
    const recalculated = Math.round(a.rawPoints * mod.multiplier) + mod.bonus
    if (!prev) {
      map.set(key, {
        nickname: a.nickname,
        roleIds: a.roleIds,
        totalCorrect: a.correctAnswers,
        totalAnswered: a.totalQuestions,
        accuracyPct: a.accuracyPct,
        adjustedPoints: recalculated,
        quizzesCompleted: 1,
        lastUpdated: a.createdAt,
        bestCategory: a.category,
        totalRaw: a.rawPoints,
        categoryCounts: { [a.category]: a.correctAnswers },
      })
    } else {
      prev.totalCorrect += a.correctAnswers
      prev.totalAnswered += a.totalQuestions
      prev.accuracyPct = prev.totalAnswered > 0 ? Math.round((prev.totalCorrect / prev.totalAnswered) * 10000) / 100 : 0
      prev.adjustedPoints += recalculated
      prev.quizzesCompleted += 1
      prev.totalRaw += a.rawPoints
      prev.categoryCounts[a.category] = (prev.categoryCounts[a.category] ?? 0) + a.correctAnswers
      if (a.createdAt > prev.lastUpdated) {
        prev.lastUpdated = a.createdAt
        prev.roleIds = a.roleIds
      }
      prev.bestCategory = Object.entries(prev.categoryCounts).sort((x, y) => y[1] - x[1])[0]?.[0]
    }
  }

  return Array.from(map.values())
    .sort(
      (a, b) =>
        b.accuracyPct - a.accuracyPct ||
        b.adjustedPoints - a.adjustedPoints ||
        b.totalAnswered - a.totalAnswered ||
        b.lastUpdated.localeCompare(a.lastUpdated),
    )
    .map(({ totalRaw: _r, categoryCounts: _c, ...rest }) => rest)
}

// ---- content -----------------------------------------------------------------
const getItems = async () => (await db.get<ContentItem[]>('items')) ?? []

export interface ItemQuery {
  type?: ContentType
  status?: ContentStatus
  phase?: number
  mine?: boolean
}

export async function listPublished(query: Omit<ItemQuery, 'status' | 'mine'> = {}) {
  return (await getItems())
    .filter((i) => i.status === 'approved' && (!query.type || i.type === query.type) && (!query.phase || i.phase === query.phase))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
}

export async function listForPanel(query: ItemQuery = {}) {
  const me = await requireUser()
  const staff = isStaffRole(me.role)
  return (await getItems())
    .filter(
      (i) =>
        (staff ? !query.mine || i.authorId === me.id : i.authorId === me.id) &&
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
    const staff = isStaffRole(me.role)
    items[idx] = {
      ...prev,
      ...input,
      ...fileMeta,
      status: staff ? prev.status : 'pending',
      feedback: staff ? prev.feedback : undefined,
      updatedAt: now(),
    }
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
  items[idx] = {
    ...items[idx],
    status: decision,
    feedback: feedback?.trim() || undefined,
    reviewedBy: me.displayName,
    reviewedAt: now(),
  }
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

const schoolNameMigrations: Record<string, string> = {
  'Kızılpınar Multi-Program Anatolian High School': 'Kızılpınar Çok Programlı Anadolu Lisesi',
  'Çerkezköy Secondary School': 'Çerkezköy Anadolu Lisesi',
  'Çerkezköy Anatolian High School': 'Çerkezköy Anadolu Lisesi',
  'Şehit Dinçer Ersoy Primary School': 'Şehit Dinçer Ersoy İlkokulu',
}

function normalizePartners(list: SiteSettings['partners']): SiteSettings['partners'] {
  return list.map((country) => ({
    ...country,
    schools: country.schools.map((school) =>
      school.name && schoolNameMigrations[school.name]
        ? { ...school, name: schoolNameMigrations[school.name] }
        : school,
    ),
  }))
}

export async function getSettings(): Promise<SiteSettings> {
  const saved = await db.get<SiteSettings>('settings')
  if (!saved) return defaultSettings()
  const merged = { ...defaultSettings(), ...saved }
  return { ...merged, partners: normalizePartners(merged.partners) }
}

export async function updateSettings(settings: SiteSettings) {
  if (!can.editSettings(await requireUser())) throw new ApiError('forbidden')
  await db.set('settings', { ...settings, updatedAt: now() })
  notify('settings')
}

// ---- local demo JSON export/import helper ------------------------------------
export async function exportLocalDemoSnapshot() {
  const payload = {
    exportedAt: now(),
    roles: await ensureRoles(),
    users: await getUsers(),
    quickLinkSlots: await getSlots(),
    quickLinks: await getQuickLinks(),
    quizAttempts: await getAttempts(),
    settings: await getSettings(),
  }
  return JSON.stringify(payload, null, 2)
}

export async function importLocalDemoSnapshot(jsonText: string) {
  const me = await requireUser()
  if (!can.manageUsers(me)) throw new ApiError('forbidden')
  const parsed = JSON.parse(jsonText)
  if (Array.isArray(parsed.roles)) await db.set('roles', parsed.roles)
  if (Array.isArray(parsed.quickLinkSlots)) await db.set('quick_link_slots', parsed.quickLinkSlots)
  if (Array.isArray(parsed.quickLinks)) await db.set('quick_links', parsed.quickLinks)
  if (Array.isArray(parsed.quizAttempts)) await db.set('quiz_attempts', parsed.quizAttempts)
  if (parsed.settings) await db.set('settings', parsed.settings)
  notify('roles')
  notify('quick_links')
  notify('quiz')
  notify('settings')
}
