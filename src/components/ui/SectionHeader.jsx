const SectionHeader = ({ id, overline, title, subtitle }) => (
  <header className="section-header">
    <p className="section-overline">{overline}</p>
    <h2 id={id}>{title}</h2>
    {subtitle && <p className="section-intro">{subtitle}</p>}
  </header>
);

export default SectionHeader;
