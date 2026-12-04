import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { useTranslation } from 'react-i18next';

import TitleHeader from '../components/TitleHeader';
import AiDemo from '../components/skill-demos/AiDemo';
import AutomationDemo from '../components/skill-demos/AutomationDemo';
import DesignDemo from '../components/skill-demos/DesignDemo';
import FrontendDemo from '../components/skill-demos/FrontendDemo';
import GrowthDemo from '../components/skill-demos/GrowthDemo';
import ProductDemo from '../components/skill-demos/ProductDemo';
import VideoDemo from '../components/skill-demos/VideoDemo';
import VoiceDemo from '../components/skill-demos/VoiceDemo';
import { skillDemoKeys } from '../constants';

gsap.registerPlugin(ScrollTrigger);

const skillDemos = {
  product: ProductDemo,
  frontend: FrontendDemo,
  design: DesignDemo,
  growth: GrowthDemo,
  ai: AiDemo,
  automation: AutomationDemo,
  voice: VoiceDemo,
  video: VideoDemo,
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
          {skillDemoKeys.map((key) => {
            const skill = skills[key];
            const Demo = skillDemos[key];

            return (
              <article key={key} className="card-border tech-card">
                <Demo />
                <h3 className="text-lg leading-6 font-semibold">{skill.title}</h3>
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
