import { personalInfo } from '../data/personal';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer" className="footer relative light-background">
      <div className="mr-container">
        <h3 className="sitename">{personalInfo.fullName}</h3>
        <p>{personalInfo.footerTagline}</p>

        <div className="social-links flex justify-center">
          {personalInfo.socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.url}
              target={social.url.startsWith('http') ? '_blank' : undefined}
              rel={social.url.startsWith('http') ? 'noopener noreferrer' : undefined}
              aria-label={social.ariaLabel}
              title={social.name}
            >
              <i className={`bi ${social.icon}`} aria-hidden="true" />
            </a>
          ))}
        </div>

        <div className="mr-container">
          <div className="copyright">
            <span>Copyright &copy; {currentYear}</span>{' '}
            <strong className="px-1 sitename">{personalInfo.fullName}</strong>{' '}
            <span>All Rights Reserved</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
