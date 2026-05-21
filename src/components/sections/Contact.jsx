import React from 'react';
import { motion } from 'framer-motion';
import { Send, MapPin, Phone, Mail } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Let's <span className="text-gradient">Connect</span></h2>
          <div className="w-20 h-1 bg-gradient-to-r from-neonPurple to-cyanAccent mx-auto rounded-full" />
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <motion.div 
            className="w-full lg:w-1/3 space-y-6"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="glass-card flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-neonPurple/20 flex items-center justify-center text-neonPurple shrink-0">
                <MapPin size={24} />
              </div>
              <div>
                <h4 className="text-lg font-semibold text-white mb-1">Location</h4>
                <p className="text-gray-400">Sahiwal, Pakistan</p>
              </div>
            </div>

            <div className="glass-card flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-electricBlue/20 flex items-center justify-center text-electricBlue shrink-0">
                <Mail size={24} />
              </div>
              <div>
                <h4 className="text-lg font-semibold text-white mb-1">Email</h4>
                <p className="text-gray-400">aroojahmad35@gmail.com</p>
              </div>
            </div>

            <div className="glass-card flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-cyanAccent/20 flex items-center justify-center text-cyanAccent shrink-0">
                <Phone size={24} />
              </div>
              <div>
                <h4 className="text-lg font-semibold text-white mb-1">Phone</h4>
                <p className="text-gray-400">+92 309 6643212</p>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            className="w-full lg:w-2/3"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form className="glass-card flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-sm font-medium text-gray-300">Your Name</label>
                  <input type="text" id="name" className="bg-background/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyanAccent transition-colors" placeholder="John Doe" />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-sm font-medium text-gray-300">Your Email</label>
                  <input type="email" id="email" className="bg-background/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyanAccent transition-colors" placeholder="john@example.com" />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="subject" className="text-sm font-medium text-gray-300">Subject</label>
                <input type="text" id="subject" className="bg-background/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyanAccent transition-colors" placeholder="Project Inquiry" />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-sm font-medium text-gray-300">Message</label>
                <textarea id="message" rows="5" className="bg-background/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-cyanAccent transition-colors resize-none" placeholder="Hello Arooj, I would like to discuss..." />
              </div>
              <button className="glass-button w-full sm:w-auto self-start mt-2 group bg-gradient-to-r hover:from-neonPurple hover:to-cyanAccent border-transparent">
                Send Message
                <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
