import Image from 'next/image';
import { Mail } from 'lucide-react';
import { FaLinkedin, FaGithub } from 'react-icons/fa';

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center py-20 px-6">
      <div className="neu-flat p-8 md:p-12 max-w-5xl w-full flex flex-col md:flex-row items-center gap-12">
        <div className="relative w-56 h-56 md:w-72 md:h-72 rounded-full p-2 bg-background shadow-neu-sm flex-shrink-0">
          <div className="relative w-full h-full rounded-full overflow-hidden shadow-neu-inner">
            <Image 
              src="/profile.png" 
              alt="Aryan Mandloi" 
              fill 
              className="object-cover" 
              priority 
            />
          </div>
        </div>
        
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 text-[var(--foreground)] tracking-tight">
            Aryan Mandloi
          </h1>
          <h2 className="text-xl md:text-2xl text-[var(--accent)] font-medium mb-6">
            AI & ML Engineer | Full-Stack Developer
          </h2>
          <p className="text-gray-500 mb-10 leading-relaxed max-w-xl text-lg">
            B.Tech in Computer Science Engineering (AI & ML) at Acropolis Institute of Technology and Research.
            I combine analytical strategy with creative problem-solving to build intelligent, high-impact digital experiences.
          </p>
          
          <div className="flex gap-6 justify-center md:justify-start items-center">
            <a href="mailto:aryanmandloi1202@gmail.com" className="neu-button p-4 text-[var(--accent)] hover:opacity-80" aria-label="Email">
              <Mail className="w-6 h-6" />
            </a>
            <a href="https://linkedin.com/in/aryan-mandloi-49a83a329" target="_blank" rel="noreferrer" className="neu-button p-4 text-[#0077b5] hover:opacity-80" aria-label="LinkedIn">
              <FaLinkedin className="w-6 h-6" />
            </a>
            <a href="https://github.com/Aryan-Mandloi" target="_blank" rel="noreferrer" className="neu-button p-4 text-[var(--foreground)] hover:opacity-80" aria-label="GitHub">
              <FaGithub className="w-6 h-6" />
            </a>
            
            <a href="#about" className="ml-4 px-6 py-4 neu-button font-medium text-[var(--foreground)] hover:text-[var(--accent)] transition-colors">
              Know More
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
