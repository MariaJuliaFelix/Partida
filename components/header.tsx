"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { TextAlignJustify } from 'lucide-react';

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false);

    const links = [
        { name: "Solução", href: "#solucao" },
        { name: "Como Funciona", href: "#como-funciona" },
        { name: "Depoimentos", href: "#depoimentos" },
        { name: "Para Autoescolas", href: "#para-autoescolas" },
    ];

    return (
        <header className="fixed top-0 left-0 w-full z-50 bg-gray-200 shadow-md">
            <div className="flex items-center justify-between px-6 md:px-16 py-4">
                <Link href="/">
                    <Image src="/logo.png" alt="Partida" width={60} height={30}/>
                </Link>

                <nav className="hidden md:block">
                    <ul className="hidden md:flex gap-8 text-gray-600 text-lg">
                        {links.map((link) => (
                            <li key={link.name}>
                                <Link href={link.href} className="hover:text-[#5E7AC4] transition duration-200" onClick={() => setMenuOpen(false)}>{link.name}</Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                {/* Botão Web */}
                <button className="hidden md:block bg-[#ff8c42] text-white px-6 py-2 rounded-lg font-semibold hover:bg-[#FF7A2E] shadow-lg transition-all">
                    Baixar App
                </button>

                {/* Menu Mobile */}
                <button className="md:hidden text-3xl" onClick={() => setMenuOpen(!menuOpen)}>
                    <TextAlignJustify color="#4B5563" />
                </button>
            </div>

            {/* Menu Mobile Aberto */}
            {menuOpen && (
                <div className="md:hidden bg-gray-100 px-3 py-6">
                    <ul className="flex flex-col gap-4 text-gray-700 text-lg">
                        {links.map((link) => (
                            <li key={link.name}>
                                <Link href={link.href} className="hover:text-[#5E7AC4] transition duration-200 px-6 pb-6">
                                    {link.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </header>
    );
}