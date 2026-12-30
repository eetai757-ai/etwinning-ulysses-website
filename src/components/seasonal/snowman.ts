let mass = 0;
let rect: DOMRect | null = null;
let target = { x: 0, y: 0, r: 0 };
const clamp = (n: number) => Math.max(0, Math.min(1, n));
const part = (a: number, b: number, n: number) => { const t=clamp((n-a)/(b-a)); return t*t*(3-2*t); };
export function catchFlake(x:number, fromY:number, toY:number) {
  if (!rect || mass >= 1) return false;
  const edge=rect.top+target.y;
  if(fromY>=edge || toY<edge || Math.abs(x-rect.left-target.x)>target.r) return false;
  mass=Math.min(1,mass+1/360); return true;
}
export function mountSnowman(canvas:HTMLCanvasElement) {
  const ctx=canvas.getContext('2d'); if(!ctx) return ()=>{};
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  let w=0,h=0,raf=0,last=0,shown=mass,visible=false;
  const draw=()=>{
    ctx.clearRect(0,0,w,h);
    const dark=document.documentElement.dataset.theme==='dark';
    const base=h-24,cx=w/2,r=Math.min((base-5)/4,Math.max(20,w*.07)),m=shown;
    const r1=r*part(.06,.38,m),r2=r*.72*part(.38,.6,m),r3=r*.52*part(.6,.78,m);
    const y1=base-r1*.86,y2=y1-r1*.86-r2*.72,y3=y2-r2*.86-r3*.74;
    const ball=(x:number,y:number,rx:number,ry:number)=>{
      if(rx<1)return; const g=ctx.createRadialGradient(x-rx*.35,y-ry*.45,0,x,y,Math.max(rx,ry)*1.15);
      g.addColorStop(0,'#fff');g.addColorStop(.65,'#edf5fe');g.addColorStop(1,dark?'#98b8dc':'#a9c7e7');
      ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fill();
    };
    ball(cx,base,r*(.8+part(0,.06,m)*1.1),r*.28*part(0,.06,m));ball(cx,y1,r1,r1);ball(cx,y2,r2,r2);ball(cx,y3,r3,r3);
    ctx.fillStyle='#1d2733';ctx.beginPath();ctx.arc(cx-r3*.33,y3-r3*.22,r3*.12*part(.79,.81,m),0,Math.PI*2);ctx.arc(cx+r3*.33,y3-r3*.22,r3*.12*part(.815,.835,m),0,Math.PI*2);ctx.fill();
    const nose=part(.84,.885,m);if(nose){ctx.fillStyle='#f0872a';ctx.beginPath();ctx.moveTo(cx,y3-r3*.06);ctx.lineTo(cx+r3*1.1*nose,y3+r3*.2);ctx.lineTo(cx,y3+r3*.24);ctx.fill();}
    for(let i=0;i<3;i++){ctx.beginPath();ctx.arc(cx,y2+(i-1)*r2*.36,r2*.09*part(.89+i*.013,.903+i*.013,m),0,Math.PI*2);ctx.fill();}
    const arm=part(.93,1,m);if(arm){ctx.strokeStyle='#6b4423';ctx.lineWidth=Math.max(2,r*.08);ctx.lineCap='round';for(const side of [-1,1]){ctx.beginPath();ctx.moveTo(cx+side*r2*.82,y2);ctx.lineTo(cx+side*r*.75*arm,y2-r*.4*arm);ctx.stroke();}}
    target=m<.38?{x:cx,y:y1-r1,r:Math.max(r1,r*.9)}:m<.6?{x:cx,y:y2-r2,r:Math.max(r2,r*.45)}:m<.78?{x:cx,y:y3-r3,r:Math.max(r3,r*.35)}:{x:cx,y:y3-r3,r:r3};
  };
  const frame=(now:number)=>{const dt=Math.min((now-last)/1000,.05);last=now;if(mass<1)mass=Math.min(1,mass+dt*.0028);shown+=(mass-shown)*Math.min(1,dt*3);draw();if(shown<1)raf=requestAnimationFrame(frame);else raf=0;};
  const update=()=>{cancelAnimationFrame(raf);rect=visible?canvas.getBoundingClientRect():null;if(reduced.matches){shown=1;rect=null;draw();}else if(visible&&!document.hidden){last=performance.now();raf=requestAnimationFrame(frame);}};
  const resize=()=>{const d=Math.min(devicePixelRatio||1,2);w=canvas.clientWidth;h=canvas.clientHeight;canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0);draw();update();};
  const observer=new IntersectionObserver(([e])=>{visible=e.isIntersecting;update();},{threshold:.2});
  const sizes=new ResizeObserver(resize);observer.observe(canvas);sizes.observe(canvas);
  reduced.addEventListener('change',update);document.addEventListener('visibilitychange',update);
  return ()=>{cancelAnimationFrame(raf);rect=null;observer.disconnect();sizes.disconnect();reduced.removeEventListener('change',update);document.removeEventListener('visibilitychange',update);};
}
