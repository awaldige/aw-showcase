"use client";

import { useEffect, useState, ReactNode } from "react";
import { useRouter } from "next/navigation";
import { validarSessaoAdmin } from "@/services/api";

interface AdminAuthProps {
  children: ReactNode;
}

export default function AdminAuth({ children }: AdminAuthProps) {
  const router = useRouter();
  const [verificando, setVerificando] = useState(true);
  const [autenticado, setAutenticado] = useState(false);

  useEffect(() => {
    let ativo = true;

    async function verificarAcesso() {
      const token = sessionStorage.getItem("aw_admin_token");

      if (!token) {
        router.replace("/admin/login");
        return;
      }

      try {
        await validarSessaoAdmin(token);

        if (ativo) {
          setAutenticado(true);
        }
      } catch {
        sessionStorage.removeItem("aw_admin_token");
        sessionStorage.removeItem("aw_admin_auth");

        if (ativo) {
          router.replace("/admin/login");
        }
      } finally {
        if (ativo) {
          setVerificando(false);
        }
      }
    }

    verificarAcesso();

    return () => {
      ativo = false;
    };
  }, [router]);

  if (verificando || !autenticado) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="text-center">
          <p className="text-sm font-medium text-gray-500">
            Verificando acesso...
          </p>
        </div>
      </main>
    );
  }

  return <>{children}</>;
}
