import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { BlogCard } from '../components/BlogCard';
import { NewsletterBanner } from '../components/NewsletterBanner';
import { mockPosts } from '../data/posts';

interface HomeProps {
  onNavigate: (page: string, extra?: any) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  // Filter non-tutorials for Featured Articles carousel
  const featuredPosts = mockPosts.filter(p => !p.isTutorial);
  // Carousel state
  const [carouselIndex, setCarouselIndex] = useState(0);
  const visiblePosts = 3;

  const handleNext = () => {
    if (carouselIndex + visiblePosts < featuredPosts.length) {
      setCarouselIndex(carouselIndex + 1);
    } else {
      // Loop back to start
      setCarouselIndex(0);
    }
  };

  const handlePrev = () => {
    if (carouselIndex > 0) {
      setCarouselIndex(carouselIndex - 1);
    } else {
      // Go to end
      setCarouselIndex(featuredPosts.length - visiblePosts);
    }
  };

  // Get current posts to show in the carousel
  const currentFeaturedPosts = featuredPosts.slice(carouselIndex, carouselIndex + visiblePosts);

  // Filter tutorials
  const tutorialPosts = mockPosts.filter(p => p.isTutorial).slice(0, 3);

  // Browse categories lists
  const categories = [
    'Design Strategy',
    'Design & UX',
    'Productivity',
    'Digital Marketing',
    'Career Growth',
    'Typography',
    'Personal Branding'
  ];

  const handleCategoryClick = (catName: string) => {
    // Map category tags to database tags
    let mappedTag = 'All';
    if (catName.includes('Design') || catName.includes('Typography')) mappedTag = 'Design';
    else if (catName.includes('Marketing') || catName.includes('Branding')) mappedTag = 'Marketing';
    else if (catName.includes('Productivity')) mappedTag = 'Productivity';
    else if (catName.includes('Career')) mappedTag = 'Career';
    
    onNavigate('blog', { category: mappedTag });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="home-page fade-in-el">
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-content">
            <span className="section-label">Personal Blog</span>
            <h1>
              Exploring Design, Creativity & <span>Personal Growth</span>
            </h1>
            <p className="hero-description">
              A curated corner of the internet where I share insights on modern marketing technology, frontend craftsmanship, and the journey of navigating a creative career.
            </p>
            <div className="hero-buttons">
              <button 
                className="btn btn-primary"
                onClick={() => onNavigate('blog')}
              >
                Read Latest Posts
              </button>
              <button 
                className="btn btn-secondary"
                onClick={() => onNavigate('about')}
              >
                About Me
              </button>
            </div>
          </div>
          <div className="hero-image-container">
            <img 
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600" 
              alt="Cristine smiling" 
              className="hero-img"
            />
            <div className="hero-badge-float">
              Based in Creative Land
            </div>
          </div>
        </div>
      </section>

      {/* Author Profile Intro */}
      <section className="profile-intro">
        <div className="container">
          <img 
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200" 
            alt="Cristine avatar" 
            className="profile-avatar"
          />
          <h2 className="profile-name">Cristine</h2>
          <p className="profile-bio">
            I'm a designer and technologist obsessed with the intersection of human psychology and digital interfaces. Through MarTechAdda, I aim to bridge the gap between complex engineering and beautiful, intuitive design.
          </p>
          <div className="tag-list">
            <span className="pill-tag">Design</span>
            <span className="pill-tag">Frontend</span>
            <span className="pill-tag">Career</span>
            <span className="pill-tag">Technology</span>
          </div>
        </div>
      </section>

      {/* Featured Articles Carousel */}
      <section className="featured-section">
        <div className="container">
          <div className="section-header">
            <div className="section-title-wrap">
              <span className="section-label">Editor's Choice</span>
              <h2>Featured Articles</h2>
            </div>
            <div className="slider-controls">
              <button 
                className="btn-icon" 
                onClick={handlePrev}
                aria-label="Previous articles"
              >
                <ArrowLeft size={18} />
              </button>
              <button 
                className="btn-icon" 
                onClick={handleNext}
                aria-label="Next articles"
              >
                <ArrowRight size={18} />
              </button>
            </div>
          </div>

          <div className="featured-grid">
            {currentFeaturedPosts.map((post) => (
              <BlogCard 
                key={post.id} 
                post={post} 
                onClick={(slug) => onNavigate('blog-post', { slug })}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Browse Content Cloud */}
      <section className="browse-categories-section">
        <div className="container">
          <span className="section-label">Browse Content</span>
          <div className="category-pills-container">
            {categories.map((cat, idx) => (
              <button 
                key={idx} 
                className="btn-category-outline"
                onClick={() => handleCategoryClick(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup Banner */}
      <section className="container">
        <NewsletterBanner 
          title="Stay Updated"
          subtitle="Join 2,000+ subscribers and get my weekly letter on design, tech, and creative business delivered straight to your inbox."
        />
      </section>

      {/* Latest Tutorials Section */}
      <section className="tutorials-section">
        <div className="container">
          <div className="section-header" style={{ marginBottom: '2.5rem' }}>
            <div>
              <span className="section-label">Deep Dives</span>
              <h2>Latest Tutorials</h2>
            </div>
          </div>

          <div className="tutorials-grid">
            {tutorialPosts.map((post) => (
              <div 
                key={post.id} 
                className="tutorial-card fade-in-el" 
                style={{ cursor: 'pointer' }}
                onClick={() => onNavigate('blog-post', { slug: post.slug })}
              >
                <div className="card-img-wrap">
                  <img src={post.imageUrl} alt={post.title} className="card-img" />
                </div>
                <div>
                  <h3 className="tutorial-title">{post.title}</h3>
                  <p className="tutorial-excerpt" style={{ marginTop: '0.5rem' }}>
                    {post.excerpt}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
export default Home;
