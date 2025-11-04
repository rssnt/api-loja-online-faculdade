// src/routes/clientesRoutes.js
import express from "express";
import { db } from "../config/db.js";

const router = express.Router();

//  Rota para listar todos os clientes
router.get("/", (req, res) => {
  const sql = `
    SELECT clientes.id, clientes.nome, clientes.altura, clientes.nascim, cidades.nome AS cidade
    FROM clientes
    JOIN cidades ON clientes.cidade_id = cidades.id
  `;
  db.query(sql, (err, results) => {
    if (err) {
      console.error("Erro ao listar clientes:", err);
      res.status(500).json({ erro: "Erro ao listar clientes" });
    } else {
      res.json(results);
    }
  });
});
// Rota para criar um novo cliente
router.post("/", (req, res) => {
  const { nome, altura, nascim, cidade_id } = req.body;

  const sql = "INSERT INTO clientes (nome, altura, nascim, cidade_id) VALUES (?, ?, ?, ?)";
  db.query(sql, [nome, altura, nascim, cidade_id], (err, result) => {
    if (err) {
      console.error("Erro ao inserir cliente:", err);
      res.status(500).json(err);
    } else {
      res.status(201).json({ message: "Cliente criado com sucesso!", id: result.insertId });
    }
  });
});

//  Rota para buscar um cliente pelo ID
router.get("/:id", (req, res) => {
  const { id } = req.params;
  const sql = `
    SELECT clientes.id, clientes.nome, clientes.altura, clientes.nascim, cidades.nome AS cidade
    FROM clientes
    JOIN cidades ON clientes.cidade_id = cidades.id
    WHERE clientes.id = ?
  `;
  db.query(sql, [id], (err, results) => {
    if (err) {
      console.error("Erro ao buscar cliente:", err);
      res.status(500).json({ erro: "Erro ao buscar cliente" });
    } else if (results.length === 0) {
      res.status(404).json({ message: "Cliente não encontrado" });
    } else {
      res.json(results[0]);
    }
  });
});

export default router;
