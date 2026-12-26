import { ArrowDown, ArrowUp, Plus, Shield, Trash2 } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from '../../components/ui/Button'
import { useLive } from '../../hooks/useLive'
import { createRole, deleteRole, listRoles, updateRole } from '../../services/api'
import type { CustomRole, RolePermissions } from '../../types/content'
import { Field, Input, Notice, PageHeader, Panel } from '../components/ui'

const permissionKeys: (keyof RolePermissions)[] = [
  'manageRoles',
  'manageUsers',
  'approveAccounts',
  'manageQuickLinkSlots',
  'manageQuickLinks',
  'editSettings',
  'review',
  'publishDirectly',
  'generateOtp',
]

export default function RolesPage() {
  const { t } = useTranslation()
  const { data: roles = [] } = useLive(listRoles, ['roles'])
  const [notice, setNotice] = useState<string | null>(null)
  const [newName, setNewName] = useState('')
  const [newColor, setNewColor] = useState('#277da1')
  const [newMult, setNewMult] = useState('1.1')
  const [newBonus, setNewBonus] = useState('10')

  const handleCreate = async (e: FormEvent) => {
    e.preventDefault()
    if (!newName.trim()) return
    await createRole({
      name: newName.trim(),
      color: newColor,
      priority: 30,
      pointMultiplier: Number(newMult) || 1,
      flatBonus: Number(newBonus) || 0,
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
    })
    setNewName('')
    setNotice(t('rolesAdmin.saved'))
  }

  const bumpPriority = async (role: CustomRole, delta: number) => {
    await updateRole(role.id, { priority: role.priority + delta })
    setNotice(t('rolesAdmin.saved'))
  }

  const togglePerm = async (role: CustomRole, key: keyof RolePermissions) => {
    await updateRole(role.id, {
      permissions: { ...role.permissions, [key]: !role.permissions[key] },
    })
    setNotice(t('rolesAdmin.saved'))
  }

  return (
    <>
      <PageHeader title={t('admin.nav.roles')} description={t('rolesAdmin.description')} />
      {notice && <Notice tone="success" className="mb-5">{notice}</Notice>}

      {/* Create New Discord-style Role */}
      <Panel className="mb-6">
        <h2 className="text-lg font-semibold text-navy">{t('rolesAdmin.createTitle')}</h2>
        <form onSubmit={handleCreate} className="mt-4 grid gap-3 sm:grid-cols-[1.5fr_6rem_7rem_7rem_auto] sm:items-end">
          <Field label={t('rolesAdmin.nameLabel')} required>
            {(id) => <Input id={id} required value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="e.g. Quiz Champion" />}
          </Field>
          <Field label={t('rolesAdmin.colorLabel')}>
            {(id) => <input id={id} type="color" value={newColor} onChange={(e) => setNewColor(e.target.value)} className="h-11 w-full cursor-pointer rounded-xl border border-navy/15 bg-white p-1" />}
          </Field>
          <Field label={t('rolesAdmin.multiplierLabel')}>
            {(id) => <Input id={id} type="number" step="0.05" min="0.5" max="5" value={newMult} onChange={(e) => setNewMult(e.target.value)} />}
          </Field>
          <Field label={t('rolesAdmin.bonusLabel')}>
            {(id) => <Input id={id} type="number" step="5" min="0" max="500" value={newBonus} onChange={(e) => setNewBonus(e.target.value)} />}
          </Field>
          <Button type="submit" className="h-11">
            <Plus className="size-4" aria-hidden /> {t('rolesAdmin.addBtn')}
          </Button>
        </form>
      </Panel>

      {/* Role Cards with Live Leaderboard Preview */}
      <div className="space-y-4">
        {roles.map((role) => (
          <Panel key={role.id}>
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-navy/8 pb-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex size-10 items-center justify-center rounded-2xl text-white shadow-xs" style={{ backgroundColor: role.color }}>
                  <Shield className="size-5" aria-hidden />
                </span>
                <div>
                  <input
                    defaultValue={role.name}
                    onBlur={(e) => e.target.value.trim() && e.target.value !== role.name && updateRole(role.id, { name: e.target.value })}
                    className="rounded-lg border border-transparent bg-transparent px-1 font-display text-lg font-semibold text-navy hover:border-navy/15 focus:border-sea focus:outline-none"
                  />
                  <p className="px-1 text-xs text-ink/55">
                    {t('rolesAdmin.priority')}: {role.priority} · {role.isSystem ? t('rolesAdmin.systemRole') : t('rolesAdmin.customRole')}
                  </p>
                </div>
                <span className="rounded-full px-3 py-1 text-xs font-extrabold text-white shadow-xs" style={{ backgroundColor: role.color }}>
                  {role.name} · {role.pointMultiplier}x +{role.flatBonus}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="color"
                  aria-label={`${t('rolesAdmin.colorLabel')}: ${role.name}`}
                  value={role.color}
                  onChange={(e) => updateRole(role.id, { color: e.target.value })}
                  className="h-9 w-12 cursor-pointer rounded-xl border border-navy/15 bg-white p-0.5"
                />
                <input
                  type="number"
                  step="0.05"
                  min="0.5"
                  max="5"
                  aria-label={`${t('rolesAdmin.multiplierLabel')}: ${role.name}`}
                  defaultValue={role.pointMultiplier}
                  onBlur={(e) => updateRole(role.id, { pointMultiplier: Number(e.target.value) || 1 })}
                  className="h-9 w-20 rounded-xl border border-navy/15 bg-white px-2 text-xs font-bold text-navy"
                />
                <input
                  type="number"
                  step="5"
                  min="0"
                  max="500"
                  aria-label={`${t('rolesAdmin.bonusLabel')}: ${role.name}`}
                  defaultValue={role.flatBonus}
                  onBlur={(e) => updateRole(role.id, { flatBonus: Number(e.target.value) || 0 })}
                  className="h-9 w-20 rounded-xl border border-navy/15 bg-white px-2 text-xs font-bold text-navy"
                />
                <Button size="sm" variant="outline" onClick={() => bumpPriority(role, 5)} aria-label="Move up">
                  <ArrowUp className="size-3.5" aria-hidden />
                </Button>
                <Button size="sm" variant="outline" onClick={() => bumpPriority(role, -5)} aria-label="Move down">
                  <ArrowDown className="size-3.5" aria-hidden />
                </Button>
                {!role.isSystem && (
                  <Button
                    size="sm"
                    variant="ghost"
                    className="text-[#a3362b] hover:bg-[#fbeceb]"
                    onClick={() => window.confirm(t('rolesAdmin.confirmDelete', { name: role.name })) && deleteRole(role.id)}
                  >
                    <Trash2 className="size-4" aria-hidden />
                  </Button>
                )}
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {permissionKeys.map((perm) => (
                <label
                  key={perm}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-navy/10 bg-sand-light/40 px-3 py-1.5 text-xs font-semibold text-navy"
                >
                  <input
                    type="checkbox"
                    checked={Boolean(role.permissions[perm])}
                    onChange={() => togglePerm(role, perm)}
                    className="size-3.5 accent-terracotta"
                  />
                  {t(`rolesAdmin.perms.${perm}`)}
                </label>
              ))}
            </div>
          </Panel>
        ))}
      </div>
    </>
  )
}
