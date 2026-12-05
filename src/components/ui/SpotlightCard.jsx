const hoverQuery = '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)';

function moveSpotlight({ currentTarget, clientX, clientY, pointerType }) {
  if (pointerType !== 'mouse' || !window.matchMedia(hoverQuery).matches) return false;

  const { left, top } = currentTarget.getBoundingClientRect();
  currentTarget.style.setProperty('--x', `${clientX - left}px`);
  currentTarget.style.setProperty('--y', `${clientY - top}px`);
  currentTarget.setAttribute('data-spotlight-active', '');
  return true;
}

const SpotlightCard = ({ as = 'article', className = '', accent, reveal, onSpotlightEnter, children }) => {
  const Element = as;

  return (
    <Element
      className={`spotlight-card ${className}`}
      style={accent ? { '--accent': accent } : undefined}
      data-reveal={reveal ? '' : undefined}
      onPointerEnter={(event) => {
        if (moveSpotlight(event)) onSpotlightEnter?.(event.currentTarget);
      }}
      onPointerMove={moveSpotlight}
      onPointerLeave={({ currentTarget }) => currentTarget.removeAttribute('data-spotlight-active')}
    >
      {children}
    </Element>
  );
};

export default SpotlightCard;
