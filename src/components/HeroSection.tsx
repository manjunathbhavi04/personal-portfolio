
import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Github, Code } from 'lucide-react';

const HeroSection = () => {
  return (
    <section id="home" className="min-h-screen flex items-center pt-16 bg-gradient-to-b from-background to-muted/50 scroll-m-20">
      <div className="section-container flex flex-col-reverse md:flex-row items-center justify-between gap-8">
        <div className="w-full md:w-3/5 space-y-6 animate-fade-in">
          <p className="text-accent font-medium">Hello, I'm</p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
            Bhavi Manjunath
          </h1>
          <h2 className="text-2xl sm:text-3xl font-semibold text-muted-foreground">
            Software Developer at <span className="gradient-text">Tech Mahindra</span>
          </h2>
          
          <p className="text-lg max-w-lg text-muted-foreground">
            Building exceptional digital experiences with clean code and modern frameworks.
            Focused on creating efficient backend solutions and intuitive interfaces.
          </p>
          
          <div className="flex flex-wrap gap-4 pt-4">
            <Button className="gap-2" size="lg" asChild>
              <a href="#contact">
                Get in Touch <ArrowRight size={16} />
              </a>
            </Button>
            <Button variant="outline" className="gap-2" size="lg" asChild>
              <a href="https://github.com/manjunathbhavi04" target="_blank" rel="noopener noreferrer">
                <Github size={16} /> GitHub
              </a>
            </Button>
            <Button variant="outline" className="gap-2" size="lg" asChild>
              <a href="https://leetcode.com/u/manjunathbhavi" target="_blank" rel="noopener noreferrer">
                <Code size={16} /> LeetCode
              </a>
            </Button>
          </div>
        </div>
        
        <div className="w-full md:w-2/5 flex justify-center">
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-gradient-to-br from-accent to-blue-500 p-1">
            <div className="absolute inset-1 rounded-full bg-background flex items-center justify-center overflow-hidden">
              {/* Placeholder for profile image */}
              <div className="text-8xl font-bold gradient-text">B</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
