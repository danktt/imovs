"use client";

import React from "react";
import { Card, CardBody } from "@heroui/react";
import { Activity, ArrowDownRight, PlusCircle, Building2 } from "lucide-react";

export const RecentActivity = () => {
    const activities = [
        {
            id: 1,
            agency: "Thomé & Ramos",
            text: "5 novos terrenos hoje",
            icon: <PlusCircle size={16} />,
            color: "blue",
            time: "2h atrás"
        },
        {
            id: 2,
            agency: "Matsumoto",
            text: "2 terrenos baixaram de preço",
            icon: <ArrowDownRight size={16} />,
            color: "emerald",
            time: "5h atrás"
        },
        {
            id: 3,
            agency: "Lopes",
            text: "Anúncio atualizado no Centro",
            icon: <Building2 size={16} />,
            color: "amber",
            time: "8h atrás"
        }
    ];

    return (
        <div className="mb-10">
            <div className="flex items-center gap-2 mb-4 text-gray-500">
                <Activity size={16} />
                <h3 className="text-[10px] font-black uppercase tracking-widest text-gray-600">Atividade do Scraper</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {activities.map((activity) => (
                    <Card key={activity.id} shadow="none" className="bg-[#0a0a0a] border border-white/5 rounded-xl hover:bg-[#111] transition-colors">
                        <CardBody className="py-3 px-4">
                            <div className="flex items-center justify-between gap-3">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 rounded-lg bg-white/5 text-gray-300">
                                        {activity.icon}
                                    </div>
                                    <div className="overflow-hidden">
                                        <p className="text-xs font-bold text-gray-200 truncate">{activity.agency}</p>
                                        <p className="text-[10px] text-gray-500 truncate">{activity.text}</p>
                                    </div>
                                </div>
                                <span className="text-[9px] text-gray-600 font-medium whitespace-nowrap">{activity.time}</span>
                            </div>
                        </CardBody>
                    </Card>
                ))}
            </div>
        </div>
    );
};
