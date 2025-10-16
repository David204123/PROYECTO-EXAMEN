
function obtenerCompras() {
  return JSON.parse(localStorage.getItem("compras") || "[]");
}


function guardarCompras(compras) {
  localStorage.setItem("compras", JSON.stringify(compras));
}


function registrarCompra(nuevaCompra) {
  const compras = obtenerCompras();
  nuevaCompra.id = compras.length + 1;
  compras.push(nuevaCompra);
  guardarCompras(compras);
}


function actualizarCompra(id, compraActualizada) {
  const compras = obtenerCompras();
  const index = compras.findIndex(c => c.id === id);
  if (index !== -1) {
    compras[index] = { ...compras[index], ...compraActualizada };
    guardarCompras(compras);
  }
}


function eliminarCompra(id) {
  const compras = obtenerCompras().filter(c => c.id !== id);
  guardarCompras(compras);
}



function finalizarCompra() {
  const carrito = JSON.parse(localStorage.getItem("carrito") || "{}");
  let subtotal = 0;
  const productos = [];

  for (let nombre in carrito) {
    const item = carrito[nombre];
    subtotal += item.precio * item.cantidad;
    productos.push({ nombre, precio: item.precio, cantidad: item.cantidad });
  }

  const iva = subtotal * 0.16;
  const total = subtotal + iva;

  const nuevaCompra = {
    fecha: new Date().toISOString(),
    productos,
    subtotal,
    iva,
    total
  };

  registrarCompra(nuevaCompra);
  localStorage.removeItem("carrito");
  window.location.href = "ticket.html";
}