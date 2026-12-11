'use client';

import { useEffect, useRef, useState } from 'react';
import { Monogram } from './BrandMark';

// Monogram GP z efektem płynnego metalu (shader z paper-design/liquid-logo, zob. lib/liquid-logo/render.ts).
// Najpierw zawsze widać zwykły, ostry wektor. Shader ładuje się dopiero po wczytaniu strony i w wolnej chwili,
// kładzie się dokładnie na tym samym miejscu (bez przesunięcia układu), a kształt przycina maska z tego samego SVG,
// więc krawędzie zostają ostre. Bez WebGL2 albo przy „ogranicz ruch” zostaje sam wektor.
const ivory: [number, number, number] = [0xF3 / 255, 0xEC / 255, 0xE0 / 255];
const mist: [number, number, number] = [0x9C / 255, 0xAA / 255, 0xB6 / 255];

export default function LiquidMonogram({className, size = 48}: {className?: string; size?: number}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    if (!canvas) return;
    let stop: (() => void) | null = null, cancelled = false, idle = 0;

    const start = () => {
      if (reduce.matches || stop) return;
      import('../lib/liquid-logo/render').then(({startLiquid}) => startLiquid(canvas, {
        texture: '/brand/monogram-liquid.png', color1: ivory, color2: mist, speed: 0.22, onFirstFrame: () => setLive(true),
      })).then(s => { if (cancelled) s?.(); else stop = s; }).catch(() => {});
    };
    const end = () => { stop?.(); stop = null; setLive(false); };
    const schedule = () => {
      const ric = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 200));
      idle = ric(start) as number;
    };
    const onLoad = () => schedule();
    if (document.readyState === 'complete') schedule(); else addEventListener('load', onLoad, {once: true});
    const onReduce = () => (reduce.matches ? end() : start());
    reduce.addEventListener('change', onReduce);

    return () => {
      cancelled = true;
      removeEventListener('load', onLoad);
      reduce.removeEventListener('change', onReduce);
      (window.cancelIdleCallback ?? clearTimeout)(idle);
      end();
    };
  }, []);

  return <span className={`liquid-monogram${live ? ' is-live' : ''}${className ? ` ${className}` : ''}`} style={{width: size, height: size}}>
    <Monogram size={size}/>
    <canvas ref={canvasRef} aria-hidden="true"/>
  </span>;
}
