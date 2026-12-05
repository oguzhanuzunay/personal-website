import gsap from 'gsap';
import { useRef } from 'react';
import { useTranslation } from 'react-i18next';

import SectionHeader from '../components/ui/SectionHeader';
import SpotlightCard from '../components/ui/SpotlightCard';
import useScrollReveal from '../components/ui/useScrollReveal';
import { expCards } from '../constants';

const Experience = () => {
  const { t } = useTranslation();
  const sectionRef = useRef(null);
  const { overline, title, subtitle, location, now, positions } = t('experience', { returnObjects: true });

  useScrollReveal(sectionRef, (section) => {
    const timeline = section.querySelector('.experience-timeline');
    const markers = timeline.querySelectorAll('.experience-marker');
    gsap.fromTo(timeline, { '--rail-fill': '0%' }, {
      '--rail-fill': '100%',
      ease: 'none',
      scrollTrigger: {
        trigger: markers[0],
        endTrigger: markers[markers.length - 1],
        start: 'center center',
        end: 'center center',
        scrub: true,
      },
    });

    markers.forEach((marker) => {
      gsap.fromTo(marker, { '--marker-fill': 0 }, {
        '--marker-fill': 1,
        duration: 0.25,
        ease: 'power2.out',
        scrollTrigger: { trigger: marker, start: 'center center', toggleActions: 'play none none reverse' },
      });
    });
  });

  return (
    <section id="experience" ref={sectionRef} className="section-padding" aria-labelledby="experience-title">
      <div className="portfolio-inner">
        <SectionHeader id="experience-title" overline={overline} title={title} subtitle={subtitle} />
        <ol className="experience-timeline" style={{ '--entry-count': expCards.length }} role="list">
          {expCards.map(({ key, logoPath, accent, startYear, current }) => {
            const { company, title: role, date, responsibilities, chips } = positions[key];

            return (
              <li key={key} className="experience-entry" style={{ '--role-accent': accent }}>
                <div className="experience-marker" aria-hidden="true">
                  <span className="experience-year">{startYear}</span>
                  <span className="experience-dot" />
                </div>
                <SpotlightCard className="experience-card" accent={accent} reveal>
                  <header className="experience-card-header">
                    <div className={`experience-logo${current ? ' experience-logo-current' : ''}`}>
                      <img src={logoPath} alt="" width="56" height="56" />
                    </div>
                    <div className="experience-heading">
                      <div className="experience-company">
                        <p>{company}</p>
                        {current && <span className="experience-now">{now}</span>}
                      </div>
                      <h3>{role}</h3>
                    </div>
                    <p className="experience-meta">{location} · {date}</p>
                  </header>
                  <ul className="experience-bullets" role="list">
                    {responsibilities.map((responsibility) => <li key={responsibility}>{responsibility}</li>)}
                  </ul>
                  <ul className="card-chips experience-chips" role="list">
                    {chips.map((chip) => <li key={chip}>{chip}</li>)}
                  </ul>
                </SpotlightCard>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};

export default Experience;
