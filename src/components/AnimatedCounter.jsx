import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { useTranslation } from 'react-i18next';

import { counterItems } from '../constants';
import SpotlightCard from './ui/SpotlightCard';

gsap.registerPlugin(ScrollTrigger);

const AnimatedCounter = () => {
  const { t } = useTranslation();
  const counterRef = useRef(null);

  useGSAP(() => {
    const motion = gsap.matchMedia();
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray('.counter-number', counterRef.current).forEach((number, index) => {
        gsap.fromTo(number, { textContent: 0 }, {
          textContent: counterItems[index].value,
          duration: 2.5,
          ease: 'power2.out',
          snap: { textContent: 1 },
          scrollTrigger: { trigger: counterRef.current, start: 'top center', once: true },
        });
      });
    });

    return () => motion.revert();
  }, { scope: counterRef });

  return (
    <div id="counter" ref={counterRef} className="padding-x xl:mt-0 mt-32">
      <div className="portfolio-inner counter-grid">
        {counterItems.map(({ key, value, suffix, accent }) => (
          <SpotlightCard as="div" key={key} className="counter-card" accent={accent}>
            <p className="section-overline card-index" aria-hidden="true">{t(`counter.overlines.${key}`)}</p>
            <div aria-hidden="true" className="counter-value">
              <span className="counter-number">{value}</span>{suffix}
            </div>
            <p className="counter-label">
              <span className="sr-only">{value}{suffix}{' '}</span>
              {t(`counter.${key}`)}
            </p>
          </SpotlightCard>
        ))}
      </div>
    </div>
  );
};

export default AnimatedCounter;
