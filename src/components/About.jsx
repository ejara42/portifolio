import React from 'react';
import { portfolioData } from '../data';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="py-24 bg-surface/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-primary font-bold tracking-wider uppercase text-sm mb-2">About Me</h2>
              <h3 className="text-4xl font-bold mb-6">Building The Future</h3>
              <p className="text-lg text-textMuted leading-relaxed">
                {portfolioData.hero.description}
              </p>
            </div>

             <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-primary">
                <h4 className="font-bold text-xl mb-2 text-white">Future Ambition</h4>
                <p className="text-textMuted">
                  To become a leading Cybersecurity Engineer, building robust and impenetrable systems that protect vital infrastructure in an ever-evolving digital landscape.
                </p>
             </div>
          </motion.div>

          {/* Placeholder for an artistic abstract graphic representing security/code */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="aspect-square rounded-full flex items-center justify-center relative"
          >
            <div className="absolute inset-0 rounded-full border-2 border-primary/20 animate-spin-slow" />
            <div className="absolute inset-8 rounded-full border-2 border-primary/40 border-dashed animate-reverse-spin" />
            <div className="absolute inset-16 rounded-full border border-white/10 glass-panel flex items-center justify-center">
               <span className="text-primary font-bold text-2xl px-8 text-center">Cybersecurity <br/> & Engineering</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
