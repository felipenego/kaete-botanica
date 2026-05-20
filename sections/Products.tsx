"use client";

import { motion } from "framer-motion";

const products = [
  {
    name: "Sabonete Natural",
    description:
      "Produzido artesanalmente com ingredientes botânicos e naturais.",
    image: "/produtos/sabonete.jpg",
  },
  {
    name: "Camiseta Kaeté",
    description:
      "Moda natural com identidade botânica minimalista e elegante.",
    image: "/produtos/camiseta.jpg",
  },
  {
    name: "Escalda-Pé Relaxante",
    description:
      "Experiência de relaxamento e bem-estar com ervas naturais.",
    image: "/produtos/escalda-pe.jpg",
  },
];

export default function Products() {
  return (
    <section
      id="produtos"
      className="py-32 bg-[#f7f3eb]"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <span className="uppercase tracking-[0.3em] text-[#c9743a] text-sm font-semibold">
            Produtos Naturais
          </span>

          <h2 className="text-5xl md:text-6xl font-black text-[#2d2a26] mt-6">
            Experiências Botânicas
          </h2>

          <p className="text-[#5c564f] text-xl mt-6 max-w-3xl mx-auto">
            Produtos desenvolvidos para transformar autocuidado
            em um ritual natural, leve e sofisticado.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {products.map((product, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="bg-white rounded-[40px] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
            >
              <div className="overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-[420px] object-cover hover:scale-105 transition-all duration-700"
                />
              </div>

              <div className="p-8">
                <h3 className="text-3xl font-bold text-[#2d2a26]">
                  {product.name}
                </h3>

                <p className="text-[#5c564f] mt-4 leading-relaxed">
                  {product.description}
                </p>

                <button className="mt-8 bg-[#c9743a] hover:bg-[#b86631] text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 hover:scale-105">
                  Saiba Mais
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}