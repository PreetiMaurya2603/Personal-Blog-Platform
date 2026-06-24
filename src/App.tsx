import { useState, useEffect } from 'react';
import './App.css';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { BlogArchive } from './pages/BlogArchive';
import { BlogPost } from './pages/BlogPost';
import { About } from './pages/About';
import { Contact } from './pages/Contact';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedPostSlug, setSelectedPostSlug] = useState('');
  const [blogFilter, setBlogFilter] = useState('All');

  // Handle SPA routing navigation
  const handleNavigate = (page: string, extra?: any) => {
    setCurrentPage(page);
    if (page === 'blog-post' && extra?.slug) {
      setSelectedPostSlug(extra.slug);
      window.location.hash = `blog-post/${extra.slug}`;
    } else if (page === 'blog' && extra?.category) {
      setBlogFilter(extra.category);
      window.location.hash = `blog/${extra.category}`;
    } else {
      window.location.hash = page;
    }
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  // Sync hash state with active page for deep-linking and browser navigation (Back/Forward)
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.substring(1);
      if (!hash || hash === 'home') {
        setCurrentPage('home');
      } else if (hash.startsWith('blog-post/')) {
        const slug = hash.replace('blog-post/', '');
        setSelectedPostSlug(slug);
        setCurrentPage('blog-post');
      } else if (hash.startsWith('blog/')) {
        const category = hash.replace('blog/', '');
        setBlogFilter(category);
        setCurrentPage('blog');
      } else if (['blog', 'about', 'contact'].includes(hash)) {
        setCurrentPage(hash);
        if (hash === 'blog') {
          setBlogFilter('All');
        }
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    // Initial call to sync URL on load
    handleHashChange();

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  // Page switcher
  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={handleNavigate} />;
      case 'blog':
        return <BlogArchive onNavigate={handleNavigate} initialFilter={blogFilter} />;
      case 'blog-post':
        return <BlogPost slug={selectedPostSlug} onNavigate={handleNavigate} />;
      case 'about':
        return <About onNavigate={handleNavigate} />;
      case 'contact':
        return <Contact />;
      default:
        return <Home onNavigate={handleNavigate} />;
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header currentPage={currentPage} onNavigate={handleNavigate} />
      <main style={{ flexGrow: 1 }}>
        {renderPage()}
      </main>
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

export default App;
