import { Mail, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-6 max-w-5xl mx-auto w-full mb-24">
      <h2 className="text-3xl font-bold mb-10 text-[var(--foreground)] flex items-center gap-4">
        <span className="w-10 h-1 bg-[var(--accent)] rounded-full"></span>
        Get In Touch
      </h2>
      <div className="neu-flat p-8 md:p-12 text-center flex flex-col items-center">
        <h3 className="text-2xl font-bold mb-4 text-[var(--foreground)]">Let&apos;s build something amazing together.</h3>
        <p className="text-gray-600 mb-8 max-w-2xl text-lg">
          Whether you have a question, a project idea, or just want to say hi, feel free to drop me an email. I&apos;ll try my best to get back to you!
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 mb-10 w-full justify-center">
          <div className="flex items-center gap-3 bg-background shadow-neu-inner px-6 py-4 rounded-xl text-gray-600">
            <MapPin className="text-[var(--accent)] w-5 h-5" />
            <span className="font-medium">Dewas, MP (455001)</span>
          </div>
          <a href="mailto:aryanmandloi1202@gmail.com" className="flex items-center gap-3 bg-background shadow-neu-inner px-6 py-4 rounded-xl text-gray-600 hover:text-[var(--accent)] transition-colors">
            <Mail className="text-[var(--accent)] w-5 h-5" />
            <span className="font-medium">Email Me</span>
          </a>
        </div>
        
        <a href="mailto:aryanmandloi1202@gmail.com" className="neu-button px-8 py-4 text-lg font-bold text-[var(--foreground)] hover:text-[var(--accent)]">
          Say Hello
        </a>
      </div>
    </section>
  );
}
