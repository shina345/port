'use client';

import { useEffect } from 'react';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Projects from '@/components/Projects';
import Skills from '@/components/Skills';
import Testimonials from '@/components/Testimonials';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import ChatWidget from '@/components/ChatWidget';
import ThemeToggle from '@/components/ThemeToggle';

export default function Home() {
  useEffect(() => {
    // Initialize Socket.io connection
    fetch('/api/socket').catch(console.error);
  }, []);

  return (
    <main className="min-h-screen bg-gray-900">
      <ThemeToggle />
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Testimonials />
      <Contact />
      <Footer />
      <ChatWidget />
    </main>
  );
}