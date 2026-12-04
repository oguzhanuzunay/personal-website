import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useRef } from 'react';

gsap.registerPlugin(useGSAP);

export default function useSkillDemo(animate, contentKey) {
  const demoRef = useRef(null);

  useGSAP(() => {
    if (!window.IntersectionObserver) return;

    const demo = demoRef.current;
    const card = demo.closest('.tech-card');
    const motion = gsap.matchMedia();

    motion.add('(prefers-reduced-motion: no-preference)', () => {
      const timeline = gsap.timeline({
        paused: true,
        repeat: -1,
        repeatDelay: 1,
        defaults: { ease: 'power2.inOut' },
      });
      animate(timeline, gsap.utils.selector(demo));

      let inView = false;
      const syncPlayback = () => timeline.paused(!inView || document.hidden);
      const replay = () => {
        timeline.totalTime(0);
        syncPlayback();
      };
      const observer = new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting && entry.intersectionRatio > 0;
        syncPlayback();
      });

      observer.observe(card);
      card.addEventListener('skill-demo:replay', replay);
      document.addEventListener('visibilitychange', syncPlayback);

      return () => {
        observer.disconnect();
        card.removeEventListener('skill-demo:replay', replay);
        document.removeEventListener('visibilitychange', syncPlayback);
      };
    });

    return () => motion.revert();
  }, { scope: demoRef, dependencies: [animate, contentKey], revertOnUpdate: true });

  return demoRef;
}
