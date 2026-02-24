"use client";

import React, { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Button } from "@heroui/react";
import { Sun, Moon } from "lucide-react";

export const ThemeSwitcher = () => {
    const [mounted, setMounted] = useState(false);
    const { theme, setTheme } = useTheme();

    useEffect(() => setMounted(true), []);

    if (!mounted) return <div className="w-10 h-10" />;

    return (
        <Button
            isIconOnly
            variant="light"
            radius="full"
            className="text-gray-400 hover:text-white transition-colors"
            onPress={() => setTheme(theme === "dark" ? "light" : "dark")}
        >
            {theme === "dark" ? (
                <Sun size={20} strokeWidth={1.5} />
            ) : (
                <Moon size={20} strokeWidth={1.5} />
            )}
        </Button>
    );
};
