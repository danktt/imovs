"use client";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

export default function TradingChart({ data }: { data: { date: string, price: number }[] }) {
    return (
        <div className="w-full h-[300px] mt-6 bg-content1 p-4 rounded-[2rem] border border-default-100">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                    <defs>
                        <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#0070f3" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#0070f3" stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <XAxis
                        dataKey="date"
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: '#9ca3af', fontSize: 12 }}
                    />
                    <YAxis hide domain={['dataMin - 1000', 'dataMax + 1000']} />
                    <Tooltip
                        contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }}
                    />
                    <Area
                        type="monotone"
                        dataKey="price"
                        stroke="#0070f3"
                        fillOpacity={1}
                        fill="url(#colorPrice)"
                        strokeWidth={4}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
};
