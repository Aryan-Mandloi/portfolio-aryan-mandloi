'use client';
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

export default function Projects() {
  const projects = [
    {
      title: "SweetDelights",
      tech: ["JavaScript", "React.js", "Node.js", "Express.js", "MongoDB", "Chart.js", "JWT", "Tailwind CSS"],
      points: [
        "Developed a full-stack e-commerce application using MongoDB, Express.js, React.js, and Node.js.",
        "Implemented JWT-based authentication and authorization for secure user access.",
        "Built RESTful APIs for product catalog, cart, order, and user management.",
        "Designed a responsive user interface using Tailwind CSS and React."
      ],
      github: "https://github.com/iamtheharsh/SweetDelights"
    },
    {
      title: "Reflect AI: Your AI Companion",
      tech: ["Artificial Intelligence", "Full-Stack Development", "JavaScript", "Firestore", "Gemini API"],
      points: [
        "Vibe-coded a serverless journaling web app using JavaScript frameworks and Firestore for saving user journals.",
        "Integrated the Gemini API to build a supportive AI companion for stress relief, alongside writing tools for generating poetry and refining prose text."
      ]
    }
  ];

  return (
    <section id="projects" className="py-20 px-6 max-w-5xl mx-auto w-full">
      <h2 className="text-3xl font-bold mb-10 text-[var(--foreground)] flex items-center gap-4">
        <span className="w-10 h-1 bg-[var(--accent)] rounded-full"></span>
        Projects
      </h2>
      <div className="flex flex-col gap-8">
        {projects.map((project, idx) => (
          <div key={idx} className="neu-flat p-8 md:p-10 flex flex-col group">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
              <h3 className="text-2xl font-bold text-[var(--foreground)]">{project.title}</h3>
              <div className="flex gap-4">
                {project.github && (
                  <a href={project.github} target="_blank" rel="noreferrer" className="neu-button p-3 text-gray-500 hover:text-[#1a202c]">
                    <FaGithub className="w-5 h-5" />
                  </a>
                )}
                <button onClick={() => alert("Live deployment link coming soon!")} className="neu-button p-3 text-gray-500 hover:text-[var(--accent)]">
                  <ExternalLink className="w-5 h-5" />
                </button>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-2 mb-6">
              {project.tech.map((t, i) => (
                <span key={i} className="px-3 py-1 bg-background shadow-neu-inner rounded-md text-sm font-semibold text-[var(--accent)]">
                  {t}
                </span>
              ))}
            </div>
            
            <ul className="list-disc text-gray-600 text-lg leading-relaxed space-y-2 ml-4">
              {project.points.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
