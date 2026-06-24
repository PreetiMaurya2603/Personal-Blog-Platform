import React, { useState, useEffect } from 'react';
import { Search, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { BlogCard } from '../components/BlogCard';
import { mockPosts } from '../data/posts';

interface BlogArchiveProps {
  onNavigate: (page: string, extra?: any) => void;
  initialFilter?: string;
}

export const BlogArchive: React.FC<BlogArchiveProps> = ({ onNavigate, initialFilter = 'All' }) => {
  const [activeCategory, setActiveCategory] = useState(initialFilter);
  const [searchQuery, setSearchQuery] = useState('');
  const [emailInput, setEmailInput] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 6;

  useEffect(() => {
    if (initialFilter) {
      setActiveCategory(initialFilter);
    }
  }, [initialFilter]);

  // Featured article info (The Future of Human-AI Collaboration)
  const featuredPost = mockPosts.find(p => p.slug === 'future-human-ai-collaboration') || mockPosts[4];

  // Filters categories: Design, Technology, Career, Productivity, Marketing, Personal
  const categoryFilters = ['All', 'Design', 'Technology', 'Career', 'Productivity', 'Marketing'];

  // Handle post filtering
  const filteredPosts = mockPosts.filter((post) => {
    // Exclude the featured highlight post from the standard grid lists so it doesn't duplicate
    if (post.id === featuredPost.id && activeCategory === 'All' && searchQuery === '') return false;
    
    const matchesCategory = activeCategory === 'All' || post.category === activeCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Pagination calculation
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = filteredPosts.slice(indexOfFirstPost, indexOfLastPost);
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);

  const handlePageChange = (pageNum: number) => {
    setCurrentPage(pageNum);
    // Scroll back to list filter bar height
    const el = document.getElementById('archive-filter-bar');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput && emailInput.includes('@')) {
      setNewsletterSubscribed(true);
      setEmailInput('');
    }
  };

  return (
    <div className="blog-archive fade-in-el">
      {/* Page Header */}
      <section className="archive-hero">
        <div className="container">
          <span className="section-label">Knowledge • Technology • Startups</span>
          <h1 className="archive-title">Thoughts, Stories & Insights</h1>
          <p className="archive-desc">
            Deep dives into technology, startups, marketing, design, productivity, and the future of digital products. Crafted for the curious and the bold.
          </p>

          <div style={{ maxWidth: '600px', margin: '0 auto' }}>
            {newsletterSubscribed ? (
              <div className="form-success-box" style={{ padding: '0.85rem' }}>
                Subscription successful! Check your inbox soon.
              </div>
            ) : (
              <form className="archive-search-wrap" onSubmit={handleSubscribe}>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="newsletter-input"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  style={{ backgroundColor: 'var(--bg-secondary)' }}
                  aria-label="Email subscription input"
                />
                <button type="submit" className="newsletter-btn">
                  Subscribe to newsletter
                </button>
              </form>
            )}
            <p style={{ fontSize: '0.7rem', color: 'var(--text-light)', marginTop: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Join 850+ readers receiving weekly insights.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Highlight Section */}
      {featuredPost && (
        <section className="archive-featured">
          <div className="container">
            <span className="section-label">Featured Article</span>
            <div className="archive-featured-box">
              <div className="archive-featured-img-wrap">
                <img 
                  src={featuredPost.imageUrl} 
                  alt={featuredPost.title} 
                  className="archive-featured-img" 
                />
              </div>
              <div className="archive-featured-content">
                <div className="author-meta-block">
                  <span className="badge-tag tag-technology" style={{ marginRight: '0.5rem' }}>
                    {featuredPost.category}
                  </span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>
                    {featuredPost.readTime}
                  </span>
                </div>
                
                <h2 
                  style={{ cursor: 'pointer' }}
                  onClick={() => onNavigate('blog-post', { slug: featuredPost.slug })}
                >
                  {featuredPost.title}
                </h2>
                <p className="archive-featured-excerpt">
                  {featuredPost.excerpt}
                </p>

                <div className="author-meta-block" style={{ marginTop: 'auto', marginBottom: '1.5rem' }}>
                  <img 
                    src={featuredPost.author.avatar} 
                    alt={featuredPost.author.name} 
                    className="author-meta-avatar" 
                  />
                  <div className="author-meta-text">
                    <div className="author-meta-name">{featuredPost.author.name}</div>
                    <div className="author-meta-details">{featuredPost.date}</div>
                  </div>
                </div>

                <a 
                  href={`#blog-post/${featuredPost.slug}`}
                  className="link-read-more"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('blog-post', { slug: featuredPost.slug });
                  }}
                >
                  Read Full Article <ArrowRight size={16} />
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Filters and Search Bar */}
      <section id="archive-filter-bar" className="archive-filter-section">
        <div className="container filter-bar">
          <div className="filter-pills">
            {categoryFilters.map((cat) => (
              <button
                key={cat}
                className={`btn-filter-pill ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => {
                  setActiveCategory(cat);
                  setCurrentPage(1);
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="search-input-wrap">
            <input
              type="text"
              placeholder="Search articles, topics..."
              className="search-field"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              aria-label="Search posts"
            />
            <Search className="search-icon-float" size={16} />
          </div>
        </div>
      </section>

      {/* Blog Cards Grid */}
      <section className="archive-grid-section">
        <div className="container">
          {currentPosts.length > 0 ? (
            <>
              <div className="archive-grid">
                {currentPosts.map((post) => (
                  <BlogCard 
                    key={post.id} 
                    post={post} 
                    onClick={(slug) => onNavigate('blog-post', { slug })}
                  />
                ))}
              </div>

              {/* Pagination controls */}
              {totalPages > 1 && (
                <div className="pagination">
                  <button 
                    className="btn-pagination-arrow"
                    onClick={() => currentPage > 1 && handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    aria-label="Previous page"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      className={`btn-pagination-num ${currentPage === page ? 'active' : ''}`}
                      onClick={() => handlePageChange(page)}
                    >
                      {page}
                    </button>
                  ))}

                  <button 
                    className="btn-pagination-arrow"
                    onClick={() => currentPage < totalPages && handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    aria-label="Next page"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              )}
            </>
          ) : (
            <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--text-medium)' }}>
              <h3>No articles found</h3>
              <p style={{ marginTop: '0.5rem' }}>Try clearing your search query or choosing another category filter.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
export default BlogArchive;
