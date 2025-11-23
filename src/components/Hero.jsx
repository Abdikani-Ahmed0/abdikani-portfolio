import React from 'react';
import { Link } from 'react-router-dom';
import { Linkedin, Github } from 'lucide-react';
import './Hero.css';
import HomePreviews from './HomePreviews';
import useReveal from '../hooks/useReveal';
import './reveal.css';

export default function Hero() {
  return (
    <>
  <section className="page-section hero-section">
    { /* attach reveal refs to the headline and tagline */ }
    <h1 ref={useReveal()}>Hi, I’m Abdikani Ahmed Abdi.</h1>
    <p className="hero-tagline" ref={useReveal()}>A passionate IT professional, front-end developer, and WordPress expert who loves turning ideas into modern, secure, and high-performing digital experiences.</p>

        <p style={{maxWidth: 820, margin: '1.25rem auto 0'}}>
          I specialize in building clean, responsive, and user-focused websites using HTML, CSS, JavaScript, React, and WordPress. I’ve successfully built and managed multiple professional websites, including e-commerce and directory platforms that help businesses grow online.
        </p>

        <p className="hero-quote" style={{marginTop: 12, fontStyle: 'italic', color: 'var(--muted)'}}>
          “Building the future through creativity, code, and cybersecurity.”
        </p>

        <p style={{maxWidth: 760, margin: '0.75rem auto 0', color: 'var(--muted)'}}>
          🚀 I’m driven by curiosity and continuous learning — always exploring new ways to combine technology, security, and innovation to make a real impact in the digital world.
        </p>

        <div style={{marginTop: 20, display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap'}}>
          <Link to="/projects" className="btn reveal" ref={useReveal()}>View My Work</Link>
          <a className="btn reveal" href="mailto:faantaastik10@gmail.com" aria-label="Email Abdikani" ref={useReveal()}>Email: faantaastik10@gmail.com</a>
        </div>

        <div style={{marginTop: 14}}>
          <a href="https://linkedin.com/in/abdikani-ahmed-abdi-06ba29184" target="_blank" rel="noreferrer" className="social-link" aria-label="LinkedIn profile">
            <Linkedin size={16} aria-hidden="true" />
            <span>LinkedIn</span>
          </a>
          <span style={{margin: '0 8px', color: 'var(--muted)'}} aria-hidden="true">•</span>
          <a href="https://github.com/Abdikani-Ahmed0" target="_blank" rel="noreferrer" className="social-link" aria-label="GitHub profile">
            <Github size={16} aria-hidden="true" />
            <span>GitHub</span>
          </a>
        </div>
    </section>
    <HomePreviews />
    </>
  );
}
