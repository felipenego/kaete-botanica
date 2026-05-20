const benefits = [
  {
    title: "Natural",
    text: "Ingredientes inspirados na natureza e no cuidado consciente.",
  },
  {
    title: "Artesanal",
    text: "Produção cuidadosa com atenção aos detalhes.",
  },
  {
    title: "Bem-estar",
    text: "Experiências que despertam equilíbrio e leveza.",
  },
  {
    title: "Sustentável",
    text: "Respeito à natureza e aos ciclos naturais.",
  },
];

export default function Benefits() {
  return (
    <section
      id="beneficios"
      className="py-32 bg-[#f7f3eb]"
    >
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center max-w-3xl mx-auto">
          <span className="uppercase tracking-[0.3em] text-[#c9743a] text-sm font-semibold">
            Diferenciais
          </span>

          <h2 className="text-5xl font-black text-[#2d2a26] mt-8">
            Mais que produtos.
            Uma experiência natural.
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-24">
          {benefits.map((item, index) => (
            <div
              key={index}
              className="bg-white/70 backdrop-blur-xl border border-[#e3d8c7] rounded-[30px] p-10 hover:-translate-y-2 transition-all duration-500 shadow-lg"
            >
              <div className="w-16 h-16 rounded-2xl bg-[#c9743a]/10 flex items-center justify-center text-[#c9743a] text-3xl">
                🌿
              </div>

              <h3 className="text-2xl font-bold text-[#2d2a26] mt-8">
                {item.title}
              </h3>

              <p className="text-[#5c564f] leading-relaxed mt-5">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}