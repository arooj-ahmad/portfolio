import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Server, Database } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">About <span className="text-gradient">Me</span></h2>
          <div className="w-20 h-1 bg-gradient-to-r from-neonPurple to-cyanAccent mx-auto rounded-full" />
        </motion.div>

        <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20">
          <motion.div 
            className="w-full md:w-1/2 flex justify-center"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full p-2 bg-gradient-to-tr from-neonPurple via-electricBlue to-cyanAccent glow-border">
              <div className="w-full h-full rounded-full overflow-hidden bg-primary relative">
                <img src="/profile.png" alt="Arooj Ahmad" className="w-full h-full object-cover mix-blend-screen opacity-90" />
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="w-full md:w-1/2"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-semibold mb-4 text-white">MERN Stack Developer based in Pakistan</h3>
            <p className="text-gray-400 mb-6 leading-relaxed">
              I am a passionate and dedicated Full Stack Developer specializing in the MERN stack. I build premium, modern, and highly scalable web applications that not only solve complex problems but also provide an exceptional user experience.
            </p>
            <p className="text-gray-400 mb-8 leading-relaxed">
              My expertise lies in crafting dynamic frontend interfaces using React.js and Tailwind CSS, coupled with robust backend architectures utilizing Node.js, Express, and databases like MySQL and Firebase.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="glass-card p-4 flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-neonPurple/20 flex items-center justify-center text-neonPurple">
                  <Code2 size={24} />
                </div>
                <div>
                  <h4 className="text-white font-medium">Frontend</h4>
                  <p className="text-sm text-gray-500">React.js, Tailwind</p>
                </div>
              </div>
              <div className="glass-card p-4 flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-cyanAccent/20 flex items-center justify-center text-cyanAccent">
                  <Server size={24} />
                </div>
                <div>
                  <h4 className="text-white font-medium">Backend</h4>
                  <p className="text-sm text-gray-500">Node.js, Express</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
