export default function About() {
  return (
    <section id="about" className="py-20 px-6 max-w-5xl mx-auto w-full">
      <div className="neu-flat p-8 md:p-12">
        <h2 className="text-3xl font-bold mb-6 text-[var(--foreground)] flex items-center gap-4">
          <span className="w-10 h-1 bg-[var(--accent)] rounded-full"></span>
          About Me
        </h2>
        <div className="text-gray-600 text-lg leading-relaxed space-y-4">
          <p>
            I am a passionate AI & Machine Learning student at Acropolis Institute of Technology and Research, driven by curiosity to deep-dive into new tech concepts and explore spontaneous research questions.
          </p>
          <p>
            My approach to engineering combines analytical strategy with creative problem solving. Whether I&apos;m building recommendation engines, integrating large language models, or designing visual assets, I focus on delivering high-quality, impactful solutions.
          </p>
          <p>
            Beyond code, I practice regular long-distance running to build discipline, consistency, and resilience, and engage in strategy-based games to keep my critical thinking sharp.
          </p>
        </div>
      </div>
    </section>
  );
}
