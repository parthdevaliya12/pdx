import SectionTitle from '../components/SectionTitle';
import { education } from '../data/education';

export default function Resume() {
  return (
    <section id="education" className="resume section">
      <SectionTitle
        title="Education"
        description="A progression of continuous technical rigor and computational fundamentals."
      />

      <div className="mr-container">
        <div className="max-w-3xl mx-auto" data-aos="fade-up" data-aos-delay="100">
          <h3 className="resume-title">Academic Background</h3>
          {education.map((item) => (
            <div key={item.degree} className="resume-item">
              <h4>{item.degree}</h4>
              <h5>
                {item.period} &bull; {item.score}
              </h5>
              <p>
                <em>{item.school}</em>
              </p>
              <p>{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
