
-- SCRIPT DO BANCO DE DADOS
-- Projeto: API Loja Online
-- Banco: bd_dsapi


-- Criar e selecionar o banco de dados
DROP DATABASE IF EXISTS bd_dsapi;
CREATE DATABASE bd_dsapi;
USE bd_dsapi;


-- criacao das tabelas


--  cidades
CREATE TABLE cidades (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nome VARCHAR(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--  categorias
CREATE TABLE categorias (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nome VARCHAR(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--  clientes
CREATE TABLE clientes (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nome VARCHAR(100) NOT NULL,
  altura DOUBLE,
  nascim DATE,
  cidade_id INT,
  FOREIGN KEY (cidade_id) REFERENCES cidades(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--  produtos
CREATE TABLE produtos (
  id INT PRIMARY KEY AUTO_INCREMENT,
  nome VARCHAR(100) NOT NULL,
  preco DOUBLE NOT NULL,
  quantidade DOUBLE DEFAULT 0,
  categoria_id INT,
  FOREIGN KEY (categoria_id) REFERENCES categorias(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--  pedidos
CREATE TABLE pedidos (
  id INT PRIMARY KEY AUTO_INCREMENT,
  horario DATETIME DEFAULT CURRENT_TIMESTAMP,
  endereco VARCHAR(200),
  cliente_id INT,
  FOREIGN KEY (cliente_id) REFERENCES clientes(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

--  pedidos_produtos (relação muitos-para-muitos)
CREATE TABLE pedidos_produtos (
  pedido_id INT,
  produto_id INT,
  preco DOUBLE NOT NULL,
  quantidade DOUBLE NOT NULL,
  PRIMARY KEY (pedido_id, produto_id),
  FOREIGN KEY (pedido_id) REFERENCES pedidos(id) ON DELETE CASCADE,
  FOREIGN KEY (produto_id) REFERENCES produtos(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;


-- insercao de dados de exemplo


-- Inserir cidades
INSERT INTO cidades (nome) VALUES 
('São Paulo'),
('Rio de Janeiro'),
('Curitiba'),
('Belo Horizonte'),
('Porto Alegre'),
('Salvador'),
('Brasília'),
('Fortaleza');

-- Inserir categorias
INSERT INTO categorias (nome) VALUES 
('Eletrônicos'),
('Roupas'),
('Alimentos'),
('Livros'),
('Esportes'),
('Casa e Decoração');

-- Inserir clientes
INSERT INTO clientes (nome, altura, nascim, cidade_id) VALUES 
('João Silva', 1.75, '1990-05-15', 1),
('Maria Santos', 1.68, '1985-08-22', 2),
('Pedro Oliveira', 1.82, '1995-03-10', 3),
('Ana Costa', 1.65, '1992-11-28', 4),
('Carlos Mendes', 1.78, '1988-07-05', 1);

-- Inserir produtos
INSERT INTO produtos (nome, preco, quantidade, categoria_id) VALUES 
('Notebook Dell Inspiron', 3500.00, 10, 1),
('Mouse Logitech MX Master', 350.00, 50, 1),
('Teclado Mecânico RGB', 450.00, 30, 1),
('Monitor LG 24 polegadas', 800.00, 15, 1),
('Camiseta Básica Branca', 49.90, 100, 2),
('Calça Jeans Masculina', 120.00, 60, 2),
('Tênis Nike Running', 280.00, 40, 2),
('Arroz Integral 5kg', 25.00, 200, 3),
('Feijão Preto 1kg', 8.50, 150, 3),
('Macarrão Italiano 500g', 12.00, 180, 3),
('Clean Code - Robert Martin', 89.90, 30, 4),
('JavaScript: The Good Parts', 75.00, 25, 4),
('Bola de Futebol Oficial', 150.00, 35, 5),
('Raquete de Tênis Wilson', 380.00, 20, 5),
('Almofada Decorativa', 45.00, 80, 6),
('Quadro Decorativo Abstrato', 120.00, 25, 6);

-- Inserir pedidos de exemplo
INSERT INTO pedidos (horario, endereco, cliente_id) VALUES 
(NOW(), 'Rua das Flores, 123 - São Paulo, SP', 1),
(NOW(), 'Av. Atlântica, 456 - Rio de Janeiro, RJ', 2),
(DATE_SUB(NOW(), INTERVAL 1 DAY), 'Rua XV de Novembro, 789 - Curitiba, PR', 3),
(DATE_SUB(NOW(), INTERVAL 2 DAY), 'Av. Afonso Pena, 321 - Belo Horizonte, MG', 4);

-- Inserir itens dos pedidos
INSERT INTO pedidos_produtos (pedido_id, produto_id, preco, quantidade) VALUES 
-- Pedido 1 (João)
(1, 1, 3500.00, 1),
(1, 2, 350.00, 1),
(1, 3, 450.00, 1),
-- Pedido 2 (Maria)
(2, 5, 49.90, 3),
(2, 7, 280.00, 1),
(2, 11, 89.90, 1),
-- Pedido 3 (Pedro)
(3, 4, 800.00, 1),
(3, 13, 150.00, 2),
-- Pedido 4 (Ana)
(4, 8, 25.00, 5),
(4, 9, 8.50, 10),
(4, 10, 12.00, 8);


-- consultas de verificação:


-- Verificar dados inseridos
-- SELECT * FROM cidades;
-- SELECT * FROM categorias;
-- SELECT * FROM clientes;
-- SELECT * FROM produtos;
-- SELECT * FROM pedidos;
-- SELECT * FROM pedidos_produtos;

-- Consulta completa de pedidos com detalhes
-- SELECT 
--   p.id AS pedido_id,
--   p.horario,
--   p.endereco,
--   c.nome AS cliente,
--   pr.nome AS produto,
--   pp.quantidade,
--   pp.preco,
--   (pp.quantidade * pp.preco) AS subtotal
-- FROM pedidos p
-- JOIN clientes c ON p.cliente_id = c.id
-- JOIN pedidos_produtos pp ON p.id = pp.pedido_id
-- JOIN produtos pr ON pp.produto_id = pr.id
-- ORDER BY p.id DESC;

