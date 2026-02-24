"use client";
import dynamic from "next/dynamic";

const TradingChartSSRFalse = dynamic(() => import("./TradingChart"), {
    ssr: false,
});

export const TradingChartWrapper = ({ data }: { data: { date: string, price: number }[] }) => {
    return <TradingChartSSRFalse data={data} />;
};
