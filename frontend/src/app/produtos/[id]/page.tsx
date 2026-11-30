import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { getProdutoById } from "@/services/api";
import DemoContactButton from "@/components/DemoContactButton";

interface Produto {
  id: number;
  nome: string;
  descricao?: string;
  preco: string | number;
  imagem?: string | null;
  destaque?: boolean;
  ativo?: boolean;
  categoria?: {
    id?: number;
    nome: string;
  };
}

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

const API_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/api\/?$/, "") ||
  "http://localhost:3001";

function getImagemUrl(imagem?: string | null) {
  if (!imagem) return null;

  let caminho = imagem.trim();

  if (!caminho) return null;

  if (
    caminho.startsWith("http://") ||
    caminho.startsWith("https://")
  ) {
    return caminho;
  }

  caminho = caminho.replace(/\\/g, "/");
  caminho = caminho.replace(/^\/+/, "");

  const nomeArquivo = caminho.split("/").pop()?.toLowerCase();

  const imagensLocais = [
    "brinco-dourado.jpg",
    "colar-elegante.jpg",
    "pulseira-delicada.jpg",
  ];

  if (nomeArquivo && imagensLocais.includes(nomeArquivo)) {
    return `/produtos/${nomeArquivo}`;
  }

  if (caminho.startsWith("produtos/")) {
    return `/${caminho}`;
  }

  if (caminho.startsWith("produtos/uploads/")) {
    const arquivo = caminho.replace(/^produtos\/uploads\//, "");
    return `${API_URL}/uploads/${arquivo}`;
  }

  if (caminho.startsWith("uploads/")) {
    return `${API_URL}/${caminho}`;
  }

  return `${API_URL}/uploads/${caminho}`;
}

export default async function ProdutoDetalhes({
  params,
}: PageProps) {
  const { id } = await params;

  const produto: Produto | null = await getProdutoById(id);

  if (!produto) {
    notFound();
  }

  const precoFormatado = Number(produto.preco).toLocaleString(
    "pt-BR",
    {
      style: "currency",
      currency: "BRL",
    }
  );

  const imagemProduto = getImagemUrl(produto.imagem);

  return (
    <main className="min-h-screen bg-[#f8f6f1] text-[#34291f]">

      {/* NAVEGAÇÃO */}

      <div className="border-b border-[#e9e2d7] bg-[#fbfaf7]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
          <Link
            href="/produtos"
            className="group inline-flex items-center gap-3 text-sm font-medium text-[#76695c] transition hover:text-[#3f3024]"
          >
            <span className="transition-transform duration-200 group-hover:-translate-x-1">
              ←
            </span>
            Voltar para a coleção
          </Link>

          <span className="hidden text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a18a6c] sm:block">
            AW Showcase
          </span>
        </div>
      </div>

      {/* DETALHES DO PRODUTO */}

      <section className="px-5 py-10 sm:px-8 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl">
            {/* IDENTIFICACAO */}

          <div className="mb-8">
            <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-[#a18a6c]">
              AW Showcase / Coleção
            </p>

            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-[#918477]">
              <Link href="/" className="transition hover:text-[#4b392b]">
                Início
              </Link>
              <span>/</span>
              <Link href="/produtos" className="transition hover:text-[#4b392b]">
                Produtos
              </Link>

              {produto.categoria && (
                <>
                  <span>/</span>
                  <span>{produto.categoria.nome}</span>
                </>
              )}
            </div>
          </div>

          <div className="grid overflow-hidden rounded-[1.8rem] border border-[#e9e1d5] bg-[#fffefa] shadow-[0_20px_65px_rgba(72,54,35,0.07)] lg:grid-cols-[1.08fr_0.92fr]">

            {/* IMAGEM */}

            <div className="relative min-h-[390px] overflow-hidden bg-[#eee8dd] sm:min-h-[560px] lg:min-h-[680px]">
              {imagemProduto ? (
                <Image
                  src={imagemProduto}
                  alt={produto.nome}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-cover transition-transform duration-700 ease-out hover:scale-[1.025]"
                />
              ) : (
                <div className="flex min-h-[390px] h-full items-center justify-center sm:min-h-[560px] lg:min-h-[680px]">
                  <div className="text-center">
                    <span className="text-4xl text-[#b8a58d]">◇</span>
                    <p className="mt-3 text-xs uppercase tracking-[0.2em] text-[#918477]">
                      Imagem não disponível
                    </p>
                  </div>
                </div>
              )}

              {produto.destaque && (
                <div className="absolute left-5 top-5">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/50 bg-[#4a392b]/90 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white shadow-lg backdrop-blur-sm">
                    <span className="text-[#d9bd8d]">★</span>
                    Peça em destaque
                  </span>
                </div>
              )}

              <div className="absolute bottom-5 left-5">
                <span className="rounded-full bg-[#fffefa]/85 px-4 py-2 text-[9px] font-semibold uppercase tracking-[0.24em] text-[#6d5944] backdrop-blur-sm">
                  Elegância em cada detalhe
                </span>
              </div>
            </div>
            {/* INFORMACOES */}

            <div className="flex flex-col justify-center px-7 py-10 sm:px-12 sm:py-14 lg:px-14 lg:py-16">

              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-[#b99b70]" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#a18a6c]">
                  {produto.categoria?.nome || "Nossa seleção"}
                </span>
              </div>

              <h1 className="mt-6 font-serif text-3xl font-medium leading-[1.18] tracking-tight text-[#392b20] sm:text-4xl lg:text-[3.2rem]">
                {produto.nome}
              </h1>

              <p className="mt-6 max-w-lg text-sm leading-8 text-[#786d62] sm:text-base">
                {produto.descricao ||
                  "Uma peça selecionada especialmente para compor sua coleção, valorizando a beleza e a elegância dos detalhes."}
              </p>

              <div className="my-9 h-px w-full bg-[#e9e1d5]" />

              {/* PREÇO */}

              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#a18a6c]">
                  Valor da peça
                </span>

                <p className="mt-3 font-serif text-3xl font-medium tracking-tight text-[#493727] sm:text-4xl">
                  {precoFormatado}
                </p>
              </div>

              {/* CONTATO */}

              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <DemoContactButton
                  className="inline-flex flex-1 items-center justify-center gap-3 rounded-full bg-[#493727] px-6 py-4 text-sm font-semibold text-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:bg-[#604a35] hover:shadow-lg"
                >
                  <span aria-hidden="true">💬</span>
                  Tenho interesse
                </DemoContactButton>

                <Link
                  href="/produtos"
                  className="inline-flex items-center justify-center rounded-full border border-[#d9cdbb] px-6 py-4 text-sm font-semibold text-[#594737] transition duration-300 hover:border-[#8d7457] hover:bg-[#f8f4ed]"
                >
                  Ver coleção
                </Link>
              </div>
            {/* INFORMACOES */}

              <div className="mt-9 border-t border-[#e9e1d5] pt-7">
                <div className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#e6dac8] bg-[#f8f4ed] text-lg text-[#9b805b]">
                    ♡
                  </span>

                  <div>
                    <p className="text-sm font-semibold text-[#493727]">
                      Um detalhe especial para você
                    </p>

                    <p className="mt-2 text-xs leading-6 text-[#877a6d]">
                      Esta é uma experiência demonstrativa. O contato e a consulta de disponibilidade não estão habilitados nesta versão.
                    </p>
                  </div>
                </div>
              </div>

              {/* ASSINATURA */}

              <div className="mt-10">
                <p className="font-serif text-lg tracking-[0.12em] text-[#8d7457]">
                  AW Showcase
                </p>
                <p className="mt-1 text-[9px] font-medium uppercase tracking-[0.25em] text-[#aa9b89]">
                  Elegância em cada detalhe
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RODAPÉ */}

      <footer className="border-t border-[#e9e1d5] bg-[#f3efe7] px-5 py-9 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
          <div>
            <p className="font-serif text-lg tracking-[0.12em] text-[#594737]">
              AW Showcase
            </p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-[#9a8b79]">
              Elegância em cada detalhe.
            </p>
          </div>

          <p className="text-xs text-[#958779]">
            Desenvolvido por{" "}
            <span className="font-semibold text-[#594737]">
              AW TECHNOLOGY
            </span>
          </p>
        </div>
      </footer>

      {/* WHATSAPP FLUTUANTE */}

      <DemoContactButton
        aria-label={`Experiência demonstrativa sobre ${produto.nome}`}
        className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-[#493727] text-xl text-white shadow-[0_8px_30px_rgba(0,0,0,0.2)] transition-all duration-300 hover:scale-110 hover:bg-[#604a35] hover:shadow-xl sm:bottom-6 sm:right-6"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          className="h-8 w-8"
          aria-hidden="true"
        >
          <path
            fill="#25D366"
            d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.198-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.273.297-1.04 1.016-1.04 2.479s1.065 2.875 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.262.489 1.693.626.711.226 1.358.194 1.87.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.999-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.002-5.45 4.436-9.884 9.89-9.884 2.64.001 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.888 9.884m8.413-18.297A11.815 11.815 0 0012.045 0C5.495 0 .16 5.335.157 11.884c0 2.096.547 4.142 1.588 5.946L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.55 0 11.886-5.335 11.889-11.885a11.821 11.821 0 00-3.475-8.421z"
          />
        </svg>
      </DemoContactButton>
    </main>
  );
}










