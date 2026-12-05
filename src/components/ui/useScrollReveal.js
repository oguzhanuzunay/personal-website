import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function useScrollReveal(scope, onMotionSetup) {
  useGSAP(() => {
    const motion = gsap.matchMedia();
    motion.add('(prefers-reduced-motion: no-preference)', (context) => {
      const cards = gsap.utils.toArray('[data-reveal]', scope.current);
      onMotionSetup?.(scope.current);

      gsap.set(cards, { opacity: 0, '--card-reveal': '14px' });
      ScrollTrigger.batch(cards, {
        start: 'top 94%',
        once: true,
        interval: 0.08,
        onEnter: (batch) => context.add(() => {
          gsap.to(batch, { opacity: 1, '--card-reveal': '0px', duration: 0.45, stagger: 0.07, ease: 'power2.out' });
        }),
      });
    });

    return () => motion.revert();
  }, { scope });
}
