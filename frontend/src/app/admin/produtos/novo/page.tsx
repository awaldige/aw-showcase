
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

interface Categoria {
  id: number;
  nome: string;
}

export default function NovoProdutoPage() {
  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [preco, setPreco] = useState("");
  const [imagem, setImagem] = useState<File | null>(null);
  const [categoriaId, setCategoriaId] = useState("");

  const [destaque, setDestaque] = useState(false);
  const [ativo, setAtivo] = useState(true);

  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [carregandoCategorias, setCarregandoCategorias] =
    useState(true);

  const [carregando, setCarregando] = useState(false);
  const [mensagem, setMensagem] = useState("");
  const [sucesso, setSucesso] = useState(false);

  // =========================
  // BUSCAR CATEGORIAS
  // =========================
  useEffect(() => {
    async function carregarCategorias() {
      try {
        const response = await fetch(
          "http://localhost:3001/api/categorias",
          {
            cache: "no-store",
          }
        );

        if (!response.ok) {
          throw new Error("Erro ao buscar categorias.");
        }

        const data: Categoria[] = await response.json();

        setCategorias(data);
      } catch (error) {
        console.error("Erro ao carregar categorias:", error);

        setMensagem(
          "Não foi possível carregar as categorias."
        );
      } finally {
        setCarregandoCategorias(false);
      }
    }

    carregarCategorias();
  }, []);

  // =========================
  // CADASTRAR PRODUTO
  // =========================
  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setCarregando(true);
    setMensagem("");
    setSucesso(false);

    try {
      // VALIDAR NOME
      if (!nome.trim()) {
        throw new Error(
          "O nome do produto é obrigatório."
        );
      }

      // VALIDAR CATEGORIA
      if (!categoriaId) {
        throw new Error(
          "Selecione uma categoria."
        );
      }

      // VALIDAR PREÇO
      const precoNumerico = Number(
        preco.replace(",", ".")
      );

      if (
        Number.isNaN(precoNumerico) ||
        precoNumerico < 0
      ) {
        throw new Error(
          "Informe um preço válido."
        );
      }

      // VALIDAR IMAGEM
      if (!imagem) {
        throw new Error(
          "Selecione uma imagem para o produto."
        );
      }

      if (imagem.size > 5 * 1024 * 1024) {
        throw new Error(
          "A imagem deve ter no máximo 5 MB."
        );
      }

      // FORM DATA
      const formData = new FormData();

      formData.append("nome", nome.trim());
      formData.append("descricao", descricao.trim());
      formData.append("preco", String(precoNumerico));
      formData.append("categoriaId", categoriaId);
      formData.append("imagem", imagem);
      formData.append("destaque", String(destaque));
      formData.append("ativo", String(ativo));

      // ENVIO PARA API
      const response = await fetch(
        "http://localhost:3001/api/produtos",
        {
          method: "POST",
          body: formData,
        }
      );

      let data: {
        erro?: string;
        mensagem?: string;
      };

      try {
        data = await response.json();
      } catch {
        throw new Error(
          "A API retornou uma resposta inválida."
        );
      }

      if (!response.ok) {
        throw new Error(
          data?.erro || "Erro ao cadastrar produto."
        );
      }

      // SUCESSO
      setMensagem(
        "Produto cadastrado com sucesso!"
      );

      setSucesso(true);

      // LIMPAR FORMULÁRIO
      setNome("");
      setDescricao("");
      setPreco("");
      setImagem(null);
      setCategoriaId("");
      setDestaque(false);
      setAtivo(true);

      const inputImagem =
        document.getElementById(
          "imagem"
        ) as HTMLInputElement | null;

      if (inputImagem) {
        inputImagem.value = "";
      }
    } catch (error) {
      console.error(
        "Erro ao cadastrar produto:",
        error
      );

      setMensagem(
        error instanceof Error
          ? error.message
          : "Não foi possível cadastrar o produto."
      );

      setSucesso(false);
    } finally {
      setCarregando(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#f8f5ef] text-[#49382d]">
      {/* HEADER */}
      <header className="border-b border-[#e9dfd1] bg-[#fffdf9]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#a68b68]">
              AW Showcase
            </p>

            <h1 className="mt-1 text-xl font-semibold tracking-tight text-[#49382d] sm:text-2xl">
              Novo produto
            </h1>
          </div>

          <Link
            href="/admin"
            className="inline-flex items-center justify-center rounded-full border border-[#d8c8b4] bg-white px-5 py-2.5 text-sm font-semibold text-[#604a39] transition hover:border-[#9b7955] hover:bg-[#f8f3eb]"
          >
            ← Voltar ao painel
          </Link>
        </div>
      </header>

      {/* CONTEÚDO */}
      <section className="px-5 py-10 sm:px-8 sm:py-14">
        <div className="mx-auto max-w-4xl">
          {/* INTRODUÇÃO */}
          <div className="mb-9">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#a68b68]">
              Gestão da vitrine
            </span>

            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#49382d] sm:text-4xl">
              Cadastrar produto
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-7 text-[#88796d] sm:text-base">
              Adicione uma nova peça à coleção e configure
              como ela será apresentada na vitrine.
            </p>

            <div className="mt-6 h-px w-20 bg-[#b89a70]" />
          </div>

          <form
            onSubmit={handleSubmit}
            className="overflow-hidden rounded-3xl border border-[#e9dfd1] bg-[#fffdf9] shadow-[0_12px_45px_rgba(75,55,35,0.05)]"
          >
            <div className="p-6 sm:p-9">
              {/* DADOS PRINCIPAIS */}
              <div>
                <div className="mb-6">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a68b68]">
                    01 — Informações
                  </span>

                  <h3 className="mt-2 text-xl font-semibold text-[#49382d]">
                    Dados do produto
                  </h3>

                  <p className="mt-1 text-sm text-[#918174]">
                    Informe os detalhes da peça.
                  </p>
                </div>

                {/* NOME */}
                <div>
                  <label
                    htmlFor="nome"
                    className="text-sm font-semibold text-[#604a39]"
                  >
                    Nome do produto
                  </label>

                  <input
                    id="nome"
                    type="text"
                    value={nome}
                    onChange={(event) =>
                      setNome(event.target.value)
                    }
                    required
                    placeholder="Ex.: Brinco Dourado"
                    className="mt-2 w-full rounded-xl border border-[#e5d9ca] bg-white px-4 py-3.5 text-sm text-[#49382d] outline-none transition placeholder:text-[#b4a79a] focus:border-[#a68b68] focus:ring-2 focus:ring-[#a68b68]/10"
                  />
                </div>

                {/* DESCRIÇÃO */}
                <div className="mt-6">
                  <label
                    htmlFor="descricao"
                    className="text-sm font-semibold text-[#604a39]"
                  >
                    Descrição
                  </label>

                  <textarea
                    id="descricao"
                    value={descricao}
                    onChange={(event) =>
                      setDescricao(event.target.value)
                    }
                    rows={4}
                    placeholder="Descreva os detalhes do produto..."
                    className="mt-2 w-full resize-none rounded-xl border border-[#e5d9ca] bg-white px-4 py-3.5 text-sm leading-6 text-[#49382d] outline-none transition placeholder:text-[#b4a79a] focus:border-[#a68b68] focus:ring-2 focus:ring-[#a68b68]/10"
                  />
                </div>

                {/* PREÇO E CATEGORIA */}
                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="preco"
                      className="text-sm font-semibold text-[#604a39]"
                    >
                      Preço
                    </label>

                    <div className="relative mt-2">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-[#a68b68]">
                        R$
                      </span>

                      <input
                        id="preco"
                        type="text"
                        inputMode="decimal"
                        value={preco}
                        onChange={(event) => {
                          const valor =
                            event.target.value;

                          if (
                            /^[0-9]*([,.][0-9]{0,2})?$/.test(
                              valor
                            )
                          ) {
                            setPreco(valor);
                          }
                        }}
                        required
                        placeholder="49,90"
                        className="w-full rounded-xl border border-[#e5d9ca] bg-white py-3.5 pl-12 pr-4 text-sm text-[#49382d] outline-none transition placeholder:text-[#b4a79a] focus:border-[#a68b68] focus:ring-2 focus:ring-[#a68b68]/10"
                      />
                    </div>

                    <p className="mt-2 text-xs text-[#a39486]">
                      Informe o valor em reais.
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor="categoriaId"
                      className="text-sm font-semibold text-[#604a39]"
                    >
                      Categoria
                    </label>

                    <select
                      id="categoriaId"
                      value={categoriaId}
                      onChange={(event) =>
                        setCategoriaId(event.target.value)
                      }
                      required
                      disabled={carregandoCategorias}
                      className="mt-2 w-full rounded-xl border border-[#e5d9ca] bg-white px-4 py-3.5 text-sm text-[#49382d] outline-none transition focus:border-[#a68b68] focus:ring-2 focus:ring-[#a68b68]/10 disabled:cursor-not-allowed disabled:bg-[#f5f0e9]"
                    >
                      <option value="">
                        {carregandoCategorias
                          ? "Carregando categorias..."
                          : "Selecione uma categoria"}
                      </option>

                      {categorias.map((categoria) => (
                        <option
                          key={categoria.id}
                          value={categoria.id}
                        >
                          {categoria.nome}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* IMAGEM */}
              <div className="mt-10 border-t border-[#eee5da] pt-9">
                <div className="mb-6">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a68b68]">
                    02 — Apresentação
                  </span>

                  <h3 className="mt-2 text-xl font-semibold text-[#49382d]">
                    Imagem do produto
                  </h3>

                  <p className="mt-1 text-sm text-[#918174]">
                    Escolha uma fotografia para representar a peça.
                  </p>
                </div>

                <label
                  htmlFor="imagem"
                  className="block cursor-pointer rounded-2xl border border-dashed border-[#cbb89f] bg-[#faf7f1] p-6 text-center transition hover:border-[#a68b68] hover:bg-[#f7f1e8] sm:p-9"
                >
                  <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#e6d8c5] bg-white text-xl text-[#a68b68]">
                    ↑
                  </span>

                  <span className="mt-4 block text-sm font-semibold text-[#604a39]">
                    {imagem
                      ? "Imagem selecionada"
                      : "Escolher imagem do produto"}
                  </span>

                  <span className="mt-2 block text-xs leading-5 text-[#9b8b7c]">
                    Clique para selecionar um arquivo do seu computador.
                  </span>

                  <span className="mt-3 inline-block rounded-full border border-[#e5d9ca] bg-white px-4 py-2 text-xs font-semibold text-[#80684e]">
                    {imagem ? imagem.name : "Selecionar arquivo"}
                  </span>

                  <input
                    id="imagem"
                    type="file"
                    accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
                    onChange={(event) => {
                      const arquivo =
                        event.target.files?.[0] || null;

                      setImagem(arquivo);
                    }}
                    required
                    className="sr-only"
                  />
                </label>

                <p className="mt-3 text-xs text-[#a39486]">
                  Formatos aceitos: JPG, JPEG, PNG ou WEBP.
                  Tamanho máximo: 5 MB.
                </p>
              </div>

              {/* CONFIGURAÇÕES */}
              <div className="mt-10 border-t border-[#eee5da] pt-9">
                <div className="mb-6">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#a68b68]">
                    03 — Exibição
                  </span>

                  <h3 className="mt-2 text-xl font-semibold text-[#49382d]">
                    Configurações do produto
                  </h3>

                  <p className="mt-1 text-sm text-[#918174]">
                    Defina como o produto aparecerá na vitrine.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {/* DESTAQUE */}
                  <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-[#e9dfd1] bg-white p-5 transition hover:border-[#b89a70]">
                    <input
                      type="checkbox"
                      checked={destaque}
                      onChange={(event) =>
                        setDestaque(event.target.checked)
                      }
                      className="mt-1 h-4 w-4 cursor-pointer accent-[#806348]"
                    />

                    <span>
                      <span className="block text-sm font-semibold text-[#604a39]">
                        Produto em destaque
                      </span>

                      <span className="mt-2 block text-xs leading-5 text-[#968779]">
                        Aparecerá na seção de produtos em destaque
                        da página principal.
                      </span>
                    </span>
                  </label>

                  {/* ATIVO */}
                  <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-[#e9dfd1] bg-white p-5 transition hover:border-[#b89a70]">
                    <input
                      type="checkbox"
                      checked={ativo}
                      onChange={(event) =>
                        setAtivo(event.target.checked)
                      }
                      className="mt-1 h-4 w-4 cursor-pointer accent-[#806348]"
                    />

                    <span>
                      <span className="block text-sm font-semibold text-[#604a39]">
                        Produto ativo
                      </span>

                      <span className="mt-2 block text-xs leading-5 text-[#968779]">
                        O produto ficará disponível na vitrine.
                      </span>
                    </span>
                  </label>
                </div>
              </div>

              {/* MENSAGEM */}
              {mensagem && (
                <div
                  className={`mt-8 rounded-xl border px-5 py-4 text-sm leading-6 ${
                    sucesso
                      ? "border-[#c9ddc8] bg-[#f1f7ef] text-[#476b45]"
                      : "border-[#e8d6c5] bg-[#faf3ed] text-[#805c43]"
                  }`}
                  role="status"
                  aria-live="polite"
                >
                  {mensagem}
                </div>
              )}

              {/* AÇÕES */}
              <div className="mt-9 flex flex-col gap-3 border-t border-[#eee5da] pt-7 sm:flex-row">
                <button
                  type="submit"
                  disabled={
                    carregando || carregandoCategorias
                  }
                  className="inline-flex flex-1 items-center justify-center rounded-full bg-[#594333] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#73563e] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {carregando
                    ? "Cadastrando..."
                    : "Cadastrar produto"}
                </button>

                <Link
                  href="/admin"
                  className="inline-flex items-center justify-center rounded-full border border-[#d8c8b4] bg-white px-7 py-3.5 text-sm font-semibold text-[#604a39] transition hover:border-[#a68b68] hover:bg-[#f8f3eb]"
                >
                  Cancelar
                </Link>
              </div>
            </div>
          </form>

          <p className="mt-6 text-center text-xs leading-6 text-[#a39486]">
            Os produtos cadastrados poderão ser gerenciados
            posteriormente pelo painel administrativo.
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#e9dfd1] bg-[#fffdf9] px-5 py-7 sm:px-8">
        <div className="mx-auto max-w-7xl text-center">
          <p className="text-sm text-[#88796d]">
            AW Showcase — Painel Administrativo
          </p>

          <p className="mt-2 text-sm text-[#88796d]">
            Desenvolvido por{" "}
            <span className="font-semibold text-[#604a39]">
              AW TECHNOLOGY
            </span>
          </p>
        </div>
      </footer>
    </main>
  );
}
