/* ==========================================================================
   Tienda Online - Validaciones de formularios (JavaScript Vanilla)
   Este archivo SOLO contiene validaciones de formularios.
   No implementa lógica de negocio, carrito, ni persistencia de datos.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {
  inicializarValidacionRegistro();
  inicializarValidacionLogin();
  inicializarValidacionContacto();
  inicializarValidacionNuevoProducto();
  inicializarValidacionNuevoUsuario();
});

/* ---------------------------------------------------------------------
   Utilidades de validación
   --------------------------------------------------------------------- */

// Dominios de correo permitidos
const DOMINIOS_PERMITIDOS = ["duoc.cl", "profesor.duoc.cl", "gmail.com"];

/**
 * Valida el formato y dígito verificador de un RUN chileno.
 * Formato esperado: 12345678-9 (con o sin puntos, con guión).
 */
function validarRun(run) {
  if (!run) return false;

  const runLimpio = run.replace(/\./g, "").replace(/-/g, "").trim().toUpperCase();

  if (!/^[0-9]{7,8}[0-9K]$/.test(runLimpio)) {
    return false;
  }

  const cuerpo = runLimpio.slice(0, -1);
  const dv = runLimpio.slice(-1);

  let suma = 0;
  let multiplicador = 2;

  for (let i = cuerpo.length - 1; i >= 0; i--) {
    suma += parseInt(cuerpo.charAt(i), 10) * multiplicador;
    multiplicador = multiplicador === 7 ? 2 : multiplicador + 1;
  }

  const resto = 11 - (suma % 11);
  let dvEsperado;

  if (resto === 11) {
    dvEsperado = "0";
  } else if (resto === 10) {
    dvEsperado = "K";
  } else {
    dvEsperado = resto.toString();
  }

  return dv === dvEsperado;
}

/**
 * Valida que el correo tenga un formato válido y pertenezca
 * a uno de los dominios permitidos.
 */
function validarEmailPermitido(email) {
  if (!email) return false;

  const formatoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!formatoValido) return false;

  const dominio = email.split("@")[1].toLowerCase();
  return DOMINIOS_PERMITIDOS.includes(dominio);
}

/**
 * Valida que un campo de texto no esté vacío.
 */
function validarCampoRequerido(valor) {
  return valor !== null && valor !== undefined && valor.trim().length > 0;
}

/**
 * Valida que una contraseña tenga al menos 8 caracteres,
 * una letra y un número.
 */
function validarPassword(password) {
  if (!password) return false;
  return /^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(password);
}

/**
 * Muestra u oculta un mensaje de error dentro de un contenedor
 * hermano identificado por su id.
 */
function mostrarError(idMensaje, texto, idCampo) {
  const contenedorMensaje = document.getElementById(idMensaje);
  const campo = idCampo ? document.getElementById(idCampo) : null;

  if (contenedorMensaje) {
    contenedorMensaje.textContent = texto;
  }
  if (campo) {
    if (texto) {
      campo.classList.add("campo-invalido");
    } else {
      campo.classList.remove("campo-invalido");
    }
  }
}

/* ---------------------------------------------------------------------
   Formulario de Registro (registro.html)
   --------------------------------------------------------------------- */
