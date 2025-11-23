import React, { useState } from 'react';
import projects from '../assets/data/projects.json';
import './Projects.css';
import useReveal from '../hooks/useReveal';
import '../components/reveal.css';

export default function Projects() {
  const [selected, setSelected] = useState(null);

  // lock body scroll while modal is open
  React.useEffect(() => {
    if (!selected) return;
    const prior = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prior; };
  }, [selected]);

  return (
    <section className="page-section">
  <h2 className='section-title reveal' ref={useReveal()}>Projects</h2>
      <div className="projects-grid">
        {projects.map((p, i) => {
          const revealRef = useReveal();
          return (
            <article
              className="project-card reveal"
              key={p.id}
              ref={revealRef}
              style={{ '--delay': `${i * 60}ms` }}
            >
              {p.image && (
                  <div className="project-image">
                    <picture>
                      {/\.(jpe?g|png)$/i.test(p.image) ? (
                        <source type="image/webp" srcSet={`${p.image.replace(/\.(jpg|jpeg|png)$/,'')}-480.webp 480w, ${p.image.replace(/\.(jpg|jpeg|png)$/,'')}-800.webp 800w, ${p.image.replace(/\.(jpg|jpeg|png)$/,'')}-1200.webp 1200w`} sizes="(max-width:720px) 100vw, 33vw" />
                      ) : null}
                      <img src={p.image} alt={p.title} loading="lazy" decoding="async" />
                    </picture>
                  </div>
              )}
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <button className="view-btn" onClick={() => setSelected(p)}>View</button>
            </article>
          );
        })}
      </div>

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
