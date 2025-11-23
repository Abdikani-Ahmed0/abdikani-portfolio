import React from 'react';
import './Skills.css';
import useReveal from '../hooks/useReveal';
import '../components/reveal.css';
import { Code, Server } from 'lucide-react';

const groups = [
  {
    title: 'Programming & Development',
    items: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Python', 'C#', 'SQL', 'VB']
  },
  {
    title: 'WordPress & Digital Innovation',
    items: ['WordPress development', 'E-commerce setup', 'Website management', 'SEO', 'Digital strategy']
  },
  {
    title: 'Networking & Cybersecurity',
    items: ['Network fundamentals', 'System security', 'Infrastructure setup', 'Threat awareness']
  },
  {
    title: 'Tools & Productivity',
    items: ['GitHub', 'VS Code', 'Microsoft Office Suite', 'Teamwork', 'Mentoring']
  }
];

export default function Skills() {
  const icons = {
    'Programming & Development': <Code size={18} aria-hidden="true" />,
    'WordPress & Digital Innovation': <Server size={18} aria-hidden="true" />,
    'Networking & Cybersecurity': <ShieldIcon />,
    'Tools & Productivity': <WrenchIcon />
  };

  return (
    <section className="page-section">
  <h2 className='section-title reveal' ref={useReveal()}>Skills</h2>
      <div className="skills-groups">
        {groups.map((g, idx) => (
          <div key={g.title} className="skill-group">
            <h3 className="group-header">{icons[g.title]}<span>{g.title}</span></h3>
            <div className="skill-list">
              {g.items.map(item => (
                <span key={item} className="skill-pill">{item}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ShieldIcon(){
  // use inline SVG fallback for shield if lucide name differs
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M12 2L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-3z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M8 11l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function WrenchIcon(){
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M21.7 13.35l-2.35-2.35a4.5 4.5 0 00-6.36-6.36L8.5 9.5l-3 3 6.46 6.46 3-3 4.74-4.61a2 2 0 001.99-.1z" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}
