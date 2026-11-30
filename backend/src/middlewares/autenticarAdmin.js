const jwt = require("jsonwebtoken");
const prisma = require("../config/prisma");

async function autenticarAdmin(req, res, next) {
  const authorization = req.headers.authorization;

  if (!authorization || !authorization.startsWith("Bearer ")) {
    return res.status(401).json({
      erro: "Acesso não autorizado.",
    });
  }

  let decoded;

  try {
    const token = authorization.slice(7);

    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    return res.status(401).json({
      erro: "Sessão inválida ou expirada.",
    });
  }

  try {
    const usuario = await prisma.usuario.findUnique({
      where: {
        id: decoded.id,
      },
      select: {
        id: true,
        nome: true,
        email: true,
        ativo: true,
      },
    });

    if (!usuario || !usuario.ativo) {
      return res.status(401).json({
        erro: "Administrador não encontrado ou inativo.",
      });
    }

    req.admin = {
      id: usuario.id,
      nome: usuario.nome,
      email: usuario.email,
    };

    return next();
  } catch (error) {
    return next(error);
  }
}

module.exports = autenticarAdmin;
