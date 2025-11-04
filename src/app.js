import express from "express";
import cors from "cors";
import { db } from "./config/db.js";
import produtosRoutes from "./routes/produtosRoutes.js";
import clientesRoutes from "./routes/clientesRoutes.js";
import pedidosRoutes from "./routes/pedidosRoutes.js";

const app = express();
app.use(cors());
app.use(express.json());


app.use("/produtos", produtosRoutes);
app.use("/clientes", clientesRoutes);
app.use("/pedidos", pedidosRoutes);

// Iniciar servidor
app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});
