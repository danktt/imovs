"use client";

import { Heart, TrendingDown } from "lucide-react";
import Link from "next/link";
import { Image } from "@heroui/react";

export const PropertyCard = ({ property }: any) => {
  // Mock data for variation if not present, just for visual demo
  const hasVariation = property.isOpportunity;

  return (
    <Link href={`/imovel/${property.id}`} className="block group">
      <div className="group cursor-pointer bg-white dark:bg-[#0a0a0a] rounded-xl overflow-hidden border border-black/5 dark:border-white/5 shadow-sm hover:shadow-2xl dark:hover:border-white/20 transition-all duration-300">
        <div className="relative h-56 overflow-hidden">
          <Image
            alt={property.description || "Imagem"}
            className="w-full object-cover h-full group-hover:scale-105 transition-transform duration-700"
            radius="none"
            removeWrapper
            src={property.images?.[0] || "https://images.unsplash.com/photo-1500382017468-9049fed747ef"}
          />
          {property.isOpportunity && (
            <div className="absolute top-3 left-3 bg-[#00C6C4] text-black text-[10px] font-black px-3 py-1.5 rounded-md uppercase tracking-widest z-10 shadow-lg">
              Destaque Imovs
            </div>
          )}

          {hasVariation && (
            <div className="absolute bottom-3 right-3 z-10 bg-[#0a0a0a]/80 backdrop-blur-md border border-white/10 px-2 py-1 rounded-lg flex items-center gap-1.5 shadow-lg">
              <TrendingDown size={14} className="text-[#00C6C4]" />
              <span className="text-[11px] font-effra-medium text-[#00C6C4]">-5.2%</span>
            </div>
          )}

          <button className="absolute top-3 right-3 text-white hover:text-red-500 hover:scale-110 transition-all z-10 p-2 bg-black/20 hover:bg-black/40 rounded-full backdrop-blur-sm">
            <Heart size={20} />
          </button>
        </div>

        <div className="p-5 space-y-2 relative">
          <h3 className="text-3xl font-effra-medium text-black dark:text-white tracking-tighter">
            {property.basePrice ? `R$ ${property.basePrice.toLocaleString()}` : 'Sob Consulta'}
          </h3>

          <p className="text-[15px] font-effra-medium dark:text-white/60 text-black/60 pt-1">
            <span className="font-bold dark:text-white text-black text-lg">{property.rooms || 0}</span> qts | <span className="font-bold dark:text-white text-black text-lg">{property.bathrooms || 0}</span> ban | <span className="font-bold dark:text-white text-black text-lg">{property.totalArea}</span> m²
          </p>

          <p className="text-[13px] dark:text-white/40 text-black/40 font-effra font-medium pt-2 line-clamp-1">
            {property.location}, MS, 79600-000
          </p>
        </div>
      </div>
    </Link>
  );
};
