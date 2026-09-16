"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const USUARIO_PADRAO = "admin";
const SENHA_PADRAO = "1234";

const CHAVE_AUTH = "aw_admin_auth";

export default function AdminLoginPage() {
  const router = useRouter();

  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [carregando, setCarregando] = useState(false);

  function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setErro("");
    setCarregando(true);

    const usuarioDigitado = usuario.trim();
    const senhaDigitada = senha.trim();

    if (
      usuarioDigitado === USUARIO_PADRAO &&
      senhaDigitada === SENHA_PADRAO
    ) {
      sessionStorage.setItem(CHAVE_AUTH, "true");

      router.push("/admin");
      return;
    }

    setErro("Usuário ou senha incorretos.");
    setCarregando(false);
  }

  return (
    <main className="min-h-screen bg-[#faf8f5] text-[#1f1d1a] flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="bg-white border border-[#e8e1d8] rounded-2xl p-8 shadow-sm">
          <div className="text-center mb-8">
            <Link
              href="/"
              className="inline-block text-2xl font-semibold tracking-[0.25em]"
            >
              AW
            </Link>

            <h1 className="mt-6 text-2xl font-semibold">
              Área Administrativa
            </h1>

            <p className="mt-2 text-sm text-gray-500">
              Entre com suas credenciais para continuar.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label
                htmlFor="usuario"
                className="block text-sm font-medium mb-2"
              >
                Usuário
              </label>

              <input
                id="usuario"
                type="text"
                value={usuario}
                onChange={(e) => setUsuario(e.target.value)}
                placeholder="Digite seu usuário"
                autoComplete="username"
                required
                className="w-full rounded-lg border border-[#e8e1d8] px-4 py-3 outline-none focus:border-[#8c7355]"
              />
            </div>

            <div>
              <label
                htmlFor="senha"
                className="block text-sm font-medium mb-2"
              >
                Senha
              </label>

              <input
                id="senha"
                type="password"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                placeholder="Digite sua senha"
                autoComplete="current-password"
                required
                className="w-full rounded-lg border border-[#e8e1d8] px-4 py-3 outline-none focus:border-[#8c7355]"
              />
            </div>

            {erro && (
              <div className="rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-600">
                {erro}
              </div>
            )}

            <button
              type="submit"
              disabled={carregando}
              className="w-full rounded-lg bg-[#1f1d1a] text-white py-3 font-medium transition hover:bg-[#8c7355] disabled:opacity-50"
            >
              {carregando ? "Entrando..." : "Entrar"}
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-gray-500">
            <Link href="/" className="hover:text-[#8c7355]">
              Voltar para o site
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}