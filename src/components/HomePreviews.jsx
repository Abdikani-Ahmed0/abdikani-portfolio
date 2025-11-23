import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import projects from '../assets/data/projects.json';
import { User, Zap, Briefcase, Mail, Code, Server } from 'lucide-react';
import './HomePreviews.css';

export default function HomePreviews() {
  const featured = projects.slice(0, 2);
  const [isMobile, setIsMobile] = useState(false);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 900px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener?.('change', update);
    window.addEventListener('resize', update);
    return () => {
      mq.removeEventListener?.('change', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const items = [
    'about',
    'projects',
    'skills',
    'contact'
  ];

  const prev = useCallback(() => setIndex(i => (i - 1 + items.length) % items.length), []);
  const next = useCallback(() => setIndex(i => (i + 1) % items.length), []);

  useEffect(() => {
    if (!isMobile) return;
    const onKey = (e) => {
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isMobile, prev, next]);

  // lock body scroll while modal is open
  useEffect(() => {
    if (!selected) return;
    const prior = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prior; };
  }, [selected]);

  return (
    <section className="home-previews page-section">
      {isMobile ? (
        <div className="mobile-carousel" role="region" aria-roledescription="carousel" aria-label="Homepage previews">
          <div className="carousel-frame">
            {items.map((it, i) => (
              <div key={it} className={`carousel-item ${i === index ? 'active' : ''}`} aria-hidden={i===index ? 'false' : 'true'}>
                {i === 0 && (
                  <article className="preview-card about-preview">
                    <div className="about-inner">
                      <picture>
                        {/\.(jpe?g|png)$/i.test('/images/profile.jpg') && (
                          <source type="image/webp" srcSet="/images/profile-480.webp 480w, /images/profile-800.webp 800w" sizes="80px" />
                        )}
                        <img className="about-thumb" src="/images/profile.jpg" alt="Abdikani" loading="lazy" decoding="async" />
                      </picture>
                      <div>
                        <h2><User size={18} aria-hidden="true" /> About Me</h2>
                        <p>I’m an IT graduate focused on web development, networking, and cybersecurity. I build smart, secure sites and mentor others to grow in tech.</p>
                        <Link to="/about" className="btn small">Read more about me</Link>
                      </div>
                    </div>
                  </article>
                )}
                {i === 1 && (
                  <div className="projects-preview preview-card">
                    <h2><Briefcase size={18} aria-hidden="true" /> Featured Projects</h2>
                    <div className="projects-grid">
                      {featured.map((p, idx) => (
                        <article className="project-card" key={p.id}>
                          <button type="button" onClick={() => setSelected(p)} className="project-media" aria-label={`Open ${p.title}`}>
                            <picture>
                              {/\.(jpe?g|png)$/i.test(p.image) ? (
                                <source type="image/webp" srcSet={`${p.image.replace(/\.(jpg|jpeg|png)$/,'')}-480.webp 480w, ${p.image.replace(/\.(jpg|jpeg|png)$/,'')}-800.webp 800w`} sizes="(max-width:720px) 100vw, 33vw" />
                              ) : null}
                              <img src={p.image} alt={p.title} loading="lazy" decoding="async" />
                            </picture>
                            <div className="project-overlay">
                              <div className="overlay-inner">
                                <strong className="overlay-title">{p.title}</strong>
                                <span className="overlay-cta">View</span>
                              </div>
                            </div>
                            </button>
                          <div className="project-body">
                            <h4>{p.title}</h4>
                            <p className="muted">{p.description}</p>
                              <div style={{marginTop: 8}}>
                              <button type="button" onClick={() => setSelected(p)} className="btn tiny" aria-label={`Open ${p.title}`}>View</button>
                            </div>
                          </div>
                        </article>
                      ))}
                    </div>
                    <div style={{marginTop: 12}}>
                      <Link to="/projects" className="btn small">See all projects</Link>
                    </div>
                  </div>
                )}
                {i === 2 && (
                  <article className="preview-card skills-preview">
                    <h2><Zap size={18} aria-hidden="true" /> Key Skills</h2>
                    <div className="skills-row">
                      <span className="skill-pill"><Code size={14} aria-hidden="true" /> React.js</span>
                      <span className="skill-pill"><Server size={14} aria-hidden="true" /> WordPress</span>
                      <span className="skill-pill"><Zap size={14} aria-hidden="true" /> Cybersecurity</span>
                    </div>
                    <Link to="/skills" className="btn small" aria-label="See more skills">See skills</Link>
                  </article>
                )}
                {i === 3 && (
                  <article className="preview-card contact-preview">
                    <h2><Mail size={18} aria-hidden="true" /> Let's work together</h2>
                    <p>Have a project or idea? I’m available for freelance and collaboration — let's build something great.</p>
                    <Link to="/contact" className="btn primary">Let's work together</Link>
                  </article>
                )}
              </div>
            ))}
          </div>
          <div className="carousel-controls">
            <button className="carousel-btn" onClick={prev} aria-label="Previous preview">◀</button>
            <div className="carousel-dots" aria-hidden="true">
              {items.map((_, i) => <button key={i} className={`dot ${i===index?'active':''}`} onClick={()=>setIndex(i)} aria-label={`Show preview ${i+1}`} />)}
            </div>
            <button className="carousel-btn" onClick={next} aria-label="Next preview">▶</button>
          </div>
        </div>
      ) : (
      <div className="previews-grid">
        <div className="left-col">
          <article className="preview-card about-preview">
            <div className="about-inner">
              <img className="about-thumb" src="/images/profile.jpg" alt="Abdikani" />
              <div>
                <h2><User size={18} aria-hidden="true" /> About Me</h2>
                <p>I’m an IT graduate focused on web development, networking, and cybersecurity. I build smart, secure sites and mentor others to grow in tech.</p>
                <Link to="/about" className="btn small">Read more about me</Link>
              </div>
            </div>
          </article>

          <div className="projects-preview preview-card">
            <h2><Briefcase size={18} aria-hidden="true" /> Featured Projects</h2>
            <div className="projects-grid">
              {featured.map((p, idx) => (
                <article className="project-card" key={p.id}>
                  <button type="button" onClick={() => setSelected(p)} className="project-media" aria-label={`Open ${p.title}`}>
                      <picture>
                        <source type="image/webp" srcSet={`${p.image.replace(/\.(jpg|jpeg|png)$/,'')}-480.webp 480w, ${p.image.replace(/\.(jpg|jpeg|png)$/,'')}-800.webp 800w`} sizes="(max-width:720px) 100vw, 33vw" />
                        <img src={p.image} alt={p.title} loading="lazy" decoding="async" />
                      </picture>
                    <div className="project-overlay" aria-hidden="false">
                      <div className="overlay-inner">
                        <strong className="overlay-title">{p.title}</strong>
                        <span className="overlay-cta">View</span>
                      </div>
                    </div>
                  </button>
                  <div className="project-body">
                    <h4>{p.title}</h4>
                    <p className="muted">{p.description}</p>
                    <div style={{marginTop: 8}}>
                      <button type="button" onClick={() => setSelected(p)} className="btn tiny" aria-label={`Open ${p.title}`}>View</button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <div style={{marginTop: 12}}>
              <Link to="/projects" className="btn small">See all projects</Link>
            </div>
          </div>
        </div>

        <div className="right-col">
          <article className="preview-card skills-preview">
            <h2><Zap size={18} aria-hidden="true" /> Key Skills</h2>
            <div className="skills-row">
              <span className="skill-pill"><Code size={14} aria-hidden="true" /> React.js</span>
              <span className="skill-pill"><Server size={14} aria-hidden="true" /> WordPress</span>
              <span className="skill-pill"><Zap size={14} aria-hidden="true" /> Cybersecurity</span>
            </div>
            <Link to="/skills" className="btn small" aria-label="See more skills">See skills</Link>
          </article>

          <article className="preview-card contact-preview">
            <h2><Mail size={18} aria-hidden="true" /> Let's work together</h2>
            <p>Have a project or idea? I’m available for freelance and collaboration — let's build something great.</p>
            <Link to="/contact" className="btn primary">Let's work together</Link>
          </article>
        </div>
      </div>
    )}

      {/* Modal Section */}
      {selected && (
        <div className="modal-overlay" onClick={() => setSelected(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <picture>
              {/\.(jpe?g|png)$/i.test(selected.image) ? (
                <source type="image/webp" srcSet={`${selected.image.replace(/\.(jpg|jpeg|png)$/,'')}-480.webp 480w, ${selected.image.replace(/\.(jpg|jpeg|png)$/,'')}-800.webp 800w, ${selected.image.replace(/\.(jpg|jpeg|png)$/,'')}-1200.webp 1200w`} sizes="100vw" />
              ) : null}
              <img src={selected.image} alt={selected.title} loading="lazy" decoding="async" />
            </picture>
            <h3>{selected.title}</h3>
            <p>{selected.description}</p>
            <button onClick={() => setSelected(null)}>Close</button>
          </div>
        </div>
      )}
    </section>
  );
}
