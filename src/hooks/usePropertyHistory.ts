"use client";
import { useEffect, useState } from "react";

export const usePropertyHistory = () => {
    const [recentViews, setRecentViews] = useState<any[]>([]);

    useEffect(() => {
        const history = JSON.parse(localStorage.getItem("recent_views_v2") || "[]");
        setRecentViews(history);
    }, []);

    const saveView = (property: any) => {
        if (!property) return;

        const history = JSON.parse(localStorage.getItem("recent_views_v2") || "[]");
        const filtered = history.filter((p: any) => p.id !== property.id);

        const newItem = {
            id: property.id,
            description: property.description,
            basePrice: property.basePrice,
            image: property.images?.[0] || property.image,
            location: property.location
        };

        const newHistory = [newItem, ...filtered].slice(0, 5);
        localStorage.setItem("recent_views_v2", JSON.stringify(newHistory));
        setRecentViews(newHistory);
    };

    return { saveView, recentViews };
};

export const PropertyHistoryTracker = ({ property }: { property: any }) => {
    const { saveView } = usePropertyHistory();

    useEffect(() => {
        if (property?.id) {
            saveView(property);
        }
    }, [property?.id]);

    return null;
}
