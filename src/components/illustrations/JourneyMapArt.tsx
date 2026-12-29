// Replaces src/components/illustrations/JourneyMapArt.tsx
// Needs: npm i d3-geo d3-shape topojson-client world-atlas
//        npm i -D @types/d3-geo @types/d3-shape @types/topojson-client @types/topojson-specification
import { geoMercator, geoPath } from 'd3-geo'
import { curveCatmullRom, line } from 'd3-shape'
import { feature } from 'topojson-client'
import type { GeometryCollection, Topology } from 'topojson-specification'
import { useTranslation } from 'react-i18next'
import atlas from 'world-atlas/countries-50m.json'

const W = 1600
const H = 1000 // 16:10, the same shape as the frame on the Journey page

const projection = geoMercator().fitExtent(
  [[0, 0], [W, H]],
  { type: 'MultiPoint', coordinates: [[10, 34.5], [30, 43]] },
)
projection.clipExtent([[0, 0], [W, H]])
const path = geoPath(projection)

const topology = atlas as unknown as Topology<{ countries: GeometryCollection }>
const countries = feature(topology, topology.objects.countries).features

const CANAKKALE: [number, number] = [26.41, 40.15]
const NAPLES: [number, number] = [14.27, 40.84]

// Illustrative sea route: Dardanelles, Aegean, Ionian, Strait of Messina, Tyrrhenian
const ROUTE: [number, number][] = [
  CANAKKALE, [26.15, 40.0], [25.5, 39.4], [24.9, 38.5], [24.65, 37.95],
  [24.0, 37.2], [23.3, 36.3], [22.5, 36.15], [18.8, 37.0], [15.9, 37.7],
  [15.6, 38.15], [15.65, 38.35], [15.0, 39.5], [14.4, 40.5], NAPLES,
]

const point = (c: [number, number]) => projection(c) as [number, number]
const routePath = line().curve(curveCatmullRom.alpha(0.5))(ROUTE.map(point)) ?? ''

const NAPLES_NAME: Record<string, string> = { en: 'Naples', it: 'Napoli', tr: 'Napoli', es: 'Nápoles' }

export function JourneyMapArt({ className }: { className?: string }) {
  const { t, i18n } = useTranslation()
  const lang = i18n.resolvedLanguage ?? 'en'
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const cities = [
    { at: point(CANAKKALE), name: 'Çanakkale' },
    { at: point(NAPLES), name: NAPLES_NAME[lang] ?? 'Naples' },
  ]

  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid meet" aria-hidden className={className}>
      <defs>
        <radialGradient id="jm-sea" cx="50%" cy="45%" r="75%">
          <stop offset="0%" stopColor="#0F766E" />
          <stop offset="45%" stopColor="#075985" />
          <stop offset="100%" stopColor="#082F49" />
        </radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#jm-sea)" />

      {countries.map((c, i) => {
        const id = String(c.id)
        const fill = id === '380' || id === '792' ? '#e9d8a6' : '#8fa89b'
        return <path key={i} d={path(c) ?? ''} fill={fill} stroke="#F8FAFC" strokeWidth="1.2" strokeOpacity="0.6" />
      })}

      <path d={routePath} fill="none" stroke="#EAB308" strokeWidth="14" opacity="0.25" />
      <path d={routePath} fill="none" stroke="#EAB308" strokeWidth="5" strokeDasharray="14 12" strokeLinecap="round">
        {!still && <animate attributeName="stroke-dashoffset" from="52" to="0" dur="2.4s" repeatCount="indefinite" />}
      </path>

      {!still && (
        <g>
          <circle r="17" fill="#F8FAFC" />
          <path d="M-10 3 H10 L6 9 H-6 Z M-1 -11 V1 H-9 Z M2 -8 L9 1 H2 Z" fill="#082F49" />
          <animateMotion dur="18s" repeatCount="indefinite" path={routePath} />
        </g>
      )}

      {cities.map(({ at: [x, y], name }) => (
        <g key={name} transform={`translate(${x} ${y})`}>
          <circle r="22" fill="#EAB308" opacity="0.3" />
          <circle r="9" fill="#EAB308" stroke="#F8FAFC" strokeWidth="3" />
          <text y="-75" textAnchor="middle" fontSize="40" fontWeight="700" fill="#F8FAFC" stroke="#082F49" strokeWidth="7" paintOrder="stroke">{name}</text>
        </g>
      ))}

      {([[[12.4, 42.6], t('hero.italy')], [[28.2, 38.9], t('hero.turkiye')]] as [[number, number], string][]).map(([c, name]) => (
        <text key={name} x={point(c)[0]} y={point(c)[1]} textAnchor="middle" fontSize="38" fontWeight="800" letterSpacing="6" fill="#082F49">{name.toLocaleUpperCase(lang)}</text>
      ))}
    </svg>
  )
}
