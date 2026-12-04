import { useTranslation } from 'react-i18next';
import DemoCheck from './DemoCheck';
import useSkillDemo from './useSkillDemo';

const nodes = [
  { key: 'trigger', icon: 'm10.5 2-6 7h4l-1 5 6-7h-4l1-5Z' },
  { key: 'crm', icon: 'M3 5v6c0 1.1 2.2 2 5 2s5-.9 5-2V5m-10 3c0 1.1 2.2 2 5 2s5-.9 5-2M13 5c0 1.1-2.2 2-5 2s-5-.9-5-2 2.2-2 5-2 5 .9 5 2Z' },
  { key: 'report', icon: 'M5 2.5h4l3 3v8H4v-11h1m4 0v3h3m-6 3h4m-4 2.5h4' },
  { key: 'telegram', icon: 'm2.5 7.5 11-4-2 9-3.5-2.8-2 1.8V8.9L11 5.6 6 8.9l-3.5-1.4Z' },
];

function animate(timeline, select) {
  const highlights = select('.automation-highlight');
  const pulses = select('.automation-pulse');
  const toast = select('.automation-toast');

  timeline
    .set(highlights, { autoAlpha: 0 }, 0)
    .set(pulses, { autoAlpha: 0, xPercent: 0 }, 0)
    .set(toast, { autoAlpha: 0, y: 7 }, 0);

  highlights.forEach((highlight, index) => {
    const start = 0.55 + index * 0.87;
    timeline.to(highlight, { autoAlpha: 1, duration: 0.25 }, start);
  });

  pulses.forEach((pulse, index) => {
    const start = 0.8 + index * 0.87;
    timeline
      .set(pulse, { autoAlpha: 1 }, start)
      .to(pulse, { xPercent: 100, duration: 0.63, ease: 'power1.inOut' }, start)
      .set(pulse, { autoAlpha: 0 }, start + 0.63);
  });

  timeline
    .to(toast, { autoAlpha: 1, y: 0, duration: 0.38, ease: 'power2.out' }, 3.55)
    .set(toast, { y: 0 }, 5.48);
}

export default function AutomationDemo() {
  const { t } = useTranslation();
  const ref = useSkillDemo(animate);
  const copy = t('skillDemos.automation', { returnObjects: true });

  return (
    <div ref={ref} className="skill-demo automation-demo" aria-hidden="true">
      <div className="automation-flow">
        {nodes.map(({ key, icon }, index) => (
          <div className="automation-node" key={key}>
            <div className="automation-icon">
              <span className="automation-highlight" />
              <svg viewBox="0 0 16 16"><path d={icon} /></svg>
            </div>
            <span>{key === 'telegram' ? 'Telegram' : copy[key]}</span>
            {index < nodes.length - 1 && <div className="automation-connector"><span className="automation-pulse" /></div>}
          </div>
        ))}
      </div>
      <div className="automation-toast"><DemoCheck />{copy.sent}</div>
    </div>
  );
}
