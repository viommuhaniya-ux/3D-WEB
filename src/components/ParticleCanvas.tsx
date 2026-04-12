import { useEffect, useRef } from 'react';

export default function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    let animId: number;

    // Mouse in CSS-pixel space (matches what we draw in)
    let mx = -9999, my = -9999, dvx = 0, dvy = 0;

    // Resize: set physical pixels, then scale once so all drawing is in CSS pixels
    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      canvas.width  = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      // Reset transform then apply dpr scale — never accumulate
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    // Convert window mouse → CSS-pixel position inside canvas
    const onMove = (e: MouseEvent) => {
      const r = canvas.getBoundingClientRect();
      const nx = e.clientX - r.left;
      const ny = e.clientY - r.top;
      dvx = nx - mx;
      dvy = ny - my;
      mx = nx;
      my = ny;
    };
    window.addEventListener('mousemove', onMove);

    const onLeave = () => { mx = -9999; my = -9999; dvx = 0; dvy = 0; };
    window.addEventListener('mouseleave', onLeave);

    const COLORS = [[99,102,241],[139,92,246],[59,130,246],[9,9,11],[100,116,139]];
    const N = 80;
    // CSS dimensions (what we draw in after ctx.setTransform)
    const W = () => canvas.offsetWidth;
    const H = () => canvas.offsetHeight;

    const dots = Array.from({ length: N }, () => {
      const c = COLORS[Math.floor(Math.random() * COLORS.length)];
      return {
        x: Math.random() * W(), y: Math.random() * H(),
        vx: (Math.random() - .5) * .4, vy: (Math.random() - .5) * .4,
        r: Math.random() * 2 + .8, baseR: Math.random() * 2 + .8,
        opacity: Math.random() * .45 + .1,
        life: 0, maxLife: 800 + Math.random() * 600,
        pulse: Math.random() * Math.PI * 2, pulseSpeed: .02 + Math.random() * .03,
        color: c,
      };
    });

      let isVisible = true;
      let frame = 0;
      const draw = () => {
        if (!isVisible) {
          animId = 0;
          return;
        }
        frame++;
        const cw = W(), ch = H();
        ctx.clearRect(0, 0, cw, ch);

        dvx *= .85; dvy *= .85;

        // Mouse glow — only when cursor is inside canvas
        const insideCanvas = mx >= 0 && mx <= cw && my >= 0 && my <= ch;
        if (insideCanvas) {
          const speed = Math.sqrt(dvx * dvx + dvy * dvy);
          const k = Math.min(speed / 20, 1);
          if (k > .01) {
            const g = ctx.createRadialGradient(mx, my, 0, mx, my, 80 + k * 40);
            g.addColorStop(0, `rgba(99,102,241,${.06 * k})`);
            g.addColorStop(.5, `rgba(139,92,246,${.03 * k})`);
            g.addColorStop(1, 'rgba(99,102,241,0)');
            ctx.beginPath();
            ctx.arc(mx, my, 80 + k * 40, 0, Math.PI * 2);
            ctx.fillStyle = g;
            ctx.fill();
          }
        }

        const LINK = 130;
        for (let i = 0; i < dots.length; i++) {
          const d = dots[i];
          d.pulse += d.pulseSpeed;
          d.r = d.baseR + Math.sin(d.pulse) * .4;

          // Repel from mouse (only when inside)
          if (insideCanvas) {
            const dx = d.x - mx, dy = d.y - my;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 150 && dist > 0) {
              const f = Math.pow((150 - dist) / 150, 2) * .8;
              d.vx += (dx / dist) * f;
              d.vy += (dy / dist) * f;
            }
          }

          // Drift toward center
          d.vx += (cw / 2 - d.x) * 5e-5;
          d.vy += (ch / 2 - d.y) * 5e-5;
          d.vx *= .975; d.vy *= .975;

          const spd = Math.sqrt(d.vx * d.vx + d.vy * d.vy);
          if (spd > 3) { d.vx = d.vx / spd * 3; d.vy = d.vy / spd * 3; }

          d.x += d.vx; d.y += d.vy;

          const ot = 40;
          if (d.x < -ot) d.x = cw + ot;
          if (d.x > cw + ot) d.x = -ot;
          if (d.y < -ot) d.y = ch + ot;
          if (d.y > ch + ot) d.y = -ot;

          d.life++;
          if (d.life > d.maxLife) {
            d.life = 0;
            d.x = Math.random() * cw;
            d.y = Math.random() * ch;
          }

          const fade = d.life < 60
            ? d.life / 60
            : d.life > d.maxLife - 60
              ? (d.maxLife - d.life) / 60
              : 1;
          const op = d.opacity * fade;

          // Connecting lines
          for (let j = i + 1; j < dots.length; j++) {
            const e = dots[j];
            const lx = d.x - e.x, ly = d.y - e.y;
            const ld = Math.sqrt(lx * lx + ly * ly);
            if (ld < LINK) {
              const a = (1 - ld / LINK) * .15;
              ctx.beginPath();
              ctx.moveTo(d.x, d.y);
              ctx.lineTo(e.x, e.y);
              ctx.strokeStyle = `rgba(${d.color[0]},${d.color[1]},${d.color[2]},${a})`;
              ctx.lineWidth = (1 - ld / LINK) * 1.2;
              ctx.stroke();
            }
          }

          // Dot + soft glow
          const [r, g, b] = d.color;
          const grd = ctx.createRadialGradient(d.x, d.y, 0, d.x, d.y, d.r * 4);
          grd.addColorStop(0, `rgba(${r},${g},${b},${op * .4})`);
          grd.addColorStop(1, `rgba(${r},${g},${b},0)`);
          ctx.beginPath(); ctx.arc(d.x, d.y, d.r * 4, 0, Math.PI * 2);
          ctx.fillStyle = grd; ctx.fill();
          ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${r},${g},${b},${op})`; ctx.fill();
        }

        // Ambient drifting orbs
        for (let i = 0; i < 3; i++) {
          const ox = cw * (.2 + i * .3) + Math.sin(frame * .003 + i * 2) * 60;
          const oy = ch * .5 + Math.cos(frame * .002 + i * 1.5) * 80;
          const or = 120 + i * 40;
          const gc = ctx.createRadialGradient(ox, oy, 0, ox, oy, or);
          const c = COLORS[i % COLORS.length];
          gc.addColorStop(0, `rgba(${c[0]},${c[1]},${c[2]},0.022)`);
          gc.addColorStop(1, `rgba(${c[0]},${c[1]},${c[2]},0)`);
          ctx.beginPath(); ctx.arc(ox, oy, or, 0, Math.PI * 2);
          ctx.fillStyle = gc; ctx.fill();
        }

        if (isVisible) {
          animId = requestAnimationFrame(draw);
        }
      };

      const observer = new IntersectionObserver(([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !animId) {
          animId = requestAnimationFrame(draw);
        }
      });
      observer.observe(canvas);
      
      // Kickstart immediately to guarantee initial render
      animId = requestAnimationFrame(draw);

      return () => {
        observer.disconnect();
        if (animId) cancelAnimationFrame(animId);
        window.removeEventListener('resize', resize);
        window.removeEventListener('mousemove', onMove);
        window.removeEventListener('mouseleave', onLeave);
      };
    }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ opacity: .85 }}
    />
  );
}
