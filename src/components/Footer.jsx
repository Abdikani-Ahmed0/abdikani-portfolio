import React from 'react';
import './Footer.css';
import useReveal from '../hooks/useReveal';
import './reveal.css';
import { FileText, Phone } from 'lucide-react';
const cvPath = '/AbdikaniCv.pdf';

export default function Footer() {
  return (
    <footer className="site-footer reveal" ref={useReveal()}>
      <div className="container">
        <p>© {new Date().getFullYear()} Abdikani. All rights reserved.</p>
        <p>
          <a href={cvPath} download="AbdikaniCv.pdf" className="social-link" aria-label="Download CV">
            <FileText size={16} aria-hidden="true" /> <span>Download CV</span>
          </a>
          <span aria-hidden="true"> <span style={{margin: '0 8px', color: 'var(--muted)'}}>•</span> </span>
          <a href="https://wa.me/252613056964" target="_blank" rel="noreferrer" className="social-link" aria-label="WhatsApp contact">
            <Phone size={16} aria-hidden="true" /> <span>WhatsApp</span>
          </a>
        </p>

      </div>
    </footer>
  );
}
