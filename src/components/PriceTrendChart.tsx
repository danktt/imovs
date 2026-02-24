"use client";
import React from 'react';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    CartesianGrid
} from 'recharts';
import { History } from 'lucide-react';

interface PricePoint {
    date: string;
    value: number;
}

export default function PriceTrendChart({ data }: { data: PricePoint[] }) {
    if (!data || data.length === 0) {
        return (
            <div className="dark:bg-[#0f1218] bg-white p-6 rounded-[2rem] border dark:border-white/5 border-black/5 shadow-2xl flex items-center justify-center h-[300px]">
                <p className="text-default-400">Sem dados históricos disponíveis</p>
            </div>
        );
    }

    return (
        <div className="dark:bg-[#0f1218] bg-white p-6 rounded-[2rem] border dark:border-white/5 border-black/5 shadow-2xl transition-colors duration-300">
            <div className="flex items-center gap-2 mb-6 dark:text-white text-black">
                <History size={20} className="text-primary" />
                <h3 className="text-lg font-bold tracking-tight">Histórico de Preço Real</h3>
            </div>

            <div className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                        <defs>
                            <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#00C6C4" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#00C6C4" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(128,128,128,0.1)" />
                        <XAxis
                            dataKey="date"
                            tick={{ fill: '#6b7280', fontSize: 10 }}
                            axisLine={false}
                            tickLine={false}
                            minTickGap={30}
                        />
                        <YAxis
                            hide
                            domain={['dataMin * 0.95', 'dataMax * 1.05']}
                        />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: 'var(--tw-backgroundColor-card)',
                                border: '1px solid rgba(128,128,128,0.1)',
                                borderRadius: '16px',
                                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
                            }}
                            itemStyle={{ color: '#00C6C4', fontWeight: 'bold' }}
                            formatter={(value: number | undefined) => value ? [`R$ ${value.toLocaleString()}`, 'Preço'] : ['N/A', 'Preço']}
                            labelStyle={{ color: '#9ca3af', marginBottom: '4px' }}
                        />
                        <Area
                            type="monotone"
                            dataKey="value"
                            stroke="#00C6C4"
                            strokeWidth={3}
                            fillOpacity={1}
                            fill="url(#colorPrice)"
                            animationDuration={1500}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
