/* ==========================================================================
   admin.js - Mantenedor de Productos y Usuarios (localStorage)
   ========================================================================== */

const CLAVE_ADMIN_PRODUCTOS = "tienda_admin_productos";
const CLAVE_ADMIN_USUARIOS = "tienda_admin_usuarios";

/** Inicializa el listado de productos del admin a partir del arreglo base, si no existe aún. */
function obtenerProductosAdmin() {
  const datos = localStorage.getItem(CLAVE_ADMIN_PRODUCTOS);
  if (datos) return JSON.parse(datos);
  localStorage.setItem(CLAVE_ADMIN_PRODUCTOS, JSON.stringify(PRODUCTOS));
  return [...PRODUCTOS];
}

function guardarProductosAdmin(lista) {
  localStorage.setItem(CLAVE_ADMIN_PRODUCTOS, JSON.stringify(lista));
}

/** Usuarios de ejemplo (semilla) para el mantenedor de usuarios. */
const USUARIOS_SEMILLA = [
  {
    run: "19011022K",
    nombre: "Cristóbal",
    apellidos: "Oñate Gatica",
    correo: "cristobal@duoc.cl",
    fechaNacimiento: "2000-05-10",
    tipoUsuario: "Administrador",
    region: "Región Metropolitana",
    comuna: "Santiago",
    direccion: "Av. Siempre Viva 123"
  }
];

function obtenerUsuariosAdmin() {
  const datos = localStorage.getItem(CLAVE_ADMIN_USUARIOS);
  if (datos) return JSON.parse(datos);
  localStorage.setItem(CLAVE_ADMIN_USUARIOS, JSON.stringify(USUARIOS_SEMILLA));
  return [...USUARIOS_SEMILLA];
}

function guardarUsuariosAdmin(lista) {
  localStorage.setItem(CLAVE_ADMIN_USUARIOS, JSON.stringify(lista));
}

/* ---------------------- Listado de productos (admin/productos.html) ---------------------- */
function renderizarTablaProductosAdmin() {
  const cuerpo = document.getElementById("cuerpo-tabla-productos-admin");
  if (!cuerpo) return;

  const productos = obtenerProductosAdmin();

  cuerpo.innerHTML = productos
    .map(
      (p) => `
      <tr>
        <td>${p.codigo}</td>
        <td>${p.nombre}</td>
        <td>${p.categoria}</td>
        <td>${formatearPrecio(p.precio)}</td>
        <td class="${p.stockCritico != null && p.stock <= p.stockCritico ? "alerta-stock" : ""}">${p.stock}</td>
        <td><button class="boton boton-peligro btn-eliminar-producto" data-codigo="${p.codigo}">Eliminar</button></td>
      </tr>`
    )
    .join("");

  cuerpo.querySelectorAll(".btn-eliminar-producto").forEach((boton) => {
    boton.addEventListener("click", () => {
      if (!confirm("¿Eliminar este producto?")) return;
      const restantes = obtenerProductosAdmin().filter((p) => p.codigo !== boton.dataset.codigo);
      guardarProductosAdmin(restantes);
      renderizarTablaProductosAdmin();
    });
  });
}

/* ---------------------- Listado de usuarios (admin/usuarios.html) ---------------------- */
function renderizarTablaUsuariosAdmin() {
  const cuerpo = document.getElementById("cuerpo-tabla-usuarios-admin");
  if (!cuerpo) return;

  const usuarios = obtenerUsuariosAdmin();

  cuerpo.innerHTML = usuarios
    .map(
      (u) => `
      <tr>
        <td>${u.run}</td>
        <td>${u.nombre}</td>
        <td>${u.apellidos}</td>
        <td>${u.correo}</td>
        <td>${u.tipoUsuario}</td>
        <td><button class="boton boton-peligro btn-eliminar-usuario" data-run="${u.run}">Eliminar</button></td>
      </tr>`
    )
    .join("");

  cuerpo.querySelectorAll(".btn-eliminar-usuario").forEach((boton) => {
    boton.addEventListener("click", () => {
      if (!confirm("¿Eliminar este usuario?")) return;
      const restantes = obtenerUsuariosAdmin().filter((u) => u.run !== boton.dataset.run);
      guardarUsuariosAdmin(restantes);
      renderizarTablaUsuariosAdmin();
    });
  });
}

