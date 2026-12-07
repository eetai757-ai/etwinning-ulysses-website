import type { PartnerCountry } from '@/types'

/** Missing names are `null` on purpose: never invent school or teacher names. */
export const partners: PartnerCountry[] = [
  {
    id: 'it',
    titleKey: 'italy',
    schools: [{ id: 'it-naples', name: null, roleKey: 'founding', teacher: null }],
  },
  {
    id: 'tr',
    titleKey: 'turkiye',
    schools: [
      { id: 'tr-lise', name: 'Kızılpınar Çok Programlı Anadolu Lisesi', roleKey: 'partner1', teacher: null },
      { id: 'tr-primary', name: 'Kızılpınar Primary School', officialName: null, roleKey: 'partner2', teacher: null },
    ],
  },
]