function inicializarValidacionRegistro() {
  const formulario = document.getElementById("formulario-registro");
  if (!formulario) return;

  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    let esValido = true;

    const nombre = document.getElementById("registro-nombre");
    if (nombre && !validarCampoRequerido(nombre.value)) {
      mostrarError("error-registro-nombre", "El nombre es obligatorio.", "registro-nombre");
      esValido = false;
    } else {
      mostrarError("error-registro-nombre", "", "registro-nombre");
    }

    const run = document.getElementById("registro-run");
    if (run && !validarRun(run.value)) {
      mostrarError("error-registro-run", "Ingresa un RUN chileno válido (ej: 12345678-9).", "registro-run");
      esValido = false;
    } else {
      mostrarError("error-registro-run", "", "registro-run");
    }

    const email = document.getElementById("registro-email");
    if (email && !validarEmailPermitido(email.value)) {
      mostrarError(
        "error-registro-email",
        "Solo se permiten correos @duoc.cl, @profesor.duoc.cl o @gmail.com.",
        "registro-email"
      );
      esValido = false;
    } else {
      mostrarError("error-registro-email", "", "registro-email");
    }

    const password = document.getElementById("registro-password");
    if (password && !validarPassword(password.value)) {
      mostrarError(
        "error-registro-password",
        "La contraseña debe tener al menos 8 caracteres, una letra y un número.",
        "registro-password"
      );
      esValido = false;
    } else {
      mostrarError("error-registro-password", "", "registro-password");
    }

    const confirmarPassword = document.getElementById("registro-confirmar-password");
    if (confirmarPassword && password && confirmarPassword.value !== password.value) {
      mostrarError("error-registro-confirmar-password", "Las contraseñas no coinciden.", "registro-confirmar-password");
      esValido = false;
    } else {
      mostrarError("error-registro-confirmar-password", "", "registro-confirmar-password");
    }

    const mensajeExito = document.getElementById("mensaje-exito-registro");
    if (esValido) {
      if (mensajeExito) mensajeExito.textContent = "¡Registro validado correctamente!";
    } else if (mensajeExito) {
      mensajeExito.textContent = "";
    }
  });
}

/* ---------------------------------------------------------------------
   Formulario de Login (login.html)
   --------------------------------------------------------------------- */
function inicializarValidacionLogin() {
  const formulario = document.getElementById("formulario-login");
  if (!formulario) return;

  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    let esValido = true;

    const email = document.getElementById("login-email");
    if (email && !validarEmailPermitido(email.value)) {
      mostrarError(
        "error-login-email",
        "Ingresa un correo válido (@duoc.cl, @profesor.duoc.cl o @gmail.com).",
        "login-email"
      );
      esValido = false;
    } else {
      mostrarError("error-login-email", "", "login-email");
    }

    const password = document.getElementById("login-password");
    if (password && !validarCampoRequerido(password.value)) {
      mostrarError("error-login-password", "La contraseña es obligatoria.", "login-password");
      esValido = false;
    } else {
      mostrarError("error-login-password", "", "login-password");
    }

    const mensajeExito = document.getElementById("mensaje-exito-login");
    if (esValido) {
      if (mensajeExito) mensajeExito.textContent = "¡Formulario validado correctamente!";
    } else if (mensajeExito) {
      mensajeExito.textContent = "";
    }
  });
}

/* ---------------------------------------------------------------------
   Formulario de Contacto (contacto.html)
   --------------------------------------------------------------------- */
function inicializarValidacionContacto() {
  const formulario = document.getElementById("formulario-contacto");
  if (!formulario) return;

  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    let esValido = true;

    const nombre = document.getElementById("contacto-nombre");
    if (nombre && !validarCampoRequerido(nombre.value)) {
      mostrarError("error-contacto-nombre", "El nombre es obligatorio.", "contacto-nombre");
      esValido = false;
    } else {
      mostrarError("error-contacto-nombre", "", "contacto-nombre");
    }

    const email = document.getElementById("contacto-email");
    if (email && !validarEmailPermitido(email.value)) {
      mostrarError(
        "error-contacto-email",
        "Ingresa un correo válido (@duoc.cl, @profesor.duoc.cl o @gmail.com).",
        "contacto-email"
      );
      esValido = false;
    } else {
      mostrarError("error-contacto-email", "", "contacto-email");
    }

    const mensaje = document.getElementById("contacto-mensaje");
    if (mensaje && !validarCampoRequerido(mensaje.value)) {
      mostrarError("error-contacto-mensaje", "El mensaje no puede estar vacío.", "contacto-mensaje");
      esValido = false;
    } else {
      mostrarError("error-contacto-mensaje", "", "contacto-mensaje");
    }

    const mensajeExito = document.getElementById("mensaje-exito-contacto");
    if (esValido) {
      if (mensajeExito) mensajeExito.textContent = "¡Mensaje validado correctamente!";
    } else if (mensajeExito) {
      mensajeExito.textContent = "";
    }
  });
}

