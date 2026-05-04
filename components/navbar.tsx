import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
    const links = [
        { name: "Solução", href: "#" },
        { name: "Como Funciona", href: "#" },
        { name: "Depoimentos", href: "#" },
        { name: "Para Autoescolas", href: "#" },
    ];

    return (
        <nav className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-16 py-4 bg-gray-200 shadow-md">

            <Link href="/">
                <Image src="/logo.png" alt="Partida" width={90} height={30} />
            </Link>

            <ul className="flex gap-8 text-gray-600 text-lg">
                {links.map((link) => (
                    <li key={link.name}>
                    <Link href={link.href} className="hover:text-[#5E7AC4] transition duration-200">
                        {link.name}
                    </Link>
                    </li>
                ))}
            </ul>

            <button className="bg-[#ff8c42] text-white px-6 py-2 rounded-lg font-semibold hover:bg-[#FF7A2E] shadow-lg transition-all">
                Baixar App
            </button>
            
        </nav>
    );
}