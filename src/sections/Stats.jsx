import { useEffect, useRef, useState } from 'react';
import { personalInfo } from '../data/personal';

function CounterValue({ target, suffix, isDecimal, startAnimation }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!startAnimation) return undefined;

    const duration = 1200;
    const stepTime = 16;
    const totalSteps = duration / stepTime;
    let step = 0;

    const timer = setInterval(() => {
      step += 1;
      const progress = Math.min(step / totalSteps, 1);
      const current = target * progress;

      if (progress >= 1) {
        setDisplayValue(target);
        clearInterval(timer);
      } else {
        setDisplayValue(
          isDecimal ? Number(current.toFixed(1)) : Math.floor(current)
        );
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [startAnimation, target, isDecimal]);

  const formatted = isDecimal ? displayValue.toFixed(1) : displayValue;

  return (
    <span>
      {formatted}
      {suffix}
    </span>
  );
}

export default function Stats() {
  const sectionRef = useRef(null);
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="stats" ref={sectionRef} className="stats section">
      <div className="mr-container" data-aos="fade-up" data-aos-delay="100">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {personalInfo.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center">
              <i
                className={`bi ${stat.icon} stats-icon`}
                aria-hidden="true"
              />
              <div className="stats-item">
                <CounterValue
                  target={stat.value}
                  suffix={stat.suffix}
                  isDecimal={stat.isDecimal}
                  startAnimation={hasEntered}
                />
                <p>{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
