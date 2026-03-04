import React, { useEffect, useRef, useState } from 'react';
import '../styles/Contact.css';

const Contact = () => {
  const ref = useRef(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) ref.current?.classList.add('visible'); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const copyEmail = () => {
    navigator.clipboard.writeText('sinchanapoojary27@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="contact">
      <div className="contact__bg" />
      <div className="container" ref={ref}>
        <div className="contact__inner">
          <div className="contact__left">
            <p className="section-label">Let's Connect</p>
            <h2 className="contact__heading">
              Let's build<br />
              <span className="contact__heading-outline">something great</span>
            </h2>
            <p className="contact__tagline">
              Whether it's a brand story, a campaign idea, or just a conversation about
              marketing — I'm always open to meaningful connections.
            </p>

            <div className="contact__links">
              <a href="mailto:sinchanapoojary27@gmail.com" className="contact__link contact__link--email">
                <span className="contact__link-icon">✉</span>
                <span>sinchanapoojary27@gmail.com</span>
              </a>
              <a href="https://www.linkedin.com/in/sinchana-poojary-44270825b?utm_source=share_via&utm_content=profile&utm_medium=member_ios" target="_blank" rel="noopener noreferrer" className="contact__link">
                <span className="contact__link-icon">in</span>
                <span>LinkedIn Profile</span>
              </a>
              <a href="https://www.instagram.com/sinchana.27?igsh=ZHdscWdod2lhdGV0&utm_source=qr" target="_blank" rel="noopener noreferrer" className="contact__link">
                <span className="contact__link-icon">◎</span>
                <span>@sinchana_poojary</span>
              </a>
            </div>

            <button className="contact__copy-btn" onClick={copyEmail}>
              {copied ? '✓ Email Copied!' : 'Copy Email Address'}
            </button>
          </div>

          <div className="contact__right">
            <div className="contact__card">
              <div className="contact__card-icon">♡</div>
              <h3 className="contact__card-title">Open to Opportunities</h3>
              <p className="contact__card-text">
                I'm actively looking for roles in digital marketing, brand strategy,
                and content management. Let's create something meaningful together.
              </p>
              <div className="contact__availability">
                <span className="contact__dot" />
                Available for opportunities
              </div>
            </div>

            <div className="contact__deco">
              <div className="contact__deco-ring" />
              <div className="contact__deco-hearts">
                <span>♡</span><span>♡</span><span>♡</span>
              </div>
            </div>
          </div>
        </div>

        <footer className="contact__footer">
          <p>Crafted with ♡ by <strong>Sinchana Poojary</strong> · 2025</p>
          <p className="contact__footer-sub">Learning today. Marketing Tomorrow's trends.</p>
        </footer>
      </div>
    </section>
  );
};

export default Contact;