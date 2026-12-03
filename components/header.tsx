"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Download } from "lucide-react";

const links = [
    { name: "Solução", href: "#solucao" },
    { name: "Como Funciona", href: "#como-funciona" },
    { name: "Depoimentos", href: "#depoimentos" },
    { name: "Para Autoescolas", href: "#para-autoescolas" },
];

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [progress, setProgress] = useState(0);
    const [active, setActive] = useState<string | null>(null);
    const closeMenu = () => setMenuOpen(false);

    // Fundo translúcido e barra de progresso de leitura
    useEffect(() => {
        const onScroll = () => {
            const max = document.documentElement.scrollHeight - window.innerHeight;
            setScrolled(window.scrollY > 10);
            setProgress(max > 0 ? Math.min(window.scrollY / max, 1) : 0);
        };
        const frame = requestAnimationFrame(onScroll);
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        return () => {
            cancelAnimationFrame(frame);
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
        };
    }, []);

    // Destaca no menu a seção que está na tela
    useEffect(() => {
        const sections = links
            .map((link) => document.querySelector<HTMLElement>(link.href))
            .filter((el): el is HTMLElement => el !== null);

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) setActive(`#${entry.target.id}`);
                });
            },
            { rootMargin: "-45% 0px -50% 0px" }
        );

        sections.forEach((section) => observer.observe(section));
        return () => observer.disconnect();
    }, []);

    // Fecha o menu mobile com a tecla Esc
    useEffect(() => {
        if (!menuOpen) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") setMenuOpen(false);
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
    }, [menuOpen]);

    return (
        <header
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
                scrolled || menuOpen
                    ? "bg-white/80 backdrop-blur-lg shadow-[0_8px_30px_rgba(30,58,95,0.08)] border-b border-slate-200/70"
                    : "bg-white border-b border-transparent"
            }`}
        >
            <div
                className={`max-w-7xl mx-auto flex items-center justify-between px-5 sm:px-8 transition-all duration-300 ${
                    scrolled ? "py-2.5" : "py-4"
                }`}
            >
                <Link href="/" onClick={closeMenu} className="group flex items-center gap-2.5" aria-label="Partida, voltar ao início">
                    <Image
                        src="/logo.png"
                        alt=""
                        width={44}
                        height={44}
                        priority
                        className="transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3"
                    />
                    <span className="text-xl font-extrabold tracking-tight text-[#1e3a5f]">
                        Parti<span className="text-[#FF8C42]">da</span>
                    </span>
                </Link>

                <nav className="hidden md:block" aria-label="Navegação principal">
                    <ul className="flex items-center gap-1 rounded-full bg-slate-100/80 p-1 ring-1 ring-slate-200/60">
                        {links.map((link) => {
                            const isActive = active === link.href;
                            return (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        aria-current={isActive ? "true" : undefined}
                                        className={`block rounded-full px-3 lg:px-4 py-2 text-sm lg:text-[15px] font-medium transition-all duration-300 ${
                                            isActive
                                                ? "bg-white text-[#3b5998] shadow-sm"
                                                : "text-slate-600 hover:text-[#3b5998] hover:bg-white/60"
                                        }`}
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </nav>

                <button className="group hidden md:inline-flex items-center gap-2 bg-[#FF8C42] text-white px-5 py-2.5 rounded-full font-semibold text-sm shadow-lg shadow-[#FF8C42]/30 transition-all duration-300 hover:bg-[#FF7A2E] hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#FF8C42]/40">
                    <Download size={16} className="transition-transform duration-300 group-hover:translate-y-0.5" />
                    Baixar App
                </button>

                {/* Botão do menu mobile */}
                <button
                    className="md:hidden flex h-10 w-10 items-center justify-center rounded-full text-slate-700 hover:bg-slate-100 transition"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
                    aria-expanded={menuOpen}
                    aria-controls="menu-mobile"
                >
                    {menuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Menu mobile aberto */}
            {menuOpen && (
                <nav
                    id="menu-mobile"
                    className="md:hidden border-t border-slate-200 px-4 pb-5 pt-3 animate-fade-in-down motion-reduce:animate-none"
                    aria-label="Navegação mobile"
                >
                    <ul className="flex flex-col gap-1">
                        {links.map((link) => {
                            const isActive = active === link.href;
                            return (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        onClick={closeMenu}
                                        aria-current={isActive ? "true" : undefined}
                                        className={`block px-4 py-3 rounded-xl text-base font-medium transition duration-200 ${
                                            isActive ? "bg-[#5B7FB8]/10 text-[#3b5998]" : "text-slate-700 hover:bg-slate-100"
                                        }`}
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            );
                        })}
                        <li className="pt-3">
                            <button className="w-full inline-flex items-center justify-center gap-2 bg-[#FF8C42] text-white px-6 py-3 rounded-full font-semibold shadow-lg shadow-[#FF8C42]/30 hover:bg-[#FF7A2E] transition-all">
                                <Download size={18} />
                                Baixar App
                            </button>
                        </li>
                    </ul>
                </nav>
            )}

            {/* Barra de progresso de leitura */}
            <div className="absolute bottom-0 left-0 h-0.5 w-full overflow-hidden" aria-hidden="true">
                <div
                    className="h-full origin-left bg-gradient-to-r from-[#FFB84D] to-[#FF8C42]"
                    style={{ transform: `scaleX(${progress})` }}
                />
            </div>
        </header>
    );
}
