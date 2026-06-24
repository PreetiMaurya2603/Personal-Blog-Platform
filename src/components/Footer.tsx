import React from 'react';



interface FooterProps {
  onNavigate: (page: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleLinkClick = (page: string) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a 
              href="#home" 
              className="logo"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('home');
              }}
            >
              MarTechAdda
            </a>
            <p className="footer-bio">
              MarTechAdda is a publication by Cristine dedicated to the intersection of digital marketing strategy, frontend technology, and design.
            </p>
          </div>

          <div>
            <h4 className="footer-col-title">Navigation</h4>
            <ul className="footer-menu">
              <li>
                <a 
                  href="#privacy" 
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick('about');
                  }}
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a 
                  href="#terms" 
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick('about');
                  }}
                >
                  Terms of Service
                </a>
              </li>
              <li>
                <a 
                  href="#rss" 
                  onClick={(e) => {
                    e.preventDefault();
                    alert('RSS Feed subscription clicked!');
                  }}
                >
                  RSS Feed
                </a>
              </li>
              <li>
                <a 
                  href="#newsletter" 
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick('contact');
                  }}
                >
                  Newsletter
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="footer-col-title">Connect</h4>
            <div className="footer-connect">
              <div className="footer-socials">
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Twitter">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="LinkedIn">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z"/>
                  </svg>
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Instagram">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                </a>
              </div>
              <div>
                <span className="section-label" style={{ marginBottom: '0.25rem' }}>Join the dialogue</span>
                <a href="mailto:hello@martechadda.com" className="footer-email">
                  hello@martechadda.com
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div>
            © 2026 MarTechAdda. Built with digital craftsmanship.
          </div>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <a 
              href="#login" 
              onClick={(e) => {
                e.preventDefault();
                alert('Admin Login panel');
              }}
            >
              Login
            </a>
            <span>•</span>
            <span>Tag Directory</span>
            <span>•</span>
            <span>Sitemap</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
