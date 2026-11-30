"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [menuAberto, setMenuAberto] = useState(false);

  const fecharMenu = () => setMenuAberto(false);

  const links = [
    { href: "/", label: "Início" },
    { href: "/#categorias", label: "Categorias" },
    { href: "/#produtos", label: "Coleção" },
    { href: "/#contato", label: "Contato" },
  ];

  return (
    <>
      <div className="bg-[#352719] px-4 py-2 text-center text-[10px] font-medium uppercase tracking-[0.22em] text-[#f5e9d6] sm:text-xs">
        Elegância que transforma os detalhes
      </div>

      <header className="sticky top-0 z-40 border-b border-[#e9dfd1] bg-[#fbf9f5]/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-4 sm:px-8 lg:px-12">

          <Link
            href="/"
            onClick={fecharMenu}
            className="group flex items-center gap-3"
          >
            <span className="flex h-11 w-11 items-center justify-center border border-[#b99a6b] text-sm font-serif tracking-widest text-[#352719] transition duration-300 group-hover:bg-[#352719] group-hover:text-white">
              AW
            </span>

            <span className="leading-tight">
              <span className="block font-serif text-xl tracking-[0.08em] text-[#352719] sm:text-2xl">
                AW SHOWCASE
              </span>
              <span className="mt-1 block text-[9px] uppercase tracking-[0.25em] text-[#9a8468]">
                Acessórios & Estilo
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-9 lg:flex">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative py-2 text-xs font-medium uppercase tracking-[0.16em] text-[#6f5c46] transition hover:text-[#b18a54] after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#b18a54] after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <a
            href="#contato"
            className="hidden border border-[#352719] px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#352719] transition duration-300 hover:bg-[#352719] hover:text-white lg:inline-flex"
          >
            Fale conosco
          </a>

          <button
            type="button"
            onClick={() => setMenuAberto(!menuAberto)}
            aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuAberto}
            className="flex h-10 w-10 items-center justify-center border border-[#e3d8c8] text-xl text-[#352719] transition hover:bg-[#f0e8dc] lg:hidden"
          >
            {menuAberto ? "×" : "☰"}
          </button>
        </div>

        {menuAberto && (
          <div className="border-t border-[#e9dfd1] bg-[#fbf9f5] lg:hidden">
            <nav className="mx-auto flex max-w-[1440px] flex-col px-6 py-4">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={fecharMenu}
                  className="border-b border-[#eee6db] py-4 text-xs font-medium uppercase tracking-[0.18em] text-[#594630] transition hover:text-[#b18a54]"
                >
                  {link.label}
                </Link>
              ))}

              <a
                href="#contato"
                onClick={fecharMenu}
                className="mt-5 bg-[#352719] px-5 py-4 text-center text-xs font-semibold uppercase tracking-[0.16em] text-white"
              >
                Fale conosco
              </a>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
