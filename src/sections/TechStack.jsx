import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { useTranslation } from 'react-i18next';

import TitleHeader from '../components/TitleHeader';
import TechIconCardExperience from '../components/models/tech_logos/TechIconCardExperience';
import { techStackIcons } from '../constants';

gsap.registerPlugin(ScrollTrigger);

const TechStack = () => {
  const { t } = useTranslation();
  const sectionRef = useRef(null);

  useGSAP(() => {
    gsap.utils.toArray('.tech-card', sectionRef.current).forEach((card) => {
      gsap.from(card, {
        y: 50,
        opacity: 0,
        duration: 1,
        ease: 'power2.inOut',
        scrollTrigger: { trigger: card, start: 'top 90%' },
      });
    });
  }, { scope: sectionRef });

  return (
    <section id="skills" ref={sectionRef} className="flex-center section-padding">
      <div className="w-full md:px-10 px-5">
        <TitleHeader title={t('techStack.title')} />
        <div className="tech-grid">
          {techStackIcons.map((model) => (
            <article
              key={model.key}
              className="card-border tech-card relative overflow-hidden group xl:rounded-full rounded-lg"
            >
              <div className="tech-card-animated-bg" />
              <div className="tech-card-content">
                <div className="tech-icon-wrapper" aria-hidden="true">
                  <TechIconCardExperience model={model} />
                </div>
                <div className="px-4 w-full text-center">
                  <h3 className="text-lg font-semibold text-white-50">
                    {t(`techStack.skills.${model.key}.title`)}
                  </h3>
                  <p className="mt-2 text-sm text-white-50">
                    {t(`techStack.skills.${model.key}.description`)}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
