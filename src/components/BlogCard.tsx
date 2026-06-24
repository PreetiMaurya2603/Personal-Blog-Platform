import React from 'react';
import { ArrowRight } from 'lucide-react';
import type { BlogPost } from '../data/posts';

interface BlogCardProps {
  post: BlogPost;
  onClick: (slug: string) => void;
}

export const BlogCard: React.FC<BlogCardProps> = ({ post, onClick }) => {
  // Map category to CSS badge class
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
    <article className="blog-card fade-in-el" onClick={() => onClick(post.slug)} style={{ cursor: 'pointer' }}>
      <div className="card-img-wrap">
        <img 
          src={post.imageUrl} 
          alt={post.title} 
          className="card-img"
          loading="lazy"
        />
      </div>
      <div className="card-body">
        <div className="card-meta-top">
          <span className={`badge-tag ${getBadgeClass(post.category)}`}>
            {post.category}
          </span>
        </div>
        <h3 className="card-title">
          {post.title}
        </h3>
        <p className="card-excerpt">
          {post.excerpt}
        </p>
        <div className="card-footer">
          <div>
            <span>{post.date}</span>
            {post.readTime && (
              <>
                <span style={{ margin: '0 0.5rem' }}>•</span>
                <span>{post.readTime}</span>
              </>
            )}
          </div>
          <div className="card-arrow">
            <ArrowRight size={16} />
          </div>
        </div>
      </div>
    </article>
  );
};
