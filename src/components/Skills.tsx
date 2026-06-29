export default function Skills() {
  const skillCategories = [
    { title: "Languages", skills: ["Python", "C/C++", "JavaScript", "HTML", "CSS"] },
    { title: "AI/Agentic Tools", skills: ["Antigravity", "Claude Code", "Generative AI", "Prompt Engineering"] },
    { title: "Interests", skills: ["AI/ML", "Full-Stack Development", "Data Structures", "Algorithms", "Competitive Programming", "OOP"] },
  ];

  return (
    <section id="skills" className="py-20 px-6 max-w-5xl mx-auto w-full">
      <h2 className="text-3xl font-bold mb-10 text-[var(--foreground)] flex items-center gap-4">
        <span className="w-10 h-1 bg-[var(--accent)] rounded-full"></span>
        Technical Skills
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {skillCategories.map((category, idx) => (
          <div key={idx} className="neu-flat p-8 flex flex-col items-center text-center">
            <h3 className="text-xl font-semibold mb-6 text-[var(--foreground)]">{category.title}</h3>
            <div className="flex flex-wrap gap-3 justify-center">
              {category.skills.map((skill, i) => (
                <span key={i} className="px-4 py-2 bg-background shadow-neu-sm rounded-full text-sm font-medium text-gray-600 border border-[#ffffff]/50">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
