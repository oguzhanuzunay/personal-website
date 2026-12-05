import emailjs from '@emailjs/browser';
import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

import ContactExperience from '../components/models/contact/ContactExperience';
import SectionHeader from '../components/ui/SectionHeader';
import SpotlightCard from '../components/ui/SpotlightCard';
import useScrollReveal from '../components/ui/useScrollReveal';
import { contactEmail, socialImgs } from '../constants';

const contactProfiles = socialImgs.filter(({ name }) => name === 'linkedin' || name === 'github');
const [emailName, emailDomain] = contactEmail.split('@');

const ContactLinks = () => {
  const { t } = useTranslation();
  const [copyStatus, setCopyStatus] = useState('');

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactEmail);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('copyFailed');
    }
  };

  return (
    <div className="contact-links">
      <SpotlightCard as="div" className="contact-pill contact-email" reveal>
        <a href={`mailto:${contactEmail}`}>
          <img src="/images/mail.svg" alt="" width="18" height="18" />
          <span>
            <span className="contact-email-label">{t('contact.direct.email')}</span>
            {emailName}@<wbr />{emailDomain}
          </span>
        </a>
        <button
          type="button"
          className="contact-copy"
          aria-label={t('contact.direct.copyEmail')}
          onClick={copyEmail}
          onBlur={() => setCopyStatus('')}
        >
          <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.25" aria-hidden="true">
            <rect x="5.5" y="5.5" width="8.5" height="8.5" rx="1.5" />
            <path d="M10.5 3.5A1.5 1.5 0 0 0 9 2H3.5A1.5 1.5 0 0 0 2 3.5V9a1.5 1.5 0 0 0 1.5 1.5" strokeLinecap="round" />
          </svg>
        </button>
        <span className="contact-copy-status" role="status">
          {copyStatus && t(`contact.direct.${copyStatus}`)}
        </span>
      </SpotlightCard>
      {contactProfiles.map(({ name, url, imgPath }) => (
        <SpotlightCard key={name} as="div" className="contact-pill" reveal>
          <a href={url} target="_blank" rel="noopener noreferrer">
            <img src={imgPath} alt="" width="18" height="18" className={name === 'github' ? 'icon-on-dark' : undefined} />
            {t(`contact.direct.${name}`)}
          </a>
        </SpotlightCard>
      ))}
    </div>
  );
};

const Contact = () => {
  const { t } = useTranslation();
  const sectionRef = useRef(null);
  const formRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' }); // success, error
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  });

  useScrollReveal(sectionRef);

  const handleChange = (e) => {
    const { name, value } = e.target;
    // Map form field names to state properties
    const fieldMap = {
      from_name: 'name',
      from_email: 'email',
      message: 'message',
    };

    setForm((prev) => ({
      ...prev,
      [fieldMap[name] || name]: value,
    }));

    // Reset status when user starts typing again
    if (status.message) setStatus({ type: '', message: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', message: '' });

    if (
      !import.meta.env.VITE_APP_EMAILJS_SERVICE_ID ||
      !import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID ||
      !import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY
    ) {
      setStatus({
        type: 'error',
        message: t('contact.form.errors.configuration'),
      });
      setLoading(false);
      return;
    }

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY,
      );

      setForm({ name: '', email: '', message: '' });
      setStatus({
        type: 'success',
        message: t('contact.form.success'),
      });
    } catch (error) {
      console.error('EmailJS Error:', error);
      setStatus({
        type: 'error',
        message: t('contact.form.errors.sending'),
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" ref={sectionRef} className="section-padding" aria-labelledby="contact-title">
      <div className="portfolio-inner">
        <SectionHeader
          id="contact-title"
          overline={t('contact.overline')}
          title={t('contact.title')}
          subtitle={t('contact.subtitle')}
        />
        <ContactLinks />
        <div className="contact-grid">
          <SpotlightCard as="div" className="contact-card" reveal>
            <form ref={formRef} onSubmit={handleSubmit} className="contact-form">
              <div>
                <label htmlFor="from_name">{t('contact.form.name.label')}</label>
                <input
                  type="text"
                  id="from_name"
                  name="from_name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder={t('contact.form.name.placeholder')}
                  required
                />
              </div>

              <div>
                <label htmlFor="from_email">{t('contact.form.email.label')}</label>
                <input
                  type="email"
                  id="from_email"
                  name="from_email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder={t('contact.form.email.placeholder')}
                  required
                />
              </div>

              <div>
                <label htmlFor="message">{t('contact.form.message.label')}</label>
                <textarea
                  id="message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder={t('contact.form.message.placeholder')}
                  rows="5"
                  required
                />
              </div>

              {status.message && (
                <div
                  role="status"
                  className={`text-sm ${status.type === 'success' ? 'text-green-500' : 'text-red-500'}`}
                >
                  {status.message}
                </div>
              )}

              <button className="contact-submit" type="submit" disabled={loading}>
                {loading ? t('contact.form.button.sending') : t('contact.form.button.send')}
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M2.5 8h10m-4-4 4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </form>
          </SpotlightCard>
          <SpotlightCard as="div" className="contact-scene" reveal>
            <div className="contact-canvas">
              <ContactExperience />
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
};

export default Contact;
