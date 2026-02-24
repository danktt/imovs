"use client";
import React from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { MapPin } from "lucide-react";
import { Card } from "@heroui/react";

export default function MapComponent({ locations }: { locations: any[] }) {
    // Três Lagoas center
    const center = [-20.7850, -51.7000];

    return (
        <MapContainer center={center as any} zoom={13} style={{ height: "100%", width: "100%" }} className="map-view z-0">
            <TileLayer
                attribution='&copy; CARTO'
                url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            />
            {locations.map((loc, idx) => {
                // Determine color based on price per m2. Lower is greener (opportunity)
                const isOpportunity = loc.pricePerM2 < 1000;
                const color = isOpportunity ? "#34d399" : "#f87171"; // emerald for cheap, red for expensive

                return (
                    <CircleMarker
                        key={idx}
                        center={[loc.lat, loc.lng]}
                        pathOptions={{ color, fillColor: color, fillOpacity: 0.7 }}
                        radius={15}
                    >
                        <Popup className="custom-leaflet-popup">
                            <Card className="glass p-4 rounded-2xl border-white/10 shadow-xl bg-[#0f1218] text-white min-w-[250px]">
                                <div className="flex gap-2 items-center mb-2">
                                    <MapPin className={isOpportunity ? "text-success" : "text-danger"} size={20} />
                                    <span className="font-bold text-lg">{loc.location}</span>
                                </div>
                                <p className="text-small">
                                    Média: <strong className="text-primary">R$ {Math.round(loc.pricePerM2).toLocaleString()}/m²</strong>
                                </p>
                                <p className="text-tiny text-default-400 mt-2 line-clamp-2">
                                    {loc.description}
                                </p>
                                {isOpportunity && (
                                    <div className="mt-3 text-[10px] font-black tracking-widest uppercase text-[#34d399] bg-[#34d399]/20 px-2 py-1 rounded inline-block">
                                        Zona de Oportunidade
                                    </div>
                                )}
                            </Card>
                        </Popup>
                    </CircleMarker>
                );
            })}
        </MapContainer>
    );
}
