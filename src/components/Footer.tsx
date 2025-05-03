
import React from 'react';
import { Github, Mail, Code } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-muted py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <a href="#home" className="text-xl font-bold">
              <span className="gradient-text">Bhavi.</span>
            </a>
            <p className="mt-2 text-muted-foreground">
              Software Developer specializing in Java & Spring Boot
            </p>
          </div>
          
          <div>
            <p className="mb-2 font-medium">Quick Links</p>
            <nav>
              <ul className="flex flex-wrap gap-x-6 gap-y-2">
                <li><a href="#home" className="hover:text-accent transition-colors text-sm">Home</a></li>
                <li><a href="#about" className="hover:text-accent transition-colors text-sm">About</a></li>
                <li><a href="#skills" className="hover:text-accent transition-colors text-sm">Skills</a></li>
                <li><a href="#projects" className="hover:text-accent transition-colors text-sm">Projects</a></li>
                <li><a href="#contact" className="hover:text-accent transition-colors text-sm">Contact</a></li>
              </ul>
            </nav>
          </div>
          
          <div>
            <p className="mb-2 font-medium">Connect</p>
            <div className="flex gap-4">
              <a 
                href="https://github.com/manjunathbhavi04" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-secondary/50 hover:bg-accent/20 p-2 rounded-full transition-colors"
              >
                <Github className="h-5 w-5" />
              </a>
              <a 
                href="mailto:manjunathbhavi890@gmail.com" 
                className="bg-secondary/50 hover:bg-accent/20 p-2 rounded-full transition-colors"
              >
                <Mail className="h-5 w-5" />
              </a>
              <a 
                href="https://leetcode.com/u/manjunathbhavi" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-secondary/50 hover:bg-accent/20 p-2 rounded-full transition-colors"
              >
                <Code className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-border mt-8 pt-6 text-center text-sm text-muted-foreground">
          <p>© {currentYear} Bhavi Manjunath. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
