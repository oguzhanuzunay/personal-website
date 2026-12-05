import { useRef } from 'react';
import { useTranslation } from 'react-i18next';

import SectionHeader from '../components/ui/SectionHeader';
import SpotlightCard from '../components/ui/SpotlightCard';
import useScrollReveal from '../components/ui/useScrollReveal';
import { projects } from '../constants';

const ProjectLink = ({ project, title, role }) => {
  const { width, height, x, y } = project.preview;
  const titleId = `project-${project.key}-title`;
  const imageStyle = {
    width: `${(1600 / width) * 100}%`,
    left: `${(-x / width) * 100}%`,
    top: `${(-y / height) * 100}%`,
  };

  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener"
      aria-labelledby={titleId}
      className="project-link"
    >
      <div className="project-browser" aria-hidden="true">
        <div className="project-browser-bar">
          <span className="project-browser-dots"><i /><i /><i /></span>
          <span className="project-browser-domain">{new URL(project.url).hostname}</span>
        </div>
        <div className="project-preview" style={{ aspectRatio: `${width} / ${height}` }}>
          <img src={project.imgPath} alt="" loading="lazy" style={imageStyle} />
        </div>
      </div>
      <div className="project-link-copy">
        {role && <p className="section-overline card-index">{role}</p>}
        <h3 id={titleId}>
          {title}
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
            <path d="M4 12 12 4m-6 0h6v6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </h3>
      </div>
    </a>
  );
};

const ProjectIntro = ({ project, copy }) => (
  <div className="project-intro">
    <ProjectLink project={project} title={copy.title} role={copy.role} />
    <p className="project-description">{copy.description}</p>
    <ul className="card-chips">
      {copy.chips.map((chip) => <li key={chip}>{chip}</li>)}
    </ul>
  </div>
);

const ShowcaseSection = () => {
  const sectionRef = useRef(null);
  const { t } = useTranslation();
  const [featured, ...otherProjects] = projects;
  const stoa = t('work.projects.stoa', { returnObjects: true });

  useScrollReveal(sectionRef);

  return (
    <section id="work" ref={sectionRef} className="section-padding" aria-labelledby="work-title">
      <div className="portfolio-inner">
        <SectionHeader id="work-title" overline={t('work.overline')} title={t('work.title')} subtitle={t('work.subtitle')} />
        <div className="work-grid">
          <SpotlightCard className="project-card project-feature" accent={featured.accent} reveal>
            <ProjectIntro project={featured} copy={stoa} />
            <div className="project-contributions">
              <h4>{t('work.contributionTitle')}</h4>
              <ol role="list">
                {stoa.contributions.map((contribution, index) => (
                  <li key={contribution}>
                    <span className="section-overline card-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                    <p>{contribution}</p>
                  </li>
                ))}
              </ol>
            </div>
          </SpotlightCard>

          {otherProjects.map((project) => (
            <SpotlightCard key={project.key} className="project-card" accent={project.accent} reveal>
              <ProjectIntro project={project} copy={t(`work.projects.${project.key}`, { returnObjects: true })} />
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ShowcaseSection;
