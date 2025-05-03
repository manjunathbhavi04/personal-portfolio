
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
import { ThemeToggle } from '@/components/ThemeToggle';

const Index = () => {
  useEffect(() => {
    // Add page entrance animation
    document.body.classList.add('motion-safe:animate-fade-in');

    // Add scroll-based animations
    const sections = document.querySelectorAll('section');
    
    const animateOnScroll = () => {
      sections.forEach((section) => {
        const sectionTop = section.getBoundingClientRect().top;
        const sectionHeight = section.getBoundingClientRect().height;
        const isVisible = sectionTop < window.innerHeight - sectionHeight / 5;
        
        if (isVisible) {
          section.classList.add('animate-fade-in');
          section.classList.add('opacity-100');
        }
      });
    };
    
    // Initial check for elements already in viewport
    animateOnScroll();
    
    // Add scroll event listener
    window.addEventListener('scroll', animateOnScroll);
    
    return () => {
      document.body.classList.remove('motion-safe:animate-fade-in');
      window.removeEventListener('scroll', animateOnScroll);
    };
  }, []);

  return (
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
  );
};

export default Index;
