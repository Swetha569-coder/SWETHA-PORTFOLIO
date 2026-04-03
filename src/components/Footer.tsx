import { Github, Linkedin, Mail, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-dark-900 border-t border-white/5 py-12 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-neon-purple/5 pointer-events-none" />
      
      <div className="container mx-auto px-4 relative z-10 flex flex-col items-center justify-center gap-6">
        <h2 className="text-2xl font-bold tracking-widest text-white neon-text-blue">SWETHA</h2>
        <p className="text-gray-400 text-center max-w-md">
          Building digital experiences that sparkle with innovation and seamless performance.
        </p>
        
        <div className="flex items-center gap-6 mt-4">
          <a href="https://github.com/Swetha569-coder" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-white/5 hover:bg-neon-purple/20 text-gray-300 hover:text-neon-purple transition-colors duration-300 hover:neon-border-glow-purple border border-transparent hover:animate-wiggle">
            <Github className="w-5 h-5" />
          </a>
          <a href="https://www.linkedin.com/in/swetha-chandrasekaran-8b77b1321" target="_blank" rel="noopener noreferrer" className="p-2 rounded-full bg-white/5 hover:bg-neon-blue/20 text-gray-300 hover:text-neon-blue transition-colors duration-300 hover:neon-border-glow-purple border border-transparent hover:animate-wiggle">
            <Linkedin className="w-5 h-5" />
          </a>
          <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-neon-green/20 text-gray-300 hover:text-neon-green transition-colors duration-300 hover:neon-border-glow-purple border border-transparent hover:animate-wiggle">
            <Twitter className="w-5 h-5" />
          </a>
          <a href="mailto:swethachandrashekaran2026@gmail.com" className="p-2 rounded-full bg-white/5 hover:bg-neon-purple/20 text-gray-300 hover:text-neon-purple transition-colors duration-300 hover:neon-border-glow-purple border border-transparent hover:animate-wiggle">
            <Mail className="w-5 h-5" />
          </a>
        </div>
        
        <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mt-4" />
        
        <p className="text-sm text-gray-500 mt-2">
          &copy; {new Date().getFullYear()} Swetha Sparkle Dev. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
