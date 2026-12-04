import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useRef } from 'react';
import { useTranslation } from 'react-i18next';

import AnimatedCounter from '../components/AnimatedCounter';
import Button from '../components/Button';
import HeroExperience from '../components/models/hero_models/HeroExperience';
import { getWords } from '../constants';

const Hero = () => {
  const { t } = useTranslation();
  const words = getWords(t);
  const heroRef = useRef(null);

  useGSAP(() => {
    gsap.from('.hero-text h1', {
      y: 50,
      opacity: 0,
      duration: 1,
      ease: 'power2.inOut',
    });
  }, { scope: heroRef });

  return (
    <section id="hero" ref={heroRef} className="relative overflow-hidden">
      <div className="absolute top-0 left-0 z-10 pointer-events-none">
        <img src="/images/bg.png" alt="" />
      </div>

      <div className="hero-layout">
        <header className="flex flex-col justify-center md:w-full w-screen md:px-20 px-5">
          <div className="flex flex-col gap-7">
            <div className="hero-text">
              <h1>
                <span className="block">{t('hero.title.first')}</span>
                <span className="block">{t('hero.title.second')}</span>
              </h1>
              <div className="slide" aria-hidden="true">
                <div className="wrapper">
                  {words.map((word, index) => (
                    <div key={index} className="hero-word">
                      <img
                        src={word.imgPath}
                        alt=""
                        className="md:p-2 p-1 rounded-full bg-white-50"
                      />
                      <span>{word.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <p className="text-white-50 md:text-xl relative z-10 pointer-events-none max-w-lg">
              {t('hero.description')}
            </p>

            <Button
              text={t('hero.cta')}
              className="md:w-80 md:h-16 w-60 h-12"
              href="#work"
            />
          </div>
        </header>

        <figure>
          <div className="hero-3d-layout">
            <HeroExperience />
          </div>
        </figure>
      </div>

      <AnimatedCounter />
    </section>
  );
};

export default Hero;
