"use client";

import React from "react";
import { PropertyCard } from "./PropertyCard";
import { ChevronRight, ChevronLeft } from "lucide-react";

export const PropertyGrid = ({ properties }: { properties: any[] }) => {
    return (
        <section className="max-w-[1400px] mx-auto px-10 py-16">
            <div className="flex justify-between items-center mb-10">
                <div>
                    <h2 className="text-3xl font-effra-medium dark:text-white text-black tracking-tight mb-1">
                        Novidades para você em Três Lagoas, MS
                    </h2>
                    <p className="dark:text-white/50 text-black/50 font-effra-medium text-[15px]">
                        2+ novos anúncios hoje
                    </p>
                </div>
                <div className="flex gap-3">
                    <button className="p-3 border dark:border-white/10 border-black/10 rounded-full dark:hover:bg-white/5 hover:bg-black/5 transition-colors dark:text-white text-black">
                        <ChevronLeft size={20} />
                    </button>
                    <button className="p-3 border dark:border-white/10 border-black/10 rounded-full dark:hover:bg-white/5 hover:bg-black/5 transition-colors dark:text-white text-black">
                        <ChevronRight size={20} />
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {properties.length > 0 ? (
                    properties.slice(0, 8).map((property) => (
                        <PropertyCard key={property.id} property={property} />
                    ))
                ) : (
                    <div className="col-span-full py-20 text-center border border-dashed dark:border-white/10 border-black/10 rounded-2xl">
                        <p className="text-gray-500 font-medium font-effra-medium">Buscando novos ativos no Scraper...</p>
                    </div>
                )}
            </div>
        </section>
    );
};
