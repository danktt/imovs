"use client";
import dynamic from "next/dynamic";

interface LocationBase {
    lat: number;
    lng: number;
    location: string;
    description: string | null;
    pricePerM2: number;
}

const MapWithNoSSR = dynamic<{ locations: LocationBase[] }>(() => import("./MapComponent"), {
    ssr: false,
});

export const MapWrapper = ({ locations }: { locations: LocationBase[] }) => {
    return <MapWithNoSSR locations={locations} />;
};
