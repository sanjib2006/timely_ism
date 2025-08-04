
'use client';

import { Github, Linkedin, Mail } from 'lucide-react';

const socialLinks = [
  {
    href: 'https://github.com/sanjib2006',
    icon: Github,
    label: 'GitHub',
  },
  {
    href: 'https://linkedin.com/in/sanjib-behera06',
    icon: Linkedin,
    label: 'LinkedIn',
  },
  {
    href: 'mailto:24je0688@iitism.ac.in',
    icon: Mail,
    label: 'Email',
  },
];

export function Footer() {
  return (
    <footer className="w-full py-6 px-4 md:px-6 border-t border-white/10 mt-12">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-4">
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Timely@ISM. A personal unofficial project.
        </p>
        <div className="flex items-center gap-4">
          {socialLinks.map(({ href, icon: Icon, label }) => (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Icon className="h-5 w-5" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
