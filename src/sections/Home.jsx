import React, { useEffect, useRef } from 'react';
import '../styles/Home.css';

const Home = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) el.classList.add('visible'); },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="home">
      <div className="home__orb home__orb--1" />
      <div className="home__orb home__orb--2" />

      <div className="home__inner" ref={heroRef}>
        <div className="home__text">
          <p className="home__eyebrow">♡ Social Media Strategist</p>
          <h1 className="home__name">
            <span className="home__name-line">Sinchana</span>
            <span className="home__name-line home__name-line--accent">Poojary</span>
          </h1>
          <p className="home__tagline">
            <em>Learning today. Marketing Tomorrow's trends.</em>
          </p>
          <p className="home__desc">
            I see ideas where others see ordinary things. I turn thoughts into visuals,
            feelings into concepts, and imagination into something real.
          </p>
          <div className="home__cta">
            <button className="home__btn home__btn--primary" onClick={() => scrollTo('projects')}>
              View Projects
            </button>
            <button className="home__btn home__btn--secondary" onClick={() => scrollTo('contact')}>
              Get in Touch
            </button>
          </div>
        </div>

        <div className="home__visual">
          {/* Wrapper keeps badges OUTSIDE the clipped frame */}
          <div className="home__photo-wrapper">
            <div className="home__photo-frame">
              {/* ✅ Apni photo yahan lagao */}
              {/* Option 1 - Online link: src="https://your-image-link.com/photo.jpg" */}
              {/* Option 2 - Local file:  src={require('../assets/sinchana.jpg')}    */}
              <img
                src="../../public/hrfeurhf.jpeg"
                alt="Sinchana Poojary"
                className="home__photo-img"
              />
            </div>

            {/* Badges are siblings of frame, NOT children — so overflow:hidden doesn't clip them */}
            <div className="home__badge home__badge--1">✦ Brand Strategy</div>
            <div className="home__badge home__badge--2">✦ Digital Marketing</div>
            <div className="home__badge home__badge--3">♡ Creative</div>
          </div>
        </div>
      </div>

      <div className="home__scroll-hint" onClick={() => scrollTo('about')}>
        <span>Scroll</span>
        <div className="home__scroll-line" />
      </div>
    </section>
  );
};

export default Home;