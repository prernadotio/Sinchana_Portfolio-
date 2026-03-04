import React, { useEffect, useRef } from 'react';
import '../styles/About.css';

const stats = [
  { num: '6+',  label: 'Projects',      icon: '📁' },
  { num: '2+',  label: 'Years Learning', icon: '📚' },
  { num: '∞',   label: 'Ideas',          icon: '💡' },
];

const tags = [
  'Brand Strategy', 'Content Marketing', 'Paid Ads', 'Social Media',
  'SEO', 'Storytelling', 'Consumer Insight', 'Creative Direction',
];

const About = () => {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) ref.current?.classList.add('visible'); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="about">
      {/* Subtle background blobs */}
      <div className="about__blob about__blob--1" />
      <div className="about__blob about__blob--2" />

      <div className="container about__inner" ref={ref}>

        {/* ── LEFT COLUMN ── */}
        <div className="about__left">

          {/* Header */}
          <div className="about__heading-block">
            <p className="section-label">About Me</p>
            <h2 className="about__title">Who Am I?</h2>
            <div className="about__title-line" />
          </div>

          {/* Quote card */}
          <div className="about__quote-card">
            <span className="about__quote-mark">"</span>
            <p className="about__quote-text">
              I see ideas where others see ordinary things.
            </p>
          </div>

          {/* Stats row */}
          <div className="about__stats">
            {stats.map((s) => (
              <div key={s.label} className="about__stat">
                <span className="about__stat-icon">{s.icon}</span>
                <span className="about__stat-num">{s.num}</span>
                <span className="about__stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── RIGHT COLUMN ── */}
        <div className="about__right">

          {/* Bio */}
          <div className="about__bio-block">
            <p className="about__bio">
              I'm <strong>Sinchana Poojary</strong> — a digital marketing strategist
              who turns thoughts into visuals, feelings into concepts, and imagination
              into something real. Currently pursuing my PG in Digital Marketing at
              <strong> IIDE The Digital School, Mumbai</strong>.
            </p>
            <p className="about__bio">
              My strength lies at the intersection of creativity and strategy — crafting
              brand stories that connect, campaigns that convert, and content that
              genuinely resonates with audiences. Whether it's a brand book for Cetaphil
              or a paid search strategy for Farmdidi, I bring curiosity and depth to
              every brief.
            </p>
          </div>

          {/* Divider */}
          <div className="about__divider" />

          {/* Expertise tags */}
          <div className="about__expertise">
            <p className="about__expertise-title">Areas of Expertise</p>
            <div className="about__tags">
              {tags.map((tag) => (
                <span key={tag} className="about__tag">{tag}</span>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;