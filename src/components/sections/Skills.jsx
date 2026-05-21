import React from 'react';
import { motion } from 'framer-motion';
import { SiReact, SiNodedotjs, SiExpress, SiFirebase, SiTailwindcss, SiJavascript, SiMysql, SiGit } from 'react-icons/si';

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend",
      skills: [
        { name: "React.js", icon: <SiReact className="text-[#61DAFB]" />, level: 90 },
        { name: "Tailwind CSS", icon: <SiTailwindcss className="text-[#38B2AC]" />, level: 95 },
        { name: "JavaScript", icon: <SiJavascript className="text-[#F7DF1E]" />, level: 85 },
      ]
    },
    {
      title: "Backend & Database",
      skills: [
        { name: "Node.js", icon: <SiNodedotjs className="text-[#339933]" />, level: 80 },
        { name: "Express.js", icon: <SiExpress className="text-white" />, level: 85 },
        { name: "MySQL", icon: <SiMysql className="text-[#4479A1]" />, level: 80 },
        { name: "Firebase", icon: <SiFirebase className="text-[#FFCA28]" />, level: 75 },
      ]
    },
    {
      title: "Tools & Others",
      skills: [
        { name: "Git / GitHub", icon: <SiGit className="text-[#F05032]" />, level: 85 },
        { name: "RESTful APIs", icon: <span className="font-bold text-gray-300">API</span>, level: 90 },
      ]
    }
  ];

  return (
    <section id="skills" className="py-24 relative bg-primary/20">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">My <span className="text-gradient">Skills</span></h2>
          <div className="w-20 h-1 bg-gradient-to-r from-neonPurple to-cyanAccent mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, idx) => (
            <motion.div 
              key={category.title}
              className="glass-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.2 }}
            >
              <h3 className="text-xl font-semibold mb-6 text-white border-b border-white/10 pb-4">{category.title}</h3>
              <div className="space-y-6">
                {category.skills.map(skill => (
                  <div key={skill.name}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <div className="text-2xl">{skill.icon}</div>
                        <span className="text-gray-300 font-medium">{skill.name}</span>
                      </div>
                      <span className="text-sm text-cyanAccent">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-white/5 rounded-full h-2">
                      <motion.div 
                        className="h-full bg-gradient-to-r from-neonPurple to-cyanAccent rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.5 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
