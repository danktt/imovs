import { Suspense } from "react";
import { getProperties } from "@/lib/actions/properties";
import { PropertyCard } from "@/components/PropertyCard";
import { DashboardFilters } from "@/components/DashboardFilters";
import { Database } from "lucide-react";
import { RecentViews } from "@/components/RecentViews";
import { RecentActivity } from "@/components/RecentActivity";

export default async function Dashboard({ searchParams }: { searchParams: Promise<{ q?: string, trading?: string, type?: string }> }) {
    const { q, trading, type } = await searchParams;
    const imoveis = await getProperties(q, trading === "true", undefined, type);

    return (
        <div className="p-6 md:p-10 max-w-[1400px] mx-auto min-h-screen pt-24">
            <div className="mb-10">
                <h1 className="text-4xl font-black text-white tracking-tighter mb-2">Market Intelligence</h1>
                <p className="text-gray-500 font-medium">Análise em tempo real do mercado imobiliário de Três Lagoas.</p>
            </div>
            <Suspense fallback={<div className="h-14 bg-content1 animate-pulse rounded-full mb-8" />}>
                <DashboardFilters />
            </Suspense>

            <RecentActivity />
            <RecentViews />

            {imoveis.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 text-default-400">
                    <Database size={48} strokeWidth={1.5} />
                    <p className="mt-4 text-xl">Nenhum imóvel encontrado em Três Lagoas.</p>
                    <p className="text-small">Execute o scraper para popular o banco.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {imoveis.map((imovel: any) => (
                        <PropertyCard key={imovel.id} property={imovel} />
                    ))}
                </div>
            )}
        </div>
    );
}
