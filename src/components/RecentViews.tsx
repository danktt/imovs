"use client";

import React from "react";
import { Card, CardBody } from "@heroui/react";
import { usePropertyHistory } from "@/hooks/usePropertyHistory";
import Link from "next/link";
import { History, ArrowUpRight } from "lucide-react";

export const RecentViews = () => {
    const { recentViews } = usePropertyHistory();

    if (!recentViews || recentViews.length === 0) return null;

    return (
        <div className="mb-10 overflow-hidden">
            <div className="flex items-center gap-2 mb-4 text-gray-500">
                <History size={16} />
                <h3 className="text-[10px] font-black uppercase tracking-widest text-gray-600">Vistos Recentemente</h3>
            </div>

            <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide">
                {recentViews.map((property) => (
                    <Link key={property.id} href={`/imoveis/${property.id}`} className="min-w-[280px] block group">
                        <Card shadow="none" className="bg-[#0a0a0a] border border-white/5 hover:border-primary/30 transition-all rounded-xl group-hover:bg-[#111]">
                            <CardBody className="p-3">
                                <div className="flex gap-3 items-center">
                                    <div className="w-12 h-12 rounded-lg overflow-hidden shrink-0 border border-white/5">
                                        <img
                                            src={property.image || "https://images.unsplash.com/photo-1500382017468-9049fed747ef"}
                                            alt={property.description}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                        />
                                    </div>
                                    <div className="overflow-hidden flex-1">
                                        <div className="flex justify-between items-start gap-2">
                                            <h4 className="font-bold text-xs text-gray-200 line-clamp-1 group-hover:text-primary transition-colors">
                                                {property.description || "Imóvel em Três Lagoas"}
                                            </h4>
                                            <ArrowUpRight size={12} className="text-gray-600 group-hover:text-primary shrink-0 transition-colors" />
                                        </div>
                                        <div className="flex items-baseline gap-2 mt-0.5">
                                            <p className="text-primary font-black text-xs">
                                                {property.basePrice ? `R$ ${property.basePrice.toLocaleString()}` : "Sob Consulta"}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </CardBody>
                        </Card>
                    </Link>
                ))}
            </div>
        </div>
    );
};
