const precios = {
  cafe: 1.5,
  tostada: 2.2,
  zumo: 2.5,
};

function calcularTotal(producto, cantidad) {
  if (!Object.hasOwn(precios, producto) || cantidad < 1) {
    throw new Error("Pedido no válido");
  }

  return precios[producto] * cantidad;
}

module.exports = { precios, calcularTotal };
