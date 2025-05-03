
import React from 'react';
import { useEffect } from 'react';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import SkillsSection from '@/components/SkillsSection';
import ProjectsSection from '@/components/ProjectsSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import ScrollToTop from '@/components/ScrollToTop';
import { ThemeProvider } from '@/components/ThemeProvider';
import { ThemeToggle } from '@/components/ThemeToggle';

const Index = () => {
  useEffect(() => {
    // Add page entrance animation
    document.body.classList.add('motion-safe:animate-fade-in');
    return () => {
      document.body.classList.remove('motion-safe:animate-fade-in');
    };
  }, []);

  return (
    <ThemeProvider defaultTheme="dark" storageKey="bhavi-theme-preference">
      <div className="min-h-screen bg-background transition-colors duration-300">
        <Header />
        <main className="relative z-10">
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <ContactSection />
        </main>
        <Footer />
        <ScrollToTop />
        <div className="fixed top-6 right-6 z-50">
          <ThemeToggle />
        </div>
      </div>
    </ThemeProvider>
  );
};

export default Index;
