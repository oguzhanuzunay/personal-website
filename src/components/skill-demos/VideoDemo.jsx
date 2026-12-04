import { useTranslation } from 'react-i18next';
import useSkillDemo from './useSkillDemo';

const clips = ['idea', 'build', 'launch'];
const audioBars = [3, 5, 4, 8, 6, 3, 7, 9, 4, 6, 8, 3, 5, 7, 4, 9, 6, 5, 7, 3, 4, 6, 9, 6, 3, 8, 4, 6, 7, 5, 3, 8];

function animate(timeline, select) {
  const frames = select('.video-frame');
  const head = select('.video-playhead');
  const highlights = select('.video-clip-highlight');

  timeline
    .set(frames.slice(1), { autoAlpha: 0 }, 0)
    .set(frames[0], { autoAlpha: 1 }, 0)
    .set(highlights, { autoAlpha: 0 }, 0)
    .set(highlights[0], { autoAlpha: 1 }, 0)
    .set(head, { x: 0, xPercent: 0 }, 0)
    .to(head, { xPercent: 100, ease: 'none', duration: 4.74 }, 0.58);

  [2.16, 3.74].forEach((cut, index) => {
    timeline
      .set(frames[index], { autoAlpha: 0 }, cut)
      .set(frames[index + 1], { autoAlpha: 1 }, cut)
      .set(highlights[index], { autoAlpha: 0 }, cut)
      .set(highlights[index + 1], { autoAlpha: 1 }, cut);
  });

  timeline.set(head, { xPercent: 100 }, 5.66);
}

export default function VideoDemo() {
  const { t } = useTranslation();
  const ref = useSkillDemo(animate);
  const copy = t('skillDemos.video', { returnObjects: true });

  return (
    <div ref={ref} className="skill-demo video-demo" aria-hidden="true">
      <div className="video-preview">
        {clips.map((clip) => (
          <div className={`video-frame video-frame-${clip}`} key={clip}>
            <span className="video-frame-shape" />
            <strong>{copy[clip]}</strong>
          </div>
        ))}
      </div>
      <div className="video-edit">
        <div className="video-track-icons">
          <svg viewBox="0 0 16 16"><path d="M3 5h7v6H3zM10 7l3-2v6l-3-2" /></svg>
          <svg viewBox="0 0 16 16"><path d="M4 5h8M8 5v7" /></svg>
          <svg viewBox="0 0 16 16"><path d="M3 7v2m3-4v6m4-8v10m3-6v2" /></svg>
        </div>
        <div className="video-tracks">
          <div className="video-track">
            {clips.map((clip) => (
              <span className="video-clip" key={clip}><i className="video-clip-highlight" /></span>
            ))}
          </div>
          <div className="video-track video-title-track">
            {clips.map((clip) => <span className="video-title-clip" key={clip} />)}
          </div>
          <div className="video-track video-audio-track">
            {audioBars.map((height, index) => <i key={index} style={{ height }} />)}
          </div>
          <div className="video-playhead"><i /></div>
        </div>
      </div>
    </div>
  );
}
