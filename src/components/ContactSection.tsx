
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Mail, Phone, Github, Code } from 'lucide-react';

const ContactSection = () => {
  return (
    <section id="contact" className="py-16 sm:py-24 scroll-m-20">
      <div className="section-container">
        <h2 className="section-heading">Get In Touch</h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <p className="text-lg">
              Feel free to contact me for any questions, project ideas, or just to say hello!
              I'm always open to discussing new projects and opportunities.
            </p>
            
            <div className="space-y-4 mt-8 stagger-animation">
              <Card className="border hover:border-accent/50 transition-all">
                <CardContent className="flex items-center gap-4 p-4">
                  <div className="bg-accent/10 p-3 rounded-full">
                    <Mail className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <a 
                      href="mailto:manjunathbhavi890@gmail.com" 
                      className="font-medium hover:text-accent transition-colors"
                    >
                      manjunathbhavi890@gmail.com
                    </a>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="border hover:border-accent/50 transition-all">
                <CardContent className="flex items-center gap-4 p-4">
                  <div className="bg-accent/10 p-3 rounded-full">
                    <Phone className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Phone</p>
                    <a 
                      href="tel:+919502116812" 
                      className="font-medium hover:text-accent transition-colors"
                    >
                      +91 9502116812
                    </a>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="border hover:border-accent/50 transition-all">
                <CardContent className="flex items-center gap-4 p-4">
                  <div className="bg-accent/10 p-3 rounded-full">
                    <Github className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">GitHub</p>
                    <a 
                      href="https://github.com/manjunathbhavi04" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="font-medium hover:text-accent transition-colors"
                    >
                      github.com/manjunathbhavi04
                    </a>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="border hover:border-accent/50 transition-all">
                <CardContent className="flex items-center gap-4 p-4">
                  <div className="bg-accent/10 p-3 rounded-full">
                    <Code className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">LeetCode</p>
                    <a 
                      href="https://leetcode.com/u/manjunathbhavi" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="font-medium hover:text-accent transition-colors"
                    >
                      leetcode.com/u/manjunathbhavi
                    </a>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
          
          <div>
            <Card className="border hover:border-accent/50 transition-all">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-6">Send Me a Message</h3>
                <form className="space-y-4">
                  <div className="grid gap-4">
                    <div>
                      <Input placeholder="Your Name" className="bg-background" />
                    </div>
                    <div>
                      <Input placeholder="Your Email" type="email" className="bg-background" />
                    </div>
                  </div>
                  <div>
                    <Input placeholder="Subject" className="bg-background" />
                  </div>
                  <div>
                    <Textarea 
                      placeholder="Your Message" 
                      className="min-h-[120px] bg-background"
                    />
                  </div>
                  <Button type="submit" className="w-full">
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
