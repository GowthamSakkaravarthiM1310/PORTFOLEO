import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Copy, Check, Send } from 'lucide-react';
import confetti from 'canvas-confetti';

export const Contact: React.FC = () => {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const contactInfo = {
    email: 'cmariappan15@gmail.com',
    phone: '+91 9442462039',
    location: 'Sivagiri, Tenkasi, Tamil Nadu'
  };

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(label);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;

    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      
      // Blast confetti on successful submit
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.8 },
        colors: ['#a855f7', '#3b82f6', '#14b8a6']
      });

      setFormState({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitSuccess(false), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 px-6 md:px-12 max-w-6xl mx-auto relative">
      {/* Background neon glows */}
      <div className="absolute top-[20%] left-[10%] w-84 h-84 bg-glow-purple/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[10%] w-84 h-84 bg-glow-blue/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col items-center mb-20 text-center">
        <span className="text-glow-blue text-sm font-semibold tracking-widest uppercase mb-2">Connect</span>
        <h2 className="font-display text-3xl md:text-5xl font-extrabold text-white">Contact Me</h2>
        <div className="w-12 h-1 bg-gradient-to-r from-glow-blue to-glow-purple mt-4 rounded-full" />
      </div>

      {/* Outer Contact Card Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Info Column (5 columns) */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-5 flex flex-col justify-between"
        >
          <div className="glass-panel p-8 md:p-10 rounded-3xl h-full flex flex-col justify-center relative overflow-hidden group">
            {/* Ambient Purple glow */}
            <div className="absolute -top-10 -right-10 w-36 h-36 bg-glow-purple/10 rounded-full blur-2xl group-hover:bg-glow-purple/15 transition-all duration-500" />

            <h3 className="font-display text-xl md:text-2xl font-bold text-white mb-8">
              Let's build something <span className="text-gradient">extraordinary</span> together.
            </h3>

            <div className="space-y-6">
              {/* Email Row */}
              <div className="flex items-center justify-between p-4 rounded-2xl bg-white/3 border border-white/5 group/row hover:border-glow-purple/30 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-glow-purple/10 border border-glow-purple/20 flex items-center justify-center text-glow-purple">
                    <Mail size={18} />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 font-mono tracking-wider uppercase block">Email Address</span>
                    <a href={`mailto:${contactInfo.email}`} className="text-sm font-medium text-white hover:text-glow-purple transition-colors">
                      {contactInfo.email}
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy(contactInfo.email, 'email')}
                  className="p-2 rounded-lg bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  title="Copy Email"
                >
                  {copiedField === 'email' ? <Check size={14} className="text-glow-teal" /> : <Copy size={14} />}
                </button>
              </div>

              {/* Phone Row */}
              <div className="flex items-center justify-between p-4 rounded-2xl bg-white/3 border border-white/5 group/row hover:border-glow-blue/30 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-glow-blue/10 border border-glow-blue/20 flex items-center justify-center text-glow-blue">
                    <Phone size={18} />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 font-mono tracking-wider uppercase block">Phone Number</span>
                    <a href={`tel:${contactInfo.phone}`} className="text-sm font-medium text-white hover:text-glow-blue transition-colors">
                      {contactInfo.phone}
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy(contactInfo.phone, 'phone')}
                  className="p-2 rounded-lg bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  title="Copy Phone"
                >
                  {copiedField === 'phone' ? <Check size={14} className="text-glow-teal" /> : <Copy size={14} />}
                </button>
              </div>

              {/* Location Row */}
              <div className="flex items-center justify-between p-4 rounded-2xl bg-white/3 border border-white/5 group/row hover:border-glow-teal/30 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-glow-teal/10 border border-glow-teal/20 flex items-center justify-center text-glow-teal">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 font-mono tracking-wider uppercase block">Location</span>
                    <span className="text-sm font-medium text-white">
                      {contactInfo.location}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Form Column (7 columns) */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7"
        >
          <div className="glass-panel p-8 md:p-10 rounded-3xl h-full relative overflow-hidden group">
            {/* Ambient Blue glow */}
            <div className="absolute -bottom-10 -left-10 w-36 h-36 bg-glow-blue/10 rounded-full blur-2xl group-hover:bg-glow-blue/15 transition-all duration-500" />
            
            <h3 className="font-display text-xl font-bold text-white mb-6">Send a Message</h3>

            <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
              {/* Name Field */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-mono tracking-wider text-slate-400 uppercase">Your Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. John Doe"
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  className="glass-input px-4 py-3 text-sm focus:outline-none"
                />
              </div>

              {/* Email Field */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-mono tracking-wider text-slate-400 uppercase">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="e.g. john@example.com"
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  className="glass-input px-4 py-3 text-sm focus:outline-none"
                />
              </div>

              {/* Message Field */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-mono tracking-wider text-slate-400 uppercase">Message</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Tell me about your project..."
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  className="glass-input px-4 py-3 text-sm focus:outline-none resize-none"
                />
              </div>

              {/* Submit button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-glow-blue to-glow-purple text-white font-display font-semibold flex items-center justify-center gap-2 hover:shadow-[0_0_25px_rgba(59,130,246,0.35)] transition-all duration-300 disabled:opacity-50 cursor-pointer"
              >
                {isSubmitting ? (
                  <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <Send size={16} />
                    <span>Send Message</span>
                  </>
                )}
              </button>

              {/* Success Notification message */}
              {submitSuccess && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 text-sm font-medium text-center"
                >
                  Thank you! Your message has been sent successfully. 🚀
                </motion.div>
              )}
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
