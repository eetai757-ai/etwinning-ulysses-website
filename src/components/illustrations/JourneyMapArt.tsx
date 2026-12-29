import { geoGraticule10, geoMercator, geoPath } from 'd3-geo'
import { curveCatmullRom, line } from 'd3-shape'
import { feature } from 'topojson-client'
import type { GeometryCollection, Topology } from 'topojson-specification'
import { useId } from 'react'
import { useTranslation } from 'react-i18next'
import atlas from 'world-atlas/countries-50m.json'

const W = 1600
const H = 1000

const projection = geoMercator().fitExtent(
  [[60, 70], [1540, 930]],
  { type: 'MultiPoint', coordinates: [[10, 33], [30, 44]] },
)
projection.clipExtent([[0, 0], [W, H]])
const path = geoPath(projection)

const topology = atlas as unknown as Topology<{ countries: GeometryCollection }>
const countries = feature(topology, topology.objects.countries).features
const graticulePath = path(geoGraticule10()) ?? ''

const CANAKKALE: [number, number] = [26.41, 40.15]
const TROY: [number, number] = [26.24, 39.96]
const IONIAN: [number, number] = [20.5, 37.0]
const AEOLIAN: [number, number] = [15.2, 38.5]
const NAPLES: [number, number] = [14.27, 40.84]

const ROUTE: [number, number][] = [
  CANAKKALE, TROY, [25.55, 39.25], [24.75, 38.25], [23.8, 37.25],
  [22.2, 36.8], IONIAN, [18.8, 37.0], [16.5, 37.65], AEOLIAN,
  [14.75, 39.55], NAPLES,
]

const point = (coordinates: [number, number]) => projection(coordinates) as [number, number]
const routePath = line().curve(curveCatmullRom.alpha(0.48))(ROUTE.map(point)) ?? ''

export function getJourneyMapPosition(coordinates: [number, number]) {
  const [x, y] = point(coordinates)
  return { left: (x / W) * 100, top: (y / H) * 100 }
}

const NAPLES_NAME: Record<string, string> = { en: 'Naples', it: 'Napoli', tr: 'Napoli', es: 'Nápoles' }

