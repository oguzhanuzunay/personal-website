import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { useTranslation } from 'react-i18next';

import GlowCard from '../components/GlowCard';
import TitleHeader from '../components/TitleHeader';
import { expCards } from '../constants';

gsap.registerPlugin(ScrollTrigger);

const Experience = () => {
  const { t } = useTranslation();
  const sectionRef = useRef(null);
  const timelineRef = useRef(null);

  useGSAP(() => {
    gsap.utils.toArray('.timeline-card', sectionRef.current).forEach((card) => {
      gsap.from(card, {
        xPercent: -100,
        opacity: 0,
        duration: 1,
        ease: 'power2.inOut',
        scrollTrigger: { trigger: card, start: 'top 90%' },
      });
    });

    gsap.to(timelineRef.current, {
      scaleY: 0,
      transformOrigin: 'bottom',
      ease: 'none',
      scrollTrigger: {
        trigger: timelineRef.current.parentElement,
        start: 'top center',
        end: 'bottom center',
        scrub: true,
      },
    });
  }, { scope: sectionRef });

  return (
    <section id="experience" ref={sectionRef} className="flex-center section-padding xl:px-0">
      <div className="w-full md:px-20 px-5">
        <TitleHeader title={t('experience.title')} />
        <div className="relative mt-16 md:mt-24">
          <div className="timeline-wrapper" aria-hidden="true">
            <div className="timeline" ref={timelineRef} />
            <div className="gradient-line h-full" />
          </div>
          <div className="relative z-40 xl:space-y-24 space-y-12">
            {expCards.map(({ key, imgPath, logoPath, initials }) => {
              const position = t(`experience.positions.${key}`, { returnObjects: true });

              return (
                <article key={key} className="exp-card-wrapper">
                  <div className="hidden xl:block" aria-hidden="true">
                    <GlowCard>
                      {imgPath ? (
                        <img src={imgPath} alt="" className="max-h-28 max-w-full object-contain" />
                      ) : (
                        <span className="text-5xl font-semibold text-white-50">{initials}</span>
                      )}
                    </GlowCard>
                  </div>
                  <div className="flex items-start md:gap-10 gap-4">
                    <div className="timeline-logo" aria-hidden="true">
                      {logoPath ? (
                        <img src={logoPath} alt="" className="size-6 object-contain md:size-12" />
                      ) : (
                        <span className="font-semibold text-white-50">{initials}</span>
                      )}
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-lg font-medium text-white-50">{position.company}</h3>
                      <p className="mt-1 text-xl md:text-3xl font-semibold">{position.title}</p>
                      <p className="mt-3 text-white-50">
                        {t('experience.location')} · {position.date}
                      </p>
                      <ul className="list-disc ms-5 mt-4 space-y-2 text-white-50 md:text-lg">
                        {position.responsibilities.map((responsibility) => (
                          <li key={responsibility}>{responsibility}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