/* ---------------------- Formulario: Nuevo producto ---------------------- */
function inicializarFormularioNuevoProducto() {
  const formulario = document.getElementById("form-nuevo-producto");
  if (!formulario) return;

  const codigo = document.getElementById("producto-codigo");
  const nombre = document.getElementById("producto-nombre");
  const descripcion = document.getElementById("producto-descripcion");
  const precio = document.getElementById("producto-precio");
  const stock = document.getElementById("producto-stock");
  const stockCritico = document.getElementById("producto-stock-critico");
  const categoria = document.getElementById("producto-categoria");

  CATEGORIAS.forEach((cat) => {
    const opcion = document.createElement("option");
    opcion.value = cat;
    opcion.textContent = cat;
    categoria.appendChild(opcion);
  });

  function validarCodigo() {
    if (!codigo.value.trim()) {
      mostrarError(codigo, "El código de producto es requerido.");
      return false;
    }
    if (codigo.value.trim().length < 3) {
      mostrarError(codigo, "El código debe tener al menos 3 caracteres.");
      return false;
    }
    limpiarError(codigo);
    return true;
  }

  function validarNombre() {
    if (!nombre.value.trim()) {
      mostrarError(nombre, "El nombre es requerido.");
      return false;
    }
    if (nombre.value.length > 100) {
      mostrarError(nombre, "El nombre no puede superar los 100 caracteres.");
      return false;
    }
    limpiarError(nombre);
    return true;
  }

  function validarDescripcion() {
    if (descripcion.value.length > 500) {
      mostrarError(descripcion, "La descripción no puede superar los 500 caracteres.");
      return false;
    }
    limpiarError(descripcion);
    return true;
  }

  function validarPrecio() {
    const valor = parseFloat(precio.value);
    if (precio.value === "" || isNaN(valor)) {
      mostrarError(precio, "El precio es requerido.");
      return false;
    }
    if (valor < 0) {
      mostrarError(precio, "El precio no puede ser negativo (mínimo 0 para productos FREE).");
      return false;
    }
    limpiarError(precio);
    return true;
  }

  function validarStock() {
    const valor = stock.value;
    if (valor === "") {
      mostrarError(stock, "El stock es requerido.");
      return false;
    }
    if (!/^\d+$/.test(valor)) {
      mostrarError(stock, "El stock debe ser un número entero.");
      return false;
    }
    if (parseInt(valor, 10) < 0) {
      mostrarError(stock, "El stock no puede ser negativo.");
      return false;
    }
    limpiarError(stock);
    return true;
  }

  function validarStockCritico() {
    if (stockCritico.value === "") {
      limpiarError(stockCritico);
      return true;
    }
    if (!/^\d+$/.test(stockCritico.value) || parseInt(stockCritico.value, 10) < 0) {
      mostrarError(stockCritico, "El stock crítico debe ser un número entero mayor o igual a 0.");
      return false;
    }
    limpiarError(stockCritico);
    return true;
  }

  function validarCategoria() {
    if (!categoria.value) {
      mostrarError(categoria, "Debes seleccionar una categoría.");
      return false;
    }
    limpiarError(categoria);
    return true;
  }

  [codigo, nombre, descripcion, precio, stock, stockCritico, categoria].forEach((campo) => {
    campo.addEventListener("input", () => {
      switch (campo) {
        case codigo: validarCodigo(); break;
        case nombre: validarNombre(); break;
        case descripcion: validarDescripcion(); break;
        case precio: validarPrecio(); break;
        case stock: validarStock(); break;
        case stockCritico: validarStockCritico(); break;
        default: break;
      }
    });
  });
  categoria.addEventListener("change", validarCategoria);

  formulario.addEventListener("submit", (e) => {
    e.preventDefault();
    const ok = [
      validarCodigo(),
      validarNombre(),
      validarDescripcion(),
      validarPrecio(),
      validarStock(),
      validarStockCritico(),
      validarCategoria()
    ].every(Boolean);

    if (!ok) {
      mostrarMensajeGlobal("mensaje-producto", "Revisa los campos marcados en rojo.", "error");
      return;
    }

    const productos = obtenerProductosAdmin();
    if (productos.some((p) => p.codigo === codigo.value.trim())) {
      mostrarMensajeGlobal("mensaje-producto", "Ya existe un producto con ese código.", "error");
      return;
    }

    productos.push({
      codigo: codigo.value.trim(),
      nombre: nombre.value.trim(),
      descripcion: descripcion.value.trim(),
      precio: parseFloat(precio.value),
      stock: parseInt(stock.value, 10),
      stockCritico: stockCritico.value === "" ? null : parseInt(stockCritico.value, 10),
      categoria: categoria.value,
      imagen: "img/producto-generico.svg"
    });
    guardarProductosAdmin(productos);

    mostrarMensajeGlobal("mensaje-producto", "Producto creado correctamente.", "exito");
    formulario.reset();
  });
}

