"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <motion.section
  initial={{ opacity: 0, y: 40 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 1 }}
  className="min-h-screen flex items-center bg-[#f7f3eb] pt-36 overflow-hidden"
>
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
        <div>
          <span className="uppercase tracking-[0.3em] text-[#c9743a] text-sm font-semibold">
            Bem-estar • Natureza • Essência
          </span>

          <h1 className="text-6xl md:text-8xl font-black leading-tight mt-8 text-[#2d2a26]">
            O cuidado natural que conecta corpo,
            essência e equilíbrio.
          </h1>

          <p className="text-[#5c564f] text-xl leading-relaxed mt-10 max-w-2xl">
            Produtos botânicos desenvolvidos para transformar
            autocuidado em experiência, respeitando natureza,
            leveza e bem-estar.
          </p>

          <div className="flex flex-wrap gap-5 mt-12">
            <a
              href="#produtos"
              className="bg-[#c9743a] hover:bg-[#b86631] text-white px-10 py-5 rounded-full font-semibold transition-all duration-300 hover:scale-105"
            >
              Conhecer Produtos
            </a>

            <a
              href="#sobre"
              className="border border-[#c9743a] text-[#c9743a] hover:bg-[#c9743a] hover:text-white px-10 py-5 rounded-full font-semibold transition-all duration-300"
            >
              Nossa Essência
            </a>
          </div>

          <div className="flex gap-12 mt-20">
            <div>
              <h3 className="text-4xl font-black text-[#556b2f]">
                Natural
              </h3>

              <p className="text-[#5c564f] mt-2">
                Ingredientes selecionados
              </p>
            </div>

            <div>
              <h3 className="text-4xl font-black text-[#556b2f]">
                Artesanal
              </h3>

              <p className="text-[#5c564f] mt-2">
                Produção cuidadosa
              </p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 bg-[#c9743a]/20 blur-[140px] rounded-full scale-110"></div>

          <img
            src="/hero-botanica.png"
            alt="Kaeté Botânica"
            className="relative z-10 rounded-[50px] shadow-2xl object-cover hover:scale-[1.02] transition-all duration-700"
          />
        </div>
      </div>
    </motion.section>
  );
}