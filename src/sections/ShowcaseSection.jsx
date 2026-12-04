import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import { useTranslation } from 'react-i18next';

import { projects } from '../constants';

gsap.registerPlugin(ScrollTrigger);

const ProjectLink = ({ project, title }) => {
  const { width, height, x, y } = project.preview;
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
      className="project-link block rounded-xl"
    >
      <div className="image-wrapper" style={{ aspectRatio: `${width} / ${height}` }}>
        <img src={project.imgPath} alt="" loading="lazy" style={imageStyle} />
      </div>
      <h3>{title}</h3>
    </a>
  );
};

const ShowcaseSection = () => {
  const sectionRef = useRef(null);
  const { t } = useTranslation();
  const [featured, ...otherProjects] = projects;
  const stoa = t('work.projects.stoa', { returnObjects: true });

  useGSAP(() => {
    gsap.utils.toArray('.project', sectionRef.current).forEach((card, index) => {
      gsap.from(card, {
        y: 50,
        opacity: 0,
        duration: 1,
        delay: 0.3 * (index + 1),
        scrollTrigger: {
          trigger: card,
          start: 'top bottom-=80',
        },
      });
    });
  }, { scope: sectionRef });

  return (
    <section id="work" ref={sectionRef} className="app-showcase">
      <h2 className="font-semibold md:text-5xl text-3xl">{t('work.title')}</h2>
      <div className="showcaselayout">
        <article className="project first-project-wrapper">
          <ProjectLink project={featured} title={stoa.title} />
          <div className="text-content">
            <p className="font-semibold text-white">{stoa.role}</p>
            <p>{stoa.description}</p>
            <h4 className="text-lg font-semibold text-white">{t('work.contributionTitle')}</h4>
            <ul className="list-disc ms-5 space-y-3">
              {stoa.contributions.map((contribution) => (
                <li key={contribution}>{contribution}</li>
              ))}
            </ul>
          </div>
        </article>

        <div className="project-list-wrapper">
          {otherProjects.map((project) => {
            const copy = t(`work.projects.${project.key}`, { returnObjects: true });

            return (
              <article className="project min-w-0" key={project.key}>
                <ProjectLink project={project} title={copy.title} />
                <p className="text-content">{copy.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ShowcaseSection;
