import { useTranslation } from 'react-i18next';
import DemoCheck from './DemoCheck';
import useSkillDemo from './useSkillDemo';

const tickets = ['onboarding', 'pricing', 'settings', 'bugs'];
const startingSlots = { onboarding: 2, pricing: 0, settings: 3, bugs: 1 };
const slotHeight = 25;

function animate(timeline, select) {
  const items = select('.product-ticket');
  const [first, ...backlog] = items;
  const check = select('.product-ticket-check');
  const shipping = select('.product-shipping');

  timeline
    .set(items, { y: (index) => (startingSlots[tickets[index]] - Math.max(0, index - 1)) * slotHeight }, 0)
    .set(first, { xPercent: -100 }, 0)
    .set(check, { autoAlpha: 0, scale: 0.55 }, 0)
    .set(shipping, { opacity: 0.7 }, 0)
    .to(first, { y: 0, duration: 0.62 }, 0.85)
    .to(backlog, { y: slotHeight, duration: 0.64, stagger: 0.1 }, 0.92)
    .to(first, { xPercent: 0, duration: 0.82 }, 2.65)
    .to(backlog, { y: 0, duration: 0.62, stagger: 0.1 }, 2.9)
    .to(check, { autoAlpha: 1, scale: 1, duration: 0.28, ease: 'back.out(1.5)' }, 3.47)
    .to(shipping, { opacity: 1, duration: 0.35 }, 3.48)
    .set(check, { scale: 1 }, 5.4);
}

export default function ProductDemo() {
  const { t } = useTranslation();
  const ref = useSkillDemo(animate);
  const copy = t('skillDemos.product', { returnObjects: true });

  return (
    <div ref={ref} className="skill-demo product-demo" aria-hidden="true">
      <div className="product-board">
        <div className="product-lane"><span>{copy.backlog}</span></div>
        <div className="product-lane product-shipping"><span>{copy.shipping}</span></div>
        {tickets.map((key, index) => (
          <div key={key} className="product-ticket" style={{ '--slot': Math.max(0, index - 1) }}>
            <div className="product-ticket-face">
              {index !== 0 && <span className="product-ticket-dot" />}
              <span>{copy[key]}</span>
              {index === 0 && <DemoCheck className="product-ticket-check" />}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
