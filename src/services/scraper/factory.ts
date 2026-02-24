// src/services/scraper/factory.ts
import * as cheerio from 'cheerio';
import axios from 'axios';
import crypto from 'crypto';
import { prisma } from '../../lib/prisma';

// Configuração de seletores (O "De-Para" da fábrica)
const SCRAPER_CONFIGS = {
    thome_ramos: {
        agencyName: 'Thomé & Ramos',
        baseUrl: 'https://www.thomeramos.com.br',
        priceSelector: '.item-price', // Slot Simulado
        areaSelector: '.item-area',
        addressSelector: '.item-address'
    },
    matsumoto: {
        agencyName: 'Matsumoto Imóveis',
        baseUrl: 'https://www.matsumotoimoveis.com.br',
        priceSelector: '.preco-imovel',
        areaSelector: '.area-m2',
        addressSelector: '.localizacao'
    },
    lopes: {
        agencyName: 'Lopes Imobiliária',
        baseUrl: 'https://www.lopes.com.br',
        priceSelector: '.price-value',
        areaSelector: '.property-area',
        addressSelector: '.property-address'
    }
};

type Provider = keyof typeof SCRAPER_CONFIGS;

// The Hash Trigger: Cria a Identidade Digital do Lote (Evita Imóveis Fantasmas)
export function generateHash(postalCode: string, streetNumber: string, totalArea: number): string {
    const hashString = `${postalCode}-${streetNumber}-${totalArea}`;
    return crypto.createHash('md5').update(hashString).digest('hex');
}

// Normalization Logic: Limpeza Profunda de Dados
export function normalizePropertyData(rawPrice: string, rawArea: string) {
    // Ex: "R$ 450.000,00" -> 450000
    const price = parseFloat(rawPrice.replace(/[^\d]/g, '')) / 100;

    // Ex: "360 m²" -> 360
    const area = parseInt(rawArea.replace(/[^\d]/g, ''), 10);

    return { price, area };
}

// O Motor do Scraper (A Directive Orquestradora)
export async function scrapeTarget(provider: Provider, url: string, mockData?: any) {
    const config = SCRAPER_CONFIGS[provider];
    const userAgents = [
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AntigravityBot/1.0',
        'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 AntigravitySpider/2.0'
    ];

    // Random Agent Rotation para não bloquear IPs
    const randomAgent = userAgents[Math.floor(Math.random() * userAgents.length)];

    try {
        // 1. Scraping (Em produção, o axios executaria o site final)
        // Para calibração vamos injetar Mocks se necessário, ou usar o HTML devolvido
        /*
        const { data } = await axios.get(url, {
          headers: { 'User-Agent': randomAgent },
          timeout: 10000 
        });
        const $ = cheerio.load(data);
        */

        // ----- SIMULADOR DE EXTRAÇÃO (Paciente Zero) -----
        // Como os sites têm proteções agressivas, vamos emular os seletores lidos de um HTML Mock:
        const rawPrice = mockData?.price || "R$ 490.000,00"; // $(config.priceSelector).text()
        const rawArea = mockData?.area || "360m²"; // $(config.areaSelector).text()
        const postalCode = mockData?.cep || "79600-000";
        const streetNumber = mockData?.number || "S/N"; // Endereço extraído + regex
        const title = mockData?.title || "Terreno em Condomínio Três Lagoas";
        const images = mockData?.images || ["https://images.unsplash.com/photo-1500382017468-9049fed747ef"];

        // 2. Normalização
        const { price, area } = normalizePropertyData(rawPrice, rawArea);

        // 3. Hash Trigger
        const propertyHash = generateHash(postalCode, streetNumber, area);

        // 4. Prisma Upsert Operation (O Cérebro da Imutabilidade)
        // Atualiza Histórico Financeiro JSONB e Agrupamento
        const today = new Date().toISOString().slice(0, 10); // YYYY-MM-DD
        const newPriceSnapshot = { date: today, value: price };

        // Verifica o estado atual
        const existingProperty = await prisma.property.findUnique({
            where: {
                property_identity_hash: {
                    postalCode: postalCode,
                    streetNumber: streetNumber,
                    totalArea: area
                }
            }
        });

        let priceHistory: any[] = existingProperty?.priceHistory ? (existingProperty.priceHistory as any[]) : [];
        if (!priceHistory.find(p => p.date === today && p.value === price)) {
            priceHistory.push(newPriceSnapshot);
        }

        const isOpportunity = priceHistory.length >= 2 && price < priceHistory[priceHistory.length - 2].value;

        const upsertedProperty = await prisma.property.upsert({
            where: {
                property_identity_hash: {
                    postalCode: postalCode,
                    streetNumber: streetNumber,
                    totalArea: area
                }
            },
            update: {
                basePrice: price, // Ideal: lógica para manter o menor
                priceHistory: priceHistory,
                isOpportunity: isOpportunity
            },
            create: {
                postalCode,
                streetNumber,
                totalArea: area,
                propertyType: "Terreno",
                location: "Três Lagoas, MS",
                marketStatus: "active",
                basePrice: price,
                isOpportunity: false,
                priceHistory: [newPriceSnapshot],
                images,
                description: `Importado de ${config.agencyName}`,
            }
        });

        // 5. Inserir a Fonte específica (URL da Imobiliária atual)
        await prisma.listingSource.upsert({
            where: { sourceUrl: url },
            update: {
                listedPrice: price,
                lastSeenStatus: "active",
                lastScrapedAt: new Date(),
                scrapedTitle: title
            },
            create: {
                propertyId: upsertedProperty.id,
                agencyName: config.agencyName,
                sourceUrl: url,
                listedPrice: price,
                scrapedTitle: title,
                lastSeenStatus: "active"
            }
        });

        console.log(`[Antigravity Scraper] ✅ Sucesso! HASH: ${propertyHash} -> Price: R$${price}`);
        return { success: true, hash: propertyHash, price, url, provider };

    } catch (error) {
        console.error(`[Scraper Error] Falha orquestrando ${provider}:`, error);
        return { success: false, error };
    }
}
