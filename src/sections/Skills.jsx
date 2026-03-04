import React, { useEffect, useRef } from 'react';
import '../styles/Skills.css';

/* ─── Brand logo URLs via Simple Icons CDN ─── */
const tools = [
  { name: 'Canva',            logo: 'https://cdn.simpleicons.org/canva/00C4CC',           bg: '#e6fafa' },
  { name: 'Google Ads',       logo: 'https://cdn.simpleicons.org/googleads/4285F4',        bg: '#e8f0fe' },
  { name: 'Meta',             logo: 'https://cdn.simpleicons.org/meta/0082FB',             bg: '#e7f3ff' },
  { name: 'Google Analytics', logo: 'https://cdn.simpleicons.org/googleanalytics/E37400',  bg: '#fff3e0' },
  { name: 'Semrush',          logo: 'https://cdn.simpleicons.org/semrush/FF642D',          bg: '#fff1ec' },
  { name: 'Hootsuite',        logo: 'https://cdn.simpleicons.org/hootsuite/143059',        bg: '#e8edf2' },
  { name: 'Mailchimp',        logo: 'https://cdn.simpleicons.org/mailchimp/FFE01B',        bg: '#fffbe6' },
  { name: 'WordPress',        logo: 'https://cdn.simpleicons.org/wordpress/21759B',        bg: '#e8f4f8' },
  { name: 'ChatGPT',          logo: 'https://cdn.simpleicons.org/openai/412991',           bg: '#f0ebff' },
  { name: 'Instagram',        logo: 'https://cdn.simpleicons.org/instagram/E1306C',        bg: '#fce4ec' },
  { name: 'YouTube',          logo: 'https://cdn.simpleicons.org/youtube/FF0000',          bg: '#ffebee' },
  { name: 'LinkedIn',         logo: 'https://cdn.simpleicons.org/linkedin/0A66C2',         bg: '#e3f2fd' },
];

/* ─── Bento cards data ─── */
const bentoCards = [
  {
    id: 'hero',
    size: 'wide',
    icon: '🎯',
    category: 'Core Strength',
    bg: 'var(--dark-brown)',
    dark: true,
    skills: ['Brand Strategy', 'Digital Marketing', 'Content Strategy', 'Campaign Planning'],
  },
  {
    id: 'paid',
    size: 'normal',
    icon: '💰',
    category: 'Paid Media',
    bg: 'var(--warm-white)',
    skills: ['Google Ads (SEM)', 'Meta Ads', 'Performance Optimisation', 'Conversion Bidding'],
  },
  {
    id: 'social',
    size: 'normal',
    icon: '📱',
    category: 'Social Media',
    bg: '#fdf6ef',
    skills: ['Organic Strategy', 'Community Building', 'Content Calendar', 'Brand Voice'],
  },
  {
    id: 'brand',
    size: 'normal',
    icon: '✦',
    category: 'Brand & Creative',
    bg: '#f5efe6',
    skills: ['Visual Identity', 'Tone of Voice', 'Copywriting', 'Storytelling'],
  },
  {
    id: 'research',
    size: 'normal',
    icon: '🔍',
    category: 'Research & Insight',
    bg: 'var(--warm-white)',
    skills: ['Consumer Persona', 'Competitive Analysis', 'Search Intent', 'Market Research'],
  },
  {
    id: 'seo',
    size: 'wide',
    icon: '📈',
    category: 'SEO & Analytics',
    bg: '#f0f7f4',
    skills: ['On-Page SEO', 'Keyword Research', 'GA4 Reporting', 'Performance Dashboards'],
  },
];

const Skills = () => {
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
    <section id="skills" className="skills">
      <div className="skills__blob skills__blob--1" />
      <div className="skills__blob skills__blob--2" />

      <div className="container" ref={ref}>

        {/* Header */}
        <div className="skills__header">
          <p className="section-label">What I Bring</p>
          <h2 className="section-title">My Skills</h2>
          <p className="skills__subtitle">Where creativity meets strategy.</p>
        </div>

        {/* ── Bento Grid ── */}
        <div className="bento">
          {bentoCards.map((card, i) => (
            <div
              key={card.id}
              className={`bento__card bento__card--${card.size} ${card.dark ? 'bento__card--dark' : ''}`}
              style={{ background: card.bg, animationDelay: `${i * 0.1}s` }}
            >
              <div className="bento__card-top">
                <span className="bento__icon">{card.icon}</span>
                <span className="bento__category">{card.category}</span>
              </div>
              <ul className="bento__skills">
                {card.skills.map((s) => (
                  <li key={s} className="bento__skill">
                    <span className="bento__dot" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* ── Tools & Platforms ── */}
        <div className="skills__tools">
          <div className="skills__tools-header">
            <p className="skills__tools-title">Tools & Platforms</p>
            <p className="skills__tools-sub">Platforms I work with regularly</p>
          </div>
          <div className="skills__logos">
            {tools.map((t) => (
              <div key={t.name} className="tool-chip" style={{ '--tool-bg': t.bg }}>
                <div className="tool-chip__icon-wrap">
                  <img
                    src={t.logo}
                    alt={t.name}
                    className="tool-chip__logo"
                    onError={(e) => { e.target.style.display = 'none'; }}
                  />
                </div>
                <span className="tool-chip__name">{t.name}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Skills;