"use client";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

interface PriceHistoryProps {
    data: { date: string; value: number }[];
}

export const PriceHistory = ({ data }: PriceHistoryProps) => {
    // Converte a formatação da data para o Gráfico de Trading
    const chartData = data.map(item => {
        const dateObj = new Date(item.date);
        return {
            date: item.date,
            // Formatando mês curto "Jan", "Fev" etc
            mes: dateObj.toLocaleDateString('pt-BR', { month: 'short' }).replace('.', ''),
            preco: item.value
        };
    });

    return (
        <div className="w-full h-[250px] mt-4">
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                    <XAxis dataKey="mes" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} dy={10} />
                    <YAxis hide domain={['dataMin - 5000', 'dataMax + 5000']} />
                    <Tooltip
                        contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }}
                        labelStyle={{ fontWeight: 'bold', marginBottom: '4px' }}
                        formatter={(value: any) => [`R$ ${Number(value).toLocaleString()}`, 'Preço Médio']}
                    />
                    <Line
                        type="monotone"
                        dataKey="preco"
                        stroke="#0070f3"
                        strokeWidth={4}
                        dot={{ fill: '#0070f3', strokeWidth: 2, r: 5, stroke: '#fff' }}
                        activeDot={{ r: 8, strokeWidth: 0 }}
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
};
