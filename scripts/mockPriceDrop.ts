import { prisma } from "@/lib/prisma";

const mockPriceDrop = async () => {
    // 1. Get an active property that already has price history
    const property = await prisma.property.findFirst({
        where: {
            marketStatus: "active"
        }
    });

    if (!property) {
        console.log("Nenhum imóvel ativo encontrado para mockar queda de preço.");
        return;
    }

    console.log(`Mockando queda de preço para: ${property.description || property.id}`);

    // 2. Mock a drop (e.g. 5% price reduction)
    const currentPrice = property.basePrice || 100000;
    const droppedPrice = currentPrice * 0.95;

    // 3. Create a mock date entry for today
    const mockToday = new Date().toISOString().split("T")[0];

    // 4. Update the history array
    let history: any[] = property.priceHistory ? (property.priceHistory as any[]) : [];

    // Fallback if no history exists
    if (history.length === 0) {
        history.push({ date: "2024-01-01", value: currentPrice });
    }

    // Add the new dropped price to history
    history.push({ date: mockToday, value: droppedPrice });

    // 5. Calculate opportunity
    const isOpportunity = history.length >= 2 && droppedPrice < history[history.length - 2].value;

    // 6. Update database
    await prisma.property.update({
        where: { id: property.id },
        data: {
            basePrice: droppedPrice,
            priceHistory: history,
            isOpportunity: isOpportunity
        }
    });

    console.log(`✅ Queda simulada de R$ ${currentPrice.toLocaleString()} para R$ ${droppedPrice.toLocaleString()}`);
    console.log(`Verifique a Dashboard ou a página Mapeamento para observar as mudanças de estado!`);
};

mockPriceDrop()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
