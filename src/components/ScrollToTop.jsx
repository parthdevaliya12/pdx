import { useEffect, useState } from 'react';

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 100);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      type="button"
      id="scroll-top"
      onClick={scrollToTop}
      aria-label="Scroll to top"
      className={`scroll-top flex items-center justify-center ${
        visible ? 'active' : ''
      }`}
    >
      <i className="bi bi-arrow-up-short" aria-hidden="true" />
    </button>
  );
}
