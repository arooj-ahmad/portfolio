import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      type: "work",
      title: "MERN Stack Developer",
      organization: "Self-Learner",
      date: "2024 - Present",
      description: "Developed and maintained full-stack web applications using React.js, Node.js, Express, and MySQL. Implemented complex features like authentication, real-time data syncing, and responsive dashboards.",
      icon: <Briefcase size={20} />
    },
    
    {
      type: "education",
      title: "Bachelor of Science in Computer Science",
      organization: "COMSATS University Islamabad, Sahiwal Campus",
      date: "2020 - 2024",
      description: "Graduated with honors. Coursework focused on Software Engineering, Data Structures, Algorithms, and Web Technologies. Completed final year project involving AI and cloud integrations.",
      icon: <GraduationCap size={20} />
    }
  ];

  return (
    <section id="experience" className="py-24 relative bg-primary/10">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Experience & <span className="text-gradient">Education</span></h2>
          <div className="w-20 h-1 bg-gradient-to-r from-neonPurple to-cyanAccent mx-auto rounded-full" />
        </motion.div>

        <div className="max-w-4xl mx-auto relative">
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-1 bg-white/10 -translate-x-1/2 rounded-full" />

          <div className="space-y-12">
            {experiences.map((item, idx) => (
              <div key={idx} className={`flex flex-col md:flex-row relative ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                
                {/* Timeline Icon */}
                <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-background border-4 border-primary flex items-center justify-center z-10 text-white shadow-[0_0_15px_rgba(0,240,255,0.3)]">
                  {item.icon}
                </div>

                {/* Content Card */}
                <motion.div 
                  className={`ml-20 md:ml-0 md:w-1/2 ${idx % 2 === 0 ? 'md:pl-16' : 'md:pr-16'}`}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  <div className="glass-card relative">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-neonPurple/10 to-cyanAccent/10 blur-2xl -z-10 rounded-full" />
                    <span className="text-sm font-semibold text-cyanAccent mb-2 block">{item.date}</span>
                    <h3 className="text-xl font-bold text-white mb-1">{item.title}</h3>
                    <h4 className="text-md text-gray-400 mb-4">{item.organization}</h4>
                    <p className="text-sm text-gray-400 leading-relaxed">{item.description}</p>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
