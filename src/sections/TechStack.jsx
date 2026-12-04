import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { useTranslation } from 'react-i18next';

import TitleHeader from '../components/TitleHeader';

gsap.registerPlugin(ScrollTrigger);

const skillIcons = {
  product: 'M3 5h18M3 12h18M3 19h18M8 3v4m8 3v4m-5 3v4',
  growth: 'M3 4v16h18M7 15l5-5 4 2 5-6m-5 0h5v5',
  ux: 'M3 4h18v16H3zM3 9h18M9 9v11',
  frontend: 'm8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18',
  delivery: 'M4 8l8-5 8 5v8l-8 5-8-5zM4 8l8 5 8-5m-8 5v8m-4-10.5 8-5',
  ai: 'M9 3v3m6-3v3M9 18v3m6-3v3M3 9h3m-3 6h3m12-6h3m-3 6h3M6 6h12v12H6zM10 10h4v4h-4z',
};

const ChipList = ({ items }) => (
  <ul className="flex min-w-0 flex-wrap gap-2">
    {items.map((item) => (
      <li key={item} className="max-w-full rounded-full bg-blue-100 px-3 py-1 text-sm leading-5 text-white-50 wrap-break-word">
        {item}
      </li>
    ))}
  </ul>
);

const TechStack = () => {
  const { t } = useTranslation();
  const sectionRef = useRef(null);
  const { title, subtitle, whereLabel, skills, toolbox } = t('techStack', { returnObjects: true });

  useGSAP(() => {
    const motion = gsap.matchMedia();
    motion.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.utils.toArray('.tech-card', sectionRef.current).forEach((card) => {
        gsap.from(card, {
          y: 24,
          opacity: 0,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: { trigger: card, start: 'top 90%', once: true },
        });
      });
    });

    return () => motion.revert();
  }, { scope: sectionRef });

  return (
    <section id="skills" ref={sectionRef} className="flex-center section-padding">
      <div className="w-full md:px-10">
        <TitleHeader title={title} />
        <p className="mt-3 text-center text-base text-white-50">{subtitle}</p>
        <div className="tech-grid">
          {Object.entries(skillIcons).map(([key, path]) => {
            const skill = skills[key];

            return (
              <article key={key} className="card-border tech-card">
                <h3 className="flex items-start gap-3 text-lg leading-6 font-semibold">
                  <svg
                    className="size-5 mt-0.5 shrink-0 text-white-50"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d={path} />
                  </svg>
                  {skill.title}
                </h3>
                <p className="mt-3 text-base leading-6 text-white-50">{skill.description}</p>
                <p className="mt-3 text-sm leading-5 text-blue-50">
                  <span className="font-semibold">{whereLabel}</span> {skill.where}
                </p>
                <div className="mt-5">
                  <ChipList items={skill.chips} />
                </div>
              </article>
            );
          })}
        </div>
        <div className="mt-6 flex flex-col gap-3 border-t border-black-200 pt-5 sm:flex-row sm:items-baseline sm:gap-5">
          <h3 className="shrink-0 text-sm font-semibold text-white-50">{toolbox.title}</h3>
          <ChipList items={toolbox.chips} />
        </div>
      </div>
    </section>
  );
};

export default TechStack;
