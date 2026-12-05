import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';

import SectionHeader from '../components/ui/SectionHeader';
import SpotlightCard from '../components/ui/SpotlightCard';
import useScrollReveal from '../components/ui/useScrollReveal';
import { abilities } from '../constants';

const illustrations = {
  outcomes: (
    <>
      <path className="principle-guide" d="M64 36h92M110 3v66" strokeDasharray="2 4" />
      <circle className="principle-guide" cx="110" cy="36" r="25" />
      <circle className="principle-guide" cx="110" cy="36" r="15" />
      <path className="principle-lock" d="M81 21V8h13m32 0h13v13m0 30v13h-13m-32 0H81V51" />
      <circle className="principle-target" cx="110" cy="36" r="4" />
    </>
  ),
  releases: (
    <>
      <path className="principle-guide" d="M31 50h158M185 46l4 4-4 4" />
      {[60, 110, 160].map((x, index) => (
        <g key={x} className="principle-release" style={{ '--release-delay': `${index * 180}ms` }}>
          <path d={`M${x} 42v8`} />
          <circle cx={x} cy="50" r="2" />
          <rect x={x - 12} y="20" width="24" height="22" rx="5" />
          <path d={`m${x - 4} 31 3 3 5-6`} />
        </g>
      ))}
    </>
  ),
  interface: (
    <>
      <path className="principle-guide" d="M75 7v58M56 21h108M145 7v58M56 51h108" strokeDasharray="2 4" />
      <rect className="principle-guide" x="75" y="21" width="70" height="30" rx="5" strokeDasharray="3 3" />
      <g className="principle-align">
        <rect x="75" y="21" width="70" height="30" rx="5" />
        <path d="M85 32h28m-28 8h17" />
        <path className="principle-cursor" d="m129 37 20 11-9 2-3 8Z" strokeLinejoin="round" />
      </g>
    </>
  ),
};

const FeatureCards = () => {
  const { t } = useTranslation();
  const sectionRef = useRef(null);

  useScrollReveal(sectionRef);

  useEffect(() => {
    const stages = sectionRef.current.querySelectorAll('.principle-stage');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        target.classList.toggle('is-in-view', isIntersecting);
      });
    });

    stages.forEach((stage) => observer.observe(stage));
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="section-padding" aria-labelledby="principles-title">
      <div className="portfolio-inner">
        <SectionHeader id="principles-title" overline={t('abilities.overline')} title={t('abilities.title')} />
        <div className="principles-grid">
          {abilities.map(({ key, accent }, index) => (
            <SpotlightCard className="principle-card" key={key} accent={accent} reveal>
              <p className="section-overline card-index">{String(index + 1).padStart(2, '0')} / {t(`abilities.${key}.overline`)}</p>
              <div className="principle-stage" aria-hidden="true">
                <svg viewBox="0 0 220 72" fill="none" stroke="currentColor" strokeWidth="1.4">
                  {illustrations[key]}
                </svg>
              </div>
              <div>
                <h3>{t(`abilities.${key}.title`)}</h3>
                <p className="principle-description">{t(`abilities.${key}.description`)}</p>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureCards;
