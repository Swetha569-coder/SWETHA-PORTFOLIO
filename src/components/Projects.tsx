import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Hireonix Platform",
    description: "A comprehensive recruitment and job platform with OTP authentication, profile management, and multi-language support (English, Tamil, Hindi).",
    tech: ["React", "Express", "Tailwind CSS", "Node.js"],
    github: "https://github.com/Swetha569-coder/HIREONIX.git",
    live: "https://69cf9d7573d3acc987d1df31--astonishing-nougat-03c887.netlify.app/",
    color: "neon-blue"
  },
  {
    id: 2,
    title: "Animated Portfolio",
    description: "A sleek, dark-themed personal portfolio with glassmorphism, Framer Motion animations, and neon gradients for an immersive experience.",
    tech: ["React", "TypeScript", "Framer Motion", "Tailwind"],
    github: "#",
    live: "#",
    color: "neon-purple"
  },
  {
    id: 3,
    title: "Insurance & Savings Module",
    description: "A secure dashboard for health insurance schemes and savings automation with seamless bank account integration and automated deduction logic.",
    tech: ["React", "Node.js", "MongoDB", "Express"],
    github: "#",
    live: "#",
    color: "neon-green"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Featured <span className="neon-text-blue text-neon-blue">Projects</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A selection of my recent work showcasing real-world applications and modern web development practices.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 mb-10 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="group glass rounded-2xl p-6 hover:-translate-y-2 transition-transform duration-300 relative overflow-hidden"
            >
              {/* Card Hover Glow */}
              <div className={`absolute inset-0 bg-gradient-to-br from-${project.color}/0 to-${project.color}/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              <div className="relative z-10 flex flex-col h-full">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-white/5 rounded-xl text-white">
                    <ExternalLink className={`w-6 h-6 text-${project.color}`} />
                  </div>
                  <div className="flex gap-3">
                    <a href={project.github} className="text-gray-400 hover:text-white transition-colors">
                      <Github className="w-5 h-5" />
                    </a>
                    <a href={project.live} className="text-gray-400 hover:text-white transition-colors">
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-neon-blue transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-gray-400 mb-6 flex-grow text-sm leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tech.map((tech) => (
                    <span 
                      key={tech} 
                      className="text-xs font-medium text-gray-300 bg-white/5 px-2.5 py-1 rounded-md border border-white/5"
                    >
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
}
