import Image from "next/image";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-[#f7f3eb]/80 border-b border-[#d8cfc2]">
      <div className="max-w-7xl mx-auto px-6 h-28 flex items-center justify-between">
        <Image
          src="/logo.png"
          alt="Kaeté Botânica"
          width={260}
          height={120}
          priority
          style={{
            width: "auto",
            height: "auto",
            maxHeight: "110px",
          }}
        />

        <nav className="hidden md:flex items-center gap-10 text-[#2d2a26] font-medium">
          <a href="#sobre" className="hover:text-[#c9743a] transition-all">
            Sobre
          </a>

          <a href="#beneficios" className="hover:text-[#c9743a] transition-all">
            Benefícios
          </a>

          <a href="#produtos" className="hover:text-[#c9743a] transition-all">
            Produtos
          </a>

          <a href="#contato" className="hover:text-[#c9743a] transition-all">
            Contato
          </a>
        </nav>
      </div>
    </header>
  );
}