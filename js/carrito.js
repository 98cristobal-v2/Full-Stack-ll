/* ==========================================================================
   carrito.js - Lógica del carrito de compras (persistencia en localStorage)
   ========================================================================== */

const CLAVE_CARRITO = "tienda_carrito";

/**
 * Obtiene el carrito almacenado en localStorage.
 * Estructura: [{ codigo, nombre, precio, imagen, cantidad }, ...]
 */
function obtenerCarrito() {
  const datos = localStorage.getItem(CLAVE_CARRITO);
  return datos ? JSON.parse(datos) : [];
}

/** Guarda el carrito en localStorage. */
function guardarCarrito(carrito) {
  localStorage.setItem(CLAVE_CARRITO, JSON.stringify(carrito));
  actualizarContadorCarrito();
}

/**
 * Regla de negocio: agrega un producto al carrito.
 * - Si el producto ya existe, incrementa la cantidad (sin superar el stock disponible).
 * - Si no existe, lo agrega con cantidad 1 (o la indicada).
 */
function agregarAlCarrito(producto, cantidad = 1) {
  const carrito = obtenerCarrito();
  const existente = carrito.find((item) => item.codigo === producto.codigo);

  if (existente) {
    const nuevaCantidad = existente.cantidad + cantidad;
    existente.cantidad = Math.min(nuevaCantidad, producto.stock);
  } else {
    carrito.push({
      codigo: producto.codigo,
      nombre: producto.nombre,
      precio: producto.precio,
      imagen: producto.imagen,
      stock: producto.stock,
      cantidad: Math.min(cantidad, producto.stock)
    });
  }

  guardarCarrito(carrito);
}

/** Actualiza la cantidad de un producto del carrito (mínimo 1, máximo stock). */
function actualizarCantidadCarrito(codigo, cantidad) {
  const carrito = obtenerCarrito();
  const item = carrito.find((p) => p.codigo === codigo);
  if (!item) return;

  const cantidadValida = Math.max(1, Math.min(cantidad, item.stock));
  item.cantidad = cantidadValida;
  guardarCarrito(carrito);
}

/** Elimina un producto del carrito según su código. */
function eliminarDelCarrito(codigo) {
  const carrito = obtenerCarrito().filter((p) => p.codigo !== codigo);
  guardarCarrito(carrito);
}

/** Vacía completamente el carrito. */
function vaciarCarrito() {
  guardarCarrito([]);
}

/** Retorna la cantidad total de artículos en el carrito. */
function totalArticulosCarrito() {
  return obtenerCarrito().reduce((total, item) => total + item.cantidad, 0);
}

/** Retorna el precio total del carrito. */
function totalPrecioCarrito() {
  return obtenerCarrito().reduce((total, item) => total + item.precio * item.cantidad, 0);
}

/** Formatea un número como precio en pesos chilenos. */
function formatearPrecio(valor) {
  return valor.toLocaleString("es-CL", { style: "currency", currency: "CLP" });
}

/** Actualiza el contador visual del carrito en la barra de navegación (si existe en la página). */
function actualizarContadorCarrito() {
  const contadores = document.querySelectorAll(".carrito-contador");
  contadores.forEach((el) => {
    el.textContent = totalArticulosCarrito();
  });
}

/** Renderiza el contenido del carrito en la página carrito.html (si existe el contenedor). */
function renderizarCarrito() {
  const contenedor = document.getElementById("cuerpo-tabla-carrito");
  const vacio = document.getElementById("carrito-vacio");
  const resumen = document.getElementById("resumen-carrito");
  if (!contenedor) return;

  const carrito = obtenerCarrito();

  if (carrito.length === 0) {
    contenedor.innerHTML = "";
    if (vacio) vacio.classList.remove("oculto");
    if (resumen) resumen.classList.add("oculto");
    return;
  }

  if (vacio) vacio.classList.add("oculto");
  if (resumen) resumen.classList.remove("oculto");

  contenedor.innerHTML = carrito
    .map(
      (item) => `
      <tr>
        <td><img src="${item.imagen}" alt="${item.nombre}"></td>
        <td>${item.nombre}</td>
        <td>${formatearPrecio(item.precio)}</td>
        <td>
          <input type="number" min="1" max="${item.stock}" value="${item.cantidad}"
                 class="entrada-cantidad" data-codigo="${item.codigo}" style="width:70px">
        </td>
        <td>${formatearPrecio(item.precio * item.cantidad)}</td>
        <td><button class="boton boton-peligro boton-eliminar" data-codigo="${item.codigo}">Eliminar</button></td>
      </tr>`
    )
    .join("");

  const totalTexto = document.getElementById("total-carrito");
  if (totalTexto) totalTexto.textContent = formatearPrecio(totalPrecioCarrito());

  contenedor.querySelectorAll(".entrada-cantidad").forEach((input) => {
    input.addEventListener("change", (e) => {
      actualizarCantidadCarrito(e.target.dataset.codigo, parseInt(e.target.value, 10) || 1);
      renderizarCarrito();
    });
  });

  contenedor.querySelectorAll(".boton-eliminar").forEach((boton) => {
    boton.addEventListener("click", (e) => {
      eliminarDelCarrito(e.target.dataset.codigo);
      renderizarCarrito();
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  actualizarContadorCarrito();
  renderizarCarrito();

  const botonVaciar = document.getElementById("btn-vaciar-carrito");
  if (botonVaciar) {
    botonVaciar.addEventListener("click", () => {
      vaciarCarrito();
      renderizarCarrito();
    });
  }

  const botonComprar = document.getElementById("btn-finalizar-compra");
  if (botonComprar) {
    botonComprar.addEventListener("click", () => {
      if (obtenerCarrito().length === 0) return;
      alert("¡Gracias por tu compra! Este es un prototipo, la compra no ha sido procesada realmente.");
      vaciarCarrito();
      renderizarCarrito();
    });
  }
});
