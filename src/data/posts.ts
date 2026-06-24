export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  category: 'Design' | 'Technology' | 'Career' | 'Productivity' | 'Marketing' | 'Personal';
  date: string;
  readTime: string;
  excerpt: string;
  author: {
    name: string;
    role: string;
    avatar: string;
    bio: string;
  };
  content?: string;
  takeaways?: string[];
  imageUrl: string;
  isFeatured?: boolean;
  isTutorial?: boolean;
}

export const mockPosts: BlogPost[] = [
  {
    id: 'post-1',
    slug: 'quiet-power-of-whitespace',
    title: 'The Quiet Power of White Space in UI',
    category: 'Design',
    date: '12 NOV 2024',
    readTime: '6 MIN READ',
    excerpt: 'How strategic emptiness can lead to higher engagement and a more premium user experience...',
    author: {
      name: 'Cristine',
      role: 'Founder & Visionary',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
      bio: 'Cristine is a designer and technologist obsessed with the intersection of human psychology and digital interfaces.'
    },
    takeaways: [
      'Whitespace is not empty space; it is an active design element.',
      'Generous spacing improves readability by up to 20%.',
      'High-end brands rely on whitespace to communicate luxury and focus.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=600',
    content: `
Whitespace—or negative space—is often treated by stakeholders as "wasted" canvas. They want to fill every pixel with features, banners, or links. But whitespace is one of the most powerful tools in a designer's arsenal.

Whitespace acts as a visual separator, guiding the reader's eye from one section to another without cognitive overload. When everything screams for attention, nothing is heard. Strategic emptiness allows critical elements, like a call to action or a key heading, to stand out.

Historically, print layout artists used generous margins to showcase high-value stories or luxury advertisements. In digital interfaces, this translates to premium branding. If your UI feels crowded, it feels cheap. By expanding your paddings and line-heights, you elevate the perception of quality.
    `
  },
  {
    id: 'post-2',
    slug: 'modern-tooling-frontend',
    title: 'Modern Tooling for Frontend Teams',
    category: 'Technology',
    date: '02 NOV 2024',
    readTime: '10 MIN READ',
    excerpt: 'Navigating the complex landscape of JS frameworks and CSS-in-JS solutions in 2024...',
    author: {
      name: 'Cristine',
      role: 'Founder & Visionary',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
      bio: 'Cristine is a designer and technologist obsessed with the intersection of human psychology and digital interfaces.'
    },
    takeaways: [
      'Vite and Turbopack have revolutionized developer build speeds.',
      'Vanilla CSS and CSS modules are seeing a resurgence due to performance benefits.',
      'Server-driven UI frameworks reduce initial JavaScript load significantly.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=600',
    content: `
In 2024, the frontend landscape is moving faster than ever. We have witnessed a migration away from heavy bundlers like Webpack toward lightning-fast build tools like Vite. These tools utilize native ES modules, dramatically shortening feedback loops for developers.

At the same time, styling libraries are evolving. While Tailwind CSS remains popular, CSS Modules and vanilla CSS variables are seeing a major resurgence. Teams are seeking zero-runtime overhead solutions to meet Core Web Vitals targets.

In this guide, we walk through setting up a modern stack that optimizes for both developer experience (DX) and user experience (UX), highlighting why custom typography and well-defined CSS custom properties are crucial.
    `
  },
  {
    id: 'post-3',
    slug: 'finding-voice-junior-designer',
    title: 'Finding Your Voice as a Junior Designer',
    category: 'Career',
    date: '15 OCT 2024',
    readTime: '8 MIN READ',
    excerpt: 'Practical advice on building confidence and communicating your design decisions effectively...',
    author: {
      name: 'Cristine',
      role: 'Founder & Visionary',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
      bio: 'Cristine is a designer and technologist obsessed with the intersection of human psychology and digital interfaces.'
    },
    takeaways: [
      'Always link design options to business outcomes, not personal taste.',
      'Practice active listening during design critiques.',
      'Build a portfolio that explains the *why* behind your choices, not just the *what*.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&q=80&w=600',
    content: `
Starting out in design is daunting. You enter review rooms filled with senior stakeholders and engineers, often feeling like an impostor. You might have great ideas, but how do you voice them?

The secret to communicating design decisions is to frame them objectively. Instead of saying, "I chose blue because it looks nice," say, "I selected blue to align with our brand's trust indicators and to contrast clearly against our primary yellow call-to-action button."

By rooting your choices in user psychology and business metrics, you transform subjective arguments into strategic discussions. This builds immediate credibility, showing that you are not just a pixel pusher, but a business partner.
    `
  },
  {
    id: 'post-4',
    slug: 'symbiosis-data-design',
    title: 'The Symbiosis of Data and Design in the Modern MarTech Ecosystem',
    category: 'Technology',
    date: 'October 24, 2024',
    readTime: '12 MIN READ',
    excerpt: 'The intersection of data-driven logic and intuitive design marks the new frontier of brand differentiation...',
    author: {
      name: 'Elena Vance',
      role: 'MarTech Specialist',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200',
      bio: 'Elena specializes in the integration of behavioral psychology and digital marketing automation. With over a decade of experience, she helps brands scale their impact.'
    },
    takeaways: [
      'Unified design systems reduce cognitive load and increase conversion rates by 22% on average.',
      'Data transparency is a design challenge as much as it is a legal one.',
      'Tactile UI elements in digital environments foster deeper emotional connections with premium users.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800',
    content: `
In the modern MarTech landscape, the intersection of data-driven logic and intuitive design marks the new frontier of brand differentiation. Digital craftsmanship is about weaving cold metrics into human narratives that build instantaneous trust.

Aesthetic cohesion is a functional tool that amplifies the effectiveness of any marketing stack. When every touchpoint feels organic and deliberate, user experience transforms from a mere transaction into a meaningful brand relationship.

## The Renaissance of Minimalist Architecture

The shift toward "Organic Modernism" reflects a cultural desire for clarity over noise. By adopting tonal layering and "paper-on-paper" depth, interfaces allow users to focus entirely on the core brand story.

Design is not just what it looks like and feels like. Design is how it works within the context of a data-rich environment. Striking the balance between tracking conversion points and creating a clean visual layout is the ultimate hallmark of a professional product.

As AI-driven content volume increases, the quality of craftsmanship becomes the ultimate filter for premium brands. Strict adherence to design anchors is no longer optional; it is the essential guardian of brand integrity.
    `
  },
  {
    id: 'post-5',
    slug: 'future-human-ai-collaboration',
    title: 'The Future of Human-AI Collaboration in Creative Industries',
    category: 'Technology',
    date: 'May 15, 2024',
    readTime: '12 MIN READ',
    excerpt: 'Exploring how generative tools are reshaping the boundaries of design, and why the "human touch" remains our most valuable asset in an automated world.',
    author: {
      name: 'Cristine',
      role: 'Founder & Visionary',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
      bio: 'Cristine is a designer and technologist obsessed with the intersection of human psychology and digital interfaces.'
    },
    takeaways: [
      'AI acts as a powerful brainstorm multiplier, shortening exploratory phases.',
      'Unique personal narratives cannot be synthesized by mathematical averages.',
      'Ethical guardrails and designer authorship will define premium digital products.'
    ],
    imageUrl: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=600',
    content: `
As generative AI engines flood the digital space, designers face an existential question: will our roles survive? The answer lies in collaboration, not replacement.

AI is incredibly proficient at synthesis—taking huge sets of existing data and combining them into variations. However, it lacks genuine lived experiences. It cannot feel empathy, nostalgia, or true creative rebellion. 

The premium designers of tomorrow will use AI as a high-powered assistant to automate trivial production tasks, freeing up cognitive space to focus on deep brand strategy, storytelling, and high-fidelity emotional resonance.
    `
  },
  {
    id: 'post-6',
    slug: 'design-systems-culture',
    title: 'Design Systems as a Culture, Not a Library',
    category: 'Design',
    date: 'June 03, 2024',
    readTime: '8 MIN READ',
    excerpt: 'Why the most successful design systems aren\'t just collections of components, but a shared language across organizations.',
    author: {
      name: 'Cristine',
      role: 'Founder & Visionary',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
      bio: 'Cristine is a designer and technologist obsessed with the intersection of human psychology and digital interfaces.'
    },
    imageUrl: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'post-7',
    slug: 'rethinking-frontend-architecture',
    title: 'Rethinking Frontend Architecture in 2024',
    category: 'Technology',
    date: 'May 28, 2024',
    readTime: '10 MIN READ',
    excerpt: 'Exploring the shift from heavy client-side applications back to server-driven experiences and the rise of edge computing.',
    author: {
      name: 'Cristine',
      role: 'Founder & Visionary',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
      bio: 'Cristine is a designer and technologist obsessed with the intersection of human psychology and digital interfaces.'
    },
    imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'post-8',
    slug: 'art-of-deep-work',
    title: 'The Art of Deep Work in a Distracted World',
    category: 'Productivity',
    date: 'May 23, 2024',
    readTime: '8 MIN READ',
    excerpt: 'Practical strategies for reclaiming your focus and achieving meaningful output amidst the noise of digital notifications.',
    author: {
      name: 'Cristine',
      role: 'Founder & Visionary',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
      bio: 'Cristine is a designer and technologist obsessed with the intersection of human psychology and digital interfaces.'
    },
    imageUrl: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'post-9',
    slug: 'navigating-technical-pivot',
    title: 'Navigating the Mid-Career Technical Pivot',
    category: 'Career',
    date: 'May 19, 2024',
    readTime: '10 MIN READ',
    excerpt: 'How to leverage your existing domain expertise when moving into management or shifting to a new technology stack.',
    author: {
      name: 'Cristine',
      role: 'Founder & Visionary',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
      bio: 'Cristine is a designer and technologist obsessed with the intersection of human psychology and digital interfaces.'
    },
    imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'post-10',
    slug: 'authentic-branding-ai',
    title: 'Authentic Branding in the Age of AI',
    category: 'Marketing',
    date: 'May 10, 2024',
    readTime: '12 MIN READ',
    excerpt: 'Maintaining a genuine brand voice and connecting with your audience while utilizing automation and large language models.',
    author: {
      name: 'Cristine',
      role: 'Founder & Visionary',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
      bio: 'Cristine is a designer and technologist obsessed with the intersection of human psychology and digital interfaces.'
    },
    imageUrl: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'post-11',
    slug: 'lessons-10-years-writing',
    title: 'The Lessons I Learned from 10 Years of Writing',
    category: 'Personal',
    date: 'May 05, 2024',
    readTime: '6 MIN READ',
    excerpt: 'A reflective piece on the power of consistency, the evolution of a personal brand, and finding your voice in a crowded digital space.',
    author: {
      name: 'Cristine',
      role: 'Founder & Visionary',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
      bio: 'Cristine is a designer and technologist obsessed with the intersection of human psychology and digital interfaces.'
    },
    imageUrl: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&q=80&w=600'
  },
  // Tutorials
  {
    id: 'tutorial-1',
    slug: 'custom-headless-cms',
    title: 'Building a Custom Headless CMS',
    category: 'Technology',
    date: '15 JUN 2024',
    readTime: '15 MIN READ',
    excerpt: 'Learn how to architect a content management system that fits your specific needs using modern APIs and database design.',
    author: {
      name: 'Cristine',
      role: 'Founder & Visionary',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
      bio: 'Cristine is a designer and technologist obsessed with the intersection of human psychology and digital interfaces.'
    },
    imageUrl: 'https://images.unsplash.com/photo-1547082299-de196ea013d6?auto=format&fit=crop&q=80&w=600',
    isTutorial: true
  },
  {
    id: 'tutorial-2',
    slug: 'figma-to-code',
    title: 'Figma to Code Workflow',
    category: 'Design',
    date: '10 JUN 2024',
    readTime: '10 MIN READ',
    excerpt: 'Optimizing your handoff process and maintaining design integrity from canvas mockup to live web production.',
    author: {
      name: 'Cristine',
      role: 'Founder & Visionary',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
      bio: 'Cristine is a designer and technologist obsessed with the intersection of human psychology and digital interfaces.'
    },
    imageUrl: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&q=80&w=600',
    isTutorial: true
  },
  {
    id: 'tutorial-3',
    slug: 'advanced-tailwind-techniques',
    title: 'Advanced Tailwind Techniques',
    category: 'Technology',
    date: '05 JUN 2024',
    readTime: '12 MIN READ',
    excerpt: 'Beyond the basics: mastering arbitrary values, custom plugins, container queries, and design tokens for large projects.',
    author: {
      name: 'Cristine',
      role: 'Founder & Visionary',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
      bio: 'Cristine is a designer and technologist obsessed with the intersection of human psychology and digital interfaces.'
    },
    imageUrl: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=80&w=600',
    isTutorial: true
  }
];
