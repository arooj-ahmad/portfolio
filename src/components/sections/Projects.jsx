import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const Projects = () => {
  const projects = [
    {
      title: "E-Commerce Website",
      description: "A full-featured AI-powered ecommerce platform with a comprehensive admin dashboard, real-time product management, and a seamless checkout experience.",
      tech: ["React", "Node.js", "Express", "Firebase", "Tailwind"],
      image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&q=80",
      liveUrl: "#",
      githubUrl: "#"
    },
    {
      title: "Admin Dashboard SaaS",
      description: "A highly intuitive, responsive admin dashboard for monitoring real-time analytics, managing user roles, and configuring system settings.",
      tech: ["React", "Tailwind", "Recharts", "Framer Motion"],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
      liveUrl: "#",
      githubUrl: "#"
    },
    {
      title: "HealthHub Support System",
      description: "A premium support ticket infrastructure for a SaaS application with a two-way communication channel between admins and users.",
      tech: ["React", "Firebase v9", "Tailwind"],
      image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800&q=80",
      liveUrl: "#",
      githubUrl: "#"
    },
    {
      title: "Modern Portfolio",
      description: "This very website. A high-end, visually impressive developer portfolio built to showcase my skills, projects, and professional journey.",
      tech: ["React", "Tailwind", "Framer Motion"],
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80",
      liveUrl: "#",
      githubUrl: "#"
    }
  ];

  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured <span className="text-gradient">Projects</span></h2>
          <div className="w-20 h-1 bg-gradient-to-r from-neonPurple to-cyanAccent mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {projects.map((project, idx) => (
            <motion.div 
              key={idx}
              className="glass-card group p-0 overflow-hidden"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              {/* Image Container with Hover Effect */}
              <div className="relative h-64 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent z-10 opacity-60" />
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                
                {/* Hover Action Buttons */}
                <div className="absolute inset-0 z-20 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-background/40 backdrop-blur-sm">
                  <a href={project.liveUrl} className="w-12 h-12 rounded-full bg-cyanAccent/20 text-cyanAccent flex items-center justify-center hover:bg-cyanAccent/40 hover:scale-110 transition-all border border-cyanAccent/30">
                    <ExternalLink size={20} />
                  </a>
                  <a href={project.githubUrl} className="w-12 h-12 rounded-full bg-neonPurple/20 text-neonPurple flex items-center justify-center hover:bg-neonPurple/40 hover:scale-110 transition-all border border-neonPurple/30">
                    <FaGithub size={20} />
                  </a>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-cyanAccent transition-colors">{project.title}</h3>
                <p className="text-gray-400 mb-6 text-sm leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map(tech => (
                    <span key={tech} className="text-xs font-medium px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gray-300">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
