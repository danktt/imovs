"use server";

import { prisma } from "@/lib/prisma";

export async function getProperties(query?: string, tradingOnly?: boolean, sortBy?: string, type?: string) {
    const properties = await prisma.property.findMany({
        where: {
            marketStatus: "active",
            ...(query && {
                OR: [
                    { location: { contains: query, mode: "insensitive" } },
                    { description: { contains: query, mode: "insensitive" } },
                    { propertyType: { contains: query, mode: "insensitive" } },
                ],
            }),
            ...(type && {
                propertyType: { contains: type, mode: "insensitive" }
            }),
            ...(tradingOnly && {
                isOpportunity: true
            }),
        },
        include: { listingSources: true },
        orderBy: { updatedAt: "desc" },
    });

    if (sortBy === 'discount') {
        properties.sort((a: any, b: any) => {
            const hA = (a.priceHistory as any[]) || [];
            const hB = (b.priceHistory as any[]) || [];

            const getDrop = (history: any[]) => {
                if (!Array.isArray(history) || history.length < 2) return 0;
                return history[history.length - 1].value - history[history.length - 2].value;
            };

            const dropA = getDrop(hA);
            const dropB = getDrop(hB);

            // Ordena do menor (maior queda negativa) para o maior
            return dropA - dropB;
        });
    }

    return properties;
}
