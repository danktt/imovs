import { prisma } from "@/lib/prisma";
import { PageTransition } from "@/components/PageTransition";
import { MapWrapper } from "@/components/MapWrapper";

export default async function MapaPage() {
    // 1. Fetch properties grouped by neighborhood inside location
    const properties = await prisma.property.findMany({
        select: {
            location: true,
            basePrice: true,
            totalArea: true,
            id: true,
            description: true,
            images: true
        }
    });

    const locations = properties.map((p: any) => {
        // Mocking coordinates for Três Lagoas based on location string simply for heatmapping
        // In a real scenario, we'd geocode the location string to Lat/Lng
        const mockLat = -20.7850 + (Math.random() * 0.05 - 0.025);
        const mockLng = -51.7000 + (Math.random() * 0.05 - 0.025);

        return {
            ...p,
            lat: mockLat,
            lng: mockLng,
            pricePerM2: (p.basePrice || 0) / p.totalArea
        };
    });

    return (
        <PageTransition>
            <main className="w-full h-[calc(100vh-80px)] p-4 flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                    <h1 className="text-3xl font-black text-default-900 tracking-tight">Heatmap de Oportunidades</h1>
                    <p className="text-default-500">Mapeamento geoespacial de valorização do m² em Três Lagoas.</p>
                </div>

                <div className="flex-1 w-full rounded-[2.5rem] overflow-hidden border border-white/10 antigravity-shadow relative">
                    <MapWrapper locations={locations} />
                </div>
            </main>
        </PageTransition>
    );
}
