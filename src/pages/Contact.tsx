import React, { useState } from 'react';
import { NewsletterBanner } from '../components/NewsletterBanner';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { name, email, subject, message } = formData;

    if (!name || !email || !subject || !message) {
      setError('Please fill in all the fields before submitting.');
      return;
    }

    if (!email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    setIsSubmitted(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="contact-page fade-in-el">
      {/* Contact Hero Area */}
      <section className="contact-hero">
        <div className="container">
          <img 
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200" 
            alt="Cristine profile" 
            className="contact-avatar" 
          />
          <span className="section-label">Contact</span>
          <h1 className="contact-title">Get in Touch</h1>
          <p className="contact-desc">
            Ready to scale your digital strategy? I'm open to marketing inquiries, startup collaborations, and creative discussions.
          </p>
        </div>
      </section>

      {/* Form Submission Area */}
      <section className="contact-form-section">
        <div className="container contact-form-container">
          {isSubmitted && (
            <div className="form-success-box">
              Thank you! Your message has been sent successfully. I will get back to you shortly.
            </div>
          )}

          {error && (
            <div className="form-success-box" style={{ backgroundColor: '#FFEBEE', borderColor: '#EF5350', color: '#C62828' }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-grid-2">
              <div className="form-group">
                <label htmlFor="contact-name">Name</label>
                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  placeholder="John Doe"
                  className="form-control"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="contact-email">Email</label>
                <input
                  type="email"
                  id="contact-email"
                  name="email"
                  placeholder="hello@example.com"
                  className="form-control"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="contact-subject">Subject</label>
              <input
                type="text"
                id="contact-subject"
                name="subject"
                placeholder="Inquiry about..."
                className="form-control"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group" style={{ marginBottom: '3rem' }}>
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                placeholder="How can I help you?"
                className="form-control"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <button type="submit" className="btn btn-primary btn-form-submit">
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Stay Updated Newsletter */}
      <section className="container">
        <NewsletterBanner 
          title="Stay Updated"
          subtitle="Join the community for bi-weekly insights on design and technology."
          buttonText="Join Newsletter"
        />
      </section>
    </div>
  );
};
export default Contact;
