const Button = ({ text, className, href }) => (
  <a
    href={href}
    className={`${className ?? ''} cta-wrapper`}
  >
    <div className="cta-button group">
      <span className="bg-circle" />
      <span className="text">{text}</span>
      <span className="arrow-wrapper">
        <img src="/images/arrow-down.svg" alt="" />
      </span>
    </div>
  </a>
);

export default Button;
