const express = require("express");
const mysql = require("mysql2/promise");
const app = express();

const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: process.env.DB_PASSWORD,
  database: "estudio",
});

app.get("/api/usuarios", async (req, res) => {
  try {
    const [filas] = await db.query("SELECT * FROM usuarios");
    res.json(filas);
  } catch (error) {
    console.error(error);
    res.status(500).json({ mensaje: "Error en la base de datos" });
  }
});

app.listen(3000, () => console.log("API en http://localhost:3000"));
