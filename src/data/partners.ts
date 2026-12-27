import type { PartnerCountry } from '../types'

export interface BrandLogo {
  id: string
  src: string
  name: string
  subtitle: string
  category: 'school' | 'program'
  country?: 'tr' | 'it'
  bg?: 'white' | 'blue'
}

export const partnerLogos: BrandLogo[] = [
  {
    id: 'kizilpinar-cpal',
    src: 'assets/logos/kizilpinar-cpal.png',
    name: 'Kızılpınar Çok Programlı Anadolu Lisesi',
    subtitle: 'Tekirdağ / Çerkezköy',
    category: 'school',
    country: 'tr',
    bg: 'white',
  },
  {
    id: 'cerkezkoy-al',
    src: 'assets/logos/cerkezkoy-al.png',
    name: 'Çerkezköy Anadolu Lisesi',
    subtitle: 'Tekirdağ / Çerkezköy',
    category: 'school',
    country: 'tr',
    bg: 'white',
  },
  {
    id: 'etwinning',
    src: 'assets/logos/etwinning.jpg',
    name: 'eTwinning',
    subtitle: 'European School Collaboration',
    category: 'program',
    bg: 'white',
  },
  {
    id: 'ic-frattamaggiore-2',
    src: 'assets/logos/ic-frattamaggiore-2.png',
    name: 'Istituto Comprensivo Frattamaggiore 2 – Capasso - Mazzini',
    subtitle: 'Via Mazzini 100 - Frattamaggiore (Na)',
    category: 'school',
    country: 'it',
    bg: 'blue',
  },
  {
    id: 'sehit-dincer-ersoy',
    src: 'assets/logos/sehit-dincer-ersoy.png',
    name: 'Şehit Dinçer Ersoy İlkokulu',
    subtitle: 'Tekirdağ / Çerkezköy',
    category: 'school',
    country: 'tr',
    bg: 'white',
  },
  {
    id: 'erasmus-plus',
    src: 'assets/logos/erasmus-plus.jpg',
    name: 'Erasmus+',
    subtitle: 'Co-funded by the European Union',
    category: 'program',
    bg: 'white',
  },
]

/**
 * Confirmed partner schools across Türkiye and Italy.
 * Teacher names remain `null` until officially confirmed.
 */
export const partners: PartnerCountry[] = [
  {
    id: 'italy',
    flag: 'it',
    location: 'Via Mazzini 100 - Frattamaggiore (Na), Italy',
    schools: [
      {
        id: 'it-1',
        roleKey: 'partners.founding',
        name: 'Istituto Comprensivo Frattamaggiore 2 – Capasso - Mazzini',
        teacher: null,
      },
    ],
  },
  {
    id: 'turkiye',
    flag: 'tr',
    location: 'Tekirdağ / Çerkezköy, Türkiye',
    schools: [
      {
        id: 'tr-1',
        roleKey: 'partners.partner1',
        name: 'Kızılpınar Çok Programlı Anadolu Lisesi',
        teacher: null,
      },
      {
        id: 'tr-2',
        roleKey: 'partners.partner2',
        name: 'Çerkezköy Anadolu Lisesi',
        teacher: null,
      },
      {
        id: 'tr-3',
        roleKey: 'partners.partner3',
        name: 'Şehit Dinçer Ersoy İlkokulu',
        teacher: null,
      },
    ],
  },
]
