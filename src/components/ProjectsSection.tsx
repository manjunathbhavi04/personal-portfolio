
import React from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Github, ExternalLink } from 'lucide-react';
import autoCareImage from '@/assets/autocare-project.jpg';
import ecommerceImage from '@/assets/ecommerce-microservices.jpg';

interface ProjectCardProps {
  title: string;
  description: string;
  technologies: string[];
  image?: string;
  githubUrl?: string;
  liveUrl?: string;
  features?: string[];
}

const ProjectCard: React.FC<ProjectCardProps> = ({ 
  title, 
  description, 
  technologies, 
  image, 
  githubUrl, 
  liveUrl,
  features
}) => {
  return (
    <Card className="overflow-hidden border hover:border-accent/50 transition-all hover:shadow-lg">
      <div className="h-48 bg-muted flex items-center justify-center overflow-hidden">
        {image ? (
          <img 
            src={image} 
            alt={title} 
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="text-4xl font-bold text-muted-foreground/30">{title.charAt(0)}</div>
        )}
      </div>
      
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {technologies.map((tech, index) => (
            <Badge key={index} variant="secondary">{tech}</Badge>
          ))}
        </div>
        
        {features && features.length > 0 && (
          <div>
            <p className="font-medium mb-2">Key Features:</p>
            <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
              {features.map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>
      
      <CardFooter className="flex gap-2">
        {githubUrl && (
          <Button variant="outline" size="sm" className="gap-2" asChild>
            <a href={githubUrl} target="_blank" rel="noopener noreferrer">
              <Github size={16} /> GitHub
            </a>
          </Button>
        )}
        
        {liveUrl && (
          <Button size="sm" className="gap-2" asChild>
            <a href={liveUrl} target="_blank" rel="noopener noreferrer">
              <ExternalLink size={16} /> Live Demo
            </a>
          </Button>
        )}
      </CardFooter>
    </Card>
  );
};

const ProjectsSection = () => {
  const projects = [
    {
      title: "AutoCare Pro",
      description: "A full-stack vehicle service management system",
      technologies: ["Java", "Spring Boot", "MySQL", "JPA", "Thymeleaf", "REST API"],
      image: autoCareImage,
      githubUrl: "https://github.com/manjunathbhavi04/AutoCare-Pro",
      liveUrl: "https://bhavi-folio-showcase.lovable.app/",
      features: [
        "Create/manage service records",
        "Assign service advisors",
        "Auto-generate invoices",
        "Email integration"
      ]
    },
    {
      title: "FreeFlow Media",
      description: "YouTube-like frontend for streaming videos without ads",
      technologies: ["React", "RapidAPI", "CSS"],
      image: "/lovable-uploads/39fd4199-98b0-4c3f-b638-d80b60e42ea6.png",
      githubUrl: "https://github.com/manjunathbhavi04/FreeFlow-Media",
      liveUrl: "https://freeflowmedia.netlify.app/",
      features: [
        "Trending videos feed",
        "Search functionality",
        "Responsive video layout",
        "User-friendly interface"
      ]
    },
    {
      title: "Ecommerce Microservices",
      description: "Scalable microservices-based ecommerce platform with distributed architecture",
      technologies: ["Java", "Spring Boot", "REST API", "Microservices", "MySQL", "Flux"],
      image: ecommerceImage,
      githubUrl: "https://github.com/manjunathbhavi04",
      features: [
        "Distributed microservices architecture",
        "Product catalog management",
        "Order processing & payment",
        "Flux for inter-module communication"
      ]
    }
  ];

  return (
    <section id="projects" className="bg-muted/30 py-16 sm:py-24 scroll-m-20">
      <div className="section-container">
        <h2 className="section-heading">Featured Projects</h2>
        
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard 
              key={index}
              title={project.title}
              description={project.description}
              technologies={project.technologies}
              image={project.image}
              githubUrl={project.githubUrl}
              liveUrl={project.liveUrl}
              features={project.features}
            />
          ))}
        </div>
        
        <div className="mt-10 text-center">
          <p className="mb-5 text-lg">Discover more of my projects on GitHub</p>
          <Button size="lg" asChild>
            <a 
              href="https://github.com/manjunathbhavi04" 
              target="_blank" 
              rel="noopener noreferrer"
              className="gap-2"
            >
              <Github size={18} /> Visit GitHub Profile
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
