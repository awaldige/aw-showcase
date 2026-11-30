const express = require("express");
const router = express.Router();

const { login } = require("../controllers/auth.controller");
const autenticarAdmin = require("../middlewares/autenticarAdmin");

router.post("/login", login);

router.get("/me", autenticarAdmin, (req, res) => {
  return res.json({
    usuario: req.admin,
  });
});

module.exports = router;