export function JourneyMapArt({ className }: { className?: string }) {
  const { t, i18n } = useTranslation()
  const uid = useId().replace(/:/g, '')
  const lang = i18n.resolvedLanguage ?? 'en'
  const still = typeof window === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const cities = [
    { at: point(CANAKKALE), name: 'Çanakkale', labelY: -43 },
    { at: point(NAPLES), name: NAPLES_NAME[lang] ?? 'Naples', labelY: 53 },
  ]
  const seaLabels: Record<string, { aegean: string; ionian: string; mediterranean: string }> = {
    en: { aegean: 'AEGEAN SEA', ionian: 'IONIAN SEA', mediterranean: 'MEDITERRANEAN' },
    tr: { aegean: 'EGE DENİZİ', ionian: 'İYON DENİZİ', mediterranean: 'AKDENİZ' },
    it: { aegean: 'MAR EGEO', ionian: 'MAR IONIO', mediterranean: 'MEDITERRANEO' },
    es: { aegean: 'MAR EGEO', ionian: 'MAR JÓNICO', mediterranean: 'MEDITERRÁNEO' },
  }
  const sea = seaLabels[lang] ?? seaLabels.en

  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid meet" role="img" aria-label={t('hero.journeyMapAlt', { defaultValue: 'Mediterranean map showing the sea journey from Çanakkale in Türkiye to the Gulf of Naples in Italy' })} className={className}>
      <defs>
        <linearGradient id={`${uid}-sea`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0b4168" />
          <stop offset="48%" stopColor="#087e91" />
          <stop offset="100%" stopColor="#062b50" />
        </linearGradient>
        <radialGradient id={`${uid}-glow`} cx="52%" cy="46%" r="68%">
          <stop offset="0%" stopColor="#58d7c8" stopOpacity=".24" />
          <stop offset="100%" stopColor="#062b50" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-land`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f2dfb4" />
          <stop offset="100%" stopColor="#c6a77c" />
        </linearGradient>
        <filter id={`${uid}-route-glow`} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="11" />
        </filter>
        <filter id={`${uid}-marker-glow`} x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
        <marker id={`${uid}-route-arrow`} markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
          <path d="M0 0 L9 4.5 L0 9Z" fill="#ffe3a1" />
        </marker>
      </defs>

      <rect width={W} height={H} fill={`url(#${uid}-sea)`} />
      <rect width={W} height={H} fill={`url(#${uid}-glow)`} />
      <path d={graticulePath} fill="none" stroke="#b8e9e4" strokeWidth="1.2" strokeOpacity=".12" strokeDasharray="5 10" />

      {countries.map((country, index) => {
        const countryId = String(country.id)
        const isItaly = countryId === '380'
        const isTürkiye = countryId === '792'
        return (
          <path
            key={index}
            d={path(country) ?? ''}
            fill={isItaly || isTürkiye ? `url(#${uid}-land)` : '#789b91'}
            stroke="#f9f0dc"
            strokeWidth="1.7"
            strokeOpacity=".62"
          />
        )
      })}

      <path d={routePath} fill="none" stroke="#ffd47b" strokeWidth="28" opacity=".17" filter={`url(#${uid}-route-glow)`} />
      <path d={routePath} fill="none" stroke="#f5c76b" strokeWidth="11" opacity=".3" strokeLinecap="round" />
      <path d={routePath} fill="none" stroke="#ffe3a1" strokeWidth="4.5" strokeDasharray="13 15" strokeLinecap="round" markerEnd={`url(#${uid}-route-arrow)`}>
        {!still && <animate attributeName="stroke-dashoffset" from="56" to="0" dur="3.2s" repeatCount="indefinite" />}
      </path>

      {!still && (
        <g>
          <circle r="25" fill="#fff4d6" opacity=".22" filter={`url(#${uid}-marker-glow)`} />
          <circle r="12" fill="#fff4d6" stroke="#0b4168" strokeWidth="4" />
          <path d="M-7 3 H7 L4 8 H-4Z M0 -9 V1 H-8Z M2 -7 L8 1 H2Z" fill="#0b4168" />
          <animateMotion dur="21s" repeatCount="indefinite" path={routePath} />
        </g>
      )}

      {cities.map(({ at: [x, y], name, labelY }) => (
        <g key={name} transform={`translate(${x} ${y})`}>
          <circle r="34" fill="#f5c76b" opacity=".2" filter={`url(#${uid}-marker-glow)`} />
          <circle r="20" fill="#f5c76b" opacity=".18" />
          <circle r="10" fill="#f5c76b" stroke="#fff7e7" strokeWidth="4" />
          <circle r="3" fill="#0b4168" />
          <text y={labelY} textAnchor="middle" fontSize="38" fontWeight="800" letterSpacing=".5" fill="#fff8e8" stroke="#082b50" strokeWidth="8" paintOrder="stroke">{name}</text>
        </g>
      ))}

      <g fill="#fff0cf" opacity=".8" fontSize="29" fontWeight="800" letterSpacing="5">
        <text x={point([12.4, 42.6])[0]} y={point([12.4, 42.6])[1]} textAnchor="middle">{t('hero.italy').toLocaleUpperCase(lang)}</text>
        <text x={point([28.2, 38.9])[0]} y={point([28.2, 38.9])[1]} textAnchor="middle">{t('hero.turkiye').toLocaleUpperCase(lang)}</text>
      </g>

      <g fill="#d4f3ec" opacity=".56" fontSize="22" fontWeight="700" letterSpacing="4">
        <text x={point([25.2, 36.8])[0]} y={point([25.2, 36.8])[1]} textAnchor="middle">{sea.aegean}</text>
        <text x={point([19.5, 38.2])[0]} y={point([19.5, 38.2])[1]} textAnchor="middle">{sea.ionian}</text>
        <text x={point([15.8, 36.2])[0]} y={point([15.8, 36.2])[1]} textAnchor="middle">{sea.mediterranean}</text>
      </g>

      <path d={`M 35 80 H 1565 V 920 H 35 Z`} fill="none" stroke="#f7e6c7" strokeOpacity=".16" strokeWidth="2" />
    </svg>
  )
}
