import { useTranslation } from 'react-i18next';
import { skillModels, socialImgs } from '../constants';

const modelCredits = Object.values(skillModels).map(({ credit }) => credit).filter(Boolean);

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
          <details className="mt-2 text-sm text-blue-50">
            <summary className="cursor-pointer hover:text-white-50">{t('footer.modelCredits')}</summary>
            <ul className="mt-2 space-y-1">
              {modelCredits.map(({ title, creator, url }) => (
                <li key={url}>
                  <a href={url} className="underline underline-offset-2 hover:text-white-50">{title}</a>
                  {' - '}{creator}
                </li>
              ))}
            </ul>
            <a href="https://creativecommons.org/licenses/by/3.0/" className="mt-2 inline-block underline underline-offset-2 hover:text-white-50">
              CC-BY 3.0
            </a>
          </details>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
