export const API_URL = (
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:3001/api"
).replace(/\/+$/, "");

// =========================
// AUTENTICAÇÃO ADMINISTRATIVA
// =========================

function obterTokenAdmin() {
  if (typeof window === "undefined") {
    return null;
  }

  return sessionStorage.getItem("aw_admin_token");
}

function obterHeadersAdmin(token?: string) {
  const tokenAdmin = token || obterTokenAdmin();

  if (!tokenAdmin) {
    throw new Error("Sessão administrativa não encontrada. Faça login novamente.");
  }

  return {
    Authorization: `Bearer ${tokenAdmin}`,
  };
}

async function lerResposta(response: Response) {
  return response.json().catch(() => ({}));
}

export async function loginAdmin(
  email: string,
  senha: string
) {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, senha }),
  });

  const data = await lerResposta(response);

  if (!response.ok) {
    throw new Error(data?.erro || "Não foi possível realizar o login.");
  }

  return data;
}

export async function validarSessaoAdmin(token: string) {
  const response = await fetch(`${API_URL}/auth/me`, {
    headers: obterHeadersAdmin(token),
    cache: "no-store",
  });

  const data = await lerResposta(response);

  if (!response.ok) {
    throw new Error(data?.erro || "Sessão inválida ou expirada.");
  }

  return data;
}

// =========================
// CONSULTAS PÚBLICAS
// =========================

export async function getProdutos() {
  const response = await fetch(`${API_URL}/produtos`, {
    cache: "no-store",
  });

  if (!response.ok) {
    const texto = await response.text();

    console.error("ERRO AO BUSCAR PRODUTOS:", {
      status: response.status,
      resposta: texto,
      url: `${API_URL}/produtos`,
    });

    throw new Error(`Erro ao buscar produtos (${response.status})`);
  }

  return response.json();
}

export async function getProdutoById(
  id: string | number
) {
  const url = `${API_URL}/produtos/${id}`;

  const response = await fetch(url, {
    cache: "no-store",
  });

  if (!response.ok) {
    if (response.status === 404) {
      return null;
    }

    const texto = await response.text();

    console.error("ERRO AO BUSCAR PRODUTO:", {
      id,
      url,
      status: response.status,
      resposta: texto,
    });

    throw new Error(`Erro ao buscar produto (${response.status})`);
  }

  return response.json();
}

export async function getCategorias() {
  const response = await fetch(`${API_URL}/categorias`, {
    cache: "no-store",
  });

  if (!response.ok) {
    const texto = await response.text();

    console.error("ERRO AO BUSCAR CATEGORIAS:", {
      status: response.status,
      resposta: texto,
      url: `${API_URL}/categorias`,
    });

    throw new Error(`Erro ao buscar categorias (${response.status})`);
  }

  return response.json();
}

// =========================
// CONSULTAS ADMINISTRATIVAS
// =========================

export async function getProdutosAdmin() {
  const response = await fetch(`${API_URL}/produtos/admin`, {
    headers: obterHeadersAdmin(),
    cache: "no-store",
  });

  const data = await lerResposta(response);

  if (!response.ok) {
    throw new Error(data?.erro || "Erro ao buscar produtos administrativos.");
  }

  return data;
}

export async function getProdutoAdminById(
  id: string | number
) {
  const response = await fetch(`${API_URL}/produtos/admin/${id}`, {
    headers: obterHeadersAdmin(),
    cache: "no-store",
  });

  if (response.status === 404) {
    return null;
  }

  const data = await lerResposta(response);

  if (!response.ok) {
    throw new Error(data?.erro || "Erro ao buscar produto.");
  }

  return data;
}

// =========================
// CADASTRAR PRODUTO
// =========================

export async function criarProduto(formData: FormData) {
  const response = await fetch(`${API_URL}/produtos`, {
    method: "POST",
    headers: obterHeadersAdmin(),
    body: formData,
  });

  const data = await lerResposta(response);

  if (!response.ok) {
    throw new Error(data?.erro || "Erro ao cadastrar produto.");
  }

  return data;
}

// =========================
// EXCLUIR PRODUTO
// =========================

export async function excluirProduto(
  id: string | number
) {
  const response = await fetch(`${API_URL}/produtos/${id}`, {
    method: "DELETE",
    headers: obterHeadersAdmin(),
  });

  const data = await lerResposta(response);

  if (!response.ok) {
    throw new Error(data?.erro || "Erro ao excluir produto.");
  }

  return data;
}

// =========================
// ATUALIZAR PRODUTO
// =========================

export async function atualizarProduto(
  id: string | number,
  dados: {
    nome: string;
    descricao: string;
    preco: number;
    categoriaId: number;
    imagem?: File | null;
    destaque?: boolean;
    ativo?: boolean;
  }
) {
  const formData = new FormData();

  formData.append("nome", dados.nome);
  formData.append("descricao", dados.descricao || "");
  formData.append("preco", String(dados.preco));
  formData.append("categoriaId", String(dados.categoriaId));
  formData.append("destaque", String(dados.destaque === true));

  formData.append(
    "ativo",
    String(dados.ativo === undefined ? true : dados.ativo)
  );

  if (dados.imagem) {
    formData.append("imagem", dados.imagem);
  }

  const response = await fetch(`${API_URL}/produtos/${id}`, {
    method: "PUT",
    headers: obterHeadersAdmin(),
    body: formData,
  });

  const data = await lerResposta(response);

  if (!response.ok) {
    throw new Error(data?.erro || "Erro ao atualizar produto.");
  }

  return data;
}

// =========================
// URL DAS IMAGENS
// =========================

export function getImagemUrl(imagem?: string | null) {
  if (!imagem) {
    return "";
  }

  if (/^https?:\/\//i.test(imagem)) {
    return imagem;
  }

  const origemAPI = API_URL.replace(/\/api\/?$/, "");

  return `${origemAPI}${imagem.startsWith("/") ? "" : "/"}${imagem}`;
}
