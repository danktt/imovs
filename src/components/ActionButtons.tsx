"use client";
import React from 'react';
import { Button } from '@heroui/react';
import { generateWhatsappLink } from "@/lib/utils/whatsapp";

export const ActionButtons = ({ title, propertyId }: { title: string, propertyId: string }) => {
    const handleWhatsappClick = () => {
        window.open(generateWhatsappLink(title, propertyId), "_blank");
    };

    return (
        <div className="flex flex-col gap-3">
            <Button
                color="primary"
                size="lg"
                className="w-full font-bold text-lg h-16 shadow-lg shadow-primary/20 bg-[#34d399] text-[#05070a] hover:bg-[#10b981]"
                radius="full"
                onPress={handleWhatsappClick}
            >
                Falar no WhatsApp
            </Button>
            <Button
                variant="bordered"
                size="lg"
                className="w-full font-bold h-16 border-2"
                radius="full"
            >
                Agendar Visita
            </Button>
        </div>
    );
};
