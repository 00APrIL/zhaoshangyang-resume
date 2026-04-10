'use client';

import { useEffect, useState } from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Awards from './components/Awards';
import LabPhotos from './components/LabPhotos';
import Contact from './components/Contact';
import Navigation from './components/Navigation';

export default function Home() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <main className="min-h-screen bg-[#f5f4ed]">
      <Navigation />
      <div className={isLoaded ? 'opacity-100' : 'opacity-0'}>
        <Hero />
        <About />
        <Projects />
        <Awards />
        <LabPhotos />
        <Contact />
      </div>
    </main>
  );
}
