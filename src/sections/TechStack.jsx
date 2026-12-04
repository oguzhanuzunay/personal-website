import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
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
import { skillCards, toolboxIcons } from '../constants';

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

const pipelineStages = ['product', 'design', 'frontend', 'growth', 'automation', 'video'];
const skillAccents = Object.fromEntries(skillCards.map(({ key, accent }) => [key, accent]));
const canHover = '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)';

function moveSpotlight({ currentTarget, clientX, clientY, pointerType }) {
  if (pointerType !== 'mouse' || !window.matchMedia(canHover).matches) return;

  const { left, top } = currentTarget.getBoundingClientRect();
  currentTarget.style.setProperty('--x', `${clientX - left}px`);
  currentTarget.style.setProperty('--y', `${clientY - top}px`);
}

function replayOnHover(event) {
  if (event.pointerType !== 'mouse' || !window.matchMedia(canHover).matches) return;

  moveSpotlight(event);
  event.currentTarget.dispatchEvent(new Event('skill-demo:replay'));
}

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
    <article
      className={`tech-card${card.wide ? ' tech-card-wide' : ''}`}
      style={{ '--skill-accent': card.accent }}
      onPointerEnter={replayOnHover}
      onPointerMove={moveSpotlight}
    >
      <p className="tech-card-index">{String(number).padStart(2, '0')} / {card.key.toUpperCase()}</p>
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
        <ul className="tech-chips">
          {skill.chips.map((chip) => <li key={chip}>{chip}</li>)}
        </ul>
      </div>
    </article>
  );
};

const Toolbox = ({ title, chips }) => (
  <div className="skills-toolbox">
    <h3 className="skills-overline">{title}</h3>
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

  useGSAP(() => {
    const motion = gsap.matchMedia();
    motion.add('(prefers-reduced-motion: no-preference)', (context) => {
      const cards = gsap.utils.toArray('.tech-card', sectionRef.current);
      const rail = sectionRef.current.querySelector('.skills-rail');

      gsap.to(rail, {
        '--rail-progress': 1,
        duration: 1.45,
        ease: 'power1.inOut',
        scrollTrigger: { trigger: rail, start: 'top 88%', once: true },
      });

      gsap.set(cards, { opacity: 0, '--card-reveal': '14px' });
      ScrollTrigger.batch(cards, {
        start: 'top 94%',
        once: true,
        interval: 0.08,
        onEnter: (batch) => context.add(() => {
          gsap.to(batch, { opacity: 1, '--card-reveal': '0px', duration: 0.45, stagger: 0.07, ease: 'power2.out' });
        }),
      });
    });

    return () => motion.revert();
  }, { scope: sectionRef });

  return (
    <section id="skills" ref={sectionRef} className="section-padding" aria-labelledby="skills-title">
      <div className="skills-inner">
        <header className="skills-header">
          <p className="skills-overline">{overline}</p>
          <h2 id="skills-title">{title}</h2>
          <p className="skills-intro">{subtitle}</p>
        </header>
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
