import { useEffect, useRef } from 'react';
import Typed from 'typed.js';
import heroBg from '../assets/images/hero-bg.jpg';
import { personalInfo } from '../data/personal';

export default function Hero() {
  const typedElementRef = useRef(null);

  useEffect(() => {
    if (!typedElementRef.current) return undefined;

    const typed = new Typed(typedElementRef.current, {
      strings: personalInfo.typedRoles,
      loop: true,
      typeSpeed: 100,
      backSpeed: 50,
      backDelay: 2000,
    });

    return () => {
      typed.destroy();
    };
  }, []);

  return (
    <section id="hero" className="hero section light-background">
      <img src={heroBg} alt="" className="hero-bg" />

      <div className="mr-container" data-aos="zoom-out">
        <div className="flex justify-center">
          <div className="w-full lg:w-9/12">
            <h2>{personalInfo.fullName}</h2>
            <p>
              {personalInfo.heroSubtitlePrefix}{' '}
              <span ref={typedElementRef} className="typed-text">
                {personalInfo.typedRoles[0]}
              </span>
            </p>
            <div className="social-links">
              {personalInfo.socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target={social.url.startsWith('http') ? '_blank' : undefined}
                  rel={
                    social.url.startsWith('http')
                      ? 'noopener noreferrer'
                      : undefined
                  }
                  aria-label={social.ariaLabel}
                  title={social.name}
                >
                  <i className={`bi ${social.icon}`} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
