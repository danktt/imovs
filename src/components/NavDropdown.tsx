"use client";

import React from "react";
import { Card, Link } from "@heroui/react";

export const ProductDropdown = () => (
    <Card
        shadow="none"
        className="dark:bg-[#0a0a0a]/90 bg-white/90 backdrop-blur-xl border dark:border-white/10 border-black/5 p-8 min-w-[700px] grid grid-cols-3 gap-10 shadow-2xl transition-colors duration-300"
    >
        {/* Coluna 1: Intake / Plan */}
        <div className="space-y-8">
            <div>
                <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-3 font-effra-medium">Intake</p>
                <Link href="#" className="text-[13px] dark:text-white text-black hover:text-[#887CFD] transition-colors block leading-snug font-medium">
                    Análise preditiva de terrenos em Três Lagoas
                </Link>
            </div>
            <div>
                <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-3 font-effra-medium">Plan</p>
                <Link href="#" className="text-[13px] dark:text-white text-black hover:text-[#887CFD] transition-colors block leading-snug font-medium">
                    Planeje seu investimento do zero ao lucro
                </Link>
            </div>
        </div>

        {/* Coluna 2: Build / Reviews */}
        <div className="space-y-8 border-l dark:border-white/5 border-black/5 pl-10">
            <div>
                <p className="text-[10px] font-black dark:text-[#00C6C4] text-[#00A3A1] uppercase tracking-widest mb-3 font-effra-medium">Build</p>
                <Link href="/mapa" className="text-[13px] dark:text-white text-black hover:text-[#00C6C4] transition-colors block leading-snug font-medium">
                    Acompanhe o m² em tempo real no mapa
                </Link>
            </div>
            <div>
                <p className="text-[10px] font-black dark:text-[#00C6C4] text-[#00A3A1] uppercase tracking-widest mb-3 font-effra-medium">Reviews</p>
                <Link href="/dashboard" className="text-[13px] dark:text-white text-black hover:text-[#00C6C4] transition-colors block leading-snug font-medium">
                    Relatórios detalhados de valorização
                </Link>
            </div>
        </div>

        {/* Coluna 3: Monitor / Integrations */}
        <div className="space-y-8 border-l dark:border-white/5 border-black/5 pl-10">
            <div>
                <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-3 font-effra-medium">Monitor</p>
                <Link href="#" className="text-[13px] dark:text-white text-black hover:text-[#887CFD] transition-colors block leading-snug font-medium">
                    Alertas de queda de preço (Holo Alert)
                </Link>
            </div>
            <div>
                <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest mb-3 font-effra-medium">Integrations</p>
                <Link href="#" className="text-[13px] dark:text-white text-black hover:text-[#887CFD] transition-colors block leading-snug font-medium">
                    Conecte com imobiliárias parceiras
                </Link>
            </div>
        </div>
    </Card>
);
