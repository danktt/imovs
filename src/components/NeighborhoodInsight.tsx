"use client";

import React from 'react';
import { Card, Chip } from "@heroui/react";
import { MapPin, LineChart, AlertTriangle } from "lucide-react";

export const NeighborhoodInsight = ({ neighborhood }: any) => {
    return (
        <Card className="glass p-6 rounded-[2rem] border-white/5 shadow-2xl w-80 bg-content1">
            <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-primary/20 rounded-2xl text-primary">
                    <MapPin size={24} />
                </div>
                <Chip variant="dot" color="success" className="border-none font-bold">
                    Alta Demanda
                </Chip>
            </div>

            <h4 className="text-xl font-black mb-1">{neighborhood.name}</h4>
            <p className="text-default-500 text-tiny uppercase tracking-widest mb-4">Três Lagoas, MS</p>

            <div className="space-y-3">
                <div className="flex justify-between items-center text-small">
                    <span className="text-default-400">Média m²</span>
                    <span className="font-bold">R$ 1.250</span>
                </div>
                <div className="flex justify-between items-center text-small">
                    <span className="text-default-400">Liquidez</span>
                    <span className="font-bold flex items-center gap-1 text-success">
                        <LineChart size={16} /> Alta
                    </span>
                </div>
            </div>

            <div className="mt-6 p-3 bg-warning-50/50 rounded-2xl border border-warning-100 flex gap-2">
                <AlertTriangle size={18} className="text-warning-600" />
                <p className="text-[10px] text-warning-700 font-medium">
                    Poucos lotes disponíveis nesta região no último mês.
                </p>
            </div>
        </Card>
    );
};
