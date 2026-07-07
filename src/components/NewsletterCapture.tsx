import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, CheckCircle, Terminal, Send } from 'lucide-react';

export default function NewsletterCapture() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setEmail('');
    }
  };

  return (
    <section className="py-32 bg-transparent border-t border-white/5 relative overflow-hidden">
      
      {/* Decorative vector background lines inside the newsletter */}
      <div className="absolute inset-0 pointer-events-none opacity-5">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <line x1="0" y1="20%" x2="100%" y2="20%" stroke="#8FA283" strokeWidth="1" />
          <line x1="0" y1="80%" x2="100%" y2="80%" stroke="#8FA283" strokeWidth="1" />
          <circle cx="20%" cy="30%" r="2" fill="#8FA283" />
          <circle cx="80%" cy="70%" r="2" fill="#8FA283" />
        </svg>
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Glass Card Container with glowing edges */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="glass-panel p-10 md:p-16 relative overflow-hidden rounded-3xl text-center space-y-8 shadow-3xl"
        >
          {/* Neon hair lines */}
          <div className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#8FA283]/50 to-transparent" />
          <div className="absolute bottom-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#51D0A1]/30 to-transparent" />
          
          <div className="flex flex-col items-center space-y-2">
            <span className="eyebrow block tracking-[0.25em] text-[#8FA283] text-[9px] font-bold">
              THE PLATFORM REGISTRY
            </span>
            <div className="h-6 w-[1px] bg-[#8FA283]/30" />
          </div>
          
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl text-[#FAF8F4] tracking-tight max-w-[24ch] mx-auto leading-tight">
            Stay up to date. <br />
            <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-[#FAF8F4] to-[#8FA283]">Never miss an idea worth keeping.</span>
          </h2>

          {!submitted ? (
            <form
              onSubmit={handleSubmit}
              className={`flex flex-col sm:flex-row items-stretch justify-center max-w-md mx-auto mt-8 gap-3 sm:gap-0 bg-transparent sm:bg-[#0c0b0f] sm:border sm:p-1.5 sm:rounded-full transition-all duration-300 ${
                isFocused 
                  ? 'sm:border-[#51D0A1] sm:shadow-[0_0_20px_rgba(81,208,161,0.2)]' 
                  : 'sm:border-white/10'
              }`}
            >
              {/* Responsive Input Container */}
              <div className={`flex items-center flex-grow bg-[#0c0b0f] sm:bg-transparent border sm:border-0 rounded-full px-4 py-3 sm:py-0 transition-all duration-300 ${
                isFocused ? 'border-[#51D0A1] shadow-[0_0_15px_rgba(81,208,161,0.15)] sm:shadow-none' : 'border-white/10'
              }`}>
                <div className="text-[#A39E95] opacity-60 mr-2">
                  <Mail size={15} className={isFocused ? 'text-[#51D0A1] transition-colors' : ''} />
                </div>
                <input
                  type="email"
                  value={email}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  required
                  className="bg-transparent text-[#FAF8F4] text-xs sm:text-sm flex-grow focus:outline-none placeholder-[#A39E95]/30 font-sans"
                />
              </div>

              {/* Action Button */}
              <button
                type="submit"
                className="clay-button-glass px-8 py-3.5 sm:py-3 space-x-2.5 group shrink-0"
              >
                <span className="bg-gradient-to-r from-[#4ECBEB] via-[#51D0A1] to-[#9D75F0] bg-clip-text text-transparent group-hover:scale-[1.02] transition-transform duration-300">
                  Subscribe
                </span>
                <Send size={12} className="text-[#51D0A1] group-hover:translate-x-1 transition-transform duration-300" />
              </button>
            </form>
          ) : (
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="max-w-md mx-auto border border-[#8FA283]/30 bg-[#151419]/90 backdrop-blur-md p-8 mt-8 space-y-4 rounded-2xl shadow-2xl"
            >
              <div className="flex justify-center text-[#51D0A1]">
                <CheckCircle size={32} className="animate-bounce" />
              </div>
              <div>
                <p className="font-mono text-[9px] uppercase tracking-widest text-[#51D0A1] mb-2 font-bold">
                  Registration Complete
                </p>
                <p className="font-sans text-xs sm:text-sm text-[#A39E95] leading-relaxed font-light">
                  You have been added to the registry. We write infrequently, and only with deliberate systems intent.
                </p>
              </div>
            </motion.div>
          )}

          {/* Subtext telemetry line */}
          <div className="pt-2 flex justify-center items-center space-x-2 opacity-45">
            <Terminal size={11} className="text-[#8FA283]" />
            <span className="font-mono text-[8px] tracking-wider text-[#A39E95]">SECURE SHA-256 CONTEXT ACTIVE</span>
          </div>

        </motion.div>
      </div>
    </section>
  );
}