/* ---------------------------------------------------------------------
   Formulario Nuevo Producto (admin/nuevo-producto.html)
   --------------------------------------------------------------------- */
function inicializarValidacionNuevoProducto() {
  const formulario = document.getElementById("formulario-nuevo-producto");
  if (!formulario) return;

  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    let esValido = true;

    const nombre = document.getElementById("producto-nombre");
    if (nombre && !validarCampoRequerido(nombre.value)) {
      mostrarError("error-producto-nombre", "El nombre del producto es obligatorio.", "producto-nombre");
      esValido = false;
    } else {
      mostrarError("error-producto-nombre", "", "producto-nombre");
    }

    const precio = document.getElementById("producto-precio");
    if (precio && (!validarCampoRequerido(precio.value) || Number(precio.value) <= 0)) {
      mostrarError("error-producto-precio", "Ingresa un precio válido mayor a 0.", "producto-precio");
      esValido = false;
    } else {
      mostrarError("error-producto-precio", "", "producto-precio");
    }

    const stock = document.getElementById("producto-stock");
    if (stock && (!validarCampoRequerido(stock.value) || Number(stock.value) < 0)) {
      mostrarError("error-producto-stock", "Ingresa un stock válido (0 o más).", "producto-stock");
      esValido = false;
    } else {
      mostrarError("error-producto-stock", "", "producto-stock");
    }

    const categoria = document.getElementById("producto-categoria");
    if (categoria && !validarCampoRequerido(categoria.value)) {
      mostrarError("error-producto-categoria", "Selecciona una categoría.", "producto-categoria");
      esValido = false;
    } else {
      mostrarError("error-producto-categoria", "", "producto-categoria");
    }

    const mensajeExito = document.getElementById("mensaje-exito-producto");
    if (esValido) {
      if (mensajeExito) mensajeExito.textContent = "¡Producto validado correctamente!";
    } else if (mensajeExito) {
      mensajeExito.textContent = "";
    }
  });
}

/* ---------------------------------------------------------------------
   Formulario Nuevo Usuario (admin/nuevo-usuario.html)
   --------------------------------------------------------------------- */
function inicializarValidacionNuevoUsuario() {
  const formulario = document.getElementById("formulario-nuevo-usuario");
  if (!formulario) return;

  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    let esValido = true;

    const nombre = document.getElementById("usuario-nombre");
    if (nombre && !validarCampoRequerido(nombre.value)) {
      mostrarError("error-usuario-nombre", "El nombre es obligatorio.", "usuario-nombre");
      esValido = false;
    } else {
      mostrarError("error-usuario-nombre", "", "usuario-nombre");
    }

    const run = document.getElementById("usuario-run");
    if (run && !validarRun(run.value)) {
      mostrarError("error-usuario-run", "Ingresa un RUN chileno válido (ej: 12345678-9).", "usuario-run");
      esValido = false;
    } else {
      mostrarError("error-usuario-run", "", "usuario-run");
    }

    const email = document.getElementById("usuario-email");
    if (email && !validarEmailPermitido(email.value)) {
      mostrarError(
        "error-usuario-email",
        "Solo se permiten correos @duoc.cl, @profesor.duoc.cl o @gmail.com.",
        "usuario-email"
      );
      esValido = false;
    } else {
      mostrarError("error-usuario-email", "", "usuario-email");
    }

    const rol = document.getElementById("usuario-rol");
    if (rol && !validarCampoRequerido(rol.value)) {
      mostrarError("error-usuario-rol", "Selecciona un rol.", "usuario-rol");
      esValido = false;
    } else {
      mostrarError("error-usuario-rol", "", "usuario-rol");
    }

    const mensajeExito = document.getElementById("mensaje-exito-usuario");
    if (esValido) {
      if (mensajeExito) mensajeExito.textContent = "¡Usuario validado correctamente!";
    } else if (mensajeExito) {
      mensajeExito.textContent = "";
    }
  });
}
