"use client";
import { Slider, Checkbox, CheckboxGroup, Card, Divider, Button } from "@heroui/react";
import { Filter, TrendingDown, Clock, Map } from "lucide-react";

export const FilterSidebar = () => {
    return (
        <Card className="p-6 border-none bg-content1/50 backdrop-blur-md sticky top-24 rounded-[2rem]">
            <div className="flex items-center gap-2 mb-6">
                <Filter size={20} className="text-primary" />
                <h3 className="text-xl font-bold">Filtros</h3>
            </div>

            <div className="space-y-8">
                {/* Filtro de Preço com Slider */}
                <div>
                    <p className="text-small font-bold mb-4">Faixa de Preço</p>
                    <Slider
                        step={10000}
                        minValue={0}
                        maxValue={2000000}
                        defaultValue={[100000, 800000]}
                        formatOptions={{ style: "currency", currency: "BRL" }}
                        classNames={{ base: "max-w-md", filler: "bg-primary" }}
                    />
                </div>

                <Divider />

                {/* O DIFERENCIAL: Filtros de Oportunidade */}
                <CheckboxGroup label="Oportunidades Reais" color="primary">
                    <Checkbox value="discount">
                        <div className="flex items-center gap-2">
                            <TrendingDown size={16} className="text-success" />
                            <span>Baixou de Preço</span>
                        </div>
                    </Checkbox>
                    <Checkbox value="verified">
                        <div className="flex items-center gap-2">
                            <Clock size={16} className="text-primary" />
                            <span>Verificado Hoje</span>
                        </div>
                    </Checkbox>
                    <Checkbox value="exclusive">
                        <span>Direto com Proprietário</span>
                    </Checkbox>
                </CheckboxGroup>

                <Divider />

                {/* Tamanho do Terreno */}
                <CheckboxGroup label="Área do Terreno (m²)">
                    <Checkbox value="small">Até 250m²</Checkbox>
                    <Checkbox value="medium">250m² a 500m²</Checkbox>
                    <Checkbox value="large">Acima de 500m²</Checkbox>
                </CheckboxGroup>

                <Button color="primary" className="w-full font-bold h-12 mt-4" radius="full">
                    Aplicar Filtros
                </Button>
            </div>
        </Card>
    );
};
