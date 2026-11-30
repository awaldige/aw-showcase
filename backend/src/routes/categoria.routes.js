const express = require("express");
const router = express.Router();

const {
  listarCategorias,
  criarCategoria,
} = require("../controllers/categoria.controller");

const autenticarAdmin = require("../middlewares/autenticarAdmin");

// Consulta pública
router.get("/", listarCategorias);

// Cadastro exclusivo do administrador
router.post("/", autenticarAdmin, criarCategoria);

module.exports = router;
