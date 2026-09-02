/* ==========================================================================
   productos.js - Listado y detalle de productos mediante JavaScript
   ========================================================================== */

/** Crea el HTML de una tarjeta de producto. */
function crearTarjetaProducto(producto) {
  const alertaStock =
    producto.stockCritico != null && producto.stock <= producto.stockCritico
      ? `<p class="stock-critico">⚠ Stock crítico: quedan ${producto.stock} unidades</p>`
      : "";

  return `
    <article class="tarjeta-producto">
      <a href="detalle-producto.html?codigo=${producto.codigo}">
        <img src="${producto.imagen}" alt="${producto.nombre}">
      </a>
      <div class="contenido">
        <h3><a href="detalle-producto.html?codigo=${producto.codigo}">${producto.nombre}</a></h3>
        <p class="precio">${formatearPrecio(producto.precio)}</p>
        ${alertaStock}
        <button class="boton boton-primario btn-agregar-carrito" data-codigo="${producto.codigo}">
          Añadir al carrito
        </button>
      </div>
    </article>`;
}

/** Renderiza la grilla de productos en la página productos.html o index.html. */
function renderizarListaProductos(contenedorId, listaProductos) {
  const contenedor = document.getElementById(contenedorId);
  if (!contenedor) return;

  contenedor.innerHTML = listaProductos.map(crearTarjetaProducto).join("");

  contenedor.querySelectorAll(".btn-agregar-carrito").forEach((boton) => {
    boton.addEventListener("click", () => {
      const producto = PRODUCTOS.find((p) => p.codigo === boton.dataset.codigo);
      if (producto) {
        agregarAlCarrito(producto, 1);
        boton.textContent = "¡Añadido! ✓";
        setTimeout(() => (boton.textContent = "Añadir al carrito"), 1200);
      }
    });
  });
}

/** Filtra productos por categoría (usado en productos.html). */
function inicializarFiltroCategorias() {
  const selector = document.getElementById("filtro-categoria");
  if (!selector) return;

  CATEGORIAS.forEach((categoria) => {
    const opcion = document.createElement("option");
    opcion.value = categoria;
    opcion.textContent = categoria;
    selector.appendChild(opcion);
  });

  selector.addEventListener("change", () => {
    const valor = selector.value;
    const filtrados = valor === "todas" ? PRODUCTOS : PRODUCTOS.filter((p) => p.categoria === valor);
    renderizarListaProductos("grilla-productos", filtrados);
  });
}

/** Renderiza el detalle de un producto en detalle-producto.html según el parámetro "codigo" de la URL. */
function renderizarDetalleProducto() {
  const contenedor = document.getElementById("detalle-producto");
  if (!contenedor) return;

  const parametros = new URLSearchParams(window.location.search);
  const codigo = parametros.get("codigo");
  const producto = PRODUCTOS.find((p) => p.codigo === codigo) || PRODUCTOS[0];

  const alertaStock =
    producto.stockCritico != null && producto.stock <= producto.stockCritico
      ? `<p class="stock-critico">⚠ Stock crítico: quedan ${producto.stock} unidades</p>`
      : "";

  contenedor.innerHTML = `
    <div class="imagen">
      <img src="${producto.imagen}" alt="${producto.nombre}">
    </div>
    <div class="info">
      <h1>${producto.nombre}</h1>
      <p class="precio">${formatearPrecio(producto.precio)}</p>
      <p>${producto.descripcion}</p>
      <p><strong>Categoría:</strong> ${producto.categoria}</p>
      <p><strong>Disponibles:</strong> ${producto.stock} unidades</p>
      ${alertaStock}
      <div class="campo-formulario" style="max-width:150px">
        <label for="cantidad-producto">Cantidad</label>
        <input type="number" id="cantidad-producto" min="1" max="${producto.stock}" value="1">
      </div>
      <button class="boton boton-primario" id="btn-agregar-detalle">Añadir al carrito</button>
    </div>`;

  document.getElementById("btn-agregar-detalle").addEventListener("click", () => {
    const cantidad = parseInt(document.getElementById("cantidad-producto").value, 10) || 1;
    agregarAlCarrito(producto, cantidad);
    alert(`"${producto.nombre}" fue añadido al carrito.`);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderizarListaProductos("grilla-productos", PRODUCTOS);
  renderizarListaProductos("grilla-productos-home", PRODUCTOS.slice(0, 3));
  inicializarFiltroCategorias();
  renderizarDetalleProducto();
});
