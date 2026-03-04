import React, { useEffect, useRef, useState } from 'react';
import '../styles/Projects.css';

const projects = [
  {
    id: 1,
    category: 'Brand Book',
    title: 'Cetaphil – Brand Book Project',
    emoji: '🧴',
    image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600&q=80',
    darkColor: '#2a5a7a',
    desc: 'Developed a comprehensive brand book for Cetaphil covering the complete brand identity system.',
    tags: ['Visual Identity System', 'Tone of Voice', 'Brand Positioning', 'Communication Guidelines', 'Philosophy-to-Messaging'],
  },
  {
    id: 2,
    category: 'Digital Marketing',
    title: 'Zomato – Digital Marketing Campaign',
    emoji: '🍕',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80',
    darkColor: '#c0392b',
    desc: 'Analyzed and strategized the online presence of Zomato through a full-funnel digital marketing approach.',
    tags: ['Creative Content Strategy', 'Performance Ad Planning', 'Audience Targeting', 'Engagement Tactics', 'Brand Recall Optimization'],
  },
  {
    id: 3,
    category: 'Paid Search',
    title: 'Farmdidi – Paid Search Project',
    emoji: '🌾',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&q=80',
    darkColor: '#2d6a4f',
    desc: 'Executed a high-intent traffic strategy for Farmdidi through structured Google Ads campaigns.',
    tags: ['Google Ads Campaign', 'High-Intent Keyword Targeting', 'Search Intent Mapping', 'Performance-Based Optimization', 'Conversion Bidding'],
  },
  {
    id: 4,
    category: 'Social Media Organic',
    title: 'Hullo Food – Social Media Organic',
    emoji: '🥗',
    image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600&q=80',
    darkColor: '#4a7c59',
    desc: 'Built a relatable brand presence for Hullo through a healthy lifestyle narrative and community focus.',
    tags: ['Organic Content Strategy', 'Lifestyle Storytelling', 'Community Engagement', 'Brand Voice Development', 'Content Planning'],
  },
  {
    id: 5,
    category: 'Foundation Project',
    title: 'Open Secret – Brand Strategy',
    emoji: '🍿',
    image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?w=600&q=80',
    darkColor: '#7a5c1a',
    desc: "Strategically positioned Open Secret as India's leading family-focused healthy snack brand.",
    tags: ['Brand Positioning', 'Consumer Persona', 'Competitive Analysis', 'Clean-Label Messaging', 'Visual & Packaging Strategy'],
  },
  {
    id: 6,
    category: 'Content Strategy Live',
    title: 'Muji India – Content Strategy',
    emoji: '🛍️',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&q=80',
    darkColor: '#6b1e1e',
    desc: "Crafted a calm, intentional lifestyle narrative for MUJI India aligning brand philosophy with Indian audience preferences.",
    tags: ['Content Strategy Development', 'Audience Insight Mapping', 'Lifestyle-Based Storytelling', 'Brand Philosophy Alignment', 'Digital Engagement Planning'],
  },
];

const ProjectCard = ({ project, index }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className="project-card"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      {/* ── Banner image area ── */}
      <div className="project-card__banner">
        <img
          src={project.image}
          alt={project.title}
          className="project-card__banner-img"
        />
        {/* Dark overlay so category tag stays readable */}
        <div className="project-card__overlay" />

        {/* Category tag floats on top of image */}
        <span className="project-card__cat">{project.category}</span>

        {/* Emoji badge bottom-left */}
        <span className="project-card__emoji">{project.emoji}</span>
      </div>

      {/* ── Body ── */}
      <div className="project-card__body">
        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__desc">{project.desc}</p>

        <div className={`project-card__tags ${expanded ? 'project-card__tags--expanded' : ''}`}>
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="project-card__tag"
              style={{ color: project.darkColor, borderColor: `${project.darkColor}40` }}
            >
              {tag}
            </span>
          ))}
        </div>

        <button
          className="project-card__toggle"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? '▲ Less' : '▼ Key Deliverables'}
        </button>
      </div>
    </div>
  );
};

const Projects = () => {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) ref.current?.classList.add('visible'); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" className="projects">
      <div className="projects__bg" />
      <div className="container" ref={ref}>
        <div className="projects__header">
          <p className="section-label">My Work</p>
          <h2 className="section-title">Project<br />Highlights</h2>
          <p className="projects__subtitle">
            Real brands. Real strategies. Real impact.
          </p>
        </div>

        <div className="projects__grid">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;