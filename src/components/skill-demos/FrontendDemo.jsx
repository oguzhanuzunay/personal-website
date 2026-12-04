import { useTranslation } from 'react-i18next';
import useSkillDemo from './useSkillDemo';

function animate(timeline, select) {
  const lines = select('.frontend-code-line');
  const button = select('.frontend-button');
  const cursor = select('.frontend-cursor');
  const ripple = select('.frontend-ripple');

  timeline
    .set(lines, { clipPath: 'inset(0 100% 0 0)' }, 0)
    .set(button, { autoAlpha: 0, scale: 0.88 }, 0)
    .set(cursor, { autoAlpha: 0, x: 30, y: 20 }, 0)
    .set(ripple, { autoAlpha: 0, scale: 0.3 }, 0);

  let typingStart = 0.25;
  lines.forEach((line) => {
    const length = line.textContent.length;
    const duration = length * 0.051;
    timeline.to(line, { clipPath: 'inset(0 0% 0 0)', duration, ease: `steps(${length}, true)` }, typingStart);
    typingStart += duration + 0.075;
  });

  timeline
    .to(button, { autoAlpha: 1, scale: 1, duration: 0.38, ease: 'back.out(1.5)' }, typingStart)
    .to(cursor, { autoAlpha: 1, x: 0, y: 0, duration: 0.72 }, typingStart + 0.38)
    .to(button, { scale: 0.93, duration: 0.12, yoyo: true, repeat: 1 }, '>')
    .set(ripple, { autoAlpha: 0.85 }, '<')
    .to(ripple, { autoAlpha: 0, scale: 2.3, duration: 0.55, ease: 'power2.out' }, '<')
    .set(cursor, { x: 0 }, 5.6);
}

export default function FrontendDemo() {
  const { t } = useTranslation();
  const label = t('skillDemos.frontend.button');
  const ref = useSkillDemo(animate, label);

  return (
    <div ref={ref} className="skill-demo frontend-demo" aria-hidden="true">
      <div className="frontend-editor">
        <div className="frontend-editor-dots"><i /><i /><i /></div>
        <code>
          <span className="frontend-code-line">&lt;<b>Button</b></span>
          <span className="frontend-code-line">{'  variant='}</span>
          <span className="frontend-code-line"><em>{'  "primary"'}</em>&gt;</span>
          <span className="frontend-code-line">{label}</span>
          <span className="frontend-code-line">&lt;/<b>Button</b>&gt;</span>
        </code>
      </div>
      <div className="frontend-preview">
        <div className="frontend-control">
          <span className="frontend-button">{label}</span>
          <span className="frontend-ripple" />
          <svg className="frontend-cursor" viewBox="0 0 18 20">
            <path d="M2 2 15 12l-6 .7-2.8 5.1L2 2Z" strokeWidth="1.5" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
    </div>
  );
}
