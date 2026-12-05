import gsap from 'gsap';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { useTranslation } from 'react-i18next';
import useSkillDemo from './useSkillDemo';

gsap.registerPlugin(MotionPathPlugin);

const agents = [
  { name: 'Claude', x: 43, path: 'M101 58 C101 85 43 74 43 105' },
  { name: 'Codex', x: 118, path: 'M118 58 C118 75 118 90 118 105' },
  { name: 'Gemini', x: 193, path: 'M135 58 C135 85 193 74 193 105' },
];

function animate(timeline, select) {
  const paths = select('.ai-path');
  const packets = select('.ai-packet');
  const tasks = select('.ai-task');
  const results = select('.ai-result');
  const activity = select('.ai-activity');
  const replies = select('.ai-reply');
  const waiting = select('.ai-waiting');
  const done = select('.ai-done');

  timeline
    .set([...packets, ...results, ...activity, ...replies, ...done], { autoAlpha: 0 }, 0)
    .set(waiting, { autoAlpha: 1 }, 0);

  paths.forEach((path, index) => {
    const start = 0.55 + index * 0.35;
    const returnStart = 2.65 + index * 0.34;
    const packet = packets[index];

    timeline
      .set(tasks[index], { autoAlpha: 1 }, start)
      .set(packet, { autoAlpha: 1 }, start)
      .to(packet, { motionPath: { path }, duration: 0.82 }, start)
      .set(packet, { autoAlpha: 0 }, start + 0.82)
      .fromTo(activity[index], { autoAlpha: 0.25 }, {
        autoAlpha: 1, duration: 0.32, repeat: 3, yoyo: true, immediateRender: false,
      }, start + 0.74)
      .set(tasks[index], { autoAlpha: 0 }, returnStart)
      .set(results[index], { autoAlpha: 1 }, returnStart)
      .set(packet, { autoAlpha: 1 }, returnStart)
      .to(packet, { motionPath: { path, start: 1, end: 0 }, duration: 0.83 }, returnStart)
      .to(activity[index], { autoAlpha: 0, duration: 0.22 }, returnStart)
      .to(replies[index], { autoAlpha: 1, duration: 0.22 }, returnStart)
      .set(packet, { autoAlpha: 0 }, returnStart + 0.83);
  });

  timeline
    .to(waiting, { autoAlpha: 0, duration: 0.22 }, 4.15)
    .to(done, { autoAlpha: 1, duration: 0.3 }, 4.32)
    .set(done, { autoAlpha: 1 }, 5.55);
}

export default function AiDemo() {
  const { t } = useTranslation();
  const ref = useSkillDemo(animate);
  const copy = t('skillDemos.ai', { returnObjects: true });

  return (
    <div ref={ref} className="skill-demo ai-demo" aria-hidden="true">
      <svg viewBox="0 0 236 146" preserveAspectRatio="xMidYMid meet">
        {agents.map(({ name, path }) => <path key={name} className="ai-path" d={path} />)}
        <rect className="ai-chief" x="73" y="13" width="90" height="45" rx="10" />
        <text className="ai-chief-label" x="118" y="31">{copy.chief}</text>
        <text className="ai-waiting" x="118" y="47">{copy.working}</text>
        <text className="ai-done" x="118" y="47">{copy.done}</text>
        {agents.map(({ name, x }) => (
          <g key={name} transform={`translate(${x} 105)`}>
            <rect className="ai-node" x="-32" width="64" height="28" rx="8" />
            <rect className="ai-activity" x="-32" width="64" height="28" rx="8" />
            <text x="-5" y="18">{name}</text>
            <path className="ai-reply" d="m18 14.5 2.4 2.4 4.6-5.3" />
          </g>
        ))}
        {agents.map(({ name }) => (
          <g className="ai-packet" key={name}>
            <rect x="-8" y="-6" width="16" height="12" rx="3" />
            <path className="ai-task" d="M-4-1h8M-4 2h5" />
            <path className="ai-result" d="m-4 0 2.5 2.5L4-3" />
          </g>
        ))}
      </svg>
    </div>
  );
}
