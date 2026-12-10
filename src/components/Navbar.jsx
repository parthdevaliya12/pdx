import { useEffect, useState } from 'react';

const navItems = [
  { id: 'hero', label: 'Home', icon: 'bi-house' },
  { id: 'about', label: 'About', icon: 'bi-person' },
  { id: 'skills', label: 'Skills', icon: 'bi-code-slash' },
  { id: 'education', label: 'Education', icon: 'bi-mortarboard' },
  { id: 'portfolio', label: 'Portfolio', icon: 'bi-images' },
  { id: 'certifications', label: 'Certifications', icon: 'bi-award' },
  { id: 'contact', label: 'Contact', icon: 'bi-envelope' },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScrollSpy = () => {
      const scrollPosition = window.scrollY + 200;
      let current = 'hero';

      for (const item of navItems) {
        const section = document.getElementById(item.id);
        if (!section) continue;
        const top = section.offsetTop;
        const bottom = top + section.offsetHeight;
        if (scrollPosition >= top && scrollPosition <= bottom) {
          current = item.id;
          break;
        }
      }
      setActiveSection(current);
    };

    handleScrollSpy();
    window.addEventListener('scroll', handleScrollSpy, { passive: true });
    return () => window.removeEventListener('scroll', handleScrollSpy);
  }, []);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      id="header"
      className={`header flex flex-col justify-center ${
        mobileMenuOpen ? 'header-show' : ''
      }`}
    >
      <button
        type="button"
        onClick={() => setMobileMenuOpen((prev) => !prev)}
        className="header-toggle"
        aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={mobileMenuOpen}
      >
        <i className={`bi ${mobileMenuOpen ? 'bi-x' : 'bi-list'}`} />
      </button>

      <nav id="navmenu" className="navmenu" aria-label="Main navigation">
        <ul>
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={(e) => handleNavClick(e, item.id)}
                className={activeSection === item.id ? 'active' : ''}
              >
                <i className={`bi ${item.icon} navicon`} aria-hidden="true" />
                <span>{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
