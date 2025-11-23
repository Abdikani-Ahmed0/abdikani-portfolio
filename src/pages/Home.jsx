import React from 'react';
import Hero from '../components/Hero';

export default function Home() {
  // Render the Hero component only to avoid duplication of hero markup
  return <Hero />;
}
