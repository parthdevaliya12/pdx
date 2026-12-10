import { useState } from 'react';
import SectionTitle from '../components/SectionTitle';
import { personalInfo } from '../data/personal';

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const [formData, setFormData] = useState(initialForm);
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [errorMessage, setErrorMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCopyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const validateForm = () => {
    if (!formData.name.trim()) return 'Please enter your name.';
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(formData.email.trim())) {
      return 'Please enter a valid email address.';
    }
    if (!formData.subject.trim()) return 'Please enter a subject.';
    if (formData.message.trim().length < 10) {
      return 'Please enter a message of at least 10 characters.';
    }
    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationError = validateForm();
    if (validationError) {
      setStatus('error');
      setErrorMessage(validationError);
      return;
    }

    setStatus('loading');
    setErrorMessage('');

    try {
      const payload = new FormData();
      payload.append('name', formData.name.trim());
      payload.append('email', formData.email.trim());
      payload.append('subject', formData.subject.trim());
      payload.append('message', formData.message.trim());
      payload.append('access_key', personalInfo.web3formsKey);

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: payload,
      });
      const result = await response.json();

      if (result.success) {
        setStatus('success');
        setFormData(initialForm);
      } else {
        setStatus('error');
        setErrorMessage(
          result.message || 'Failed to submit message. Please try again.'
        );
      }
    } catch {
      setStatus('error');
      setErrorMessage(
        'Network error occurred. Please reach out directly via email.'
      );
    }
  };

  return (
    <section id="contact" className="contact section">
      <SectionTitle
        title="Contact"
        description="Whether you're looking for a passionate developer for your engineering team, need an end-to-end full-stack web application, or want to collaborate on innovative projects — my inbox is open."
      />

      <div className="mr-container" data-aos="fade" data-aos-delay="100">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4">
            <div
              className="info-item flex items-start"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <i className="bi bi-geo-alt info-icon" aria-hidden="true" />
              <div>
                <h3>Location</h3>
                <p>
                  {personalInfo.location} ({personalInfo.timezone})
                </p>
              </div>
            </div>

            <div
              className="info-item flex items-start"
              data-aos="fade-up"
              data-aos-delay="300"
            >
              <i className="bi bi-envelope info-icon" aria-hidden="true" />
              <div className="min-w-0">
                <h3>Email Me</h3>
                <p className="break-all">
                  <a href={`mailto:${personalInfo.email}`}>
                    {personalInfo.email}
                  </a>
                </p>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="mt-1 text-xs text-[var(--accent-color)] bg-transparent border-0 p-0 cursor-pointer hover:underline"
                >
                  {copied ? 'Copied to clipboard!' : 'Copy email address'}
                </button>
              </div>
            </div>

            <div
              className="info-item flex items-start"
              data-aos="fade-up"
              data-aos-delay="400"
            >
              <i className="bi bi-clock info-icon" aria-hidden="true" />
              <div>
                <h3>Availability</h3>
                <p>{personalInfo.availabilityDetail}</p>
                <p className="text-xs opacity-75 mt-1">
                  {personalInfo.responseTime}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="php-email-form"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your Name"
                    aria-label="Your Name"
                    required
                  />
                </div>

                <div>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Your Email"
                    aria-label="Your Email"
                    required
                  />
                </div>

                <div className="md:col-span-2">
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Subject"
                    aria-label="Subject"
                    required
                  />
                </div>

                <div className="md:col-span-2">
                  <textarea
                    name="message"
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Message"
                    aria-label="Message"
                    required
                  />
                </div>

                <div className="md:col-span-2 text-center">
                  {status === 'loading' && (
                    <div className="loading-box">Sending your message...</div>
                  )}
                  {status === 'error' && (
                    <div className="error-message" role="alert">
                      {errorMessage}
                    </div>
                  )}
                  {status === 'success' && (
                    <div className="sent-message" role="status">
                      Your message has been sent. Thank you!
                    </div>
                  )}

                  <button type="submit" disabled={status === 'loading'}>
                    {status === 'loading' ? 'Sending...' : 'Send Message'}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
