"use client";

import { Input, Button, Chip } from "@heroui/react";
import { Search, TrendingDown, Filter, Home, Landmark, Zap } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useDebouncedCallback } from "use-debounce";

export const DashboardFilters = () => {
    const searchParams = useSearchParams();
    const pathname = usePathname();
    const { replace } = useRouter();

    const currentType = searchParams.get("type");

    const handleSearch = useDebouncedCallback((term) => {
        const params = new URLSearchParams(searchParams);
        if (term) {
            params.set("q", term);
        } else {
            params.delete("q");
        }
        replace(`${pathname}?${params.toString()}`);
    }, 300);

    const setFilter = (key: string, value: string | null) => {
        const params = new URLSearchParams(searchParams);
        if (value === null) {
            params.delete(key);
        } else {
            params.set(key, value);
        }
        replace(`${pathname}?${params.toString()}`);
    };

    const toggleTrading = () => {
        if (searchParams.get("trading") === "true") {
            setFilter("trading", null);
        } else {
            setFilter("trading", "true");
        }
    };

    return (
        <div className="flex flex-col gap-6 mb-10 pt-4">
            <div className="flex flex-col md:flex-row gap-3">
                <Input
                    isClearable
                    radius="lg"
                    placeholder="Pesquisar por bairro, rua ou condomínio..."
                    startContent={<Search size={18} className="text-gray-500" />}
                    defaultValue={searchParams.get("q")?.toString()}
                    onClear={() => handleSearch("")}
                    onChange={(e) => handleSearch(e.target.value)}
                    className="flex-1"
                    classNames={{
                        input: "text-white placeholder:text-gray-600",
                        inputWrapper: "bg-[#0a0a0a] border border-white/5 h-12 hover:border-white/10 focus-within:!border-primary/50 transition-all shadow-none group"
                    }}
                />

                <div className="flex gap-2">
                    <Button
                        onPress={toggleTrading}
                        variant="flat"
                        radius="lg"
                        className={`h-12 font-bold px-6 border transition-all ${searchParams.get("trading") === "true"
                                ? "bg-primary/20 text-primary border-primary/30"
                                : "bg-[#0a0a0a] text-gray-400 border-white/5 hover:border-white/10"
                            }`}
                        startContent={<TrendingDown size={18} />}
                    >
                        {searchParams.get("trading") === "true" ? "Trading Ativo" : "Oportunidades"}
                    </Button>

                    <Button
                        variant="flat"
                        radius="lg"
                        className="h-12 bg-[#0a0a0a] text-gray-400 border border-white/5 hover:border-white/10 px-4 min-w-0"
                        startContent={<Filter size={18} />}
                    >
                        Filtros
                    </Button>
                </div>
            </div>

            {/* Quick Filters / Bairros Populares */}
            <div className="flex flex-wrap gap-2 items-center">
                <span className="text-[10px] uppercase font-black tracking-widest text-gray-600 mr-2">Categorias:</span>

                <Button
                    size="sm"
                    variant={currentType === null ? "flat" : "light"}
                    className={currentType === null ? "bg-white/10 text-white font-bold" : "text-gray-500 font-medium"}
                    onPress={() => setFilter("type", null)}
                    radius="full"
                >
                    Todos
                </Button>

                <Button
                    size="sm"
                    variant={currentType === "Terreno" ? "flat" : "light"}
                    className={currentType === "Terreno" ? "bg-primary/20 text-primary border border-primary/20 font-bold" : "text-gray-500 font-medium hover:text-white"}
                    onPress={() => setFilter("type", "Terreno")}
                    radius="full"
                    startContent={<Landmark size={14} />}
                >
                    Lotes
                </Button>

                <Button
                    size="sm"
                    variant={currentType === "Casa" ? "flat" : "light"}
                    className={currentType === "Casa" ? "bg-primary/20 text-primary border border-primary/20 font-bold" : "text-gray-500 font-medium hover:text-white"}
                    onPress={() => setFilter("type", "Casa")}
                    radius="full"
                    startContent={<Home size={14} />}
                >
                    Casas
                </Button>

                <Button
                    size="sm"
                    variant={searchParams.get("trading") === "true" ? "flat" : "light"}
                    className={searchParams.get("trading") === "true" ? "bg-primary/20 text-primary border border-primary/20 font-bold" : "text-gray-500 font-medium hover:text-white"}
                    onPress={toggleTrading}
                    radius="full"
                    startContent={<Zap size={14} fill="currentColor" />}
                >
                    Investimento
                </Button>
            </div>
        </div>
    );
};
