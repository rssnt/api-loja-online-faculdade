import express from "express";
import { db } from "../config/db.js";

const router = express.Router();

// Listar todos os produtos
router.get("/", (req, res) => {
  db.query("SELECT * FROM produtos", (err, results) => {
    if (err) return res.status(500).json({ erro: "Erro ao buscar produtos" });
    res.json(results);
  });
});

// Criar novo produto
router.post("/", (req, res) => {
  const { nome, preco, descricao, quantidade, categoria_id } = req.body;
  const sql = "INSERT INTO produtos (nome, preco, descricao, quantidade, categoria_id) VALUES (?, ?, ?, ?, ?)";
  db.query(sql, [nome, preco, descricao, quantidade, categoria_id], (err, result) => {
    if (err) return res.status(500).json({ erro: "Erro ao inserir produto" });
    res.status(201).json({ mensagem: "Produto criado!", id: result.insertId });
  });
});

// Atualizar produto
router.put("/:id", (req, res) => {
  const id = req.params.id;
  const { nome, preco, descricao, quantidade } = req.body;
  const sql = "UPDATE produtos SET nome=?, preco=?, descricao=?, quantidade=? WHERE id=?";
  db.query(sql, [nome, preco, descricao, quantidade, id], (err) => {
    if (err) return res.status(500).json({ erro: "Erro ao atualizar produto" });
    res.json({ mensagem: "Produto atualizado!" });
  });
});

// Excluir produto
router.delete("/:id", (req, res) => {
  const id = req.params.id;
  const sql = "DELETE FROM produtos WHERE id=?";
  db.query(sql, [id], (err) => {
    if (err) return res.status(500).json({ erro: "Erro ao excluir produto" });
    res.json({ mensagem: "Produto excluído!" });
  });
});

export default router;
