"use client";

import { useState, type ReactNode } from "react";

interface DemoContactButtonProps {
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
  title?: string;
}

export default function DemoContactButton({
  children,
  className = "",
  ariaLabel,
  title,
}: DemoContactButtonProps) {
  const [avisoAberto, setAvisoAberto] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setAvisoAberto(true)}
        aria-label={ariaLabel}
        title={title}
        className={className}
      >
        {children}
      </button>

      {avisoAberto && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 px-5 py-8"
          onClick={() => setAvisoAberto(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="demo-contact-title"
            className="w-full max-w-md rounded-2xl border border-[#e8dfd2] bg-[#faf8f4] p-7 shadow-2xl sm:p-9"
            onClick={(event) => event.stopPropagation()}
          >
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#a1845d]">
              AW Showcase
            </span>

            <h2
              id="demo-contact-title"
              className="mt-4 font-serif text-3xl text-[#352719]"
            >
              Experiência demonstrativa
            </h2>

            <p className="mt-4 text-sm leading-7 text-[#786a59]">
              Este projeto foi desenvolvido para demonstração de portfólio.
              O contato pelo WhatsApp não está habilitado nesta versão.
            </p>

            <button
              type="button"
              onClick={() => setAvisoAberto(false)}
              className="mt-7 w-full rounded-full bg-[#352719] px-6 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-[#765b3c]"
            >
              Entendi
            </button>
          </div>
        </div>
      )}
    </>
  );
}
