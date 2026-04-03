import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import ProfileImg from "../assets/profile.jpg";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0 w-full h-full bg-dark-900 overflow-hidden -z-10">
        <div className="absolute top-[20%] left-[10%] w-72 h-72 bg-neon-purple/20 rounded-full blur-[120px] animate-pulse-glow" />
        <div className="absolute bottom-[20%] right-[10%] w-96 h-96 bg-neon-blue/20 rounded-full blur-[150px] animate-bounce-slow" style={{ animationDelay: "1s" }} />
        <div className="absolute top-[40%] right-[30%] w-64 h-64 bg-neon-green/10 rounded-full blur-[100px] animate-pulse-glow" style={{ animationDelay: "2s" }} />
      </div>

      <div className="container mx-auto px-4 z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, type: "spring", bounce: 0.5 }}
          className="relative w-40 h-40 md:w-48 md:h-48 rounded-full mb-6 overflow-hidden border-2 border-neon-purple shadow-[0_0_40px_rgba(255,0,255,0.4)] group z-20 animate-pulse-glow"
        >
          {/* Profile Image - Replace src with your own image in public folder */}
          <div className="absolute inset-0 bg-dark-900 flex flex-col items-center justify-center text-gray-500 text-sm z-0">
            <span>Your Photo</span>
          </div>
          <img 
            src={ProfileImg} 
            alt="Swetha" 
            className="w-full h-full object-cover object-top relative z-10 transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 rounded-full shadow-[inset_0_0_20px_rgba(255,0,255,0.4)] pointer-events-none z-20" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-block mb-4 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm"
        >
          <span className="text-sm font-medium tracking-wider text-gray-300">
            Welcome to my digital space
          </span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-6xl md:text-8xl font-black mb-6 tracking-tight"
        >
          I'm <span className="neon-text-purple text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-neon-blue">Swetha</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xl md:text-2xl text-gray-400 mb-10 max-w-2xl font-light"
        >
          An aspiring Full Stack Developer passionate about web development, currently expanding expertise in the MERN stack.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex gap-4"
        >
          <a href="#projects" className="px-8 py-3 rounded-full bg-white text-dark-900 font-bold hover:bg-neon-green transition-colors duration-300 shadow-[0_0_15px_rgba(0,255,0,0.5)] hover:shadow-[0_0_25px_rgba(0,255,0,0.8)]">
            View Work
          </a>
          <a href="#contact" className="px-8 py-3 rounded-full border border-white/20 text-white font-medium hover:border-neon-purple hover:neon-text-purple transition-all duration-300">
            Contact Me
          </a>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce flex flex-col items-center gap-2 cursor-pointer text-gray-400 hover:text-neon-green transition-colors"
      >
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <ArrowDown className="w-6 h-6 animate-pulse" />
      </motion.div>
    </section>
  );
}
