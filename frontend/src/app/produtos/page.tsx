"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import FiltroCategorias from "@/components/FiltroCategorias";

interface Produto {
  id: number;
  nome: string;
  descricao: string;
  preco: string | number;
  imagem?: string | null;
  destaque: boolean;
  ativo: boolean;
  categoria?: {
    id: number;
    nome: string;
  };
}

const API_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  "https://aw-showcase-api.onrender.com/api";

const BACKEND_URL = API_URL.replace(/\/api\/?$/, "");

function getImagemUrl(imagem?: string | null) {
  if (!imagem) return null;

  const nomeImagem = imagem.trim();

  if (!nomeImagem) return null;

  if (
    nomeImagem.startsWith("http://") ||
    nomeImagem.startsWith("https://")
  ) {
    return nomeImagem;
  }

  if (nomeImagem.startsWith("/uploads/")) {
    return `${BACKEND_URL}${nomeImagem}`;
  }

  const imagensLocais = [
    "brinco-dourado.jpg",
    "colar-elegante.jpg",
    "pulseira-delicada.jpg",
  ];

  const nomeArquivo = nomeImagem.replace(/^\/+/, "").toLowerCase();

  if (imagensLocais.includes(nomeArquivo)) {
    return `/produtos/${nomeArquivo}`;
  }

  if (nomeImagem.startsWith("/produtos/")) {
    return nomeImagem;
  }

  return `${BACKEND_URL}/uploads/${nomeArquivo}`;
}

