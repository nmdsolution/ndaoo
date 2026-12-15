import { useEffect, useRef } from 'react';

const dots = Array.from({ length: 432 }, (_, i) => {
  const u = i / 432;
  const angle = i * 2.399963;
  const y = 2 * u - 1;
  const r = Math.sqrt(1 - y * y);
  const t = (i % 48) * Math.PI / 24;
  const v = Math.floor(i / 48) * Math.PI * 2 / 9 + t * 2;
  const ring = .71 + .27 * Math.cos(v);
  return {
    globe: [r * Math.cos(angle), y, r * Math.sin(angle)],
    torus: [ring * Math.cos(t), ring * Math.sin(t), .27 * Math.sin(v)],
    warm: i % 9 < 2
  };
});

export default function SphereMorph() {
  const ref = useRef(null);
  useEffect(() => {
    if (!window.matchMedia || !window.CanvasRenderingContext2D) return;
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let raf, visible = true, tilt = 0, target = 0;
    function draw(ms) {
      const time = reduce.matches ? 0 : ms / 1000;
      const blend = (1 - Math.cos(time * .48)) / 2;
      const spin = time * .24;
      tilt += (target - tilt) * .055;
      const pitch = .55 + Math.sin(time * .5) * .38 + tilt;
      const c = Math.cos(spin), s = Math.sin(spin);
      const a = Math.cos(pitch), b = Math.sin(pitch);
      ctx.clearRect(0,0,800,800);
      for (const {globe:g, torus:t, warm} of dots) {
        const x = g[0] + (t[0]-g[0])*blend;
        const y = g[1] + (t[1]-g[1])*blend;
        const z = g[2] + (t[2]-g[2])*blend;
        const dx = x*c-z*s, dz = x*s+z*c;
        const depth = dz*a+y*b;
        const scale = 315/(1-depth*.22);
        ctx.globalAlpha = .63 + depth*.35;
        ctx.fillStyle = warm ? '#ff873b' : '#9adfff';
        ctx.beginPath();
        ctx.arc(400+dx*scale,400+(y*a-dz*b)*scale,4.3+depth*2.6,0,2*Math.PI);
        ctx.fill();
      }
      if (!reduce.matches && visible) raf=requestAnimationFrame(draw);
    }
    function restart() {
      cancelAnimationFrame(raf);
      if (visible) draw(performance.now());
    }
    const observer = window.IntersectionObserver && new IntersectionObserver(([entry])=>{
      visible = entry.isIntersecting;
      restart();
    });
    observer?.observe(canvas);
    const move = event => { target = event.offsetY / canvas.clientHeight - .5; };
    const reset = () => { target = 0; };
    canvas.addEventListener('pointermove',move);
    canvas.addEventListener('pointerleave',reset);
    reduce.addEventListener('change',restart);
    restart();
    return () => {
      cancelAnimationFrame(raf);
      observer?.disconnect();
      reduce.removeEventListener('change',restart);
      canvas.removeEventListener('pointermove',move);
      canvas.removeEventListener('pointerleave',reset);
    };
  },[]);
  return <canvas ref={ref} width="800" height="800" className="constellation" aria-hidden="true" />;
}