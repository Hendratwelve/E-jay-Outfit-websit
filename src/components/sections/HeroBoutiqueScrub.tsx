import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useCanvasSequence } from '../../hooks/useCanvasSequence';
import { brandCopy } from '../../data/brandCopy';

gsap.registerPlugin(ScrollTrigger);

export default function HeroBoutiqueScrub() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);
  const { canvasRef, loaded, drawFrame } = useCanvasSequence(144);

  useEffect(() => {
    if (!sectionRef.current) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) { drawFrame(143); return; }

    const progress = { frame: 0 };
    const trigger = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top top', end: 'bottom bottom', pin: '.hero-canvas-stage', scrub: 0.6,
      onUpdate: (self) => { const frame = Math.min(143, Math.floor(self.progress * 143)); if (frame !== progress.frame) { progress.frame = frame; drawFrame(frame); } },
    });
    gsap.timeline({ scrollTrigger: { trigger: sectionRef.current, start: 'top top', end: 'bottom bottom', scrub: true } })
      .to(copyRef.current, { opacity: 0.08, y: -24, ease: 'none' }, 0.22)
      .fromTo(badgeRef.current, { opacity: 0 }, { opacity: 1, ease: 'none' }, 0.35)
      .to(badgeRef.current, { opacity: 0, ease: 'none' }, 0.68)
      .fromTo(actionsRef.current, { opacity: 0, y: 18 }, { opacity: 1, y: 0, ease: 'none' }, 0.75);
    return () => trigger.kill();
  }, [drawFrame, loaded]);

  return (
    <div className="hero-scroll" ref={sectionRef}>
      <div className="hero-canvas-stage">
        <canvas ref={canvasRef} className="hero-canvas" aria-label="E-jay Outfit boutique entrance" />
        <div className="hero-overlay" />
        <div className="hero-copy" ref={copyRef}>
          <p className="eyebrow light">{brandCopy.eyebrow}</p>
          <h1>{brandCopy.headline}</h1>
          <p className="hero-subtext">{brandCopy.subtext}</p>
        </div>
        <div className="craft-badge" ref={badgeRef}>{brandCopy.craftBadge}</div>
        <div className="hero-actions" ref={actionsRef}><a className="button dark" href="#shop">Shop Plain Senator</a><a className="button light" href="#shop">Explore Ankara & Fabrics</a></div>
      </div>
    </div>
  );
}
