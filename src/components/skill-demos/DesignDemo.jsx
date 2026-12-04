import { useTranslation } from 'react-i18next';
import useSkillDemo from './useSkillDemo';

function animate(timeline, select) {
  const guides = select('.design-guides');
  const wireframe = select('.design-wireframe');
  const polished = select('.design-polished');
  const card = select('.design-mockup');

  timeline
    .set(guides, { autoAlpha: 0 }, 0)
    .set(wireframe, { autoAlpha: 1 }, 0)
    .set(polished, { autoAlpha: 0 }, 0)
    .set(card, { borderRadius: 3, boxShadow: '0 0 0 #0000', backgroundColor: '#17171b' }, 0)
    .to(guides, { autoAlpha: 1, duration: 0.34 }, 1.05)
    .to(card, { borderRadius: 12, boxShadow: '0 8px 20px #0009', backgroundColor: '#1e1e26', duration: 0.65 }, 2.48)
    .to(wireframe, { autoAlpha: 0, duration: 0.38 }, 2.48)
    .to(polished, { autoAlpha: 1, duration: 0.54 }, 2.65)
    .to(guides, { autoAlpha: 0, duration: 0.35 }, 3.15)
    .set(card, { borderRadius: 12 }, 5.45);
}

export default function DesignDemo() {
  const { t } = useTranslation();
  const ref = useSkillDemo(animate);
  const copy = t('skillDemos.design', { returnObjects: true });

  return (
    <div ref={ref} className="skill-demo design-demo" aria-hidden="true">
      <div className="design-mockup">
        <div className="design-wireframe">
          <span /><span /><span /><span /><span />
        </div>
        <div className="design-polished">
          <div className="design-art">
            <svg viewBox="0 0 144 46" preserveAspectRatio="xMidYMid slice">
              <circle cx="100" cy="16" r="9" />
              <path d="M0 46 42 14l21 18 22-12 32 26H0Z" />
              <path d="m57 46 44-21 43 21Z" />
            </svg>
          </div>
          <span className="design-title">{copy.title}</span>
          <span className="design-subtitle">{copy.subtitle}</span>
          <span className="design-button">{copy.button}</span>
        </div>
        <div className="design-guides">
          <span className="design-guide design-guide-left" />
          <span className="design-guide design-guide-right" />
          <span className="design-guide design-guide-horizontal" />
          <span className="design-spacing"><i />{copy.spacing}</span>
        </div>
      </div>
    </div>
  );
}