export default function ProdutosPage() {
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    let ativo = true;

    async function carregarProdutos() {
      try {
        setCarregando(true);
        setErro("");

        const resposta = await fetch(`${API_URL}/produtos`, {
          cache: "no-store",
        });

        if (!resposta.ok) {
          throw new Error(`Erro ao buscar produtos (${resposta.status})`);
        }

        const dados = await resposta.json();

        if (!Array.isArray(dados)) {
          throw new Error("Resposta inválida da API.");
        }

        if (ativo) {
          setProdutos(dados);
        }
      } catch (error) {
        console.error("ERRO AO CARREGAR PRODUTOS:", error);

        if (ativo) {
          setProdutos([]);
          setErro("Não foi possível carregar os produtos.");
        }
      } finally {
        if (ativo) {
          setCarregando(false);
        }
      }
    }

    carregarProdutos();

    return () => {
      ativo = false;
    };
  }, []);

  const produtosNormalizados = produtos.map((produto) => ({
    ...produto,
    imagem: getImagemUrl(produto.imagem) ?? undefined,
  }));

  return (
    <main className="min-h-screen bg-[#fbf9f5] text-[#352719]">
      <Header />

      {/* APRESENTAÇÃO DO CATÁLOGO */}
      <section className="relative overflow-hidden border-b border-[#e9dfd1] bg-[#f2ece2]">
        <div className="absolute -right-24 -top-32 h-96 w-96 rounded-full border border-[#d8c5a8]/50" />
        <div className="absolute -right-12 -top-20 h-72 w-72 rounded-full border border-[#d8c5a8]/40" />

        <div className="relative mx-auto grid max-w-[1440px] gap-10 px-6 py-20 sm:px-10 sm:py-28 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:px-16">
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-[0.35em] text-[#a1845e]">
              AW Showcase · Nossa coleção
            </span>

            <h1 className="mt-6 max-w-3xl font-serif text-5xl leading-[1.08] tracking-tight text-[#352719] sm:text-6xl lg:text-7xl">
              Peças que revelam
              <span className="block italic text-[#a1845e]">
                sua essência.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-sm leading-7 text-[#806f5d] sm:text-base">
              Descubra uma seleção especial de acessórios pensados
              para valorizar sua personalidade e transformar os
              detalhes em momentos únicos.
            </p>

            <Link
              href="#catalogo"
              className="mt-9 inline-flex items-center gap-4 bg-[#352719] px-8 py-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-white transition duration-300 hover:bg-[#59432e]"
            >
              Explorar coleção
              <span aria-hidden="true" className="text-lg">→</span>
            </Link>
          </div>

          <div className="hidden justify-end lg:flex">
            <div className="relative flex h-[310px] w-[310px] items-center justify-center rounded-full border border-[#cbb695]">
              <div className="flex h-[270px] w-[270px] items-center justify-center rounded-full border border-[#cbb695]/70">
                <div className="text-center">
                  <span className="block font-serif text-7xl text-[#a1845e]">
                    AW
                  </span>
                  <span className="mt-3 block text-[9px] uppercase tracking-[0.35em] text-[#806f5d]">
                    Acessórios & Estilo
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CATÁLOGO */}
      <section
        id="catalogo"
        className="mx-auto max-w-[1440px] scroll-mt-28 px-6 py-16 sm:px-10 sm:py-20 lg:px-16"
      >
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-[#e9dfd1] pb-8 sm:flex-row sm:items-end">
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a1845e]">
              Escolha seus favoritos
            </span>

            <h2 className="mt-3 font-serif text-4xl text-[#352719] sm:text-5xl">
              Nossa coleção
            </h2>

            <p className="mt-3 text-sm text-[#806f5d]">
              Encontre o detalhe perfeito para o seu estilo.
            </p>
          </div>

          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#806f5d] transition hover:text-[#b18a54]"
          >
            <span aria-hidden="true">←</span>
            Página inicial
          </Link>
        </div>

        {carregando ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 6, 5, 4].map((item) => (
              <div
                key={item}
                className="overflow-hidden border border-[#eee6d8] bg-white"
              >
                <div className="h-72 animate-pulse bg-[#eee8de] sm:h-80" />
                <div className="space-y-4 p-6">
                  <div className="h-3 w-24 animate-pulse bg-[#eee8de]" />
                  <div className="h-6 w-3/4 animate-pulse bg-[#eee8de]" />
                  <div className="h-4 w-full animate-pulse bg-[#eee8de]" />
                  <div className="h-8 w-32 animate-pulse bg-[#eee8de]" />
                </div>
              </div>
            ))}
          </div>
        ) : erro ? (
          <div className="border border-[#e9dfd1] bg-white px-6 py-16 text-center">
            <span className="font-serif text-4xl text-[#a1845e]">!</span>
            <p className="mt-4 text-sm text-[#806f5d]">{erro}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 bg-[#352719] px-7 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-[#59432e]"
            >
              Tentar novamente
            </button>
          </div>
        ) : produtosNormalizados.length > 0 ? (
          <>
            <div className="mb-8 flex items-center justify-between">
              <p className="text-xs uppercase tracking-[0.14em] text-[#9b8b78]">
                Produtos disponíveis
              </p>
              <span className="text-xs text-[#806f5d]">
                {produtosNormalizados.length}{" "}
                {produtosNormalizados.length === 1 ? "produto" : "produtos"}
              </span>
            </div>

            <FiltroCategorias produtos={produtosNormalizados} />
          </>
        ) : (
          <div className="border border-dashed border-[#d8c9b5] bg-white px-6 py-20 text-center">
            <span className="font-serif text-4xl text-[#b99a6b]">AW</span>
            <h3 className="mt-5 font-serif text-2xl text-[#352719]">
              Uma coleção especial está chegando
            </h3>
            <p className="mt-3 text-sm text-[#806f5d]">
              Nenhum produto disponível no momento. Volte em breve.
            </p>
            <Link
              href="/"
              className="mt-7 inline-flex border border-[#352719] px-7 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#352719] transition hover:bg-[#352719] hover:text-white"
            >
              Voltar ao início
            </Link>
          </div>
        )}
      </section>

      {/* FAIXA INSTITUCIONAL */}
      <section className="border-y border-[#e9dfd1] bg-[#f2ece2] px-6 py-14 sm:px-10">
        <div className="mx-auto max-w-[1440px] text-center">
          <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a1845e]">
            AW Showcase
          </span>
          <p className="mx-auto mt-4 max-w-2xl font-serif text-2xl leading-relaxed text-[#594630] sm:text-3xl">
            "A beleza está nos detalhes que fazem você ser única."
          </p>
        </div>
      </section>

      {/* RODAPÉ */}
      <footer className="bg-[#21180f] px-6 py-12 text-[#f5e9d6] sm:px-10">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Link href="/" className="font-serif text-3xl tracking-[0.12em]">
              AW SHOWCASE
            </Link>
            <p className="mt-3 text-[9px] uppercase tracking-[0.25em] text-[#bba98f]">
              Acessórios & Estilo
            </p>
          </div>

          <div className="text-sm text-[#c9baa5] md:text-right">
            <p>© 2026 AW Showcase. Todos os direitos reservados.</p>
            <p className="mt-2">
              Desenvolvido por{" "}
              <span className="font-semibold text-white">AW TECHNOLOGY</span>
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
