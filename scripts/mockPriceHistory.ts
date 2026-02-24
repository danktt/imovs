import { prisma } from "../src/lib/prisma";
import { subDays } from "date-fns";

async function main() {
    console.log("Iniciando mock de histórico de preços...");

    // Encontrar o primeiro imóvel que parece ser um Terreno ou Casa
    const property = await prisma.property.findFirst({
        where: {
            basePrice: { not: null }
        }
    });

    if (!property || !property.basePrice) {
        console.log("Nenhum imóvel encontrado.");
        return;
    }

    console.log(`Imóvel selecionado: ${property.id} - ${property.description}`);

    const history = [];
    const basePrice = property.basePrice;
    // Simular uma queda constante nos últimos 30 dias

    for (let i = 30; i >= 0; i--) {
        const date = subDays(new Date(), i).toISOString();
        // Preço no passado era mais caro, foi caindo
        const offset = (i / 30) * (basePrice * 0.15); // Era até 15% mais caro a 30 dias atrás
        const price = basePrice + offset + (Math.random() * 5000 - 2500); // Adiciona um ruido de +- 2500

        history.push({
            date,
            value: Math.round(price)
        });
    }

    await prisma.property.update({
        where: { id: property.id },
        data: {
            priceHistory: history
        }
    });

    console.log("Histórico de preços de 30 dias inserido com sucesso!");
    console.log(`Vá para /imoveis/${property.id} para visualizar o gráfico.`);
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
