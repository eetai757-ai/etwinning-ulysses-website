import { useEffect, useRef } from 'react'
import { useTheme } from '../../hooks/useTheme'
const started = Date.now()
export function Snowfall() {
  const ref = useRef<HTMLCanvasElement>(null)
  const { isDark } = useTheme()
  useEffect(() => {
    const root=document.documentElement
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)')
    const update=()=>root.style.setProperty('--snow-depth',(reduced.matches?1:0.3+0.7*Math.min(1,(Date.now()-started)/120000)).toFixed(2))
    update(); const timer=window.setInterval(update,3000)
    return ()=>window.clearInterval(timer)
  },[])
  useEffect(()=>{
    const canvas=ref.current,ctx=canvas?.getContext('2d')
    if(!canvas||!ctx)return
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)')
    let w=0,h=0,raf=0,last=0
    const flakes:Array<{x:number;y:number;size:number;speed:number;phase:number;alpha:number}>=[]
    const resize=()=>{
      const dpr=Math.min(window.devicePixelRatio||1,1.5);w=window.innerWidth;h=window.innerHeight
      canvas.width=w*dpr;canvas.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)
      flakes.length=0
      const count=w<640?45:Math.min(150,Math.round(w/10))
      for(let i=0;i<count;i++)flakes.push({x:Math.random()*w,y:Math.random()*h,size:3+Math.random()*7,speed:20+Math.random()*35,phase:Math.random()*6.28,alpha:.35+Math.random()*.5})
    }
    const draw=(now:number)=>{
      const dt=Math.min((now-last)/1000,.05);last=now;ctx.clearRect(0,0,w,h)
      for(const f of flakes){f.y+=f.speed*dt;f.x+=(Math.sin(now/7000)*18+Math.sin(now/1400+f.phase)*14)*dt;if(f.y>h+f.size){f.y=-f.size;f.x=Math.random()*w}f.x=(f.x+w)%w;ctx.globalAlpha=f.alpha;ctx.fillStyle=isDark?'#fff':'#8fc4ea';ctx.beginPath();ctx.arc(f.x,f.y,f.size/2,0,Math.PI*2);ctx.fill()}
      raf=requestAnimationFrame(draw)
    }
    const start=()=>{cancelAnimationFrame(raf);ctx.clearRect(0,0,w,h);if(!reduced.matches){last=performance.now();raf=requestAnimationFrame(draw)}}
    resize();start();window.addEventListener('resize',resize);reduced.addEventListener('change',start)
    return ()=>{cancelAnimationFrame(raf);window.removeEventListener('resize',resize);reduced.removeEventListener('change',start)}
  },[isDark])
  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-[65] h-full w-full"/>
}
