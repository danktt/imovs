"use client";

import { Card, CardBody, Image, Badge, Divider } from "@heroui/react";
import { MapPin, Expand, Bed, Bath, CheckCircle2, ShieldCheck } from "lucide-react";
import { PriceComparison } from "@/components/PriceComparison";

export default function PropertyPage() {
    const property = {
        id: "1",
        title: "Terreno em Condomínio Fechado",
        description: "Excelente terreno em condomínio fechado de alto padrão, pronto para construir. O condomínio oferece infraestrutura completa com segurança 24h, área de lazer, quadras poliesportivas e muita área verde.",
        price: "450.000",
        location: "Três Lagoas, MS",
        area: 360,
        rooms: 0,
        bathrooms: 0,
        image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1000",
    };

    const sources = [
        {
            id: "a1",
            agencyName: "Imobiliária Líder",
            agencyLogo: "https://i.pravatar.cc/150?u=a042581f4e29026024d",
            price: "450.000",
            url: "#"
        },
        {
            id: "a2",
            agencyName: "João Corretor",
            agencyLogo: "https://i.pravatar.cc/150?u=a04258a2462d826712d",
            price: "465.000",
            url: "#"
        },
        {
            id: "a3",
            agencyName: "MS Imóveis Premium",
            agencyLogo: "https://i.pravatar.cc/150?u=a048581f4e29026701d",
            price: "455.000",
            url: "#"
        }
    ];

    return (
        <main className="max-w-7xl mx-auto px-6 py-10">
            <div className="flex flex-col gap-6">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                        <div className="flex items-center gap-2 mb-2">
                            <Badge color="success" variant="flat" size="md">
                                <div className="flex items-center gap-1">
                                    <ShieldCheck size={14} /> Verificado
                                </div>
                            </Badge>
                            <span className="text-sm text-default-500 flex items-center gap-1">
                                <MapPin size={14} /> {property.location}
                            </span>
                        </div>
                        <h1 className="text-4xl font-extrabold tracking-tight">{property.title}</h1>
                    </div>
                    <div className="text-right">
                        <p className="text-sm text-default-500 mb-1">Melhor Preço Encontrado</p>
                        <p className="text-4xl font-bold text-primary">R$ {property.price}</p>
                    </div>
                </div>

                {/* Hero Image */}
                <Card shadow="sm" className="w-full">
                    <CardBody className="p-0">
                        <Image
                            alt={property.title}
                            className="w-full object-cover max-h-[500px]"
                            radius="none"
                            src={property.image}
                        />
                    </CardBody>
                </Card>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-4">
                    {/* Main Content Info */}
                    <div className="lg:col-span-2 flex flex-col gap-6 relative">
                        <div className="flex flex-wrap gap-6 py-4 border-y border-default-100">
                            <div className="flex items-center gap-2">
                                <div className="p-2 rounded-full bg-primary/10 text-primary">
                                    <Expand size={20} />
                                </div>
                                <div>
                                    <p className="text-xs text-default-500">Área Total</p>
                                    <p className="font-semibold">{property.area} m²</p>
                                </div>
                            </div>

                            {property.rooms > 0 && (
                                <div className="flex items-center gap-2">
                                    <div className="p-2 rounded-full bg-primary/10 text-primary">
                                        <Bed size={20} />
                                    </div>
                                    <div>
                                        <p className="text-xs text-default-500">Quartos</p>
                                        <p className="font-semibold">{property.rooms}</p>
                                    </div>
                                </div>
                            )}

                            {property.bathrooms > 0 && (
                                <div className="flex items-center gap-2">
                                    <div className="p-2 rounded-full bg-primary/10 text-primary">
                                        <Bath size={20} />
                                    </div>
                                    <div>
                                        <p className="text-xs text-default-500">Banheiros</p>
                                        <p className="font-semibold">{property.bathrooms}</p>
                                    </div>
                                </div>
                            )}
                        </div>

                        <div>
                            <h3 className="text-xl font-bold mb-3">Sobre o Imóvel</h3>
                            <p className="text-default-600 leading-relaxed">
                                {property.description}
                            </p>
                        </div>

                        <Divider />

                        {/* Comparison Section Feature */}
                        <PriceComparison sources={sources} />

                    </div>

                    {/* Sidebar / CTA (Optional content later) */}
                    <div className="lg:col-span-1">
                        <Card>
                            <CardBody className="gap-4">
                                <h4 className="font-bold text-lg">Gostou deste imóvel?</h4>
                                <p className="text-sm text-default-500">
                                    O imóvel que você está vendo foi consolidado de {sources.length} fontes diferentes para garantir a melhor informação.
                                </p>
                                <div className="bg-success/10 p-3 rounded-xl flex items-start gap-3 mt-2">
                                    <CheckCircle2 className="text-success mt-1" size={20} />
                                    <div>
                                        <p className="font-semibold text-sm text-success-700">Economia Garantida</p>
                                        <p className="text-xs text-success-600/80">Ao usar nosso comparador, você garante que não está pagando uma comissão mais alta na imobiliária errada.</p>
                                    </div>
                                </div>
                            </CardBody>
                        </Card>
                    </div>
                </div>
            </div>
        </main>
    );
}
