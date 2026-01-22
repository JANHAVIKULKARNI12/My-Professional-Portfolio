export default function Skills() {
  return (
    <section className="max-w-6xl mx-auto my-24 px-6">
      <h3 className="text-3xl font-semibold mb-10 text-center">
        Core Skills
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <SkillCard title="Languages" text="Python, SQL" />
        <SkillCard title="AI / ML" text="LLMs, PyTorch, LangChain, RAG, OpenAI APIs" />
        <SkillCard title="Backend & MLOps" text="FastAPI, Docker, CI/CD, Vector Databases" />
      </div>
    </section>
  );
}

function SkillCard({
  title,
  text,
}: {
  title: string;
  text: string;
}) {
  return (
    <div className="bg-white/5 p-6 rounded-2xl">
      <h4 className="font-semibold mb-2">{title}</h4>
      <p className="text-gray-400">{text}</p>
    </div>
  );
}
