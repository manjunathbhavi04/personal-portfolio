
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Code } from 'lucide-react';

interface SkillCategoryProps {
  title: string;
  skills: string[];
}

const SkillCategory: React.FC<SkillCategoryProps> = ({ title, skills }) => {
  return (
    <Card className="border hover:border-accent/50 transition-all hover:shadow-md">
      <CardContent className="p-6">
        <h3 className="text-xl font-semibold mb-4 flex items-center">
          <Code className="mr-2 h-5 w-5 text-accent" />
          {title}
        </h3>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill, index) => (
            <span 
              key={index}
              className="px-3 py-1 bg-accent/10 text-accent rounded-full text-sm font-medium"
            >
              {skill}
            </span>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

const SkillsSection = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      skills: ["Java", "C++", "Python", "JavaScript"]
    },
    {
      title: "Backend Technologies",
      skills: ["Spring Boot", "REST APIs", "JPA", "Thymeleaf", "Mail Service"]
    },
    {
      title: "Web Development",
      skills: ["HTML", "CSS", "JavaScript", "React"]
    },
    {
      title: "Databases",
      skills: ["MySQL", "MongoDB"]
    },
    {
      title: "Cloud & DevOps",
      skills: ["AWS", "Git", "CI/CD"]
    },
    {
      title: "Tools & IDEs",
      skills: ["VS Code", "IntelliJ IDEA", "Eclipse", "Git"]
    }
  ];

  return (
    <section id="skills" className="py-16 sm:py-24 scroll-m-20">
      <div className="section-container">
        <h2 className="section-heading">My Skills</h2>
        
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 stagger-animation">
          {skillCategories.map((category, index) => (
            <SkillCategory 
              key={index} 
              title={category.title} 
              skills={category.skills} 
            />
          ))}
        </div>
        
        <div className="mt-12 p-6 bg-muted/50 rounded-lg">
          <h3 className="text-xl font-semibold mb-4">Certifications</h3>
          <div className="flex items-center gap-3 p-3 bg-background rounded-md border hover:border-accent/50 transition-all">
            <div className="p-2 bg-accent/10 rounded-md">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <div>
              <p className="font-medium">AWS Cloud Practitioner</p>
              <p className="text-sm text-muted-foreground">Amazon Web Services</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
