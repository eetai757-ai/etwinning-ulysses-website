import { cn } from '../../lib/cn'
import { Snowman } from './Snowman'
const quiet = 'pointer-events-none select-none'
export function Tree({ className }: { className?: string }) {
  return <svg aria-hidden viewBox="0 0 120 170" className={cn(quiet,'drop-shadow-[0_8px_10px_rgba(7,26,51,0.3)]',className)}>
    <rect x="52" y="142" width="16" height="22" rx="3" fill="#6b4423"/>
    <path d="M60 58 L112 146 Q86 138 60 148 Q34 138 8 146Z" fill="#0b3d2e"/>
    <path d="M60 36 L100 110 Q80 102 60 112 Q40 102 20 110Z" fill="#135740"/>
    <path d="M60 16 L88 74 Q74 68 60 76 Q46 68 32 74Z" fill="#1c6e50"/>
    <g fill="none" stroke="#fff" strokeWidth="3.5" strokeLinecap="round"><path d="M36 72 Q46 66 54 70M66 72 Q76 66 84 71M24 108 Q34 101 46 104M76 106 Q86 102 96 108M12 144 Q26 137 40 140M82 140 Q96 137 108 144"/></g>
    <path d="M38 66 Q62 80 80 62M28 98 Q62 122 94 98M18 132 Q62 156 104 130" fill="none" stroke="#d4af37" strokeWidth="1.6"/>
    {[[50,52,'#b22222'],[70,62,'#d4af37'],[38,82,'#d4af37'],[62,90,'#b22222'],[82,100,'#bfe8ff'],[30,112,'#b22222'],[55,122,'#d4af37'],[78,128,'#b22222']].map(([x,y,c])=><circle key={String(x)+String(y)} cx={Number(x)} cy={Number(y)} r="4.6" fill={String(c)}/>)}
    <path d="M60 2 L63.5 10 L72 10.8 L65.6 16.4 L67.6 25 L60 20.4 L52.4 25 L54.4 16.4 L48 10.8 L56.5 10Z" fill="#d4af37" stroke="#fff0be"/>
  </svg>
}
export function Gift({ box, ribbon, className }: { box: string; ribbon: string; className?: string }) {
  return <svg aria-hidden viewBox="0 0 60 60" className={cn(quiet,className)}>
    <rect x="6" y="24" width="48" height="34" rx="3" fill={box}/><rect x="3" y="17" width="54" height="11" rx="2" fill={box}/>
    <rect x="26" y="17" width="8" height="41" fill={ribbon}/><path d="M30 17 C20 0 8 8 22 17 M30 17 C40 0 52 8 38 17" fill="none" stroke={ribbon} strokeWidth="5" strokeLinecap="round"/>
  </svg>
}
export function Stocking({ color='#b22222', className }: { color?: string; className?: string }) {
  return <svg aria-hidden viewBox="0 0 50 74" className={cn(quiet,className)}><path d="M25 0 V10" stroke="#d4af37" strokeWidth="2"/><path d="M12 18 H36 V46 C36 66 22 72 10 70 C0 68 0 54 12 50Z" fill={color}/><rect x="9" y="9" width="30" height="13" rx="6" fill="#fff"/><path d="M5 58 Q14 56 16 70" stroke="#d4af37" strokeWidth="3" fill="none"/></svg>
}
export function FairyLights() {
  const bulbs = [
    [35, 5], [105, 9], [175, 11], [245, 10], [315, 7], [385, 4],
    [455, 3], [525, 5], [595, 8], [665, 11], [735, 10], [805, 7],
    [875, 4], [945, 3], [1015, 5], [1085, 8], [1155, 11], [1225, 10],
    [1295, 7], [1365, 4], [1435, 5],
  ] as const

  return (
    <div aria-hidden className={cn(quiet, 'absolute inset-x-0 top-full -mt-2 h-8 overflow-hidden')}>
      <svg viewBox="0 0 1440 32" preserveAspectRatio="none" className="h-full w-full overflow-visible">
        <defs>
          <filter id="nav-led-glow" x="-250%" y="-250%" width="600%" height="600%">
            <feGaussianBlur stdDeviation="3.2" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <linearGradient id="nav-led-wire" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#17452f" />
            <stop offset="50%" stopColor="#43845a" />
            <stop offset="100%" stopColor="#123a29" />
          </linearGradient>
        </defs>
        {/* The cable weaves over and under the navbar's bottom edge, as if wrapped around it. */}
        <path d="M-10 4 C35 -3 65 13 105 7 S175 -2 245 8 S315 15 385 4 S455 -3 525 7 S595 15 665 8 S735 -2 805 6 S875 14 945 7 S1015 -2 1085 7 S1155 15 1225 8 S1295 -2 1365 6 S1410 9 1450 4"
          fill="none" stroke="#0b2e20" strokeWidth="4" strokeLinecap="round" />
        <path d="M-10 3 C35 -4 65 12 105 6 S175 -3 245 7 S315 14 385 3 S455 -4 525 6 S595 14 665 7 S735 -3 805 5 S875 13 945 6 S1015 -3 1085 6 S1155 14 1225 7 S1295 -3 1365 5 S1410 8 1450 3"
          fill="none" stroke="url(#nav-led-wire)" strokeWidth="2.1" strokeLinecap="round" />
        {/* Small wrap loops make the wire visibly coil around the straight header seam. */}
        <path d="M0 0 C8 -3 15 14 23 10 S38 -4 46 1 M210 1 C218 -3 225 14 233 10 S248 -4 256 1 M420 0 C428 -3 435 14 443 10 S458 -4 466 1 M630 1 C638 -3 645 14 653 10 S668 -4 676 1 M840 0 C848 -3 855 14 863 10 S878 -4 886 1 M1050 1 C1058 -3 1065 14 1073 10 S1088 -4 1096 1 M1260 0 C1268 -3 1275 14 1283 10 S1298 -4 1306 1"
          fill="none" stroke="#6d9b6e" strokeWidth="1.6" strokeLinecap="round" />
        {bulbs.map(([x, y], i) => (
          <g key={x} className="nav-led-bulb" style={{ animationDelay: `${(i % 7) * -0.42}s` }}>
            <path d={`M${x} ${y} l0 7`} stroke="#d8c99a" strokeWidth="1.4" strokeLinecap="round" />
            <ellipse cx={x} cy={y + 10} rx="4.1" ry="5.1" fill="var(--led-color, #f7d36a)" filter="url(#nav-led-glow)" />
            <ellipse cx={x - 1} cy={y + 8.5} rx="1.2" ry="1.8" fill="#fff" opacity=".85" />
          </g>
        ))}
      </svg>
    </div>
  )
}
export function VillageScene() {
  return <div aria-hidden className={cn(quiet,'relative mt-6 h-36 overflow-hidden sm:h-52')}>
    <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-16 w-full sm:h-24"><path d="M0 50 Q200 0 430 44 T900 38 T1440 30 V90 H0Z" fill="#bfe8ff" opacity=".8"/><path d="M0 66 Q260 34 560 66 T1100 60 T1440 64 V90 H0Z" fill="#fff"/></svg>
    <div className="absolute bottom-3 left-[3%] flex items-end"><Tree className="h-32 sm:h-48"/><Gift box="#b22222" ribbon="#d4af37" className="-ml-5 w-10 sm:w-16"/><Gift box="#0b3d2e" ribbon="#fff" className="-ml-1 w-7 sm:w-11"/></div>
    <div className="absolute right-[3%] bottom-3 flex items-end"><Gift box="#d4af37" ribbon="#0b3d2e" className="w-7 sm:w-11"/><Tree className="h-28 sm:h-40"/><Tree className="-ml-6 h-20 sm:h-28"/></div>
    <Snowman />
  </div>
}
export function FestiveDivider() {
  return <div aria-hidden className={cn(quiet,'flex items-center justify-center gap-3 px-6 py-3')}><span className="h-px max-w-56 flex-1 bg-gradient-to-r from-transparent to-[#d4af37]/70"/><span className="text-2xl">❧ ✨ ❧</span><span className="h-px max-w-56 flex-1 bg-gradient-to-l from-transparent to-[#d4af37]/70"/></div>
}
