// js/carrito.js

const carrito = {};

function agregarAlCarrito(nombre, precio) {
  if (carrito[nombre]) {
    carrito[nombre].cantidad += 1;
  } else {
    carrito[nombre] = {
      precio: precio,
      cantidad: 1
    };
  }
  actualizarCarrito();
}

function actualizarCarrito() {
  const itemsCarrito = document.getElementById("items-carrito");
  const subtotalSpan = document.getElementById("subtotal");
  const ivaSpan      = document.getElementById("iva");
  const totalSpan    = document.getElementById("total");

  itemsCarrito.innerHTML = "";
  let subtotal = 0;

  for (let nombre in carrito) {
    const item = carrito[nombre];
    subtotal += item.precio * item.cantidad;

    const div = document.createElement("div");
    div.className = "carrito-item";
    div.innerHTML = `
      <span>${nombre} <br> $${item.precio.toFixed(2)}</span>
      <div class="carrito-controles">
        <button onclick="cambiarCantidad('${nombre}', -1)">−</button>
        <span>${item.cantidad}</span>
        <button onclick="cambiarCantidad('${nombre}', 1)">+</button>
        <button onclick="eliminarItem('${nombre}')">🗑️</button>
      </div>
    `;
    itemsCarrito.appendChild(div);
  }

  const iva   = subtotal * 0.16;
  const total = subtotal + iva;

  subtotalSpan.textContent = subtotal.toFixed(2);
  ivaSpan.textContent       = iva.toFixed(2);
  totalSpan.textContent     = total.toFixed(2);
}

function cambiarCantidad(nombre, cambio) {
  if (carrito[nombre]) {
    carrito[nombre].cantidad += cambio;
    if (carrito[nombre].cantidad <= 0) {
      delete carrito[nombre];
    }
  }
  actualizarCarrito();
}

function eliminarItem(nombre) {
  delete carrito[nombre];
  actualizarCarrito();
}



document.addEventListener("DOMContentLoaded", () => {
  // Vincula los botones “Agregar al Carrito”
  const botones = document.querySelectorAll(".btn-agregar");
  botones.forEach(btn => {
    btn.addEventListener("click", () => {
      const texto = btn.parentElement.querySelector("p").textContent;
      const [nombre, precioStr] = texto.split("$");
      agregarAlCarrito(nombre.trim(), parseFloat(precioStr));
    });
  });
});
