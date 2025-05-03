
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { User, MapPin, Building, GraduationCap } from 'lucide-react';

const AboutSection = () => {
  return (
    <section id="about" className="bg-muted/30 py-16 sm:py-24 scroll-m-20">
      <div className="section-container">
        <h2 className="section-heading">About Me</h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-6 animate-fade-right">
            <p className="text-lg">
              I'm a passionate software developer from Karnataka, India, currently working at Tech Mahindra.
              I specialize in building robust backend solutions with Java and Spring Boot, and creating
              responsive user interfaces with modern web technologies.
            </p>
            
            <p className="text-lg">
              With a strong foundation in data structures and algorithms, I enjoy solving complex problems
              and implementing efficient solutions. I'm constantly learning and exploring new technologies
              to enhance my skills and stay updated with industry trends.
            </p>

            <p className="text-lg">
              When I'm not coding, I enjoy participating in coding contests, contributing to open-source 
              projects, and expanding my technical knowledge through continuous learning.
            </p>
          </div>
          
          <div className="space-y-4 stagger-animation">
            <Card className="border border-border hover:border-accent/50 transition-colors">
              <CardContent className="flex items-center gap-4 p-4">
                <div className="bg-accent/10 p-3 rounded-full">
                  <User className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Name</p>
                  <p className="font-medium">Bhavi Manjunath</p>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border border-border hover:border-accent/50 transition-colors">
              <CardContent className="flex items-center gap-4 p-4">
                <div className="bg-accent/10 p-3 rounded-full">
                  <MapPin className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Location</p>
                  <p className="font-medium">Karnataka, India</p>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border border-border hover:border-accent/50 transition-colors">
              <CardContent className="flex items-center gap-4 p-4">
                <div className="bg-accent/10 p-3 rounded-full">
                  <Building className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Currently At</p>
                  <p className="font-medium">Tech Mahindra</p>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border border-border hover:border-accent/50 transition-colors">
              <CardContent className="flex items-center gap-4 p-4">
                <div className="bg-accent/10 p-3 rounded-full">
                  <GraduationCap className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Education</p>
                  <p className="font-medium">BGS Institute of Technology</p>
                  <p className="text-sm">CGPA: 8.9</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
