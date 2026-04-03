import { motion } from "framer-motion";

const skills = [
  { category: "Frontend Web", items: ["HTML", "CSS", "JavaScript", "React.js", "Tailwind CSS"] },
  { category: "Backend & DB", items: ["Node.js", "Express.js", "PHP", "MySQL", "MongoDB", "Java", "Python"] },
  { category: "Tools & Analytics", items: ["Power BI", "Data Analytics", "DAX", "Git & GitHub"] }
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-white/[0.02]">
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-neon-purple/10 rounded-full blur-[100px] -translate-y-1/2 -z-10" />
      <div className="absolute top-1/2 right-0 w-64 h-64 bg-neon-green/10 rounded-full blur-[100px] -translate-y-1/2 -z-10" />

      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Technical <span className="neon-text-purple text-neon-purple">Skills</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A comprehensive overview of my technical expertise and the tools I use to bring ideas to life.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {skills.map((skillGroup, index) => (
            <motion.div
              key={skillGroup.category}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="glass rounded-2xl p-8 border border-white/10 relative overflow-hidden group"
            >
              {/* Dynamic Top Fade Line */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-neon-purple to-transparent opacity-50 group-hover:opacity-100 transition-opacity" />
              
              <h3 className="text-xl font-bold text-white mb-6 text-center tracking-wide">
                {skillGroup.category}
              </h3>
              
              <div className="flex flex-wrap justify-center gap-3">
                {skillGroup.items.map((item) => (
                  <span
                    key={item}
                    className="px-4 py-2 bg-dark-900 rounded-full text-sm font-medium text-gray-300 border border-white/5 hover:border-neon-purple/50 hover:text-white transition-all cursor-default"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
