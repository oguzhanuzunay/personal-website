import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import { useRef } from 'react';
import { useTranslation } from 'react-i18next';

import { counterItems } from '../constants';

gsap.registerPlugin(ScrollTrigger);

const AnimatedCounter = () => {
  const { t } = useTranslation();
  const counterRef = useRef(null);

  useGSAP(() => {
    gsap.utils.toArray('.counter-number', counterRef.current).forEach((number, index) => {
      gsap.fromTo(number, { textContent: 0 }, {
        textContent: counterItems[index].value,
        duration: 2.5,
        ease: 'power2.out',
        snap: { textContent: 1 },
        scrollTrigger: {
          trigger: counterRef.current,
          start: 'top center',
        },
      });
    });
  }, { scope: counterRef });

  return (
    <div id="counter" ref={counterRef} className="padding-x-lg xl:mt-0 mt-32">
      <div className="mx-auto grid-4-cols">
        {counterItems.map(({ key, value, suffix }) => (
          <div key={key} className="bg-zinc-900 rounded-lg p-10 flex flex-col">
            <div aria-hidden="true" className="text-white-50 text-5xl font-bold mb-2 tabular-nums">
              <span className="counter-number">{value}</span>{suffix}
            </div>
            <p className="text-white-50 text-lg">
              <span className="sr-only">{value}{suffix}{' '}</span>
              {t(`counter.${key}`)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AnimatedCounter;