/* ---------------------- Formulario: Nuevo usuario ---------------------- */
function inicializarFormularioNuevoUsuario() {
  const formulario = document.getElementById("form-nuevo-usuario");
  if (!formulario) return;

  const run = document.getElementById("usuario-run");
  const nombre = document.getElementById("usuario-nombre");
  const apellidos = document.getElementById("usuario-apellidos");
  const correo = document.getElementById("usuario-correo");
  const fechaNacimiento = document.getElementById("usuario-fecha-nacimiento");
  const tipoUsuario = document.getElementById("usuario-tipo");
  const region = document.getElementById("usuario-region");
  const comuna = document.getElementById("usuario-comuna");
  const direccion = document.getElementById("usuario-direccion");

  TIPOS_USUARIO.forEach((tipo) => {
    const opcion = document.createElement("option");
    opcion.value = tipo;
    opcion.textContent = tipo;
    tipoUsuario.appendChild(opcion);
  });

  REGIONES.forEach((r) => {
    const opcion = document.createElement("option");
    opcion.value = r.region;
    opcion.textContent = r.region;
    region.appendChild(opcion);
  });

  region.addEventListener("change", () => {
    comuna.innerHTML = '<option value="">Selecciona una comuna</option>';
    const regionSeleccionada = REGIONES.find((r) => r.region === region.value);
    if (regionSeleccionada) {
      regionSeleccionada.comunas.forEach((c) => {
        const opcion = document.createElement("option");
        opcion.value = c;
        opcion.textContent = c;
        comuna.appendChild(opcion);
      });
    }
  });

  function validarRun() {
    if (!run.value.trim()) {
      mostrarError(run, "El RUN es requerido.");
      return false;
    }
    if (run.value.length < 7 || run.value.length > 9 || !runEsValido(run.value)) {
      mostrarError(run, "El RUN ingresado no es válido (sin puntos ni guion, ej: 19011022K).");
      return false;
    }
    limpiarError(run);
    return true;
  }

  function validarNombre() {
    if (!nombre.value.trim()) {
      mostrarError(nombre, "El nombre es requerido.");
      return false;
    }
    if (nombre.value.length > 50) {
      mostrarError(nombre, "El nombre no puede superar los 50 caracteres.");
      return false;
    }
    limpiarError(nombre);
    return true;
  }

  function validarApellidos() {
    if (!apellidos.value.trim()) {
      mostrarError(apellidos, "Los apellidos son requeridos.");
      return false;
    }
    if (apellidos.value.length > 100) {
      mostrarError(apellidos, "Los apellidos no pueden superar los 100 caracteres.");
      return false;
    }
    limpiarError(apellidos);
    return true;
  }

  function validarCorreo() {
    if (!correo.value.trim()) {
      mostrarError(correo, "El correo es requerido.");
      return false;
    }
    if (correo.value.length > 100 || !correoEsValido(correo.value)) {
      mostrarError(correo, "Solo se permiten correos @duoc.cl, @profesor.duoc.cl o @gmail.com (máx. 100 caracteres).");
      return false;
    }
    limpiarError(correo);
    return true;
  }

  function validarTipoUsuario() {
    if (!tipoUsuario.value) {
      mostrarError(tipoUsuario, "Debes seleccionar un tipo de usuario.");
      return false;
    }
    limpiarError(tipoUsuario);
    return true;
  }

  function validarDireccion() {
    if (!direccion.value.trim()) {
      mostrarError(direccion, "La dirección es requerida.");
      return false;
    }
    if (direccion.value.length > 300) {
      mostrarError(direccion, "La dirección no puede superar los 300 caracteres.");
      return false;
    }
    limpiarError(direccion);
    return true;
  }

  run.addEventListener("input", validarRun);
  nombre.addEventListener("input", validarNombre);
  apellidos.addEventListener("input", validarApellidos);
  correo.addEventListener("input", validarCorreo);
  tipoUsuario.addEventListener("change", validarTipoUsuario);
  direccion.addEventListener("input", validarDireccion);

  formulario.addEventListener("submit", (e) => {
    e.preventDefault();
    const ok = [
      validarRun(),
      validarNombre(),
      validarApellidos(),
      validarCorreo(),
      validarTipoUsuario(),
      validarDireccion()
    ].every(Boolean);

    if (!ok) {
      mostrarMensajeGlobal("mensaje-usuario", "Revisa los campos marcados en rojo.", "error");
      return;
    }

    const usuarios = obtenerUsuariosAdmin();
    if (usuarios.some((u) => u.run === run.value.trim().toUpperCase())) {
      mostrarMensajeGlobal("mensaje-usuario", "Ya existe un usuario con ese RUN.", "error");
      return;
    }

    usuarios.push({
      run: run.value.trim().toUpperCase(),
      nombre: nombre.value.trim(),
      apellidos: apellidos.value.trim(),
      correo: correo.value.trim(),
      fechaNacimiento: fechaNacimiento.value || null,
      tipoUsuario: tipoUsuario.value,
      region: region.value || null,
      comuna: comuna.value || null,
      direccion: direccion.value.trim()
    });
    guardarUsuariosAdmin(usuarios);

    mostrarMensajeGlobal("mensaje-usuario", "Usuario creado correctamente.", "exito");
    formulario.reset();
    comuna.innerHTML = '<option value="">Selecciona una comuna</option>';
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderizarTablaProductosAdmin();
  renderizarTablaUsuariosAdmin();
  inicializarFormularioNuevoProducto();
  inicializarFormularioNuevoUsuario();
});
