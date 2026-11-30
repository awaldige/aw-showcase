const prisma = require("../config/prisma");
const bcrypt = require("bcryptjs");

async function main() {
  const nome = process.env.ADMIN_NAME;
  const email = process.env.ADMIN_EMAIL;
  const senha = process.env.ADMIN_PASSWORD;

  if (!nome || !email || !senha || senha.length < 12) {
    throw new Error("Informe nome, e-mail e senha com pelo menos 12 caracteres.");
  }

  const existente = await prisma.usuario.findUnique({
    where: { email: email.toLowerCase() },
  });

  if (existente) {
    console.log("Já existe um administrador com esse e-mail. Nenhuma alteração realizada.");
    return;
  }

  const senhaHash = await bcrypt.hash(senha, 12);

  await prisma.usuario.create({
    data: {
      nome,
      email: email.toLowerCase(),
      senha: senhaHash,
      ativo: true,
    },
  });

  console.log("Administrador criado com sucesso.");
}

main()
  .catch((error) => {
    console.error("Não foi possível criar o administrador:", error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
