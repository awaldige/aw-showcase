
"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { loginAdmin } from "@/services/api";

export default function AdminLoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);
  const [mostrarSenha, setMostrarSenha] = useState(false);

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setErro("");
    setCarregando(true);

    try {
      const data = await loginAdmin(email.trim().toLowerCase(), senha);

      if (!data?.token) {
        throw new Error("O servidor não retornou um token de acesso.");
      }

      sessionStorage.setItem("aw_admin_token", data.token);
      sessionStorage.removeItem("aw_admin_auth");

      router.push("/admin");
    } catch (error) {
      setErro(
        error instanceof Error
          ? error.message
          : "Não foi possível realizar o login."
      );

      setCarregando(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#f8f5ef] text-[#49382d] flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-5xl overflow-hidden rounded-2xl border border-[#e8dfd2] bg-white shadow-[0_24px_70px_rgba(73,56,45,0.10)]">
        <div className="grid md:grid-cols-2">

          {/* Painel institucional */}
          <section className="relative flex min-h-[320px] flex-col justify-between overflow-hidden bg-[#49382d] p-8 text-[#f8f5ef] sm:p-12 md:min-h-[620px]">
            <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full border border-[#b99d78]/25" />
            <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full border border-[#b99d78]/20" />
            <div className="absolute -bottom-28 -left-24 h-72 w-72 rounded-full border border-[#b99d78]/20" />

            <div className="relative z-10">
              <Link href="/" className="inline-flex flex-col">
                <span className="text-4xl font-semibold tracking-[0.28em]">
                  AW
                </span>
                <span className="mt-2 text-[10px] tracking-[0.38em] text-[#c8b394]">
                  SHOWCASE
                </span>
              </Link>
            </div>

            <div className="relative z-10 my-12">
              <div className="mb-6 h-px w-14 bg-[#b99d78]" />

              <p className="mb-4 text-xs uppercase tracking-[0.28em] text-[#c8b394]">
                Painel de gestão
              </p>

              <h1 className="max-w-sm text-3xl font-light leading-tight sm:text-4xl">
                Um espaço dedicado à gestão da sua loja.
              </h1>

              <p className="mt-6 max-w-sm text-sm leading-7 text-[#ded2c2]">
                Gerencie produtos, organize categorias e mantenha sua vitrine
                digital sempre atualizada.
              </p>
            </div>

            <div className="relative z-10 border-t border-[#ffffff]/15 pt-5">
              <p className="text-[10px] tracking-[0.2em] text-[#c8b394]">
                AW TECHNOLOGY
              </p>
              <p className="mt-2 text-xs text-[#ded2c2]">
                Tecnologia e soluções digitais.
              </p>
            </div>
          </section>

          {/* Formulário de acesso */}
          <section className="flex flex-col justify-center px-7 py-12 sm:px-12 md:px-14">
            <div className="mb-10">
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.22em] text-[#a68b68]">
                Acesso restrito
              </p>

              <h2 className="text-3xl font-semibold tracking-tight text-[#49382d]">
                Bem-vindo de volta
              </h2>

              <p className="mt-3 text-sm leading-6 text-[#887d72]">
                Entre com suas credenciais para acessar o painel administrativo.
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium text-[#49382d]"
                >
                  E-mail
                </label>

                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Digite seu e-mail"
                  autoComplete="username"
                  required
                  className="w-full rounded-lg border border-[#e8dfd2] bg-[#fcfbf9] px-4 py-3.5 text-sm text-[#49382d] outline-none transition placeholder:text-[#b4aaa0] focus:border-[#a68b68] focus:ring-2 focus:ring-[#a68b68]/10"
                />
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label
                    htmlFor="senha"
                    className="block text-sm font-medium text-[#49382d]"
                  >
                    Senha
                  </label>
                </div>

                <div className="relative">
                  <input
                    id="senha"
                    type={mostrarSenha ? "text" : "password"}
                    value={senha}
                    onChange={(e) => setSenha(e.target.value)}
                    placeholder="Digite sua senha"
                    autoComplete="current-password"
                    required
                    className="w-full rounded-lg border border-[#e8dfd2] bg-[#fcfbf9] px-4 py-3.5 pr-20 text-sm text-[#49382d] outline-none transition placeholder:text-[#b4aaa0] focus:border-[#a68b68] focus:ring-2 focus:ring-[#a68b68]/10"
                  />

                  <button
                    type="button"
                    onClick={() => setMostrarSenha(!mostrarSenha)}
                    className="absolute inset-y-0 right-0 px-4 text-xs font-medium text-[#8b7762] transition hover:text-[#49382d]"
                  >
                    {mostrarSenha ? "Ocultar" : "Mostrar"}
                  </button>
                </div>
              </div>

              {erro && (
                <div
                  role="alert"
                  aria-live="polite"
                  className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-700"
                >
                  {erro}
                </div>
              )}

              <button
                type="submit"
                disabled={carregando}
                className="flex w-full items-center justify-center rounded-lg bg-[#49382d] px-5 py-4 text-sm font-medium tracking-wide text-white transition duration-300 hover:bg-[#6b5340] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {carregando ? "Verificando acesso..." : "Entrar no painel"}
              </button>
            </form>

            <div className="mt-9 border-t border-[#eee8df] pt-6 text-center">
              <Link
                href="/"
                className="text-sm text-[#887d72] transition hover:text-[#a68b68]"
              >
                ← Voltar para a vitrine
              </Link>
            </div>

            <p className="mt-10 text-center text-[10px] tracking-[0.16em] text-[#b2a79b]">
              AW SHOWCASE · PAINEL ADMINISTRATIVO
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
