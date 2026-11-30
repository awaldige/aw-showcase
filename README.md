# AW Showcase

**Vitrine digital demonstrativa para apresentação de produtos e gerenciamento de catálogo.**

O **AW Showcase** é um projeto desenvolvido por **AW TECHNOLOGY**, com o objetivo de demonstrar uma experiência moderna de catálogo online, combinando uma interface responsiva com um painel administrativo para gerenciamento de produtos e categorias.

A aplicação possui arquitetura separada entre frontend e backend, autenticação administrativa e integração com serviços de armazenamento de imagens.

> **Importante:** este projeto tem finalidade demonstrativa e de portfólio. Não realiza vendas, pedidos, pagamentos ou atendimento real pelo WhatsApp.

---

## Demonstração

**Aplicação:** https://aw-showcase.vercel.app/

A interface foi desenvolvida para diferentes tamanhos de tela:

- Desktop e notebooks.
- Tablets.
- Smartphones.

---

## Funcionalidades

### Vitrine de produtos

- Catálogo dinâmico de produtos.
- Navegação por categorias.
- Filtros de produtos.
- Identificação de produtos em destaque.
- Páginas individuais com detalhes dos produtos.
- Exibição de imagens e preços.
- Layout responsivo com identidade visual profissional.

### Painel administrativo

- Login administrativo.
- Validação de sessão por token JWT.
- Gerenciamento de produtos.
- Cadastro, edição e exclusão de produtos.
- Gerenciamento de categorias.
- Controle de produtos ativos e inativos.
- Marcação de produtos em destaque.
- Upload de imagens.

### Segurança e autenticação

- Senhas armazenadas com hash utilizando bcryptjs.
- Autenticação baseada em JWT.
- Rotas administrativas protegidas.
- Validação de sessão administrativa.

### Experiência demonstrativa

- Botões de contato com aviso de demonstração.
- Navegação pelo catálogo sem realização de pedidos reais.
- Conteúdo preparado para apresentação em portfólio.

---

## Tecnologias utilizadas

**Frontend**
- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- Lucide React

**Backend**
- Node.js
- Express 5
- Prisma ORM 6
- PostgreSQL
- JSON Web Token (JWT)
- bcryptjs
- Multer

**Serviços externos**
- Cloudinary para armazenamento de imagens.

**Infraestrutura**
- Vercel para hospedagem do frontend.
- Backend e banco de dados configuráveis em serviços compatíveis com Node.js e PostgreSQL.

---

## Estrutura do projeto

```text
aw-showcase/
├── backend/
│   ├── prisma/
│   │   ├── migrations/
│   │   └── schema.prisma
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── middlewares/
│       ├── routes/
│       ├── scripts/
│       ├── app.js
│       └── server.js
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── app/
│       ├── components/
│       ├── services/
│       ├── types/
│       └── utils/
│
└── README.md
```

---

## Como executar localmente

### Pré-requisitos

- Node.js.
- npm.
- PostgreSQL.
- Conta no Cloudinary para utilização do armazenamento de imagens.

### 1. Configurar o backend

Acesse a pasta:

```bash
cd backend
npm install
```

Crie o arquivo `.env` dentro da pasta `backend`:

```env
PORT=3001

DATABASE_URL="postgresql://usuario:senha@localhost:5432/aw_showcase?schema=public"

JWT_SECRET="sua_chave_secreta_segura"

ADMIN_NAME="Administrador"
ADMIN_EMAIL="admin@exemplo.com"
ADMIN_PASSWORD="senha_com_pelo_menos_12_caracteres"

CLOUDINARY_CLOUD_NAME="seu_cloud_name"
CLOUDINARY_API_KEY="sua_api_key"
CLOUDINARY_API_SECRET="sua_api_secret"
```

Configure o banco de dados e execute:

```bash
npx prisma generate
npx prisma migrate deploy
```

Para criar o primeiro administrador:

```bash
node src/scripts/criar-admin.js
```

O script utiliza as variáveis administrativas do `.env`. A senha precisa ter pelo menos 12 caracteres.

Inicie o backend:

```bash
npm run dev
```

A API estará disponível em:

`http://localhost:3001`

### 2. Configurar o frontend

Em outro terminal, acesse:

```bash
cd frontend
npm install
```

Crie o arquivo `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

Inicie a aplicação:

```bash
npm run dev
```

Acesse:

`http://localhost:3000`

---

## Principais rotas da API

| Método | Endpoint | Descrição |
|---|---|---|
| GET | `/api/status` | Verificação da API |
| POST | `/api/auth/login` | Login administrativo |
| GET | `/api/auth/me` | Validação da sessão |
| GET | `/api/produtos` | Listagem pública |
| GET | `/api/produtos/:id` | Detalhes do produto |
| GET | `/api/categorias` | Listagem de categorias |
| GET | `/api/produtos/admin` | Listagem administrativa |
| POST | `/api/produtos` | Cadastro de produto |
| PUT | `/api/produtos/:id` | Atualização de produto |
| DELETE | `/api/produtos/:id` | Exclusão de produto |

As rotas administrativas exigem autenticação.

---

## Banco de dados

O projeto utiliza PostgreSQL com Prisma ORM.

Principais modelos:

- `Usuario`
- `PasswordResetToken`
- `Categoria`
- `Produto`

As alterações estruturais do banco são organizadas por migrations do Prisma.

---

## Melhorias futuras

O projeto poderá receber novas atualizações, incluindo:

- Métricas e analytics de visualização de produtos.
- Aprimoramentos de SEO e metadados.
- Melhorias na organização e ordenação de categorias.
- Novos recursos para o painel administrativo.
- Evoluções na experiência de navegação.

---

## Autor

**André Waldige — AW TECHNOLOGY**

- GitHub: https://github.com/awaldige
- Instagram: https://www.instagram.com/awtechnologybr/
- Portfólio: https://andre-waldige.vercel.app/

**Projeto:** AW Showcase

**Licença:** MIT
