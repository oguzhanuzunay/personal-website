import gsap from 'gsap';
import { useRef } from 'react';
import { useTranslation } from 'react-i18next';

import AiDemo from '../components/skill-demos/AiDemo';
import AutomationDemo from '../components/skill-demos/AutomationDemo';
import DesignDemo from '../components/skill-demos/DesignDemo';
import FrontendDemo from '../components/skill-demos/FrontendDemo';
import GrowthDemo from '../components/skill-demos/GrowthDemo';
import ProductDemo from '../components/skill-demos/ProductDemo';
import VideoDemo from '../components/skill-demos/VideoDemo';
import VoiceDemo from '../components/skill-demos/VoiceDemo';
import SectionHeader from '../components/ui/SectionHeader';
import SpotlightCard from '../components/ui/SpotlightCard';
import useScrollReveal from '../components/ui/useScrollReveal';
import { skillCards, toolboxIcons } from '../constants';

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

const pipelineStages = ['product', 'design', 'frontend', 'growth', 'automation', 'video'];
const skillAccents = Object.fromEntries(skillCards.map(({ key, accent }) => [key, accent]));

const Pipeline = ({ labels }) => (
  <div className="skills-rail">
    <div className="skills-rail-line" aria-hidden="true"><span /></div>
    <div className="skills-rail-line skills-rail-line-second" aria-hidden="true"><span /></div>
    <ol className="skills-stages">
      {labels.map((label, index) => (
        <li key={label} style={{ '--stage-color': skillAccents[pipelineStages[index]] }}>
          {label}
        </li>
      ))}
    </ol>
  </div>
);

const SkillCard = ({ card, number, skill, whereLabel }) => {
  const Demo = skillDemos[card.key];

  return (
    <SpotlightCard
      className={`tech-card${card.wide ? ' tech-card-wide' : ''}`}
      accent={card.accent}
      reveal
      onSpotlightEnter={(cardElement) => cardElement.dispatchEvent(new Event('skill-demo:replay'))}
    >
      <p className="section-overline card-index tech-card-index">{String(number).padStart(2, '0')} / {card.key.toUpperCase()}</p>
      <div className="tech-demo-stage">
        <Demo />
      </div>
      <div className="tech-card-copy">
        <h3>{skill.title}</h3>
        <p className="tech-description">{skill.description}</p>
        <p className="tech-where">
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden="true">
            <path d="M13 6.5c0 3.25-5 7-5 7s-5-3.75-5-7a5 5 0 1 1 10 0Z" />
            <circle cx="8" cy="6.5" r="1.5" />
          </svg>
          <span><strong>{whereLabel}</strong> {skill.where}</span>
        </p>
        <ul className="card-chips">
          {skill.chips.map((chip) => <li key={chip}>{chip}</li>)}
        </ul>
      </div>
    </SpotlightCard>
  );
};

const Toolbox = ({ title, chips }) => (
  <div className="skills-toolbox">
    <h3 className="section-overline">{title}</h3>
    <div className="skills-marquee">
      {[false, true].map((duplicate) => (
        <ul
          key={String(duplicate)}
          className={`skills-tool-list${duplicate ? ' skills-tool-list-copy' : ''}`}
          aria-hidden={duplicate || undefined}
          role="list"
        >
          {chips.map((name) => (
            <li key={name}>
              {toolboxIcons[name] ? (
                <img src={`/images/tools/${toolboxIcons[name]}.svg`} width="20" height="20" alt="" />
              ) : (
                <span className="skills-tool-dot" aria-hidden="true" />
              )}
              {name}
            </li>
          ))}
        </ul>
      ))}
    </div>
  </div>
);

const TechStack = () => {
  const { t } = useTranslation();
  const sectionRef = useRef(null);
  const { overline, title, subtitle, pipeline, whereLabel, skills, toolbox } = t('techStack', { returnObjects: true });

  useScrollReveal(sectionRef, (section) => {
    const rail = section.querySelector('.skills-rail');
    gsap.to(rail, {
      '--rail-progress': 1,
      duration: 1.45,
      ease: 'power1.inOut',
      scrollTrigger: { trigger: rail, start: 'top 88%', once: true },
    });
  });

  return (
    <section id="skills" ref={sectionRef} className="section-padding" aria-labelledby="skills-title">
      <div className="portfolio-inner">
        <SectionHeader id="skills-title" overline={overline} title={title} subtitle={subtitle} />
        <Pipeline labels={pipeline} />
        <div className="tech-grid">
          {skillCards.map((card, index) => (
            <SkillCard key={card.key} card={card} number={index + 1} skill={skills[card.key]} whereLabel={whereLabel} />
          ))}
        </div>
        <Toolbox {...toolbox} />
      </div>
    </section>
  );
};

export default TechStack;
