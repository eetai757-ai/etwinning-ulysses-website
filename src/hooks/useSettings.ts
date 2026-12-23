import { useMemo } from 'react'
import { phases as basePhases } from '../data/phases'
import { defaultSettings, getSettings } from '../services/api'
import { useLive } from './useLive'

export function useSettings() {
  const { data } = useLive(getSettings, ['settings'])
  return data ?? defaultSettings()
}

/** Phases with dates taken from the editable site settings. */
export function usePhases() {
  const settings = useSettings()
  return useMemo(
    () => basePhases.map((p) => ({ ...p, date: settings.phaseDates[p.key] ?? p.date })),
    [settings],
  )
}
