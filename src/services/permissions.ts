import type { ContentItem, CustomRole, User } from '../types/content'

export function isStaffRole(role?: User['role']) {
  return role === 'teacher_manager' || role === 'student_manager' || role === 'teacher'
}

export function hasPermission(user: User | null, roles: CustomRole[], perm: keyof CustomRole['permissions']): boolean {
  if (!user || user.approvalStatus === 'pending' || user.approvalStatus === 'rejected') return false
  if (user.role === 'teacher_manager') return true
  const assigned = roles.filter((r) => user.roleIds?.includes(r.id))
  if (assigned.some((r) => r.permissions?.[perm])) return true
  // Fallback for legacy base role
  if (user.role === 'student_manager') {
    return ['manageUsers', 'approveAccounts', 'review', 'publishDirectly', 'manageQuickLinks'].includes(perm)
  }
  if (user.role === 'teacher') {
    return ['manageUsers', 'review', 'publishDirectly', 'manageQuickLinkSlots', 'manageQuickLinks', 'editSettings'].includes(perm)
  }
  return false
}

/**
 * Who may do what. In local demo mode these checks run in the browser;
 * with Supabase connected the same rules are enforced via RLS policies.
 */
export const can = {
  manageUsers: (u: User | null) =>
    !!u && u.approvalStatus !== 'pending' && u.approvalStatus !== 'rejected' && isStaffRole(u.role),
  manageRoles: (u: User | null) =>
    !!u && u.approvalStatus !== 'pending' && u.approvalStatus !== 'rejected' && (u.role === 'teacher_manager' || u.role === 'teacher'),
  manageQuickLinks: (u: User | null) =>
    !!u && u.approvalStatus !== 'pending' && u.approvalStatus !== 'rejected' && isStaffRole(u.role),
  editSettings: (u: User | null) =>
    !!u && u.approvalStatus !== 'pending' && u.approvalStatus !== 'rejected' && (u.role === 'teacher_manager' || u.role === 'teacher'),
  review: (u: User | null) =>
    !!u && u.approvalStatus !== 'pending' && u.approvalStatus !== 'rejected' && isStaffRole(u.role),
  create: (u: User | null) => !!u && u.approvalStatus !== 'pending' && u.approvalStatus !== 'rejected',
  edit: (u: User | null, item: ContentItem) =>
    !!u && (isStaffRole(u.role) || (item.authorId === u.id && item.status !== 'approved')),
  remove: (u: User | null, item: ContentItem) =>
    !!u && (isStaffRole(u.role) || (item.authorId === u.id && item.status !== 'approved')),
  publishDirectly: (u: User | null) => !!u && isStaffRole(u.role),
}
