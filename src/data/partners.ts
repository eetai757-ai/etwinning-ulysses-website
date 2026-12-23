import type { PartnerCountry } from '../types'

/**
 * Partner schools. Leave a value as `null` until it is officially confirmed:
 * the interface then shows a "To be added" placeholder.
 */
export const partners: PartnerCountry[] = [
  {
    id: 'italy',
    flag: 'it',
    location: 'Naples',
    schools: [
      { id: 'it-1', roleKey: 'partners.founding', name: null, teacher: null },
    ],
  },
  {
    id: 'turkiye',
    flag: 'tr',
    location: 'Çerkezköy, Tekirdağ',
    schools: [
      { id: 'tr-1', roleKey: 'partners.partner1', name: 'Kızılpınar Çok Programlı Anadolu Lisesi', teacher: null },
      { id: 'tr-2', roleKey: 'partners.partner2', name: null, workingName: 'Kızılpınar Primary School', teacher: null },
    ],
  },
]
