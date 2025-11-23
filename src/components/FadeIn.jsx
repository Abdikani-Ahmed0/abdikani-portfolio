// FadeIn.jsx (restored simple implementation)
import React, { useRef, useEffect, useState } from 'react';
import './fadein.css';

export default function FadeIn({ children, className = '' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`fade-in-section ${visible ? 'show' : ''} ${className}`}
    >
      {children}
    </div>
  );
}
