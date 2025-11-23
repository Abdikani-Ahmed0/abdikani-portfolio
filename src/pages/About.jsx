import React from 'react';
import './About.css';
import useReveal from '../hooks/useReveal';
import '../components/reveal.css';
const cvPath = '/AbdikaniCv.pdf';

export default function About() {
  return (
    <section className="page-section">
  <h2 className='section-title reveal' ref={useReveal()}>About Me</h2>
      <div className="about-wrap">
            <picture>
              <source type="image/webp" srcSet="/images/profile-480.webp 480w, /images/profile-800.webp 800w" sizes="120px" />
              <img className="about-avatar" src="/images/profile.jpg" alt="Abdikani Ahmed Abdi" loading="lazy" decoding="async" />
            </picture>
          <div className="about-bio">
            <p>I’m Abdikani Ahmed Abdi, an Information Technology graduate with a strong foundation in programming, web development, networking, and cybersecurity.</p>

            <p>My journey began with a deep curiosity about how technology works — and over time, it grew into a professional passion for creating smart, secure, and innovative solutions that empower users.</p>

            <p>During university, I studied a wide range of programming languages — Python, C#, VB, SQL, HTML, CSS, and JavaScript — and later mastered React.js for front-end development. I’m also an expert in WordPress, where I’ve built and launched several professional websites, including Macmacaan Store and Casri Electronic.</p>

            <p>My interests extend beyond development to networking and cybersecurity, where I focus on system protection, network fundamentals, and digital transformation. I believe that technology should not only be creative — but also safe and reliable.</p>

            <p>My goal is to grow as a developer and cybersecurity specialist, contribute to the future of digital innovation, and continue mentoring others in their IT journey.</p>
        
             <a
               href={cvPath}
               className="btn primary"
               download ="AbdikaniCv.pdf"
               aria-label="Download CV"
            >
              Download CV
            </a>


              <div className="skills-inline">
                <span className="pill">React.js</span>
                <span className="pill">WordPress</span>
                <span className="pill">E-commerce</span>
                <span className="pill">Networking</span>
              </div>
          </div>
      </div>
    </section>
  );
}
