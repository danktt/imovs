"use client";

import React from 'react';
import { Button, Chip, Divider, Card, CardBody, Tooltip } from "@heroui/react";
import { MapPin, ShieldCheck, Heart, Share2, Info, ArrowLeft, LayoutDashboard, Zap, ExternalLink } from "lucide-react";
import { PriceTrendChartWrapper } from "@/components/PriceTrendChartWrapper";
import { format } from "date-fns";
import Link from "next/link";
import { PageTransition } from "@/components/PageTransition";
import { ActionButtons } from "@/components/ActionButtons";
import { PropertyHistoryTracker } from "@/hooks/usePropertyHistory";

interface PropertyDetailsClientProps {
    property: any;
    neighborhoodAvgPerM2: number;
    currentPricePerM2: number;
    tradingData: any[];
    variation: number;
}

export default function PropertyDetailsClient({
    property,
    neighborhoodAvgPerM2,
    currentPricePerM2,
    tradingData,
    variation
}: PropertyDetailsClientProps) {
    return (
        <PageTransition>
            <PropertyHistoryTracker property={property} />
            <main className="max-w-[1400px] mx-auto px-10 py-12 pt-28 min-h-screen">
                {/* Barra de Navegação Superior */}
                <nav className="flex items-center justify-between mb-12 pb-6 border-b dark:border-white/5 border-black/5">
                    <Link href="/dashboard" className="flex items-center gap-3 group">
                        <Button
                            isIconOnly
                            variant="flat"
                            radius="md"
                            className="dark:bg-white/5 bg-black/5 dark:border-white/5 border-black/5 group-hover:bg-primary group-hover:text-white transition-all duration-300"
                        >
                            <ArrowLeft size={18} />
                        </Button>
                        <span className="font-medium dark:text-white/50 text-black/50 group-hover:text-primary transition-colors text-sm tracking-tight">
                            Voltar para a Dashboard
                        </span>
                    </Link>

                    <div className="flex gap-2">
                        <Button
                            variant="light"
                            radius="md"
                            startContent={<LayoutDashboard size={16} />}
                            className="font-black dark:text-white/40 text-black/40 hover:text-primary text-[10px] tracking-widest uppercase"
                            as={Link}
                            href="/dashboard"
                        >
                            Overview
                        </Button>
                    </div>
                </nav>

                {/* 1. CABEÇALHO */}
                <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-12">
                    <div className="max-w-4xl">
                        <div className="flex flex-wrap gap-2 mb-6">
                            <Chip
                                variant="flat"
                                className="bg-success/10 text-success border border-success/20 font-black text-[10px] uppercase tracking-widest px-3"
                                startContent={<ShieldCheck size={14} />}
                            >
                                Verificado Hoje
                            </Chip>
                            <Chip
                                variant="flat"
                                className="dark:bg-white/5 bg-black/5 dark:text-white/60 text-black/60 dark:border-white/10 border-black/10 font-black text-[10px] uppercase tracking-widest px-3"
                            >
                                {property.propertyType}
                            </Chip>
                            {neighborhoodAvgPerM2 > 0 && currentPricePerM2 <= neighborhoodAvgPerM2 * 0.85 && (
                                <Tooltip
                                    content={`Este imóvel está ${(100 - (currentPricePerM2 / neighborhoodAvgPerM2 * 100)).toFixed(0)}% abaixo da média de m² do bairro.`}
                                    className="bg-black text-white border border-white/10 rounded-lg text-[11px] p-3 max-w-[200px]"
                                >
                                    <Chip
                                        color="primary"
                                        variant="flat"
                                        className="bg-primary/20 text-primary border border-primary/20 font-black text-[10px] uppercase tracking-widest px-3"
                                        startContent={<Zap size={14} fill="currentColor" />}
                                    >
                                        Imovs Oportunidade
                                    </Chip>
                                </Tooltip>
                            )}
                        </div>
                        <h1 className="text-6xl font-effra-medium dark:text-white text-black leading-[1.1] mb-6">
                            {property.description || `${property.propertyType} em ${property.location}`}
                        </h1>
                        <p className="dark:text-white/50 text-black/50 flex items-center gap-2 text-2xl font-medium">
                            <MapPin size={24} className="text-primary" /> {property.location}
                        </p>
                    </div>

                    <div className="flex gap-4 shrink-0 mt-4 md:mt-0">
                        <Button isIconOnly radius="lg" variant="flat" className="dark:bg-white/5 bg-black/5 dark:border-white/5 border-black/5 dark:text-white/50 text-black/50 dark:hover:text-white hover:text-primary h-14 w-14"><Heart size={24} /></Button>
                        <Button isIconOnly radius="lg" variant="flat" className="dark:bg-white/5 bg-black/5 dark:border-white/5 border-black/5 dark:text-white/50 text-black/50 dark:hover:text-white hover:text-primary h-14 w-14"><Share2 size={24} /></Button>
                        <Button className="bg-[#887CFD] text-white font-effra-medium text-lg px-12 h-14 rounded-xl shadow-xl shadow-[#887CFD]/10 hover:opacity-90 transition-all">Tenho Interesse</Button>
                    </div>
                </div>

                {/* 2. GRID DE FOTOS */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 h-[350px] md:h-[600px] rounded-[2.5rem] overflow-hidden mb-16 border dark:border-white/5 border-black/5 dark:bg-[#0a0a0a] bg-white">
                    <div className="md:col-span-2 overflow-hidden border-r border-white/5 group">
                        <img
                            src={property.images[0] || "https://images.unsplash.com/photo-1500382017468-9049fed747ef"}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 cursor-pointer"
                        />
                    </div>
                    <div className="hidden md:block overflow-hidden border-r border-white/5 group">
                        <img
                            src={property.images[1] || "https://images.unsplash.com/photo-1524813686514-a57563d77965"}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000 cursor-pointer"
                        />
                    </div>
                    <div className="hidden md:flex flex-col gap-4">
                        <div className="h-1/2 overflow-hidden border-b border-white/5 group">
                            <img
                                src={property.images[2] || "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688"}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                            />
                        </div>
                        <div className="h-1/2 bg-primary/5 flex items-center justify-center text-primary font-effra-medium cursor-pointer hover:bg-primary/10 transition-colors group">
                            <div className="text-center group-hover:scale-110 transition-transform duration-500">
                                <span className="text-3xl block">+{Math.max(0, property.images.length - 3)}</span>
                                <span className="text-[10px] uppercase font-black tracking-[0.2em]">Fotos</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-20">
                    {/* Lado Esquerdo */}
                    <div className="lg:col-span-2 flex flex-col gap-16">
                        {/* BENCHMARK DE PREÇO */}
                        <div className="flex items-center justify-between p-8 dark:bg-[#0a0a0a] bg-white border dark:border-white/5 border-black/5 rounded-[2rem]">
                            <div className="flex items-center gap-10">
                                <div>
                                    <p className="text-[10px] uppercase font-black tracking-widest dark:text-white/40 text-black/40 mb-2">Preço m²</p>
                                    <p className="font-effra-medium text-3xl dark:text-white text-black">R$ {Math.round(currentPricePerM2).toLocaleString()}</p>
                                </div>
                                <div className="h-12 w-px dark:bg-white/5 bg-black/5"></div>
                                <div>
                                    <p className="text-[10px] uppercase font-black tracking-widest dark:text-white/40 text-black/40 mb-2">Média Bairro</p>
                                    <p className="font-effra-medium text-3xl dark:text-white/60 text-black/60">R$ {Math.round(neighborhoodAvgPerM2).toLocaleString()}</p>
                                </div>
                            </div>
                            <Tooltip content={`Este valor é calculado com base em terrenos semelhantes na região de ${property.location}.`} className="bg-[#0a0a0a] text-white border border-white/10 rounded-xl p-4">
                                <Info className="text-primary cursor-pointer hover:scale-110 transition-transform duration-300" size={28} />
                            </Tooltip>
                        </div>

                        {/* CARD DE INSIGHTS DE PREÇO */}
                        {tradingData.length > 0 && (
                            <div className="p-10 border dark:border-white/5 border-black/5 dark:bg-[#0a0a0a] bg-white rounded-[3rem] relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-10">
                                    <Zap size={80} className="text-primary/5 -rotate-12" fill="currentColor" />
                                </div>
                                <div className="flex justify-between items-start mb-10 relative z-10">
                                    <div>
                                        <h3 className="text-3xl font-effra-medium dark:text-white text-black mb-2">
                                            Variação de Mercado
                                        </h3>
                                        <p className="dark:text-white/40 text-black/40 font-medium">Algoritmo Imovs detectou as seguintes movimentações</p>
                                    </div>
                                    {variation < 0 && (
                                        <div className="text-right">
                                            <Chip
                                                variant="flat"
                                                className="bg-primary/20 text-primary border border-primary/30 font-black text-xl h-12 px-6"
                                            >
                                                {variation.toFixed(1)}% Queda
                                            </Chip>
                                        </div>
                                    )}
                                </div>
                                <div className="mt-4 relative z-10">
                                    <PriceTrendChartWrapper data={tradingData} />
                                </div>
                            </div>
                        )}

                        {/* ANÚNCIOS UNIFICADOS */}
                        <div>
                            <h3 className="text-3xl font-effra-medium dark:text-white text-black mb-10">Unificação de Fontes ({property.listingSources.length})</h3>
                            <div className="grid grid-cols-1 gap-4">
                                {property.listingSources.map((source: any, idx: number) => (
                                    <div key={idx} className="dark:bg-[#0a0a0a] bg-white border dark:border-white/5 border-black/5 p-8 rounded-[2rem] flex flex-col sm:flex-row items-center justify-between gap-8 dark:hover:border-white/20 hover:border-black/20 transition-all duration-300 group">
                                        <div className="flex items-center gap-6">
                                            <div className="w-14 h-14 rounded-2xl dark:bg-white/5 bg-black/5 flex items-center justify-center font-black dark:text-white/60 text-black/60 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                                                {source.agencyName.substring(0, 2).toUpperCase()}
                                            </div>
                                            <div>
                                                <p className="font-effra-medium text-xl dark:text-white text-black mb-1">{source.agencyName}</p>
                                                <p className="text-[10px] uppercase font-black tracking-widest dark:text-white/40 text-black/40">
                                                    Capturado: {format(new Date(source.lastScrapedAt), 'dd MMM yyyy')}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-8">
                                            <p className="text-3xl font-effra-medium dark:text-white text-black">R$ {source.listedPrice.toLocaleString()}</p>
                                            <Link href={source.sourceUrl} target="_blank">
                                                <Button
                                                    size="lg"
                                                    variant="flat"
                                                    className="bg-primary/10 text-primary hover:bg-primary font-black px-6 group-hover:text-white transition-all"
                                                    endContent={<ExternalLink size={16} />}
                                                >
                                                    Explorar
                                                </Button>
                                            </Link>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* DESCRIÇÃO */}
                        <div>
                            <h3 className="text-3xl font-effra-medium dark:text-white text-black mb-8">Ficha Técnica</h3>
                            <p className="text-xl dark:text-white/60 text-black/60 leading-relaxed font-medium mb-12">
                                {property.description}
                            </p>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                                <div className="p-6 dark:bg-[#0a0a0a] bg-white border dark:border-white/5 border-black/5 rounded-[2rem] text-center">
                                    <p className="text-[10px] uppercase font-black tracking-widest dark:text-white/40 text-black/40 mb-2">Área Total</p>
                                    <p className="text-2xl font-effra-medium dark:text-white text-black">{property.totalArea} m²</p>
                                </div>
                                <div className="p-6 dark:bg-[#0a0a0a] bg-white border dark:border-white/5 border-black/5 rounded-[2rem] text-center">
                                    <p className="text-[10px] uppercase font-black tracking-widest dark:text-white/40 text-black/40 mb-2">Dormitórios</p>
                                    <p className="text-2xl font-effra-medium dark:text-white text-black">{property.rooms ?? 'N/A'}</p>
                                </div>
                                <div className="p-6 dark:bg-[#0a0a0a] bg-white border dark:border-white/5 border-black/5 rounded-[2rem] text-center">
                                    <p className="text-[10px] uppercase font-black tracking-widest dark:text-white/40 text-black/40 mb-2">Sanitários</p>
                                    <p className="text-2xl font-effra-medium dark:text-white text-black">{property.bathrooms ?? 'N/A'}</p>
                                </div>
                                <div className="p-6 dark:bg-[#0a0a0a] bg-white border dark:border-white/5 border-black/5 rounded-[2rem] text-center">
                                    <p className="text-[10px] uppercase font-black tracking-widest dark:text-white/40 text-black/40 mb-2">Vagas</p>
                                    <p className="text-2xl font-effra-medium dark:text-white text-black">{property.parkingSpaces ?? 'N/A'}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-28 flex flex-col gap-8">
                            <Card shadow="none" className="bg-[#0a0a0a] border border-white/5 rounded-[3rem] p-10">
                                <CardBody className="p-0">
                                    <div className="mb-10">
                                        <p className="text-[10px] uppercase font-black tracking-widest text-white/40 mb-3">Menor Preço Detectado</p>
                                        <div className="flex items-baseline gap-2">
                                            <h2 className="text-6xl font-effra-medium text-white leading-none">R$ {property.basePrice?.toLocaleString()}</h2>
                                        </div>
                                    </div>

                                    <div className="flex flex-col gap-4">
                                        <ActionButtons title={property.description || property.propertyType} propertyId={property.id} />
                                    </div>

                                    <Divider className="my-12 bg-white/5" />

                                    <div className="space-y-6">
                                        <h4 className="text-[10px] uppercase font-black tracking-widest text-white/40">Detalhamento de Custos</h4>
                                        <div className="flex justify-between items-center p-5 bg-white/5 border border-white/5 rounded-2xl">
                                            <span className="text-white/50 font-bold text-sm">Condomínio</span>
                                            <span className="font-effra-medium text-xl text-white">R$ {property.condoFee ?? '0'}</span>
                                        </div>
                                        <div className="flex justify-between items-center p-5 bg-white/5 border border-white/5 rounded-2xl">
                                            <span className="text-white/50 font-bold text-sm">IPTU Anual</span>
                                            <span className="font-effra-medium text-xl text-white">R$ {property.propertyTax ?? '0'}</span>
                                        </div>

                                        {variation < 0 && (
                                            <div className="p-8 bg-primary/5 rounded-[2.5rem] border border-primary/20 mt-8 relative overflow-hidden group">
                                                <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:scale-150 transition-transform duration-700">
                                                    <TrendingDown size={48} className="text-primary" />
                                                </div>
                                                <div className="flex justify-between items-center text-primary mb-3">
                                                    <span className="text-xs font-black uppercase tracking-widest">Desconto Ativo</span>
                                                    <span className="font-effra-medium text-3xl">{Math.abs(variation).toFixed(1)}%</span>
                                                </div>
                                                <p className="text-xs text-white/40 font-medium leading-relaxed">
                                                    Este valor foi reduzido recentemente. Oportunidade de negociação imediata detectada pelo Scraper Inteligente.
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                </CardBody>
                            </Card>

                            <div className="p-10 bg-white/5 border border-dashed border-white/10 rounded-[3rem]">
                                <h4 className="font-black text-white text-[11px] uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                                    <ShieldCheck size={20} className="text-success" />
                                    Protocolo Imovs
                                </h4>
                                <p className="text-[13px] text-white/40 leading-relaxed font-medium">
                                    Inteligência artificial cruzando dados de {property.listingSources.length} imobiliária(s) em tempo real para garantir transparência total e evitar anúncios fantasmas ou defasados.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </PageTransition >
    );
}

// Helper icons needed but not imported
const TrendingDown = ({ size, className }: { size: number, className?: string }) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        <polyline points="23 18 13.5 8.5 8.5 13.5 1 6" />
        <polyline points="17 18 23 18 23 12" />
    </svg>
);
