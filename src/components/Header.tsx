import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLinkClick = (page: string) => {
    onNavigate(page);
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="header">
      <div className="container header-container">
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

        {/* Desktop Links */}
        <nav className="nav-links">
          <a
            href="#home"
            className={`nav-link ${currentPage === 'home' ? 'active' : ''}`}
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home');
            }}
          >
            Home
          </a>
          <a
            href="#blog"
            className={`nav-link ${currentPage === 'blog' || currentPage === 'blog-post' ? 'active' : ''}`}
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('blog');
            }}
          >
            Blog
          </a>
          <a
            href="#about"
            className={`nav-link ${currentPage === 'about' ? 'active' : ''}`}
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('about');
            }}
          >
            About
          </a>
          <a
            href="#contact"
            className={`nav-link ${currentPage === 'contact' ? 'active' : ''}`}
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('contact');
            }}
          >
            Contact
          </a>
        </nav>

        <div className="nav-actions">
          <button 
            className="btn btn-primary btn-subscribe-header"
            onClick={() => handleLinkClick('contact')}
          >
            Subscribe
          </button>
          
          <button 
            className="menu-toggle" 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle Menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile navigation panel */}
      <div className={`mobile-nav-menu ${isMenuOpen ? 'open' : ''}`}>
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
        >
          Home
        </a>
        <a
          href="#blog"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('blog');
          }}
        >
          Blog
        </a>
        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('about');
          }}
        >
          About
        </a>
        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('contact');
          }}
        >
          Contact
        </a>
        <button 
          className="btn btn-primary"
          style={{ width: '100%', marginTop: '1rem' }}
          onClick={() => handleLinkClick('contact')}
        >
          Subscribe
        </button>
      </div>
    </header>
  );
};
