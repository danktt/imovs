import { prisma } from "@/lib/prisma";
import { format, parseISO } from "date-fns";
import { notFound } from "next/navigation";
import PropertyDetailsClient from "@/components/PropertyDetailsClient";

interface PageProps {
    params: Promise<{ id: string }>;
}

export default async function PaginaDetalhes({ params }: PageProps) {
    const { id } = await params;

    const property = await prisma.property.findUnique({
        where: { id },
        include: { listingSources: true }
    });

    if (!property) {
        return notFound();
    }

    // Calcular vizinhança
    const neighborhoodProperties = await prisma.property.findMany({
        where: { location: property.location, id: { not: property.id } }
    });

    let neighborhoodAvgPerM2 = 0;
    if (neighborhoodProperties.length > 0) {
        const totalAvg = neighborhoodProperties.reduce((acc: number, curr: any) => acc + (curr.basePrice || 0) / curr.totalArea, 0);
        neighborhoodAvgPerM2 = totalAvg / neighborhoodProperties.length;
    }

    const currentPricePerM2 = (property.basePrice || 0) / property.totalArea;

    // Helper function formatTradingData
    const formatTradingData = (history: any) => {
        if (!history || !Array.isArray(history)) return [];
        return history.map((item: any) => {
            try {
                const dateObj = parseISO(item.date);
                return {
                    date: format(dateObj, 'dd/MM'),
                    value: item.value
                };
            } catch (e) {
                return { date: item.date, value: item.value };
            }
        });
    };

    const tradingData = formatTradingData(property.priceHistory);

    // Calcular variação se houver histórico
    let variation = 0;
    if (tradingData.length >= 2) {
        const oldest = tradingData[0].value;
        const newest = tradingData[tradingData.length - 1].value;
        variation = ((newest - oldest) / oldest) * 100;
    }

    return (
        <PropertyDetailsClient
            property={property}
            neighborhoodAvgPerM2={neighborhoodAvgPerM2}
            currentPricePerM2={currentPricePerM2}
            tradingData={tradingData}
            variation={variation}
        />
    );
}
