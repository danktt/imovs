"use client";
import dynamic from "next/dynamic";

const PriceTrendChartSSRFalse = dynamic(() => import("./PriceTrendChart"), {
    ssr: false,
});

export const PriceTrendChartWrapper = ({ data }: { data: any[] }) => {
    return <PriceTrendChartSSRFalse data={data} />;
};
