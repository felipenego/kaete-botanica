export default function About() {
  return (
    <section
      id="sobre"
      className="py-32 bg-[#f3eee4]"
    >
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
        
        <div>
          <span className="uppercase tracking-[0.3em] text-[#c9743a] text-sm font-semibold">
            Nossa Essência
          </span>

          <h2 className="text-5xl font-black text-[#2d2a26] mt-8 leading-tight">
            Natureza, cuidado e equilíbrio em cada detalhe.
          </h2>

          <p className="text-[#5c564f] text-lg leading-relaxed mt-10">
            A Kaeté Botânica nasce da conexão entre bem-estar,
            natureza e autocuidado consciente.
          </p>

          <p className="text-[#5c564f] text-lg leading-relaxed mt-6">
            Desenvolvemos experiências naturais que despertam
            leveza, equilíbrio e autenticidade, respeitando
            o tempo, o corpo e a essência de cada pessoa.
          </p>

          <div className="grid grid-cols-2 gap-8 mt-14">
            <div>
              <h3 className="text-4xl font-black text-[#556b2f]">
                100%
              </h3>

              <p className="text-[#5c564f] mt-2">
                Inspiração natural
              </p>
            </div>

            <div>
              <h3 className="text-4xl font-black text-[#556b2f]">
                Premium
              </h3>

              <p className="text-[#5c564f] mt-2">
                Experiência artesanal
              </p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 bg-[#556b2f]/20 blur-[120px] rounded-full"></div>

          <img
            src="/about-botanica.jpg"
            alt="Kaeté Botânica"
            className="relative z-10 rounded-[40px] shadow-2xl object-cover"
          />
        </div>
      </div>
    </section>
  );
}