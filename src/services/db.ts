import { createStore, del, get, set } from 'idb-keyval'

/** Browser database (IndexedDB) used in local demonstration mode. */
const store = createStore('etwinning-demo', 'kv')

export const db = {
  get: <T,>(key: string) => get<T>(key, store),
  set: <T,>(key: string, value: T) => set(key, value, store),
  del: (key: string) => del(key, store),
}

// ---- change notifications (same tab + other tabs) -------------------------
export type Collection =
  | 'users'
  | 'items'
  | 'settings'
  | 'session'
  | 'roles'
  | 'quick_links'
  | 'quiz'
  | 'otp'

const bus = new EventTarget()
const channel = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel('etwinning-demo') : null

channel?.addEventListener('message', (e) => bus.dispatchEvent(new CustomEvent('change', { detail: e.data })))

export function notify(collection: Collection) {
  bus.dispatchEvent(new CustomEvent('change', { detail: collection }))
  channel?.postMessage(collection)
}

export function subscribe(collections: Collection[], cb: () => void) {
  const handler = (e: Event) => {
    if (collections.includes((e as CustomEvent<Collection>).detail)) cb()
  }
  bus.addEventListener('change', handler)
  return () => bus.removeEventListener('change', handler)
}
