import { motion } from "framer-motion";
import { Award, Code2, Database, ShieldCheck, ExternalLink } from "lucide-react";

const certifications = [
  {
    id: 1,
    title: "Certified Software Engineer",
    issuer: "HackerRank",
    date: "2024",
    icon: Code2,
    color: "neon-green",
    link: "https://www.hackerrank.com/certificates/d6dd4f748f92"
  },
  {
    id: 2,
    title: "Data Science Foundation Certification",
    issuer: "Infosys Springboard",
    date: "April 2026",
    icon: Database,
    color: "neon-blue"
  },
  {
    id: 3,
    title: "Data Science for Beginners (CERT-20260403-3866368)",
    issuer: "Board Infinity",
    date: "April 2026",
    icon: ShieldCheck,
    color: "neon-purple"
  },
  {
    id: 4,
    title: "Corporate Training Test in Web Development",
    issuer: "Corporate Training",
    date: "2024",
    icon: Award,
    color: "neon-blue"
  },
  {
    id: 5,
    title: "Java (Basic) Certificate",
    issuer: "HackerRank",
    date: "2024",
    icon: Code2,
    color: "neon-green",
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7390758886665854976/"
  }
];

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            <span className="neon-text-green text-neon-green">Certifications</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Continuous learning is the key to staying ahead in tech. Here are some of my professional certifications.
          </p>
        </motion.div>

        <div className="flex flex-col md:flex-row justify-center gap-8 max-w-5xl mx-auto">
          {certifications.map((cert, index) => {
            const Icon = cert.icon;
            return (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                className="flex-1 glass rounded-2xl p-6 relative group overflow-hidden border border-white/5 hover:border-white/20 transition-all"
              >
                <div className={`absolute top-0 right-0 w-24 h-24 bg-${cert.color}/10 rounded-full blur-[40px] group-hover:scale-150 transition-transform duration-500`} />
                
                <div className="relative z-10 flex flex-col items-center text-center h-full">
                  <div className={`w-16 h-16 rounded-full bg-dark-900 border border-white/10 flex items-center justify-center mb-6 group-hover:shadow-[0_0_15px_rgba(255,255,255,0.1)] transition-shadow`}>
                    <Icon className={`w-8 h-8 text-${cert.color}`} />
                  </div>
                  
                  {cert.link ? (
                    <a href={cert.link} target="_blank" rel="noopener noreferrer" className="text-lg font-bold text-white mb-2 hover:underline group-hover:text-neon-purple transition-colors flex justify-center items-center gap-2">
                      {cert.title}
                      <ExternalLink className="w-4 h-4 text-gray-500 group-hover:text-neon-purple transition-colors" />
                    </a>
                  ) : (
                    <h3 className="text-lg font-bold text-white mb-2 group-hover:text-neon-purple transition-colors">
                      {cert.title}
                    </h3>
                  )}
                  
                  <p className="text-gray-400 text-sm mb-4">
                    {cert.issuer}
                  </p>
                  
                  <div className="mt-auto inline-flex items-center gap-2">
                    <Award className="w-4 h-4 text-gray-500" />
                    <span className="text-sm font-medium text-gray-500">{cert.date}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
