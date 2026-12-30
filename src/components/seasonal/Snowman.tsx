import { useEffect, useRef } from 'react';
import { mountSnowman } from './snowman';
export function Snowman() {
  const ref=useRef<HTMLCanvasElement>(null);
  useEffect(()=>ref.current?mountSnowman(ref.current):undefined,[]);
  return <canvas ref={ref} aria-hidden data-snowman className="pointer-events-none absolute inset-0 h-full w-full"/>;
}
