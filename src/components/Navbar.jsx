import React from 'react';

export default function Navbar() {
  return (
    <nav className="fixed w-full top-0 z-50 glass-panel border-b border-white/5 bg-background/80">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <a href="#" className="text-2xl font-bold tracking-tighter text-primary">
          EJARA<span className="text-textMain">.</span>
        </a>
        
        <div className="hidden md:flex items-center space-x-8">
          <a href="#home" className="text-sm font-medium hover:text-primary transition-colors">Home</a>
          <a href="#services" className="text-sm font-medium hover:text-primary transition-colors">Services</a>
          <a href="#about" className="text-sm font-medium hover:text-primary transition-colors">About Me</a>
          <a href="#portfolio" className="text-sm font-medium hover:text-primary transition-colors">Portfolio</a>
          <a href="#contact" className="text-sm font-medium hover:text-primary transition-colors">Contact Me</a>
          <a href="#contact" className="px-6 py-2.5 bg-primary text-white text-sm font-medium rounded-full shadow-lg shadow-primary/25 hover:bg-orange-600 transition-all">
            Hire Me
          </a>
        </div>
      </div>
    </nav>
  );
}
