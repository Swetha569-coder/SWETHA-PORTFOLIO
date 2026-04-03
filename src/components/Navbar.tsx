import { Link, useLocation } from "react-router-dom";
import { Download, Code2, Briefcase, FileText, Mail, Home } from "lucide-react";
import { cn } from "../lib/utils";

export default function Navbar() {
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/", icon: Home },
    { name: "Resume", path: "/resume", icon: FileText },
  ];

  return (
    <header className="fixed top-0 w-full z-50 glass border-b border-white/5 bg-dark-900/60 backdrop-blur-lg">
      <div className="container mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <Code2 className="w-8 h-8 text-neon-purple group-hover:text-neon-green transition-colors duration-300" />
          <span className="font-bold text-xl tracking-wider text-white neon-text-purple group-hover:neon-text-green transition-colors duration-300">
            SWETHA
          </span>
        </Link>
        
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            const Icon = link.icon;
            
            return (
              <Link
                key={link.name}
                to={link.path}
                className={cn(
                  "flex items-center gap-2 text-sm font-medium tracking-wide transition-all duration-300 hover:text-neon-green hover:neon-text-green",
                  isActive ? "text-neon-green neon-text-green" : "text-gray-300"
                )}
              >
                <Icon className="w-4 h-4" />
                {link.name}
              </Link>
            );
          })}
          
          <a
            href="/swetha-resume.pdf"
            download
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 border border-neon-purple text-neon-purple hover:bg-neon-purple/20 hover:text-white transition-all duration-300 hover:neon-border-glow-purple"
          >
            <Download className="w-4 h-4" />
            Download CV
          </a>
        </nav>
        
        {/* Mobile menu - simplified for this implementation, typically uses a hamburger icon */}
        <div className="md:hidden flex space-x-4 text-xs font-medium">
          <Link to="/" className={location.pathname === '/' ? "text-neon-green" : "text-gray-300"}>Home</Link>
          <Link to="/resume" className={location.pathname === '/resume' ? "text-neon-green" : "text-gray-300"}>Resume</Link>
        </div>
      </div>
    </header>
  );
}
