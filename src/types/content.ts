import type { LanguageCode, PartnerCountry, PhaseDate } from './index'

export type Role = 'teacher_manager' | 'student_manager' | 'teacher' | 'student'
export type ApprovalStatus = 'pending' | 'approved' | 'rejected'
export type ContentType = 'gallery' | 'post' | 'library'
export type ContentStatus = 'pending' | 'approved' | 'rejected'
export type LibraryKind = 'audio' | 'story' | 'ebook' | 'document'
export type GroupLetter = 'A' | 'B' | 'C'

export interface RolePermissions {
  manageRoles: boolean
  manageUsers: boolean
  approveAccounts: boolean
  manageQuickLinkSlots: boolean
  manageQuickLinks: boolean
  editSettings: boolean
  review: boolean
  publishDirectly: boolean
  generateOtp: boolean
}

export interface CustomRole {
  id: string
  name: string
  color: string
  priority: number
  pointMultiplier: number
  flatBonus: number
  permissions: RolePermissions
  isSystem?: boolean
  createdAt: string
}

export interface User {
  id: string
  username: string
  displayName: string
  role: Role
  /** Discord-style custom role IDs assigned to this user */
  roleIds: string[]
  /** Country of the school, for filtering and display */
  country: 'italy' | 'turkiye'
  schoolName?: string
  group: GroupLetter | null
  approvalStatus: ApprovalStatus
  /** True when user logged in with a one-time password and must finish setup */
  mustCompleteSetup?: boolean
  createdAt: string
  createdBy: string | null
}

/** Stored separately from User so it is never sent to the interface. */
export interface Credential {
  userId: string
  salt: string
  hash: string
}

export interface TeacherOtpCode {
  id: string
  code: string
  displayName: string
  country: 'italy' | 'turkiye'
  schoolName?: string
  roleIds: string[]
  expiresAt: string
  usedAt?: string
  usedByUserId?: string
  revoked?: boolean
  createdBy: string
  createdAt: string
}

export interface QuickLinkSlot {
  id: string
  label: string
  isOpen: boolean
  sortOrder: number
  createdBy: string
  createdAt: string
}

export interface QuickLink {
  id: string
  slotId: string
  title: string
  description: string
  url: string
  icon: 'globe' | 'book' | 'map' | 'compass' | 'sparkles' | 'school' | 'video' | 'link'
  createdBy: string
  createdAt: string
  updatedAt: string
}

export interface QuizAttempt {
  id: string
  userId: string | null
  nickname: string
  roleIds: string[]
  category: string
  difficulty: 'beginner' | 'intermediate' | 'advanced' | 'all'
  totalQuestions: number
  correctAnswers: number
  accuracyPct: number
  rawPoints: number
  adjustedPoints: number
  durationSeconds?: number
  createdAt: string
}

export interface LeaderboardEntry {
  nickname: string
  roleIds: string[]
  totalCorrect: number
  totalAnswered: number
  accuracyPct: number
  adjustedPoints: number
  quizzesCompleted: number
  lastUpdated: string
  bestCategory?: string
}

export interface QuestionStat {
  questionId: string
  attempts: number
  correctCount: number
}

export interface ContentItem {
  id: string
  type: ContentType
  title: string
  body: string
  phase: number | null
  language: LanguageCode | null
  libraryKind?: LibraryKind
  fileId?: string
  fileName?: string
  mimeType?: string
  fileSize?: number
  authorId: string
  authorName: string
  authorRole: Role
  status: ContentStatus
  feedback?: string
  reviewedBy?: string
  reviewedAt?: string
  createdAt: string
  updatedAt: string
}

export interface ContentInput {
  type: ContentType
  title: string
  body: string
  phase: number | null
  language: LanguageCode | null
  libraryKind?: LibraryKind
}

export interface SiteSettings {
  year: number | null
  phaseDates: Record<string, PhaseDate>
  partners: PartnerCountry[]
  updatedAt: string | null
}
