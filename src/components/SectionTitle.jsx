export default function SectionTitle({ title, description }) {
  return (
    <div className="mr-container section-title" data-aos="fade-up">
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}
