import { useTranslation } from 'react-i18next';
import { socialImgs } from '../constants';

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="portfolio-footer">
      <div className="portfolio-inner footer-layout">
        <div className="footer-identity">
          <p>Oğuzhan Uzunay</p>
          <p>{t('hero.title.first')} · {t('hero.title.second')}</p>
        </div>
        <ul className="footer-socials" role="list">
          {socialImgs.map(({ name, imgPath, url }) => (
            <li key={name}>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t(`footer.social.${name}`)}
              >
                <img src={imgPath} alt="" width="20" height="20" />
              </a>
            </li>
          ))}
        </ul>
        <p className="footer-rights">© {new Date().getFullYear()} Oğuzhan Uzunay. {t('footer.rights')}</p>
      </div>
    </footer>
  );
};

export default Footer;
