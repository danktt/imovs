import { scrapeTarget } from '../src/services/scraper/factory';
import { prisma } from '../src/lib/prisma';

async function runScraperJob() {
    console.log('🚀 Iniciando o Motor Antigravity (Ghost Hunter)...');

    // 1. O Paciente Zero - Thomé & Ramos (Mock Data Inicial para validação do Pipeline)
    const thomeMock1 = {
        price: "R$ 450.000,00",
        area: "360m²",
        cep: "79600-000",
        number: "S/N - Lote 12",
        title: "Terreno em Condomínio Três Lagoas (Damha III)",
        images: ["https://images.unsplash.com/photo-1500382017468-9049fed747ef"]
    };

    const thomeMock2 = {
        price: "R$ 750.000,00",
        area: "250m²",
        cep: "79640-000",
        number: "145",
        title: "Linda Casa no Centro com Piscina",
        images: ["https://images.unsplash.com/photo-1623298317883-6b70254efb1b"]
    };

    // Disparo 1
    console.log('\n📡 Atingindo Provedor: Thomé & Ramos [Lote 1]');
    await scrapeTarget('thome_ramos', 'https://www.thomeramos.com.br/imovel/123-terreno-damha', thomeMock1);

    // Disparo 2
    console.log('\n📡 Atingindo Provedor: Thomé & Ramos [Casa Centro]');
    await scrapeTarget('thome_ramos', 'https://www.thomeramos.com.br/imovel/456-casa-centro', thomeMock2);

    console.log('\n✅ Scraper orquestrado com sucesso. Dados inseridos no PostgreSQL!');
    await prisma.$disconnect();
}

runScraperJob().catch(e => {
    console.error(e);
    prisma.$disconnect();
    process.exit(1);
});
