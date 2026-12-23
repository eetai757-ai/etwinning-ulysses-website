import type { SceneKey } from '../components/ui/ScenePic'

export type GalleryCategory = 'troy' | 'ulysses' | 'sea' | 'naples' | 'art' | 'activities' | 'digital'
export const galleryCategories: GalleryCategory[] = ['troy', 'ulysses', 'sea', 'naples', 'art', 'activities', 'digital']

export interface GalleryDemoItem {
  id: string
  cat: GalleryCategory
  scene: SceneKey
  seed: number
}

/** Locally drawn illustrations: they are not student photographs and are always labelled DEMO. */
export const galleryDemoItems: GalleryDemoItem[] = [
  { id: 'i1', cat: 'troy', scene: 'troy', seed: 1 },
  { id: 'i2', cat: 'troy', scene: 'horse', seed: 2 },
  { id: 'i3', cat: 'ulysses', scene: 'ship', seed: 3 },
  { id: 'i4', cat: 'ulysses', scene: 'sirens', seed: 4 },
  { id: 'i5', cat: 'sea', scene: 'dardanelles', seed: 5 },
  { id: 'i6', cat: 'sea', scene: 'mediterranean', seed: 6 },
  { id: 'i7', cat: 'naples', scene: 'naples', seed: 7 },
  { id: 'i8', cat: 'naples', scene: 'siren', seed: 8 },
  { id: 'i9', cat: 'art', scene: 'artwork', seed: 9 },
  { id: 'i10', cat: 'art', scene: 'poster', seed: 10 },
  { id: 'i11', cat: 'activities', scene: 'activity', seed: 11 },
  { id: 'i12', cat: 'activities', scene: 'map', seed: 12 },
  { id: 'i13', cat: 'digital', scene: 'digital', seed: 13 },
  { id: 'i14', cat: 'digital', scene: 'story', seed: 14 },
]
