import { Fragment } from 'react';
import { useTranslation } from 'react-i18next';
import useSkillDemo from './useSkillDemo';

const barHeights = [12, 24, 34, 19, 44, 30, 50, 33, 22, 46, 28, 38, 49, 32, 24, 39, 28, 16, 27, 12];

function animate(timeline, select) {
  const bars = select('.voice-bar');
  const captions = select('.voice-caption');
  const letters = captions.map((caption) => [...caption.querySelectorAll('.voice-letter')]);

  timeline
    .set(captions[0], { autoAlpha: 1 }, 0)
    .set(captions[1], { autoAlpha: 0 }, 0)
    .set(letters.flat(), { visibility: 'hidden' }, 0)
    .set(bars, { scaleY: 0.28 }, 0)
    .to(letters[0], { visibility: 'visible', duration: 0.001, stagger: 0.047 }, 0.42)
    .to(captions[0], { autoAlpha: 0, duration: 0.18 }, 2.86)
    .set(captions[1], { autoAlpha: 1 }, 3.06)
    .to(letters[1], { visibility: 'visible', duration: 0.001, stagger: 0.047 }, 3.1);

  for (let beat = 0; beat < 15; beat += 1) {
    timeline.to(bars, {
      scaleY: (index) => 0.24 + ((index * 7 + beat * 11 + index * beat * 3) % 17) / 21,
      duration: 0.33,
      ease: 'sine.inOut',
    }, 0.2 + beat * 0.33);
  }

  timeline.to(bars, { scaleY: 1, duration: 0.45, ease: 'sine.out' }, 5.15);
}

export default function VoiceDemo() {
  const { t, i18n } = useTranslation();
  const primary = i18n.resolvedLanguage === 'tr' ? 'tr' : 'en';
  const secondary = primary === 'tr' ? 'en' : 'tr';
  const ref = useSkillDemo(animate, primary);

  return (
    <div ref={ref} className="skill-demo voice-demo" aria-hidden="true">
      <span className="voice-live"><i />{t('skillDemos.voice.live')}</span>
      <div className="voice-wave">
        {barHeights.map((height, index) => <span className="voice-bar" key={index} style={{ height }} />)}
      </div>
      <div className="voice-transcript">
        {[secondary, primary].map((language) => (
          <span className="voice-caption" key={language} lang={language}>
            {t('skillDemos.voice.caption', { lng: language }).split(' ').map((word, wordIndex) => (
              <Fragment key={wordIndex}>
                {wordIndex > 0 && ' '}
                <span className="voice-word">
                  {[...word].map((letter, index) => <span className="voice-letter" key={index}>{letter}</span>)}
                </span>
              </Fragment>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}
