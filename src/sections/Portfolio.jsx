import { useEffect, useState } from 'react';
import SectionTitle from '../components/SectionTitle';
import { projectCategories, projects } from '../data/projects';

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
        setSelectedProject(null);
      } else if (lightboxIndex !== null && e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % filteredProjects.length);
      } else if (lightboxIndex !== null && e.key === 'ArrowLeft') {
        setLightboxIndex(
          (prev) =>
            (prev - 1 + filteredProjects.length) % filteredProjects.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredProjects.length]);

  const activeLightboxProject =
    lightboxIndex !== null ? filteredProjects[lightboxIndex] : null;

  return (
    <section id="portfolio" className="portfolio section">
      <SectionTitle
        title="Portfolio"
        description="Production web applications delivering real utility with MERN stacks, AI capabilities, and clean user flows."
      />

      <div className="mr-container">
        <ul
          className="portfolio-filters"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          {projectCategories.map((category) => (
            <li
              key={category}
              onClick={() => {
                setActiveFilter(category);
                setLightboxIndex(null);
              }}
              className={activeFilter === category ? 'filter-active' : ''}
            >
              {category}
            </li>
          ))}
        </ul>

        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          {filteredProjects.map((project, index) => (
            <div key={project.id} className="portfolio-item">
              <div className="aspect-[16/10] w-full overflow-hidden bg-[#f9f9f9]">
                <img
                  src={project.image}
                  alt={`${project.name} - ${project.subtitle}`}
                  className="w-full h-full object-cover object-top transition-transform duration-500 hover:scale-105"
                />
              </div>

              <div className="portfolio-info">
                <h4>{project.name}</h4>
                <p>
                  {project.subtitle} &bull; {project.stack.slice(0, 3).join(', ')}
                </p>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(index)}
                  title={`Preview ${project.name}`}
                  aria-label={`Preview ${project.name} screenshot`}
                  className="preview-link"
                >
                  <i className="bi bi-zoom-in" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  title={`${project.name} Details`}
                  aria-label={`View ${project.name} details`}
                  className="details-link"
                >
                  <i className="bi bi-link-45deg" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal (GLightbox React replacement) */}
      {activeLightboxProject && (
        <div
          className="fixed inset-0 z-[10000] bg-black/85 flex items-center justify-center p-4"
          onClick={() => setLightboxIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`${activeLightboxProject.name} preview`}
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close lightbox"
            className="fixed top-5 right-5 w-10 h-10 rounded-full bg-white/15 text-white hover:bg-[var(--accent-color)] flex items-center justify-center text-2xl border-0 cursor-pointer transition-colors"
          >
            <i className="bi bi-x" aria-hidden="true" />
          </button>

          {filteredProjects.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex(
                    (lightboxIndex - 1 + filteredProjects.length) %
                      filteredProjects.length
                  );
                }}
                aria-label="Previous project"
                className="fixed left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/15 text-white hover:bg-[var(--accent-color)] flex items-center justify-center text-2xl border-0 cursor-pointer transition-colors"
              >
                <i className="bi bi-chevron-left" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex(
                    (lightboxIndex + 1) % filteredProjects.length
                  );
                }}
                aria-label="Next project"
                className="fixed right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/15 text-white hover:bg-[var(--accent-color)] flex items-center justify-center text-2xl border-0 cursor-pointer transition-colors"
              >
                <i className="bi bi-chevron-right" aria-hidden="true" />
              </button>
            </>
          )}

          <div
            className="max-w-4xl w-full bg-white rounded shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeLightboxProject.image}
              alt={`${activeLightboxProject.name} - ${activeLightboxProject.subtitle}`}
              className="w-full max-h-[75vh] object-contain bg-[#f9f9f9]"
            />
            <div className="p-4 flex flex-wrap items-center justify-between gap-3 border-t border-gray-200">
              <div>
                <h4 className="text-lg font-bold m-0 text-[#45505b]">
                  {activeLightboxProject.name} — {activeLightboxProject.subtitle}
                </h4>
                <p className="text-sm text-[#272829] m-0 mt-1">
                  {activeLightboxProject.tagline}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const proj = activeLightboxProject;
                  setLightboxIndex(null);
                  setSelectedProject(proj);
                }}
                className="px-4 py-2 rounded-full bg-[var(--accent-color)] text-white text-sm font-medium border-0 cursor-pointer hover:opacity-90 transition-opacity"
              >
                Project Details
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Portfolio Details Modal (Mirrors MyResume portfolio-details.html) */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[10000] bg-black/75 flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedProject.name} details`}
        >
          <div
            className="bg-white max-w-4xl w-full rounded shadow-2xl overflow-hidden my-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 bg-[#f9f9f9] border-b border-gray-200">
              <div>
                <span className="text-xs uppercase tracking-wider text-[var(--accent-color)] font-semibold">
                  {selectedProject.type}
                </span>
                <h3 className="text-2xl font-bold m-0 text-[#45505b]">
                  {selectedProject.name} — {selectedProject.subtitle}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="w-9 h-9 rounded-full bg-gray-200 hover:bg-[var(--accent-color)] hover:text-white text-[#45505b] flex items-center justify-center text-xl border-0 cursor-pointer transition-colors"
              >
                <i className="bi bi-x" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6">
              <div className="mb-6 border border-gray-200 bg-[#f9f9f9] overflow-hidden">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.name}
                  className="w-full max-h-[380px] object-cover object-top"
                />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-8">
                  <h4 className="text-xl font-bold text-[#45505b] mb-3">
                    {selectedProject.tagline}
                  </h4>
                  <p className="text-[15px] leading-relaxed text-[#272829] mb-4">
                    {selectedProject.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-xs font-medium bg-[#f9f9f9] border border-gray-200 text-[#45505b] rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-4">
                  <div className="bg-[#f9f9f9] p-5 border border-gray-200">
                    <h4 className="text-lg font-bold text-[#45505b] pb-3 mb-4 border-b-2 border-[var(--accent-color)]">
                      Project Information
                    </h4>
                    <ul className="list-none p-0 m-0 space-y-3 text-sm">
                      <li>
                        <strong className="block text-xs uppercase text-gray-500">
                          Category
                        </strong>
                        <span>{selectedProject.category}</span>
                      </li>
                      <li>
                        <strong className="block text-xs uppercase text-gray-500">
                          Highlights
                        </strong>
                        <span>{selectedProject.stats}</span>
                      </li>
                      {selectedProject.live && (
                        <li>
                          <strong className="block text-xs uppercase text-gray-500">
                            Live Demo
                          </strong>
                          <a
                            href={selectedProject.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="break-all"
                          >
                            {selectedProject.live}
                          </a>
                        </li>
                      )}
                      {selectedProject.repo && (
                        <li>
                          <strong className="block text-xs uppercase text-gray-500">
                            GitHub Repository
                          </strong>
                          <a
                            href={selectedProject.repo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="break-all"
                          >
                            View Source Code
                          </a>
                        </li>
                      )}
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {selectedProject.live && (
                        <a
                          href={selectedProject.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[var(--accent-color)] text-white text-sm font-medium hover:opacity-90"
                        >
                          <i className="bi bi-box-arrow-up-right" />
                          Visit Live
                        </a>
                      )}
                      {selectedProject.repo && (
                        <a
                          href={selectedProject.repo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full border border-[var(--accent-color)] text-[var(--accent-color)] text-sm font-medium hover:bg-[var(--accent-color)] hover:text-white"
                        >
                          <i className="bi bi-github" />
                          GitHub
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
