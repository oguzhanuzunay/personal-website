const GlowCard = ({ children }) => {
  const handleMouseMove = (event) => {
    const card = event.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    const angle = (Math.atan2(y, x) * 180) / Math.PI;
    card.style.setProperty('--start', ((angle + 360) % 360) + 60);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      className="card card-border timeline-card flex min-h-32 items-center justify-center rounded-xl px-8 py-6 md:min-h-44 md:p-10"
    >
      <div className="glow" />
      {children}
    </div>
  );
};

export default GlowCard;
