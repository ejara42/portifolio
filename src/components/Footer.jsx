import React from 'react';
import { portfolioData } from '../data';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 border-t border-white/5 bg-background text-center">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-textMuted text-sm">
          © {currentYear} {portfolioData.hero.name}. All rights reserved.
        </p>
        <div className="flex gap-6">
          {portfolioData.socials.map((social) => (
             <a 
               key={social.platform} 
               href={social.link}
               className="text-textMuted hover:text-primary text-sm transition-colors"
             >
               {social.platform}
             </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
