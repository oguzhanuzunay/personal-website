import { useTranslation } from 'react-i18next';
import { socialImgs } from '../constants';

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="socials">
          {socialImgs.map(({ name, imgPath, url }) => (
            <a
              key={name}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="icon"
              aria-label={t(`footer.social.${name}`)}
            >
              <img src={imgPath} alt="" />
            </a>
          ))}
        </div>
        <div className="text-center md:text-end">
          <div>© {new Date().getFullYear()} Oğuzhan Uzunay. {t('footer.rights')}</div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
