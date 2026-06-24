import React from 'react';
import { Leaf, Cpu, ShieldCheck } from 'lucide-react';

interface AboutProps {
  onNavigate: (page: string) => void;
}

export const About: React.FC<AboutProps> = ({ onNavigate }) => {
  const expertTags = [
    'Strategic Planning',
    'Marketing Automation',
    'Data Analytics',
    'CRM Implementation',
    'SEO & Content Strategy',
    'User Experience Design',
    'Omnichannel Campaigns',
    'Conversion Rate Optimization'
  ];

  const milestones = [
    {
      year: '2023 - PRESENT',
      role: 'Founder at MarTechAdda',
      desc: "Launched the premier educational platform for marketing technologists, reaching over 50K monthly readers in the first year by combining tech breakdowns with premium UI/UX standards."
    },
    {
      year: '2021 - 2023',
      role: 'Director of Digital Strategy',
      desc: "Led a team of 15 to scale an e-commerce startup's revenue by 300% through predictive lead scoring, automated segmentation, and cohesive visual touchpoints."
    },
    {
      year: '2018 - 2021',
      role: 'Senior MarTech Consultant',
      desc: "Consulted for Fortune 500 brands on transitioning to privacy-first marketing infrastructures, establishing data clean rooms, and auditing stack efficiency."
    }
  ];

  const philosophies = [
    {
      icon: <Leaf size={28} />,
      title: 'Organic Growth',
      desc: 'I believe sustainable success comes from building systems that grow naturally with user trust, not through intrusive spam tactics.'
    },
    {
      icon: <Cpu size={28} />,
      title: 'Human Precision',
      desc: 'Automation should enhance human creativity, not replace it. Every automated touchpoint must maintain a personal soul and visual dignity.'
    },
    {
      icon: <ShieldCheck size={28} />,
      title: 'Radical Integrity',
      desc: 'Data transparency is the foundation of modern loyalty. We treat user data as a sacred trust, never as just another spreadsheet metric.'
    }
  ];

  return (
    <div className="about-page fade-in-el">
      {/* Hero Bio Section */}
      <section className="about-hero">
        <div className="container about-hero-grid">
          <div>
            <span className="section-label">Founder & Visionary</span>
            <h1 style={{ fontSize: '3.5rem', marginBottom: '1.5rem' }}>Cristine</h1>
            <p className="about-bio-text">
              Bridging the gap between creative storytelling and marketing technology to build digital experiences that resonate and convert in an ever-evolving ecosystem.
            </p>
            <div className="about-buttons">
              <button 
                className="btn btn-primary"
                onClick={() => alert('Portfolio download or showcase!')}
              >
                View Portfolio
              </button>
              <button 
                className="btn btn-secondary"
                onClick={() => onNavigate('contact')}
              >
                Contact Me
              </button>
            </div>
          </div>
          <div className="about-img-wrap">
            <img 
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800" 
              alt="Cristine holding notebook" 
              className="about-img"
            />
          </div>
        </div>
      </section>

      {/* Story Narrative */}
      <section className="story-section">
        <div className="container story-container">
          <h2 className="story-title">My Story</h2>
          <div className="story-content">
            <p>
              The intersection of data and design has always been my playground. My journey at MarTechAdda began with a simple observation: the digital marketing landscape was becoming increasingly cluttered, yet authentic human connection was becoming harder to find.
            </p>
            <p>
              With a decade of experience navigating the complexities of marketing technology, I've dedicated my career to simplifying the sophisticated. I believe that technology should never be the barrier between a brand and its audience; it should be the invisible bridge that makes the message clearer.
            </p>
            <blockquote className="story-blockquote">
              "In a world of algorithms, the most powerful tool remains the human narrative."
            </blockquote>
            <p>
              Today, through MarTechAdda, I help enterprises and startups alike harness the power of integrated marketing stacks to tell stories that matter, and measure the results that count.
            </p>
          </div>
        </div>
      </section>

      {/* Skillset Areas of Expertise */}
      <section className="expertise-section">
        <div className="container">
          <span className="section-label">The Skillset</span>
          <h2 style={{ fontSize: '2.5rem' }}>Areas of Expertise</h2>
          <div className="expertise-tags">
            {expertTags.map((tag, idx) => (
              <span key={idx} className="expert-tag">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Professional Milestones (Timeline) */}
      <section className="milestones-section">
        <div className="container">
          <div className="milestones-header">
            <span className="section-label">Retrospective</span>
            <h2 style={{ fontSize: '2.5rem' }}>Professional Milestones</h2>
            <p style={{ color: 'var(--text-medium)', marginTop: '0.75rem' }}>
              A retrospective look at the defining moments and achievements that shaped my professional ethos.
            </p>
          </div>

          <div className="milestones-timeline">
            {milestones.map((item, idx) => (
              <div key={idx} className="timeline-item fade-in-el">
                <div className="timeline-dot"></div>
                <div className="timeline-meta">{item.year}</div>
                <h3 className="timeline-title">{item.role}</h3>
                <p className="timeline-desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Personal Philosophy */}
      <section className="philosophy-section">
        <div className="container">
          <div style={{ textAlign: 'center' }}>
            <span className="section-label">Core Values</span>
            <h2 style={{ fontSize: '2.5rem' }}>Personal Philosophy</h2>
          </div>
          <div className="philosophy-grid">
            {philosophies.map((item, idx) => (
              <div key={idx} className="philosophy-card fade-in-el">
                <div className="philosophy-icon">{item.icon}</div>
                <h3 className="philosophy-title">{item.title}</h3>
                <p className="philosophy-desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Connect Banner CTA */}
      <section className="connect-section">
        <div className="container">
          <div className="connect-box">
            <h2>Let's Connect</h2>
            <p>
              Ready to elevate your marketing stack or just want to talk about the future of digital experiences? I'm always open to new perspectives.
            </p>
            <div className="connect-buttons">
              <a href="mailto:hello@martechadda.com" className="btn btn-white">
                Send an Email
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="btn btn-outline-white">
                LinkedIn Profile
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
export default About;
