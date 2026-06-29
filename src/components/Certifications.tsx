import { Award, ExternalLink } from "lucide-react";

export default function Certifications() {
  const certifications = [
    {
      title: "Python Foundation Certification",
      issuer: "Infosys",
      date: "January 2026",
      description: "Mastered foundational language syntax, control structures, and object-oriented programming (OOP) principles. Applied algorithmic thinking and debugging practices."
    },
    {
      title: "Artificial Intelligence Foundation Certification",
      issuer: "Infosys",
      date: "January 2026",
      description: "Gained a foundational understanding of machine learning branches, covering regression models, supervised classification workflows, neural network architectures, and NLP."
    }
  ];

  return (
    <section id="certifications" className="py-20 px-6 max-w-5xl mx-auto w-full">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <h2 className="text-3xl font-bold text-[var(--foreground)] flex items-center gap-4">
          <span className="w-10 h-1 bg-[var(--accent)] rounded-full"></span>
          Certifications
        </h2>
        <a 
          href="https://drive.google.com/drive/folders/1oyhp_i2J5QEOZAbbcaYGM_cwgaytaKAr" 
          target="_blank" 
          rel="noreferrer"
          className="neu-button px-6 py-3 flex items-center gap-2 text-[var(--foreground)] hover:text-[var(--accent)] font-medium"
        >
          View All Credentials
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {certifications.map((cert, idx) => (
          <div key={idx} className="neu-flat p-8 flex flex-col h-full">
            <div className="w-12 h-12 rounded-full bg-background shadow-neu-inner flex items-center justify-center mb-6 text-[var(--accent)]">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-[var(--foreground)] mb-2">{cert.title}</h3>
            <div className="flex justify-between items-center mb-4 text-sm font-semibold">
              <span className="text-[#3182ce]">{cert.issuer}</span>
              <span className="bg-background shadow-neu-sm px-3 py-1 rounded-full text-gray-500">
                {cert.date}
              </span>
            </div>
            <p className="text-gray-600 leading-relaxed mt-auto">
              {cert.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
