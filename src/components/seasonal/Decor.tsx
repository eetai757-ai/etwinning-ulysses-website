import { cn } from '../../lib/cn'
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
export function FairyLights() { return <div aria-hidden className={cn(quiet,'fairy-lights absolute inset-x-0 top-full h-5')}/> }
export function VillageScene() {
  return <div aria-hidden className={cn(quiet,'relative mt-6 h-36 overflow-hidden sm:h-52')}>
    <svg viewBox="0 0 1440 90" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-16 w-full sm:h-24"><path d="M0 50 Q200 0 430 44 T900 38 T1440 30 V90 H0Z" fill="#bfe8ff" opacity=".8"/><path d="M0 66 Q260 34 560 66 T1100 60 T1440 64 V90 H0Z" fill="#fff"/></svg>
    <div className="absolute bottom-3 left-[3%] flex items-end"><Tree className="h-32 sm:h-48"/><Gift box="#b22222" ribbon="#d4af37" className="-ml-5 w-10 sm:w-16"/><Gift box="#0b3d2e" ribbon="#fff" className="-ml-1 w-7 sm:w-11"/></div>
    <div className="absolute right-[3%] bottom-3 flex items-end"><Gift box="#d4af37" ribbon="#0b3d2e" className="w-7 sm:w-11"/><Tree className="h-28 sm:h-40"/><Tree className="-ml-6 h-20 sm:h-28"/></div>
  </div>
}
export function FestiveDivider() {
  return <div aria-hidden className={cn(quiet,'flex items-center justify-center gap-3 px-6 py-3')}><span className="h-px max-w-56 flex-1 bg-gradient-to-r from-transparent to-[#d4af37]/70"/><span className="text-2xl">❧ ✨ ❧</span><span className="h-px max-w-56 flex-1 bg-gradient-to-l from-transparent to-[#d4af37]/70"/></div>
}
