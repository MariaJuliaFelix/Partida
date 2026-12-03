"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";

const links = [
    { name: "Solução", href: "#solucao" },
    { name: "Como Funciona", href: "#como-funciona" },
    { name: "Depoimentos", href: "#depoimentos" },
    { name: "Para Autoescolas", href: "#para-autoescolas" },
];

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const closeMenu = () => setMenuOpen(false);

    return (
        <header className="fixed top-0 left-0 w-full z-50 bg-gray-200 shadow-md">
            <div className="flex items-center justify-between px-6 md:px-16 py-4">
                <Link href="/" onClick={closeMenu}>
                    <Image src="/logo.png" alt="Partida" width={44} height={44} priority />
                </Link>

                <nav className="hidden md:block" aria-label="Navegação principal">
                    <ul className="flex gap-6 lg:gap-8 text-gray-600 text-base lg:text-lg">
                        {links.map((link) => (
                            <li key={link.name}>
                                <Link href={link.href} className="hover:text-[#5E7AC4] transition duration-200">
                                    {link.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                {/* Botão Web */}
                <button className="hidden md:block bg-[#ff8c42] text-white px-6 py-2 rounded-lg font-semibold hover:bg-[#FF7A2E] shadow-lg transition-all">
                    Baixar App
                </button>

                {/* Botão do menu mobile */}
                <button
                    className="md:hidden p-1"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
                    aria-expanded={menuOpen}
                    aria-controls="menu-mobile"
                >
                    {menuOpen ? <X color="#4B5563" size={28} /> : <Menu color="#4B5563" size={28} />}
                </button>
            </div>

            {/* Menu mobile aberto */}
            {menuOpen && (
                <nav id="menu-mobile" className="md:hidden bg-gray-100 px-3 py-4" aria-label="Navegação mobile">
                    <ul className="flex flex-col gap-1 text-gray-700 text-lg">
                        {links.map((link) => (
                            <li key={link.name}>
                                <Link
                                    href={link.href}
                                    onClick={closeMenu}
                                    className="block px-6 py-3 rounded-lg hover:bg-gray-200 hover:text-[#5E7AC4] transition duration-200"
                                >
                                    {link.name}
                                </Link>
                            </li>
                        ))}
                        <li className="px-6 pt-3">
                            <button className="w-full bg-[#ff8c42] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#FF7A2E] shadow-lg transition-all">
                                Baixar App
                            </button>
                        </li>
                    </ul>
                </nav>
            )}
        </header>
    );
}
