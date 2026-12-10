import SectionTitle from '../components/SectionTitle';
import profileImg from '../assets/images/profile-img.jpg';
import { personalInfo } from '../data/personal';

export default function About() {
  return (
    <section id="about" className="about section">
      <SectionTitle title="About" description={personalInfo.aboutLead} />

      <div className="mr-container" data-aos="fade-up" data-aos-delay="100">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 justify-center items-start">
          <div className="lg:col-span-4">
            <img
              src={profileImg}
              className="w-full h-auto block"
              alt={personalInfo.fullName}
            />
          </div>

          <div className="lg:col-span-8 content">
            <h2>{personalInfo.aboutHeading}</h2>
            <p className="italic py-4">{personalInfo.aboutSubheading}</p>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-6">
              <div>
                <ul>
                  <li>
                    <i className="bi bi-chevron-right" aria-hidden="true" />
                    <strong>Degree:</strong> <span>MCA (Pursuing)</span>
                  </li>
                  <li>
                    <i className="bi bi-chevron-right" aria-hidden="true" />
                    <strong>Website:</strong>{' '}
                    <a
                      href={personalInfo.website}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {personalInfo.websiteDisplay}
                    </a>
                  </li>
                  <li>
                    <i className="bi bi-chevron-right" aria-hidden="true" />
                    <strong>City:</strong> <span>{personalInfo.location}</span>
                  </li>
                  <li>
                    <i className="bi bi-chevron-right" aria-hidden="true" />
                    <strong>Previous Degree:</strong>{' '}
                    <span>BCA (8.6 CGPA)</span>
                  </li>
                </ul>
              </div>

              <div>
                <ul>
                  <li>
                    <i className="bi bi-chevron-right" aria-hidden="true" />
                    <strong>MCA CGPA:</strong> <span>9.2 / 10</span>
                  </li>
                  <li>
                    <i className="bi bi-chevron-right" aria-hidden="true" />
                    <strong>Focus:</strong>{' '}
                    <span>MERN Stack &amp; Full-Stack</span>
                  </li>
                  <li>
                    <i className="bi bi-chevron-right" aria-hidden="true" />
                    <strong>Email:</strong>{' '}
                    <a href={`mailto:${personalInfo.email}`}>
                      {personalInfo.email}
                    </a>
                  </li>
                  <li>
                    <i className="bi bi-chevron-right" aria-hidden="true" />
                    <strong>Status:</strong>{' '}
                    <span>{personalInfo.availability}</span>
                  </li>
                </ul>
              </div>
            </div>

            <p className="py-3">{personalInfo.aboutParagraphs[0]}</p>
            <p className="pb-2">{personalInfo.aboutParagraphs[1]}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
