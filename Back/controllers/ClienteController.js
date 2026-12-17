const db = require("../config/db");

const listar_clientes = async (req, res) => {
  try {
    const [filas] = await db.query("SELECT * FROM usuarios");
    res.json({ data: filas });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al listar" });
  }
};

const registro_cliente = async (req, res) => {
  const { nombre } = req.body || {};
  if (!nombre) {
    return res.status(400).json({ message: "Faltan datos" });
  }
  try {
    const [r] = await db.execute(
      "INSERT INTO clientes (nombre) VALUES (?, ?)",
      [nombre],
    );
    res.status(201).json({ data: { id: r.Id, nombre } });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al registrar" });
  }
};

module.exports = { listar_clientes, registro_cliente };
