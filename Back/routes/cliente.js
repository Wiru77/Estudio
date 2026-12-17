const router = require("express").Router();
const clienteController = require("../controllers/ClienteController");

router.get("/clientes", clienteController.listar_clientes);
router.post("/clientes", clienteController.registro_cliente);

module.exports = router;
