
import Link from "next/link";
import { getProdutos, getCategorias } from "@/services/api";
import ProdutoAcoes from "@/components/ProdutoAcoes";
import AdminLogout from "@/components/AdminLogout";
import AdminAuth from "@/components/AdminAuth";

export default async function AdminPage() {
  const [produtos, categorias] = await Promise.all([
    getProdutos(),
    getCategorias(),
  ]);

  const produtosDestaque = produtos.filter(
    (produto: { destaque?: boolean }) => produto.destaque
  );

  return (
    <AdminAuth>
      <div className="min-h-screen bg-[#f8f6f1] text-[#34291f]">

        {/* CABEÇALHO */}

        <header className="border-b border-[#e8dfd2] bg-[#fffefa]">
          <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-6 sm:px-8 lg:flex-row lg:items-center lg:justify-between">

            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a18a6c]">
                AW Showcase
              </p>

              <h1 className="mt-2 font-serif text-3xl text-[#392b20]">
                Painel Administrativo
              </h1>

              <p className="mt-1 text-xs text-[#918477]">
                Gestão da sua vitrine
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Link
                href="/"
                className="inline-flex items-center justify-center rounded-full border border-[#ded3c3] px-4 py-2.5 text-xs font-semibold text-[#594737] transition hover:border-[#987b57] hover:bg-[#f8f4ed]"
              >
                ← Ver vitrine
              </Link>

              <Link
                href="/admin/alterar-usuario"
                className="inline-flex items-center justify-center rounded-full border border-[#ded3c3] px-4 py-2.5 text-xs font-semibold text-[#594737] transition hover:border-[#987b57] hover:bg-[#f8f4ed]"
              >
                Alterar usuário
              </Link>

              <Link
                href="/admin/alterar-senha"
                className="inline-flex items-center justify-center rounded-full border border-[#ded3c3] px-4 py-2.5 text-xs font-semibold text-[#594737] transition hover:border-[#987b57] hover:bg-[#f8f4ed]"
              >
                Alterar senha
              </Link>

              <AdminLogout />
            </div>
          </div>
        </header>

        {/* CONTEÚDO */}

        <main className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:py-14">

          {/* APRESENTAÇÃO */}

          <section className="mb-10">
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#a18a6c]">
              Área de gerenciamento
            </p>

            <div className="mt-3 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="font-serif text-3xl text-[#392b20] sm:text-4xl">
                  Visão geral
                </h2>

                <p className="mt-3 max-w-xl text-sm leading-7 text-[#817568]">
                  Acompanhe seus produtos, organize sua coleção e
                  mantenha sua vitrine sempre atualizada.
                </p>
              </div>

              <span className="text-xs uppercase tracking-[0.18em] text-[#a18a6c]">
                AW Showcase
              </span>
            </div>
          </section>

          {/* INDICADORES */}

          <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

            <div className="rounded-3xl border border-[#e8dfd2] bg-[#fffefa] p-6 shadow-[0_8px_30px_rgba(72,54,35,0.035)]">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8d7b68]">
                  Produtos
                </span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f3eee5] text-lg text-[#987b57]">
                  ◇
                </span>
              </div>

              <p className="mt-5 font-serif text-4xl text-[#493727]">
                {produtos.length}
              </p>

              <p className="mt-2 text-xs text-[#958779]">
                Produtos cadastrados
              </p>
            </div>

            <div className="rounded-3xl border border-[#e8dfd2] bg-[#fffefa] p-6 shadow-[0_8px_30px_rgba(72,54,35,0.035)]">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8d7b68]">
                  Categorias
                </span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f3eee5] text-lg text-[#987b57]">
                  ▦
                </span>
              </div>

              <p className="mt-5 font-serif text-4xl text-[#493727]">
                {categorias.length}
              </p>

              <p className="mt-2 text-xs text-[#958779]">
                Categorias cadastradas
              </p>
            </div>

            <div className="rounded-3xl border border-[#e8dfd2] bg-[#fffefa] p-6 shadow-[0_8px_30px_rgba(72,54,35,0.035)] sm:col-span-2 lg:col-span-1">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#8d7b68]">
                  Destaques
                </span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f3eee5] text-lg text-[#987b57]">
                  ★
                </span>
              </div>

              <p className="mt-5 font-serif text-4xl text-[#493727]">
                {produtosDestaque.length}
              </p>

              <p className="mt-2 text-xs text-[#958779]">
                Produtos em destaque
              </p>
            </div>
          </section>

          {/* GERENCIAMENTO DE PRODUTOS */}

          <section className="mt-12">

            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#a18a6c]">
                  Sua coleção
                </p>

                <h3 className="mt-2 font-serif text-2xl text-[#392b20]">
                  Gerenciar produtos
                </h3>

                <p className="mt-2 text-sm text-[#817568]">
                  Consulte e atualize os produtos da sua vitrine.
                </p>
              </div>

              <Link
                href="/admin/produtos/novo"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#493727] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#604a35] hover:shadow-md"
              >
                <span className="text-lg leading-none">+</span>
                Novo produto
              </Link>
            </div>

            <div className="overflow-hidden rounded-3xl border border-[#e8dfd2] bg-[#fffefa] shadow-[0_12px_40px_rgba(72,54,35,0.045)]">

              <div className="flex flex-col gap-1 border-b border-[#eee7dc] bg-[#fbf9f5] px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
                <span className="text-sm font-semibold text-[#493727]">
                  Produtos cadastrados
                </span>

                <span className="text-xs text-[#958779]">
                  {produtos.length} {produtos.length === 1 ? "produto" : "produtos"}
                </span>
              </div>

              {produtos.length > 0 ? (
                <div className="divide-y divide-[#eee7dc]">
                  {produtos.map(
                    (produto: {
                      id: number;
                      nome: string;
                      preco: string | number;
                      destaque?: boolean;
                      categoria?: {
                        nome: string;
                      };
                    }) => {
                      const precoFormatado = Number(
                        produto.preco
                      ).toLocaleString("pt-BR", {
                        style: "currency",
                        currency: "BRL",
                      });

                      return (
                        <div
                          key={produto.id}
                          className="flex flex-col gap-4 px-5 py-5 transition hover:bg-[#fcfaf6] sm:flex-row sm:items-center sm:justify-between sm:px-6"
                        >
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <h4 className="font-semibold text-[#493727]">
                                {produto.nome}
                              </h4>

                              {produto.destaque && (
                                <span className="inline-flex items-center gap-1 rounded-full border border-[#e4d4b9] bg-[#f8f2e7] px-3 py-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#8b704b]">
                                  ★ Destaque
                                </span>
                              )}
                            </div>

                            <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-[#918477]">
                              <span>
                                {produto.categoria?.nome || "Sem categoria"}
                              </span>

                              <span className="text-[#c6b8a5]">•</span>

                              <span className="font-medium text-[#78634c]">
                                {precoFormatado}
                              </span>
                            </div>
                          </div>

                          <div className="shrink-0">
                            <ProdutoAcoes produtoId={produto.id} />
                          </div>
                        </div>
                      );
                    }
                  )}
                </div>
              ) : (
                <div className="px-6 py-16 text-center">
                  <span className="font-serif text-4xl text-[#b7a58e]">
                    ◇
                  </span>

                  <h4 className="mt-4 font-serif text-xl text-[#493727]">
                    Sua coleção começa aqui
                  </h4>

                  <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#918477]">
                    Ainda não há produtos cadastrados. Adicione o primeiro
                    produto para começar a montar sua vitrine.
                  </p>

                  <Link
                    href="/admin/produtos/novo"
                    className="mt-6 inline-flex items-center justify-center rounded-full bg-[#493727] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#604a35]"
                  >
                    Cadastrar primeiro produto
                  </Link>
                </div>
              )}
            </div>
          </section>
        </main>

        {/* RODAPÉ */}

        <footer className="mt-10 border-t border-[#e8dfd2] bg-[#f3efe7] px-5 py-8 sm:px-8">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
            <div>
              <p className="font-serif text-lg tracking-[0.12em] text-[#594737]">
                AW Showcase
              </p>

              <p className="mt-1 text-[9px] uppercase tracking-[0.2em] text-[#a18a6c]">
                Painel Administrativo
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
      </div>
    </AdminAuth>
  );
}
