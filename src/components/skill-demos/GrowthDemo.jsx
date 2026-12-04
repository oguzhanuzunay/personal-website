import { useTranslation } from 'react-i18next';
import useSkillDemo from './useSkillDemo';

const steps = ['visit', 'signup', 'onboarding', 'paid'];

function animate(timeline, select) {
  const drops = select('.growth-drop');
  const gap = select('.growth-gap');
  const patch = select('.growth-patch');
  const paid = select('.growth-paid .growth-fill');

  timeline
    .set([drops, patch].flat(), { autoAlpha: 0 }, 0)
    .set(gap, { autoAlpha: 1 }, 0)
    .set(patch, { x: -14 }, 0)
    .set(paid, { scaleX: 0.64 }, 0);

  [0.65, 1.48, 2.31].forEach((start) => {
    timeline
      .set(drops, { x: 0, y: 0, scale: 1, autoAlpha: 1 }, start)
      .to(drops, {
        x: (index) => (index - 1) * 10,
        y: (index) => 19 + index * 4,
        scale: 0.65,
        autoAlpha: 0,
        duration: 0.61,
        stagger: 0.07,
        ease: 'power1.in',
      }, start);
  });

  timeline
    .to(patch, { x: 0, autoAlpha: 1, duration: 0.52 }, 3.1)
    .to(gap, { autoAlpha: 0, duration: 0.2 }, 3.51)
    .to(paid, { scaleX: 1, duration: 0.62, ease: 'power2.out' }, 3.69)
    .set(paid, { scaleX: 1 }, 5.4);
}

export default function GrowthDemo() {
  const { t } = useTranslation();
  const ref = useSkillDemo(animate);
  const copy = t('skillDemos.growth', { returnObjects: true });

  return (
    <div ref={ref} className="skill-demo growth-demo" aria-hidden="true">
      <div className="growth-funnel">
        {steps.map((step) => (
          <div className={`growth-step growth-${step}`} key={step}>
            <span>{copy[step]}</span>
            <div className="growth-bar">
              <div className="growth-fill" />
              {step === 'onboarding' && (
                <div className="growth-leak">
                  <span className="growth-gap" />
                  <span className="growth-drop" /><span className="growth-drop" /><span className="growth-drop" />
                  <span className="growth-patch" />
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
