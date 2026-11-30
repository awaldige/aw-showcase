import Link from "next/link";
import Header from "@/components/Header";
import DemoContactButton from "@/components/DemoContactButton";
import { getProdutos } from "@/services/api";

interface Produto {
  id: number;
  nome: string;
  descricao?: string | null;
  preco: string | number;
  imagem?: string | null;
  destaque?: boolean;
  ativo?: boolean;
  categoria?: {
    nome: string;
  };
}

export default async function Home() {
  const produtos: Produto[] = await getProdutos();

  const produtosDestaque = produtos.filter(
    (produto) => produto.destaque === true
  );
const apiUrl =
    process.env.NEXT_PUBLIC_API_URL?.replace(/\/api\/?$/, "") ||
    "http://localhost:3001";

  const getImagemUrl = (imagem?: string | null) => {
    if (!imagem) return null;

    let valor = imagem.trim();

    if (!valor) return null;

    if (
      valor.startsWith("http://") ||
      valor.startsWith("https://")
    ) {
      return valor;
    }

    valor = valor.replace(/^\/+/, "");

    const nomeArquivo = valor.split("/").pop()?.toLowerCase();

    const imagensLocais = [
      "brinco-dourado.jpg",
      "colar-elegante.jpg",
      "pulseira-delicada.jpg",
    ];

    if (nomeArquivo && imagensLocais.includes(nomeArquivo)) {
      return `/produtos/${nomeArquivo}`;
    }

    if (valor.startsWith("uploads/")) {
      return `${apiUrl}/${valor}`;
    }

    if (valor.startsWith("produtos/uploads/")) {
      const arquivo = valor.replace(/^produtos\/uploads\//, "");
      return `${apiUrl}/uploads/${arquivo}`;
    }

    return `${apiUrl}/uploads/${valor}`;
  };
const categorias = [
    {
      nome: "Brincos",
      descricao: "Pequenos detalhes, grandes expressões.",
      imagem: "/produtos/brinco-dourado.jpg",
      numero: "01",
    },
    {
      nome: "Colares",
      descricao: "Peças que valorizam sua personalidade.",
      imagem: "/produtos/colar-elegante.jpg",
      numero: "02",
    },
    {
      nome: "Pulseiras",
      descricao: "Elegância presente em cada movimento.",
      imagem: "/produtos/pulseira-delicada.jpg",
      numero: "03",
    },
  ];

  return (
    <>
      <Header />

      <main className="overflow-hidden bg-[#fbf9f5] text-[#352719]">

        {/* HERO EDITORIAL */}
        <section className="relative">
          <div className="mx-auto grid min-h-[650px] max-w-[1600px] lg:grid-cols-[0.92fr_1.08fr]">

            <div className="flex flex-col justify-center px-7 py-20 sm:px-12 lg:px-16 xl:px-24">
              <span className="mb-7 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a1845b]">
                <span className="h-px w-9 bg-[#b99a6b]" />
                AW Showcase · Coleção especial
              </span>

              <h1 className="max-w-xl font-serif text-5xl leading-[1.12] tracking-tight text-[#352719] sm:text-6xl lg:text-7xl xl:text-[82px]">
                A beleza está nos
                <span className="block italic text-[#ad8b5c]">
                  detalhes.
                </span>
              </h1>

              <p className="mt-8 max-w-md text-sm leading-8 text-[#786a59] sm:text-base">
                Acessórios que revelam sua essência. Descubra peças
                selecionadas para acompanhar seu estilo e tornar
                especiais até os momentos mais simples.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <a
                  href="#produtos"
                  className="inline-flex items-center justify-center gap-4 bg-[#352719] px-8 py-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-white transition duration-300 hover:bg-[#765b3c]"
                >
                  Descobrir coleção
                  <span className="text-lg">→</span>
                </a>

                <DemoContactButton
                  className="inline-flex items-center justify-center border border-[#cbb99f] px-8 py-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#594630] transition hover:border-[#352719] hover:bg-white"
                >
                  Fale conosco
                </DemoContactButton>
              </div>

              <div className="mt-16 flex items-center gap-5 border-t border-[#e8dfd2] pt-7">
                <span className="font-serif text-3xl text-[#b99a6b]">AW</span>
                <p className="max-w-[190px] text-[9px] uppercase leading-5 tracking-[0.2em] text-[#927e64]">
                  Estilo, delicadeza e personalidade em cada escolha
                </p>
              </div>
            </div>

            <div className="relative min-h-[440px] overflow-hidden bg-[#e8dfd2] lg:min-h-[650px]">
              <img
                src="/produtos/colar-elegante.jpg"
                alt="Colar elegante da coleção AW Showcase"
                className="absolute inset-0 h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#241a10]/45 via-transparent to-transparent" />

              <div className="absolute bottom-8 left-8 text-white sm:bottom-12 sm:left-12">
                <span className="text-[9px] uppercase tracking-[0.3em] text-white/80">
                  AW Showcase
                </span>
                <p className="mt-2 font-serif text-3xl italic sm:text-4xl">
                  Seu estilo, sua assinatura.
                </p>
              </div>

              <div className="absolute right-7 top-7 flex h-20 w-20 items-center justify-center rounded-full border border-white/60 bg-white/10 text-center text-[8px] uppercase leading-4 tracking-[0.15em] text-white backdrop-blur-sm sm:right-12 sm:top-12">
                Feito para<br />inspirar
              </div>
            </div>
          </div>
        </section>

        {/* FAIXA DE IDENTIDADE */}
        <section className="border-y border-[#e8dfd2] bg-[#f2ede5]">
          <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-[#dfd3c2] px-7 py-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-10">
            <div className="py-3 text-center">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#765f43]">
                Elegância atemporal
              </p>
            </div>
            <div className="py-3 text-center">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#765f43]">
                Acessórios selecionados
              </p>
            </div>
            <div className="py-3 text-center">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#765f43]">
                Atendimento pelo WhatsApp
              </p>
            </div>
          </div>
        </section>

        {/* CATEGORIAS */}
        <section id="categorias" className="px-6 py-20 sm:px-10 sm:py-28">
          <div className="mx-auto max-w-[1440px]">

            <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a1845b]">
                  Explore nosso universo
                </span>
                <h2 className="mt-4 font-serif text-4xl text-[#352719] sm:text-5xl">
                  Escolha sua expressão.
                </h2>
              </div>

              <p className="max-w-sm text-sm leading-7 text-[#786a59]">
                Cada detalhe conta uma história. Encontre os acessórios
                que combinam com a sua.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {categorias.map((categoria) => (
                <Link
                  key={categoria.nome}
                  href="/produtos"
                  className="group relative block h-[390px] overflow-hidden bg-[#e9dfd1] sm:h-[470px]"
                >
                  <img
                    src={categoria.imagem}
                    alt={`Coleção de ${categoria.nome}`}
                    className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#21170f]/80 via-[#21170f]/5 to-transparent transition duration-500 group-hover:from-[#21170f]/90" />

                  <span className="absolute right-6 top-6 font-serif text-sm text-white/80">
                    {categoria.numero}
                  </span>

                  <div className="absolute bottom-0 left-0 w-full p-7 text-white sm:p-9">
                    <span className="text-[9px] uppercase tracking-[0.25em] text-white/75">
                      Descubra
                    </span>
                    <h3 className="mt-2 font-serif text-4xl">
                      {categoria.nome}
                    </h3>
                    <p className="mt-3 text-xs text-white/80">
                      {categoria.descricao}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-3 border-b border-white/60 pb-2 text-[9px] font-semibold uppercase tracking-[0.2em]">
                      Explorar categoria
                      <span className="text-base transition group-hover:translate-x-2">→</span>
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* PRODUTOS EM DESTAQUE */}
        <section id="produtos" className="bg-[#f1ece4] px-6 py-20 sm:px-10 sm:py-28">
          <div className="mx-auto max-w-[1440px]">

            <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a1845b]">
                  Seleção especial
                </span>
                <h2 className="mt-4 font-serif text-4xl text-[#352719] sm:text-5xl">
                  Peças em destaque
                </h2>
                <p className="mt-4 max-w-lg text-sm leading-7 text-[#786a59]">
                  Uma seleção de produtos escolhidos para inspirar
                  novas combinações e destacar seu estilo.
                </p>
              </div>

              <Link
                href="/produtos"
                className="inline-flex items-center gap-3 border-b border-[#a1845b] pb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#594630] transition hover:text-[#ad8b5c]"
              >
                Ver toda a coleção
                <span className="text-base">→</span>
              </Link>
            </div>

            {produtosDestaque.length > 0 ? (
              <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
                {produtosDestaque.slice(0, 3).map((produto) => {
                  const imagemUrl = getImagemUrl(produto.imagem);

                  return (
                    <Link
                      key={produto.id}
                      href={`/produtos/${produto.id}`}
                      className="group block"
                    >
                      <div className="relative aspect-[4/5] overflow-hidden bg-[#e4dbce]">
                        {imagemUrl ? (
                          <img
                            src={imagemUrl}
                            alt={produto.nome}
                            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center text-sm text-[#806f5d]">
                            Sem imagem disponível
                          </div>
                        )}

                        <span className="absolute left-5 top-5 bg-[#fbf9f5] px-4 py-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-[#594630]">
                          Seleção especial
                        </span>

                        <span className="absolute bottom-5 right-5 flex h-11 w-11 items-center justify-center rounded-full bg-[#fbf9f5] text-xl text-[#352719] transition duration-300 group-hover:bg-[#352719] group-hover:text-white">
                          ↗
                        </span>
                      </div>

                      <div className="border-b border-[#d9cebe] py-6">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            {produto.categoria && (
                              <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#a1845b]">
                                {produto.categoria.nome}
                              </span>
                            )}

                            <h3 className="mt-2 font-serif text-2xl text-[#352719] transition group-hover:text-[#9b784c]">
                              {produto.nome}
                            </h3>
                          </div>

                          <p className="pt-1 text-sm font-semibold text-[#594630]">
                            {Number(produto.preco).toLocaleString("pt-BR", {
                              style: "currency",
                              currency: "BRL",
                            })}
                          </p>
                        </div>

                        {produto.descricao && (
                          <p className="mt-3 line-clamp-2 text-xs leading-6 text-[#786a59]">
                            {produto.descricao}
                          </p>
                        )}
                      </div>
                    </Link>
                  );
                })}
              </div>
            ) : (
              <div className="border border-dashed border-[#cbb99f] bg-[#fbf9f5] px-6 py-16 text-center">
                <span className="font-serif text-4xl text-[#b99a6b]">AW</span>
                <h3 className="mt-5 font-serif text-2xl text-[#352719]">
                  Novidades em breve
                </h3>
                <p className="mt-3 text-sm text-[#786a59]">
                  Os produtos selecionados no painel administrativo
                  aparecerão nesta coleção.
                </p>
              </div>
            )}

          </div>
        </section>

        {/* DIFERENCIAIS */}
        <section className="bg-[#fbf9f5] px-6 py-20 sm:px-10 sm:py-24">
          <div className="mx-auto max-w-[1200px]">
            <div className="mx-auto max-w-xl text-center">
              <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a1845b]">
                O jeito AW Showcase
              </span>
              <h2 className="mt-4 font-serif text-3xl text-[#352719] sm:text-4xl">
                A beleza está nos detalhes
              </h2>
              <p className="mt-4 text-sm leading-7 text-[#786a59]">
                Mais do que escolher um acessório, queremos que você
                encontre peças que tenham a ver com sua personalidade.
              </p>
            </div>

            <div className="mt-16 grid gap-12 md:grid-cols-3 md:gap-10">
              <div className="border-t border-[#cbb99f] pt-7">
                <span className="font-serif text-3xl text-[#b99a6b]">01</span>
                <h3 className="mt-5 font-serif text-2xl text-[#352719]">
                  Escolhas especiais
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#786a59]">
                  Uma seleção de acessórios pensada para valorizar
                  diferentes estilos e momentos.
                </p>
              </div>

              <div className="border-t border-[#cbb99f] pt-7">
                <span className="font-serif text-3xl text-[#b99a6b]">02</span>
                <h3 className="mt-5 font-serif text-2xl text-[#352719]">
                  Elegância nos detalhes
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#786a59]">
                  Peças que complementam seu visual e transformam
                  pequenos detalhes em expressão pessoal.
                </p>
              </div>

              <div className="border-t border-[#cbb99f] pt-7">
                <span className="font-serif text-3xl text-[#b99a6b]">03</span>
                <h3 className="mt-5 font-serif text-2xl text-[#352719]">
                  Atendimento próximo
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#786a59]">
                  Esta demonstração permite conhecer os produtos e explorar a experiência
                  do catálogo.
                </p>
              </div>
            </div>
          </div>
        </section>
        {/* INSTITUCIONAL */}
        <section className="relative overflow-hidden bg-[#352719] px-6 py-24 text-center text-white sm:px-10 sm:py-32">
          <div className="pointer-events-none absolute -left-20 -top-32 h-80 w-80 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -bottom-48 -right-20 h-[500px] w-[500px] rounded-full border border-white/10" />

          <div className="relative mx-auto max-w-3xl">
            <span className="text-[10px] font-semibold uppercase tracking-[0.35em] text-[#c6a879]">
              A essência AW Showcase
            </span>

            <h2 className="mt-7 font-serif text-4xl leading-tight sm:text-6xl">
              Mais que acessórios.
              <span className="mt-2 block italic text-[#c6a879]">
                Uma forma de expressão.
              </span>
            </h2>

            <p className="mx-auto mt-8 max-w-xl text-sm leading-8 text-[#e0d5c6]/80">
              Acreditamos que os detalhes fazem a diferença. Nossa
              proposta é reunir peças que valorizam a individualidade,
              complementam seu visual e acompanham sua personalidade.
            </p>

            <a
              href="#categorias"
              className="mt-10 inline-flex items-center gap-4 border border-[#c6a879] px-8 py-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#f5e9d6] transition hover:bg-[#c6a879] hover:text-[#352719]"
            >
              Explore as categorias
              <span className="text-base">→</span>
            </a>
          </div>
        </section>

        {/* CONTATO */}
        <section id="contato" className="bg-[#eee7dc] px-6 py-20 sm:px-10 sm:py-28">
          <div className="mx-auto grid max-w-[1200px] items-center gap-10 md:grid-cols-[1fr_auto]">
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a1845b]">
                Atendimento
              </span>

              <h2 className="mt-4 max-w-xl font-serif text-4xl leading-tight text-[#352719] sm:text-5xl">
                Encontrou sua próxima peça favorita?
              </h2>

              <p className="mt-5 max-w-lg text-sm leading-7 text-[#786a59]">
                Explore esta demonstração para conhecer os produtos e visualizar
                como funciona a apresentação do catálogo.
              </p>
            </div>

            <DemoContactButton
              className="inline-flex items-center justify-center gap-4 bg-[#352719] px-8 py-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-[#765b3c]"
            >
              <span className="text-lg">↗</span>
              Conversar pelo WhatsApp
            </DemoContactButton>
          </div>
        </section>

      </main>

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
            <p className="mt-4 max-w-md text-xs leading-6 text-[#bba98f] md:ml-auto">
              Projeto demonstrativo de portfólio. Contato, pedidos e pagamentos
              reais não estão habilitados nesta versão.
            </p>
          </div>
        </div>
      </footer>

      {/* WHATSAPP FLUTUANTE */}
      <DemoContactButton
        aria-label="Falar pelo WhatsApp"
        title="Falar pelo WhatsApp"
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition duration-300 hover:scale-110 hover:bg-[#20bd5a]"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 32 32"
          className="h-8 w-8"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M19.11 17.21c-.27-.14-1.6-.79-1.85-.88-.25-.09-.43-.14-.61.14-.18.27-.7.88-.86 1.06-.16.18-.32.2-.59.07-.27-.14-1.13-.42-2.15-1.34-.79-.7-1.33-1.57-1.49-1.84-.16-.27-.02-.42.12-.56.12-.12.27-.32.41-.48.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.14-.61-1.47-.84-2.01-.22-.53-.45-.46-.61-.47h-.52c-.18 0-.48.07-.73.34-.25.27-.96.94-.96 2.29s.98 2.66 1.11 2.84c.14.18 1.93 2.95 4.68 4.14.65.28 1.24.18 1.71.11.52-.08 1.6-.65 1.83-1.28.23-.63.23-1.17.16-1.28-.07-.11-.25-.18-.52-.32z" />
          <path d="M16.02 3.2c-7.08 0-12.84 5.75-12.84 12.82 0 2.26.59 4.47 1.72 6.42L3.1 28.8l6.51-1.71a12.8 12.8 0 0 0 6.4 1.7h.01c7.07 0 12.82-5.75 12.82-12.82S23.09 3.2 16.02 3.2zm0 23.49h-.01c-2 0-3.96-.54-5.67-1.56l-.41-.24-3.86 1.01 1.03-3.76-.27-.39a10.63 10.63 0 1 1 9.19 4.94z" />
        </svg>
      </DemoContactButton>
    </>
  );
}








