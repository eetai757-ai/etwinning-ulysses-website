import type { PartnerCountry } from '../types'

/**
 * Confirmed five partner schools across Türkiye and Italy.
 * Teacher names and unconfirmed street addresses remain `null` until officially confirmed.
 */
export const partners: PartnerCountry[] = [
  {
    id: 'italy',
    flag: 'it',
    location: 'Naples / Frattamaggiore, Italy',
    schools: [
      {
        id: 'it-1',
        roleKey: 'partners.founding',
        name: 'Istituto Comprensivo Statale 2 Frattamaggiore Capasso',
        teacher: null,
      },
      {
        id: 'it-2',
        roleKey: 'partners.partner1',
        name: 'Mazzini',
        teacher: null,
      },
    ],
  },
  {
    id: 'turkiye',
    flag: 'tr',
    location: 'Çerkezköy, Tekirdağ, Türkiye',
    schools: [
      {
        id: 'tr-1',
        roleKey: 'partners.partner1',
        name: 'Kızılpınar Multi-Program Anatolian High School',
        teacher: null,
      },
      {
        id: 'tr-2',
        roleKey: 'partners.partner2',
        name: 'Çerkezköy Secondary School',
        teacher: null,
      },
      {
        id: 'tr-3',
        roleKey: 'partners.partner3',
        name: 'Şehit Dinçer Ersoy Primary School',
        teacher: null,
      },
    ],
  },
]
