import mysql from "mysql2";

export const db = mysql.createConnection({
  host: "localhost",
  user: "root",      // alterar p outro usuario
  password: "",      // com senha = colocar aqui
  database: "bd_dsapi"
});

db.connect(err => {
  if (err) {
    console.error("Erro ao conectar ao MySQL:", err);
  } else {
    console.log("Conectado ao banco bd_dsapi com sucesso!");
  }
});
