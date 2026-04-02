import React from 'react';
import { portfolioData } from '../data';
import { motion } from 'framer-motion';

export default function Services() {
  return (
    <section id="services" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-primary font-bold tracking-wider uppercase text-sm mb-2">My Expertise</h2>
          <h3 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/50">
            Services & Skills
          </h3>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {portfolioData.services.map((service, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass-panel p-8 rounded-[32px] group hover:-translate-y-2 transition-all duration-300"
            >
              <h4 className="text-2xl font-bold mb-4 text-white group-hover:text-primary transition-colors">
                {service.title}
              </h4>
              <p className="text-textMuted leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
