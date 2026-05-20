export default function Footer() {
  return (
    <footer className="bg-[#2d2a26] text-white py-20 mt-32">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-3 gap-16">

          <div>
            <h2 className="text-4xl font-black">
              Kaeté Botânica
            </h2>

            <p className="text-white/70 leading-relaxed mt-6">
              Produtos naturais desenvolvidos para transformar
              autocuidado em uma experiência leve,
              artesanal e sofisticada.
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-bold mb-6">
              Navegação
            </h3>

            <ul className="space-y-4 text-white/70">
              <li>
                <a href="#produtos" className="hover:text-[#c9743a] transition-all">
                  Produtos
                </a>
              </li>

              <li>
                <a href="#sobre" className="hover:text-[#c9743a] transition-all">
                  Sobre
                </a>
              </li>

              <li>
                <a href="#contato" className="hover:text-[#c9743a] transition-all">
                  Contato
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-2xl font-bold mb-6">
              Contato
            </h3>

            <div className="space-y-4 text-white/70">
              <p>WhatsApp</p>
              <p>Instagram</p>
              <p>Canindé • Ceará</p>
            </div>
          </div>

        </div>

        <div className="border-t border-white/10 mt-16 pt-8 text-center text-white/50">
          © 2026 Kaeté Botânica — Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}