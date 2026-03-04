import React, { useEffect, useRef } from 'react';
import '../styles/Education.css';

const educations = [
  {
    year: '2020',
    degree: 'Higher Secondary Education (HSC)',
    institution: "Little Angels' High School",
    icon: '🏫',
    tag: 'Pass Out',
    details: 'Foundation years — building discipline, communication, and a curiosity-first mindset.',
    featured: false,
  },
  {
    year: 'April 2025',
    degree: 'Bachelor of Marketing Studies (Marketing)',
    institution: "University — Bachelor's Program",
    icon: '🎓',
    tag: 'Graduated',
    details: 'Core marketing fundamentals, consumer behavior, market research, and brand management.',
    featured: false,
  },
  {
    year: 'June 2025',
    degree: 'PG in Digital Marketing',
    institution: 'IIDE The Digital School, Mumbai',
    icon: '📱',
    tag: 'Current',
    details: 'Advanced digital strategy, paid media, SEO/SEM, social media marketing, analytics, and brand communication.',
    featured: true,
  },
];

const Education = () => {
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
    <section id="education" className="education">
      <div className="edu__blob edu__blob--1" />
      <div className="edu__blob edu__blob--2" />

      <div className="container" ref={ref}>

        <div className="edu__header">
          <p className="section-label">My Journey</p>
          <h2 className="section-title">Education</h2>
          <p className="edu__subtitle">The path that shaped my thinking.</p>
        </div>

        {/* Timeline */}
        <div className="edu__timeline">
          {educations.map((edu, i) => (
            <div
              key={i}
              className={`edu__item ${edu.featured ? 'edu__item--featured' : ''}`}
              style={{ animationDelay: `${i * 0.18}s` }}
            >
              {/* Year pill */}
              <div className="edu__year-col">
                <span className="edu__year">{edu.year}</span>
                {i < educations.length - 1 && <div className="edu__connector" />}
              </div>

              {/* Card */}
              <div className="edu__card">
                <div className="edu__card-top">
                  <span className="edu__icon">{edu.icon}</span>
                  <span className={`edu__tag ${edu.featured ? 'edu__tag--featured' : ''}`}>
                    {edu.tag}
                  </span>
                </div>
                <h3 className="edu__degree">{edu.degree}</h3>
                <p className="edu__institution">{edu.institution}</p>
                <p className="edu__details">{edu.details}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Education;