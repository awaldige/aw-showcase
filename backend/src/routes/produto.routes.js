const express = require("express");
const router = express.Router();

const {
  listarProdutos,
  buscarProdutoPorId,
  criarProduto,
  atualizarProduto,
  excluirProduto,
} = require("../controllers/produto.controller");

const upload = require("../config/upload");
const autenticarAdmin = require("../middlewares/autenticarAdmin");

// Consultas administrativas protegidas
router.get("/admin", autenticarAdmin, listarProdutos);
router.get("/admin/:id", autenticarAdmin, buscarProdutoPorId);

// Consultas públicas
router.get("/", listarProdutos);
router.get("/:id", buscarProdutoPorId);

// Operações exclusivas do administrador
router.post("/", autenticarAdmin, upload.single("imagem"), criarProduto);
router.put("/:id", autenticarAdmin, upload.single("imagem"), atualizarProduto);
router.delete("/:id", autenticarAdmin, excluirProduto);

module.exports = router;
