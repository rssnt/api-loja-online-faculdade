#  API REST - Loja Online

API RESTful desenvolvida com Node.js e Express para gerenciamento de uma loja online, permitindo cadastro de clientes, consulta de produtos e realização de pedidos.

##  Funcionalidades

###  Clientes
- Listar todos os clientes
- Buscar cliente por ID
- Cadastrar novo cliente

###  Produtos
- Listar todos os produtos
- Criar novo produto (admin)
- Atualizar produto (admin)
- Deletar produto (admin)

###  Pedidos
- Listar todos os pedidos
- Listar pedidos de um cliente específico
- Criar novo pedido
- Buscar pedido por ID
- Deletar pedido (admin)

##  Tecnologias Utilizadas

- **Node.js** - Ambiente de execução JavaScript
- **Express** - Framework web
- **MySQL2** - Driver para MySQL
- **CORS** - Middleware para requisições cross-origin

##  Estrutura do Projeto

```
api-loja/
├── src/
│   ├── config/
│   │   └── db.js           # Configuração do banco de dados
│   ├── routes/
│   │   ├── clientesRoutes.js
│   │   ├── pedidosRoutes.js
│   │   └── produtosRoutes.js
│   └── app.js              # Arquivo principal
├── package.json
├── .gitignore
└── README.md
```

##  Instalação

### 1. Clone o repositório
```bash
git clone <seu-repositorio>
cd api-loja
```

### 2. Instale as dependências
```bash
npm install
```

### 3. Configure o banco de dados

Execute o script SQL fornecido no arquivo `database.sql` no seu MySQL:

```bash
mysql -u root -p < database.sql
```

Ou copie e execute o conteúdo no MySQL Workbench/phpMyAdmin.

### 4. Configure a conexão com o banco

Edite o arquivo `src/config/db.js` e ajuste as credenciais:

```javascript
export const db = mysql.createConnection({
  host: "localhost",
  user: "root",        // seu usuário
  password: "",        // sua senha
  database: "bd_dsapi"
});
```

### 5. Inicie o servidor
```bash
npm start
```

O servidor estará rodando em: `http://localhost:3000`

##  Endpoints da API

###  Clientes

#### Listar todos os clientes
```
GET /clientes
```

**Resposta:**
```json
[
  {
    "id": 1,
    "nome": "João Silva",
    "altura": 1.75,
    "nascim": "1990-05-15",
    "cidade": "São Paulo"
  }
]
```

#### Buscar cliente por ID
```
GET /clientes/:id
```

#### Criar novo cliente
```
POST /clientes
Content-Type: application/json

{
  "nome": "Maria Santos",
  "altura": 1.68,
  "nascim": "1985-08-22",
  "cidade_id": 2
}
```

---

###  Produtos

#### Listar todos os produtos
```
GET /produtos
```

**Resposta:**
```json
[
  {
    "id": 1,
    "nome": "Notebook Dell",
    "preco": 3500.00,
    "quantidade": 10,
    "categoria_id": 1
  }
]
```

#### Criar produto (admin)
```
POST /produtos
Content-Type: application/json

{
  "nome": "Mouse Gamer",
  "preco": 150.00,
  "quantidade": 50,
  "categoria_id": 1
}
```

#### Atualizar produto (admin)
```
PUT /produtos/:id
Content-Type: application/json

{
  "nome": "Mouse Gamer RGB",
  "preco": 180.00,
  "quantidade": 45
}
```

#### Deletar produto (admin)
```
DELETE /produtos/:id
```

---

###  Pedidos

#### Listar todos os pedidos
```
GET /pedidos
```

**Resposta:**
```json
[
  {
    "pedido_id": 1,
    "horario": "2024-11-04 10:30:00",
    "endereco": "Rua A, 123",
    "cliente": "João Silva",
    "produto": "Notebook Dell",
    "quantidade": 1,
    "preco": 3500.00
  }
]
```

#### Listar pedidos de um cliente
```
GET /pedidos/cliente/:clienteId
```

#### Criar novo pedido
```
POST /pedidos
Content-Type: application/json

{
  "cliente_id": 1,
  "endereco": "Rua B, 456",
  "produtos": [
    {
      "produto_id": 1,
      "preco": 3500.00,
      "quantidade": 1
    },
    {
      "produto_id": 2,
      "preco": 85.00,
      "quantidade": 2
    }
  ]
}
```

**Resposta:**
```json
{
  "mensagem": "Pedido criado com sucesso!",
  "pedido_id": 3
}
```

#### Buscar pedido por ID
```
GET /pedidos/:id
```

#### Deletar pedido (admin)
```
DELETE /pedidos/:id
```

##  Testando a API

### Usando o Postman/Insomnia

1. Importe a coleção de requisições
2. Configure a URL base: `http://localhost:3000`
3. Teste cada endpoint

### Exemplo de teste rápido

**1. Criar um cliente:**
```bash
curl -X POST http://localhost:3000/clientes \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "Pedro Silva",
    "altura": 1.80,
    "nascim": "1995-03-10",
    "cidade_id": 1
  }'
```

**2. Listar produtos:**
```bash
curl http://localhost:3000/produtos
```

**3. Criar um pedido:**
```bash
curl -X POST http://localhost:3000/pedidos \
  -H "Content-Type: application/json" \
  -d '{
    "cliente_id": 1,
    "endereco": "Av. Paulista, 1000",
    "produtos": [
      {"produto_id": 1, "preco": 3500.00, "quantidade": 1}
    ]
  }'
```

##  Modelo do Banco de Dados

**Tabelas:**
- `cidades`: Armazena as cidades
- `categorias`: Categorias dos produtos
- `clientes`: Dados dos clientes
- `produtos`: Catálogo de produtos
- `pedidos`: Pedidos realizados
- `pedidos_produtos`: Relação entre pedidos e produtos

##  Princípios REST Aplicados

- ✅ Uso correto dos métodos HTTP (GET, POST, PUT, DELETE)
- ✅ URLs descritivas e substantivos no plural
- ✅ Códigos de status HTTP apropriados (200, 201, 400, 404, 500)
- ✅ Formato JSON para requisições e respostas
- ✅ Stateless (sem estado entre requisições)

##  Melhorias Futuras

- [ ] Implementar autenticação JWT
- [ ] Adicionar validação de dados com express-validator
- [ ] Implementar paginação nas listagens
- [ ] Adicionar testes automatizados
- [ ] Documentação com Swagger
- [ ] Separar rotas de admin e cliente

##  Autor

Desenvolvido para trabalho acadêmico - Disciplina de Desenvolvimento de Sistemas API

##  Licença

Este projeto é de código aberto para fins educacionais.