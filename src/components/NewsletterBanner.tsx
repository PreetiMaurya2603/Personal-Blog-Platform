import React, { useState } from 'react';

interface NewsletterBannerProps {
  title?: string;
  subtitle?: string;
  buttonText?: string;
}

export const NewsletterBanner: React.FC<NewsletterBannerProps> = ({
  title = "Stay Updated",
  subtitle = "Join 2,000+ subscribers and get my weekly letter on design, tech, and creative business delivered straight to your inbox.",
  buttonText = "Subscribe"
}) => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setIsSubscribed(true);
    setEmail('');
  };

  return (
    <div className="newsletter-banner fade-in-el">
      <h3 className="newsletter-title">{title}</h3>
      <p className="newsletter-subtitle">{subtitle}</p>

      {isSubscribed ? (
        <div 
          className="form-success-box" 
          style={{ maxWidth: '480px', margin: '0 auto', padding: '1rem' }}
        >
          Thank you! You have successfully subscribed to our newsletter.
        </div>
      ) : (
        <form className="newsletter-form" onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="your@email.com"
            className="newsletter-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-label="Email Address"
          />
          <button type="submit" className="newsletter-btn">
            {buttonText}
          </button>
        </form>
      )}
      
      {error && (
        <p style={{ color: '#C62828', fontSize: '0.85rem', marginTop: '0.5rem', fontWeight: '500' }}>
          {error}
        </p>
      )}

      <p className="newsletter-disclaimer">
        No Spam. Only pure craftsmanship.
      </p>
    </div>
  );
};
