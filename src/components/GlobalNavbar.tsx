"use client";

import React from "react";
import {
    Navbar,
    NavbarBrand,
    NavbarContent,
    NavbarItem,
    Button,
    Popover,
    PopoverTrigger,
    PopoverContent
} from "@heroui/react";
import { Home } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ThemeSwitcher } from "./ThemeSwitcher";
import { ProductDropdown } from "./NavDropdown";

export const GlobalNavbar = () => {
    const pathname = usePathname();

    const navItemClasses = "px-3 py-1.5 rounded-md dark:hover:bg-white/10 hover:bg-black/5 transition-all duration-200 cursor-pointer group flex items-center";
    const linkClasses = "text-[14px] font-medium transition-all duration-200 tracking-tight dark:text-white/50 text-black/60 dark:group-hover:text-white group-hover:text-black";

    return (
        <Navbar
            maxWidth="full"
            className="dark:bg-[#050505]/50 bg-white/80 backdrop-blur-md border-b dark:border-white/5 border-black/5 h-20 sticky top-0 z-50 transition-colors duration-300"
            classNames={{
                wrapper: "px-10 justify-between",
            }}
        >
            {/* Brand - Lado Esquerdo */}
            <NavbarBrand className="gap-2 max-w-fit">
                <Link href="/dashboard" className="flex items-center gap-2 group transition-transform active:scale-95">
                    <div className="text-[#887CFD] group-hover:text-[#00C6C4] transition-colors">
                        <Home size={24} strokeWidth={2.5} />
                    </div>
                    <p className="font-effra-medium dark:text-white text-[#050505] text-2xl tracking-tighter">Imovs</p>
                </Link>
            </NavbarBrand>

            {/* Navegação Principal */}
            <NavbarContent className="hidden md:flex gap-10" justify="center">
                <Popover placement="bottom" offset={20} showArrow={false} radius="lg" classNames={{ content: "p-0 bg-transparent border-none shadow-none mt-2" }}>
                    <PopoverTrigger>
                        <NavbarItem className={navItemClasses}>
                            <span className={linkClasses}>Comprar</span>
                        </NavbarItem>
                    </PopoverTrigger>
                    <PopoverContent>
                        <ProductDropdown />
                    </PopoverContent>
                </Popover>

                <NavbarItem className={navItemClasses}>
                    <Link href="/alugar" className={linkClasses}>
                        Alugar
                    </Link>
                </NavbarItem>

                <NavbarItem className={navItemClasses}>
                    <Link href="/vender" className={linkClasses}>
                        Vender
                    </Link>
                </NavbarItem>

                {/* Separador sutil */}
                <div className="h-4 w-[1px] dark:bg-white/10 bg-black/10 mx-2 self-center" />

                <NavbarItem className={navItemClasses} isActive={pathname === "/dashboard"}>
                    <Link
                        href="/dashboard"
                        className={`text-[14px] font-medium transition-all duration-200 ${pathname === "/dashboard"
                            ? "dark:text-white text-black"
                            : "dark:text-white/40 text-black/40 dark:group-hover:text-white group-hover:text-black"
                            }`}
                    >
                        Dashboard
                    </Link>
                </NavbarItem>

                <NavbarItem className={navItemClasses} isActive={pathname === "/mapa"}>
                    <Link
                        href="/mapa"
                        className={`text-[14px] font-medium transition-all duration-200 ${pathname === "/mapa"
                            ? "dark:text-white text-black"
                            : "dark:text-white/40 text-black/40 dark:group-hover:text-white group-hover:text-black"
                            }`}
                    >
                        Mapa
                    </Link>
                </NavbarItem>
            </NavbarContent>

            {/* Ações Lado Direito */}
            <NavbarContent justify="end" className="gap-6">
                <NavbarItem>
                    <ThemeSwitcher />
                </NavbarItem>
                <NavbarItem className="hidden lg:flex dark:border-l border-white/10 dark:pl-6">
                    <Link href="/login" className="text-[14px] font-medium dark:text-white/50 text-black/60 dark:hover:text-white hover:text-black transition-all duration-200">
                        Entrar
                    </Link>
                </NavbarItem>
                <NavbarItem>
                    <Button
                        as={Link}
                        href="/cadastro"
                        className="bg-[#887CFD] text-white font-bold text-[17px] px-12 h-14 rounded-xl font-effra-medium shadow-[0_10px_40px_rgba(136,124,253,0.3)] hover:scale-105 transition-transform"
                    >
                        Sign up
                    </Button>
                </NavbarItem>
            </NavbarContent>
        </Navbar>
    );
};
