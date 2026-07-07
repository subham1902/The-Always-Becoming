import React, { useState } from 'react';
import { X, CheckCircle2, Send, Terminal } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ContactFormProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactForm({ isOpen, onClose }: ContactFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [inquiryType, setInquiryType] = useState('General Inquiries');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && email.trim() && message.trim()) {
      setSubmitted(true);
    }
  };

  const handleClose = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setInquiryType('General Inquiries');
    setMessage('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
          
          {/* Cinematic Backdrop with rich blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 bg-black/85 backdrop-blur-md"
            onClick={handleClose}
          />

          {/* Modal Glassmorphic Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="relative w-full max-w-xl glass-panel p-8 md:p-12 shadow-3xl z-10 space-y-6 rounded-3xl overflow-hidden"
          >
            
            {/* Luminous accent hairline */}
            <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#8FA283] to-transparent" />
            <div className="absolute bottom-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#51D0A1]/30 to-transparent" />

            {/* Close Button with neon-highlight background hover */}
            <button
              onClick={handleClose}
              className="absolute top-6 right-6 text-[#A39E95] hover:text-[#FAF8F4] transition-all focus:outline-none p-1.5 hover:bg-white/5 rounded-full border border-transparent hover:border-white/5 flex items-center justify-center cursor-pointer"
              aria-label="Close dialog"
            >
              <X size={16} />
            </button>

            {/* Header */}
            <div className="space-y-2 pr-6">
              <span className="eyebrow block text-[#8FA283] font-bold">DIRECT INQUIRY // PORTAL</span>
              <h3 className="font-display text-2xl md:text-3xl text-[#FAF8F4] tracking-tight leading-tight">
                Initiate Contact
              </h3>
              <p className="font-sans text-xs text-[#A39E95] leading-relaxed font-light">
                We value focused, clear-thinking correspondence. Feel free to reach out via this registry or directly at{' '}
                <a href="mailto:subham@gojeta.com" className="text-[#8FA283] hover:text-[#51D0A1] underline transition-colors font-medium">
                  subham@gojeta.com
                </a>.
              </p>
            </div>

            <div className="h-[1px] w-full bg-white/10" />

            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                
                {/* Row Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="font-mono text-[9px] text-[#A39E95] uppercase tracking-widest block font-bold">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g., Jane Doe"
                      className="w-full bg-[#0c0b0f] border border-white/10 text-[#FAF8F4] px-4 py-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#8FA283] placeholder-[#A39E95]/20 font-sans rounded-xl shadow-[inset_0_2px_4px_rgba(0,0,0,0.5)] transition-all"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-mono text-[9px] text-[#A39E95] uppercase tracking-widest block font-bold">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g., jane@example.com"
                      className="w-full bg-[#0c0b0f] border border-white/10 text-[#FAF8F4] px-4 py-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#8FA283] placeholder-[#A39E95]/20 font-sans rounded-xl shadow-[inset_0_2px_4px_rgba(0,0,0,0.5)] transition-all"
                    />
                  </div>
                </div>

                {/* Nature of Inquiry Selection */}
                <div className="space-y-1">
                  <label className="font-mono text-[9px] text-[#A39E95] uppercase tracking-widest block font-bold">
                    Nature of Correspondence
                  </label>
                  <select
                    value={inquiryType}
                    onChange={(e) => setInquiryType(e.target.value)}
                    className="w-full bg-[#0c0b0f] border border-white/10 text-[#FAF8F4] px-4 py-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#8FA283] font-mono tracking-wider rounded-xl shadow-[inset_0_2px_4px_rgba(0,0,0,0.5)] transition-all cursor-pointer"
                  >
                    <option value="Systems Advisory">Systems Advisory & Consulting</option>
                    <option value="Speaking Inquiries">Speaking & Lecture Inquiries</option>
                    <option value="Writing & Publications">Writing & Guest Publications</option>
                    <option value="General Inquiries">General Intellectual Inquiries</option>
                  </select>
                </div>

                {/* Message Input */}
                <div className="space-y-1">
                  <label className="font-mono text-[9px] text-[#A39E95] uppercase tracking-widest block font-bold">
                    Your Message
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Formulate your inquiry precisely..."
                    className="w-full bg-[#0c0b0f] border border-white/10 text-[#FAF8F4] px-4 py-3 text-xs focus:outline-none focus:ring-1 focus:ring-[#8FA283] placeholder-[#A39E95]/20 font-sans resize-none rounded-xl shadow-[inset_0_2px_4px_rgba(0,0,0,0.5)] transition-all"
                  />
                </div>

                {/* Actions */}
                <div className="pt-4 flex justify-between items-center">
                  <div className="flex items-center space-x-1.5 opacity-40">
                    <Terminal size={11} className="text-[#8FA283]" />
                    <span className="font-mono text-[8px]">TLS v1.3 SIGNED</span>
                  </div>

                  <div className="flex space-x-3">
                    <button
                      type="button"
                      onClick={handleClose}
                      className="font-mono text-[9px] uppercase tracking-widest text-[#A39E95] hover:text-[#FAF8F4] px-4 py-2 transition-colors focus:outline-none cursor-pointer font-bold"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="clay-button px-7 py-3.5 cursor-pointer flex items-center space-x-2"
                    >
                      <span>Transmit</span>
                      <Send size={11} />
                    </button>
                  </div>
                </div>

              </form>
            ) : (
              <div className="py-8 text-center space-y-5">
                <div className="flex justify-center text-[#51D0A1]">
                  <CheckCircle2 size={48} className="animate-pulse" />
                </div>
                <div className="space-y-2">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-[#51D0A1] font-bold">
                    Inquiry Transmitted
                  </p>
                  <p className="font-sans text-xs sm:text-sm text-[#A39E95] max-w-sm mx-auto leading-relaxed font-light">
                    Thank you for your correspondence, <strong>{name}</strong>. A response will follow within 48 business hours if aligned with the platform manifesto's focus.
                  </p>
                </div>
                <div className="pt-4">
                  <button
                    onClick={handleClose}
                    className="clay-button px-7 py-3.5 cursor-pointer"
                  >
                    Close Window
                  </button>
                </div>
              </div>
            )}

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
