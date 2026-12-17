const express = require("express");
const cors = require("cors");
const db = require("./config/db");

const app = express();
const port = process.env.PORT || 4201;

app.use(cors({ origin: "http://localhost:4200" }));
app.use(express.json());
app.use("/api", require("./routes/cliente"));

db.query("SELECT 1")
  .then(() =>
    app.listen(port, () => console.log("Servidor en el puerto " + port)),
  )
  .catch((err) => console.error("Error al conectarse a MySQL:", err));
