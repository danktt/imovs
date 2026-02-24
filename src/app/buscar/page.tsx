"use client";

import { FilterSidebar } from "@/components/FilterSidebar";
import { PropertyCard } from "@/components/PropertyCard"; // Aquele card que criamos antes
import { Chip, Input } from "@heroui/react";
import { Search } from "lucide-react";

export default function SearchPage() {
    return (
        <main className="max-w-7xl mx-auto px-6 py-10">
            {/* Barra de Busca Topo */}
            <div className="flex flex-col md:flex-row gap-4 mb-10 items-center">
                <Input
                    size="lg"
                    placeholder="Ex: Terreno no Damha III ou Casa no Centro..."
                    startContent={<Search className="text-default-400" />}
                    className="flex-1"
                    radius="full"
                    variant="flat"
                />
                <div className="flex gap-2">
                    <Chip variant="flat" color="primary" className="h-10 px-4">342 Imóveis em Três Lagoas</Chip>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Sidebar de Filtros */}
                <aside className="hidden lg:block lg:col-span-1">
                    <FilterSidebar />
                </aside>

                {/* Grid de Resultados */}
                <section className="lg:col-span-3">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Exemplo de Card com a lógica de duplicidade */}
                        <PropertyCard property={{
                            title: "Terreno Plano - Condomínio Lagos",
                            price: "380.000",
                            location: "Três Lagoas, MS",
                            area: 400,
                            rooms: 0,
                            sourcesCount: 3, // Diferencial: mostra que unificou 3 sites
                            image: "https://images.unsplash.com/photo-1590274853856-f22d5ee3d228?q=80&w=1000"
                        }} />

                        <PropertyCard property={{
                            title: "Casa no Centro",
                            price: "750.000",
                            location: "Centro, Três Lagoas, MS",
                            area: 250,
                            rooms: 3,
                            sourcesCount: 5,
                            image: "https://images.unsplash.com/photo-1623298317883-6b70254efb1b?q=80&w=1000"
                        }} />
                    </div>
                </section>
            </div>
        </main>
    );
}
