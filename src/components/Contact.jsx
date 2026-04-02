import React, { useState } from 'react';
import { portfolioData } from '../data';
import { Mail, MapPin, Send, Phone } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Contact() {
  const [formStatus, setFormStatus] = useState('idle'); // idle, sending, sent, error

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Extract form data
    const formData = new FormData(e.target);
    const name = formData.get("name");
    const email = formData.get("email");
    const message = formData.get("message");

    if (!name || !email || !message) {
      setFormStatus("empty");
      setTimeout(() => setFormStatus('idle'), 3000);
      return;
    }

    setFormStatus('sending');
    
    if (portfolioData.contact.web3formsKey === "YOUR_ACCESS_KEY_HERE" || !portfolioData.contact.web3formsKey) {
      alert("Uh oh! You need to configure your Web3Forms Access Key in data.js before sending messages.");
      setFormStatus('idle');
      return;
    }

    formData.append("access_key", portfolioData.contact.web3formsKey);
    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: json
      });
      const data = await response.json();
      
      if (data.success) {
        setFormStatus('sent');
        e.target.reset();
        setTimeout(() => setFormStatus('idle'), 5000);
      } else {
        setFormStatus('error');
        setTimeout(() => setFormStatus('idle'), 5000);
      }
    } catch (err) {
      setFormStatus('error');
      setTimeout(() => setFormStatus('idle'), 5000);
    }
  };

  return (
    <section id="contact" className="py-24 bg-surface/30 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
             initial={{ opacity: 0, x: -30 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
          >
            <h2 className="text-primary font-bold tracking-wider uppercase text-sm mb-2">Contact Me</h2>
            <h3 className="text-4xl md:text-5xl font-bold mb-8">Let's Work Together</h3>
            <p className="text-textMuted mb-12 text-lg max-w-md">
              I'm always open to discussing product design work or partnership opportunities.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4 text-textMuted">
                <div className="w-12 h-12 rounded-full glass-panel flex items-center justify-center text-primary">
                  <Mail className="w-5 h-5"/>
                </div>
                <div>
                  <p className="text-sm">Email me at</p>
                  <p className="text-white font-medium">{portfolioData.contact.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 text-textMuted">
                <div className="w-12 h-12 rounded-full glass-panel flex items-center justify-center text-primary">
                  <Phone className="w-5 h-5"/>
                </div>
                <div>
                  <p className="text-sm">Call me at</p>
                  <p className="text-white font-medium">{portfolioData.contact.phone}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 text-textMuted">
                <div className="w-12 h-12 rounded-full glass-panel flex items-center justify-center text-primary">
                  <MapPin className="w-5 h-5"/>
                </div>
                <div>
                  <p className="text-sm">Location</p>
                  <p className="text-white font-medium">{portfolioData.contact.address}</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
             initial={{ opacity: 0, x: 30 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             className="glass-panel p-8 md:p-12 rounded-[32px]"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-textMuted">Your Name</label>
                  <input name="name" required type="text" className="w-full bg-background/50 border border-white/5 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-textMuted">Your Email</label>
                  <input name="email" required type="email" className="w-full bg-background/50 border border-white/5 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors" placeholder="john@example.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-textMuted">Message</label>
                <textarea name="message" required rows="4" className="w-full bg-background/50 border border-white/5 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary transition-colors resize-none" placeholder="How can I help you?" />
              </div>
              
              <button 
                type="submit" 
                disabled={formStatus === 'sending' || formStatus === 'sent'}
                className={`w-full py-4 text-white font-bold rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 disabled:opacity-70 ${
                  formStatus === 'error' ? 'bg-red-500 hover:bg-red-600 shadow-red-500/25' 
                  : (formStatus === 'empty' ? 'bg-yellow-500 hover:bg-yellow-600 shadow-yellow-500/25 text-white' 
                  : formStatus === 'sent' ? 'bg-green-500 shadow-green-500/25' 
                  : 'bg-primary hover:bg-orange-600 shadow-primary/25')
                }`}
              >
                {formStatus === 'idle' ? (
                  <>Send Message <Send className="w-4 h-4"/></>
                ) : formStatus === 'empty' ? (
                  'Please fill all fields!'
                ) : formStatus === 'sending' ? (
                  'Sending...'
                ) : formStatus === 'error' ? (
                  'Failed to Send. Try Again!'
                ) : (
                  'Message Sent Successfully!'
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
