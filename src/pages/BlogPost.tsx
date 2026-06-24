import React from 'react';
import { Share2, Bookmark, BookmarkCheck, ArrowLeft } from 'lucide-react';
import { NewsletterBanner } from '../components/NewsletterBanner';
import { mockPosts } from '../data/posts';

interface BlogPostProps {
  slug: string;
  onNavigate: (page: string, extra?: any) => void;
}

export const BlogPost: React.FC<BlogPostProps> = ({ slug, onNavigate }) => {
  // Find current post by slug
  const post = mockPosts.find(p => p.slug === slug) || mockPosts[3]; // Fallback to symbiosis post

  // Find related articles (3 articles from the same category or random ones, excluding current post)
  const relatedPosts = mockPosts
    .filter(p => p.id !== post.id)
    .slice(0, 3);

  const [isBookmarked, setIsBookmarked] = React.useState(false);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: post.title,
        text: post.excerpt,
        url: window.location.href,
      }).catch(console.error);
    } else {
      alert(`Copied link to clipboard: ${window.location.href}`);
    }
  };

  const getBadgeClass = (category: string) => {
    switch (category) {
      case 'Design': return 'tag-design';
      case 'Technology': return 'tag-technology';
      case 'Career': return 'tag-career';
      case 'Productivity': return 'tag-productivity';
      case 'Marketing': return 'tag-marketing';
      case 'Personal': return 'tag-personal';
      default: return 'tag-personal';
    }
  };

  return (
    <div className="blog-post-page fade-in-el">
      {/* Post Header */}
      <section className="post-header-section">
        <div className="container">
          <div className="breadcrumbs">
            <a 
              href="#home" 
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
            >
              Home
            </a>
            <span className="breadcrumb-sep">/</span>
            <a 
              href="#blog" 
              onClick={(e) => {
                e.preventDefault();
                onNavigate('blog');
              }}
            >
              Blog
            </a>
            <span className="breadcrumb-sep">/</span>
            <span style={{ color: 'var(--text-dark)' }}>{post.category}</span>
          </div>

          <div className="post-tag-badge">
            <span className={`badge-tag ${getBadgeClass(post.category)}`}>
              {post.category}
            </span>
          </div>

          <h1 className="post-detail-title">{post.title}</h1>

          <div className="post-header-meta">
            <div className="author-meta-block" style={{ marginBottom: 0 }}>
              <img 
                src={post.author.avatar} 
                alt={post.author.name} 
                className="author-meta-avatar" 
              />
              <div className="author-meta-text">
                <div className="author-meta-name">{post.author.name}</div>
                <div className="author-meta-details">
                  <span>{post.date}</span>
                  <span style={{ margin: '0 0.5rem' }}>•</span>
                  <span>{post.readTime}</span>
                </div>
              </div>
            </div>

            <div className="post-header-meta-actions">
              <button 
                className="btn-icon" 
                onClick={handleShare}
                aria-label="Share article"
                style={{ marginRight: '0.5rem' }}
              >
                <Share2 size={16} />
              </button>
              <button 
                className="btn-icon" 
                onClick={() => setIsBookmarked(!isBookmarked)}
                aria-label={isBookmarked ? "Remove bookmark" : "Bookmark article"}
                style={{ color: isBookmarked ? 'var(--secondary-accent)' : 'inherit' }}
              >
                {isBookmarked ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Hero Cover Image */}
      <section className="container">
        <div className="post-hero-image-wrap">
          <img src={post.imageUrl} alt={post.title} className="post-hero-image" />
        </div>
      </section>

      {/* Main Post Grid */}
      <section className="container" style={{ paddingBottom: '4rem' }}>
        <div className="post-layout-grid">
          {/* Main Body Column */}
          <article className="post-body-content">
            {post.content ? (
              // Split content by paragraphs and simulate headings for visual fidelity
              post.content.split('\n\n').map((para, idx) => {
                const trimmed = para.trim();
                if (!trimmed) return null;

                // Simple check for heading levels in text database
                if (trimmed.startsWith('## ')) {
                  return <h2 key={idx}>{trimmed.substring(3)}</h2>;
                }
                if (trimmed.startsWith('# ')) {
                  return <h2 key={idx}>{trimmed.substring(2)}</h2>;
                }
                // Check if it's blockquote
                if (trimmed.startsWith('"') && trimmed.endsWith('"')) {
                  return <blockquote key={idx}>{trimmed}</blockquote>;
                }

                return <p key={idx} dangerouslySetInnerHTML={{ __html: trimmed }}></p>;
              })
            ) : (
              <>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur sed pretium sapien. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Vestibulum varius dictum ex.
                </p>
                <p>
                  Mauris sed porta ante. Sed convallis lectus eu justo lacinia, ut rhoncus lectus facilisis. Integer interdum tristique urna, id eleifend massa ultrices vitae. Fusce scelerisque tellus sed sollicitudin auctor.
                </p>
              </>
            )}

            {/* Key Takeaways Card */}
            {post.takeaways && post.takeaways.length > 0 && (
              <div className="key-takeaways-card">
                <h4 className="key-takeaways-title">
                  <Bookmark size={14} /> Key Takeaways
                </h4>
                <ul className="key-takeaways-list">
                  {post.takeaways.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            <p style={{ marginTop: '2.5rem' }}>
              We'd love to hear your thoughts on this subject. Drop Cristine an email or reach out via socials to continue the dialogue!
            </p>
            
            <button 
              className="btn btn-secondary" 
              style={{ marginTop: '2rem', display: 'inline-flex', gap: '0.5rem', alignItems: 'center' }}
              onClick={() => onNavigate('blog')}
            >
              <ArrowLeft size={16} /> Back to Blog List
            </button>
          </article>

          {/* Sidebar Column */}
          <aside className="post-sidebar">
            {/* About Author Widget */}
            <div className="sidebar-widget">
              <img 
                src={post.author.avatar} 
                alt={post.author.name} 
                className="author-widget-avatar" 
              />
              <h3 className="author-widget-name">{post.author.name}</h3>
              <div className="author-widget-title">{post.author.role}</div>
              <p className="author-widget-bio">{post.author.bio}</p>
              <button 
                className="btn btn-secondary btn-widget-action"
                onClick={() => onNavigate('about')}
              >
                View Profile
              </button>
            </div>

            {/* Related Articles Widget */}
            <div className="sidebar-widget">
              <h4 className="section-label" style={{ marginBottom: '1.25rem' }}>Related Articles</h4>
              <div className="related-posts-widget">
                {relatedPosts.map((rPost) => (
                  <div key={rPost.id} className="related-post-item">
                    <div className="related-post-img-wrap">
                      <img src={rPost.imageUrl} alt={rPost.title} className="related-post-img" />
                    </div>
                    <div className="related-post-info">
                      <h5 
                        className="related-post-title" 
                        style={{ cursor: 'pointer' }}
                        onClick={() => {
                          onNavigate('blog-post', { slug: rPost.slug });
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                      >
                        {rPost.title}
                      </h5>
                      <span className="related-post-time">{rPost.readTime}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Newsletter Signup Bottom */}
      <section className="container">
        <NewsletterBanner 
          title="Stay Ahead of the Curve"
          subtitle="Subscribe to the MarTech Briefing. Weekly insights into MarTech, design philosophy, and digital craftsmanship delivered to your inbox."
          buttonText="Join"
        />
      </section>
    </div>
  );
};
export default BlogPost;
