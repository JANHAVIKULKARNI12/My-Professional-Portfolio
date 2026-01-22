export default function Resume() {
  return (
    <section className="max-w-6xl mx-auto my-24 px-6">
      <h3 className="text-3xl font-semibold mb-8 text-center">
        Resume
      </h3>

      <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-6">
        <iframe
          src="/Resume.pdf"
          className="w-full h-[750px] rounded-xl"
        />
      </div>
    </section>
  );
}
