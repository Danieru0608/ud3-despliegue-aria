const express = require("express");
const { precios, calcularTotal } = require("./precios");

const app = express();

app.use(express.json());

app.get("/api/productos", (req, res) => {
  res.json(precios);
});

app.post("/api/pedidos", (req, res) => {
  const { producto, cantidad } = req.body;

  try {
    const total = calcularTotal(producto, cantidad);
    res.status(201).json({ producto, cantidad, total });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.use((err, req, res, next) => {
  res.status(400).json({ error: "JSON no válido" });
});

module.exports = app;
