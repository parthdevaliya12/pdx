import { useEffect, useRef, useState } from 'react';
import SectionTitle from '../components/SectionTitle';
import { skillCategories, skills } from '../data/skills';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [barsVisible, setBarsVisible] = useState(false);
  const skillsRef = useRef(null);

  useEffect(() => {
    const node = skillsRef.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setBarsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const filteredSkills =
    activeCategory === 'all'
      ? skills
      : skills.filter((s) => s.category === activeCategory);

  const midpoint = Math.ceil(filteredSkills.length / 2);
  const leftColumn = filteredSkills.slice(0, midpoint);
  const rightColumn = filteredSkills.slice(midpoint);

  const renderSkillItem = (skill) => (
    <div key={skill.name} className="progress">
      <span className="skill">
        <span>
          {skill.name}
          {skill.highlight ? ' • Core' : ''}
        </span>
        <i className="val">{skill.experience}</i>
      </span>
      <div className="progress-bar-wrap">
        <div
          className="progress-bar"
          role="progressbar"
          aria-label={skill.name}
          style={{
            width: barsVisible ? '100%' : '0%',
            opacity: skill.highlight ? 1 : 0.78,
          }}
        />
      </div>
    </div>
  );

  return (
    <section id="skills" ref={skillsRef} className="skills section">
      <SectionTitle
        title="Skills"
        description="A comprehensive technical arsenal honed across full-stack systems, relational/NoSQL databases, and fluid interactive frontends."
      />

      <div className="mr-container" data-aos="fade-up" data-aos-delay="100">
        <ul className="portfolio-filters flex flex-wrap justify-center gap-2 mb-8 list-none p-0">
          {skillCategories.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <li key={cat.id}>
                <button
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`cursor-pointer px-5 py-2 rounded-full text-[15px] font-medium transition-all border-0 ${
                    isActive
                      ? 'bg-[var(--accent-color)] text-white'
                      : 'bg-transparent text-[#272829] hover:bg-[var(--accent-color)] hover:text-white'
                  }`}
                  style={{ fontFamily: 'var(--heading-font)' }}
                >
                  {cat.label}
                </button>
              </li>
            );
          })}
        </ul>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 skills-content">
          <div>{leftColumn.map(renderSkillItem)}</div>
          <div>{rightColumn.map(renderSkillItem)}</div>
        </div>
      </div>
    </section>
  );
}
