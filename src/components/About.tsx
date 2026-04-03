import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl mx-auto glass rounded-3xl p-8 md:p-12 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-neon-purple/20 blur-[50px] rounded-full" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-neon-green/20 blur-[50px] rounded-full" />
          
          <h2 className="text-3xl md:text-5xl font-bold mb-8 text-white">
            About <span className="neon-text-green text-neon-green">Me</span>
          </h2>
          
          <div className="space-y-6 text-gray-300 text-lg leading-relaxed relative z-10">
            <p>
              Hi, I'm Swetha Chandrashekaran. I'm an aspiring Full Stack Developer passionate about building dynamic websites and hands-on experience in front-end and back-end technologies.
            </p>
            <p>
              I completed comprehensive training in HTML, CSS, PHP, and MySQL, building form-driven applications with database integration. Currently, I'm expanding my expertise in the MERN stack (MongoDB, Express.js, React.js, Node.js) to develop modern, scalable web applications.
            </p>
            <p>
              In addition to web development, I am experienced in data analytics using Power BI, creating interactive dashboards, line charts, and time-series graphs to highlight KPIs and drive data-driven decision-making. I enjoy transforming complex data into actionable insights.
            </p>
          </div>
          
          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-center hover:neon-border-glow-purple transition-all duration-300">
              <h3 className="text-3xl font-bold text-neon-purple mb-1">MERN</h3>
              <p className="text-sm text-gray-400">Stack Focus</p>
            </div>
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-center hover:neon-border-glow-blue transition-all duration-300">
              <h3 className="text-3xl font-bold text-neon-blue mb-1">Power BI</h3>
              <p className="text-sm text-gray-400">Data Analytics</p>
            </div>
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-center hover:neon-border-glow-green transition-all duration-300">
              <h3 className="text-3xl font-bold text-neon-green mb-1">HTML/PHP</h3>
              <p className="text-sm text-gray-400">Core Proficiencies</p>
            </div>
            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-center hover:neon-border-glow-purple transition-all duration-300">
              <h3 className="text-3xl font-bold text-neon-purple mb-1">Java</h3>
              <p className="text-sm text-gray-400">Intermediate</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
