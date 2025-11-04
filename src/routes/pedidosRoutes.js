import express from "express";
import { db } from "../config/db.js";

const router = express.Router();

// LISTAR TODOS OS PEDIDOS COM DETALHES
router.get("/", (req, res) => {
  const sql = `
    SELECT 
      p.id AS pedido_id,
      p.horario,
      p.endereco,
      c.nome AS cliente,
      pr.nome AS produto,
      pp.quantidade,
      pp.preco
    FROM pedidos p
    JOIN clientes c ON p.cliente_id = c.id
    JOIN pedidos_produtos pp ON p.id = pp.pedido_id
    JOIN produtos pr ON pp.produto_id = pr.id
    ORDER BY p.id DESC;
  `;

  db.query(sql, (err, data) => {
    if (err) {
      console.error("Erro ao buscar pedidos:", err);
      return res.status(500).json({ erro: "Erro ao buscar pedidos" });
    }
    res.status(200).json(data);
  });
});

// LISTAR PEDIDOS DE UM CLIENTE ESPECÍFICO
router.get("/cliente/:clienteId", (req, res) => {
  const clienteId = req.params.clienteId;
  const sql = `
    SELECT 
      p.id AS pedido_id,
      p.horario,
      p.endereco,
      pr.nome AS produto,
      pp.quantidade,
      pp.preco
    FROM pedidos p
    JOIN pedidos_produtos pp ON p.id = pp.pedido_id
    JOIN produtos pr ON pp.produto_id = pr.id
    WHERE p.cliente_id = ?
    ORDER BY p.horario DESC;
  `;

  db.query(sql, [clienteId], (err, results) => {
    if (err) {
      console.error("Erro ao consultar pedidos:", err);
      return res.status(500).json({ erro: "Erro no servidor" });
    }
    res.json(results);
  });
});

// CRIAR NOVO PEDIDO COM MÚLTIPLOS PRODUTOS
router.post("/", (req, res) => {
  const { cliente_id, endereco, produtos } = req.body;

  // Validação dos dados
  if (!cliente_id || !endereco || !produtos || !Array.isArray(produtos) || produtos.length === 0) {
    return res.status(400).json({ erro: "Dados incompletos. Envie cliente_id, endereco e produtos[]" });
  }

  // Criar o pedido principal
  const sqlPedido = "INSERT INTO pedidos (horario, endereco, cliente_id) VALUES (NOW(), ?, ?)";
  
  db.query(sqlPedido, [endereco, cliente_id], (err, result) => {
    if (err) {
      console.error("Erro ao criar pedido:", err);
      return res.status(500).json({ erro: "Erro ao criar pedido" });
    }

    const pedidoId = result.insertId;

    // Inserir os produtos do pedido na tabela pedidos_produtos
    const sqlItens = "INSERT INTO pedidos_produtos (pedido_id, produto_id, preco, quantidade) VALUES ?";
    const valores = produtos.map(p => [pedidoId, p.produto_id, p.preco, p.quantidade]);

    db.query(sqlItens, [valores], (err2) => {
      if (err2) {
        console.error("Erro ao inserir itens do pedido:", err2);
        return res.status(500).json({ erro: "Erro ao salvar produtos do pedido" });
      }

      res.status(201).json({ 
        mensagem: "Pedido criado com sucesso!", 
        pedido_id: pedidoId 
      });
    });
  });
});

// BUSCAR UM PEDIDO ESPECÍFICO POR ID
router.get("/:id", (req, res) => {
  const { id } = req.params;
  
  const sql = `
    SELECT 
      p.id AS pedido_id,
      p.horario,
      p.endereco,
      c.nome AS cliente,
      pr.nome AS produto,
      pp.quantidade,
      pp.preco
    FROM pedidos p
    JOIN clientes c ON p.cliente_id = c.id
    JOIN pedidos_produtos pp ON p.id = pp.pedido_id
    JOIN produtos pr ON pp.produto_id = pr.id
    WHERE p.id = ?;
  `;

  db.query(sql, [id], (err, results) => {
    if (err) {
      console.error("Erro ao buscar pedido:", err);
      return res.status(500).json({ erro: "Erro ao buscar pedido" });
    }
    
    if (results.length === 0) {
      return res.status(404).json({ mensagem: "Pedido não encontrado" });
    }
    
    res.json(results);
  });
});

// DELETAR UM PEDIDO (admin)
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  
  // Primeiro deleta os itens do pedido
  const sqlItens = "DELETE FROM pedidos_produtos WHERE pedido_id = ?";
  
  db.query(sqlItens, [id], (err) => {
    if (err) {
      console.error("Erro ao deletar itens:", err);
      return res.status(500).json({ erro: "Erro ao deletar itens do pedido" });
    }
    
    // Depois deleta o pedido
    const sqlPedido = "DELETE FROM pedidos WHERE id = ?";
    db.query(sqlPedido, [id], (err2) => {
      if (err2) {
        console.error("Erro ao deletar pedido:", err2);
        return res.status(500).json({ erro: "Erro ao deletar pedido" });
      }
      
      res.json({ mensagem: "Pedido deletado com sucesso!" });
    });
  });
});

export default router;