import { Calendar } from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" className="py-20 px-6 max-w-5xl mx-auto w-full">
      <h2 className="text-3xl font-bold mb-10 text-[var(--foreground)] flex items-center gap-4">
        <span className="w-10 h-1 bg-[var(--accent)] rounded-full"></span>
        Position of Responsibility
      </h2>
      <div className="neu-flat p-8 md:p-10 relative">
        <div className="absolute left-10 md:left-14 top-14 bottom-14 w-0.5 bg-[#d1d9e6]"></div>
        
        <div className="relative pl-10 md:pl-16">
          <div className="absolute left-[-5px] top-1.5 w-3 h-3 rounded-full bg-[var(--accent)] shadow-[0_0_10px_var(--accent)] border-2 border-background"></div>
          
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
            <h3 className="text-2xl font-bold text-[var(--foreground)]">Student Member — IEEE</h3>
            <div className="flex items-center gap-2 text-gray-500 font-medium bg-background px-4 py-1.5 rounded-full shadow-neu-inner mt-2 md:mt-0 w-fit">
              <Calendar className="w-4 h-4" />
              January 2025 - Present
            </div>
          </div>
          
          <ul className="list-disc text-gray-600 text-lg leading-relaxed space-y-3 ml-4">
            <li>Contributed as a Student Member of IEEE, supporting technical events, workshops, and student engagement initiatives.</li>
            <li>Worked with the Public Relations Team to enhance event visibility through effective communication, promotion, and stakeholder coordination.</li>
            <li>Volunteered during the annual college fest, helping organize and execute large-scale events while ensuring smooth coordination among participants and organizers.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
