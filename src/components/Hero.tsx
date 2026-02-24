"use client";

import React from "react";
import { Search } from "lucide-react";

export const Hero = () => (
    <section className="relative h-[540px] w-full flex flex-col items-center justify-center overflow-hidden">
        {/* Imagem de Fundo Relacionada a Imóveis */}
        <div className="absolute inset-0 z-0">
            <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070"
                className="w-full h-full object-cover"
                alt="Casas de Luxo Imovs"
            />
            {/* Overlay para garantir leitura do texto e da barra */}
            <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]" />
        </div>

        {/* Conteúdo sobre a imagem */}
        <div className="relative z-10 w-full max-w-4xl px-6 text-center">
            <h1 className="text-white text-5xl md:text-6xl font-effra-medium tracking-tighter mb-12 drop-shadow-2xl">
                Encontre o seu lugar em Três Lagoas.
            </h1>

            {/* Barra de Busca Estilo Zillow */}
            <div className="flex bg-white rounded-xl p-1.5 shadow-2xl max-w-2xl mx-auto group focus-within:ring-2 ring-[#887CFD] transition-all">
                <input
                    type="text"
                    placeholder="Endereço, bairro ou cidade..."
                    className="flex-1 px-6 py-4 text-black font-effra-medium outline-none text-lg rounded-l-lg bg-transparent placeholder:text-gray-400"
                />
                <button className="bg-[#887CFD] hover:bg-[#00C6C4] text-white p-4 px-6 rounded-lg transition-colors duration-300 shadow-md">
                    <Search size={28} strokeWidth={2.5} />
                </button>
            </div>
        </div>
    </section>
);
