import type { LanguageCode, PartnerCountry, PhaseDate } from './index'

export type Role = 'teacher' | 'student'
export type ContentType = 'gallery' | 'post' | 'library'
export type ContentStatus = 'pending' | 'approved' | 'rejected'
export type LibraryKind = 'audio' | 'story' | 'ebook' | 'document'
export type GroupLetter = 'A' | 'B' | 'C'

export interface User {
  id: string
  username: string
  displayName: string
  role: Role
  /** Country of the school, for filtering and display */
  country: 'italy' | 'turkiye'
  group: GroupLetter | null
  createdAt: string
  createdBy: string | null
}

/** Stored separately from User so it is never sent to the interface. */
export interface Credential {
  userId: string
  salt: string
  hash: string
}

export interface ContentItem {
  id: string
  type: ContentType
  title: string
  /** Caption for gallery items, article body for posts, summary for library items */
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
  /** Project year; null shows dates without a year */
  year: number | null
  phaseDates: Record<string, PhaseDate>
  partners: PartnerCountry[]
  updatedAt: string | null
}
