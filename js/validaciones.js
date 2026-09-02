/* ==========================================================================
   validaciones.js - Validaciones de formularios en tiempo real
   ========================================================================== */

const DOMINIOS_CORREO_VALIDOS = ["duoc.cl", "profesor.duoc.cl", "gmail.com"];

/** Valida que un correo tenga un formato válido y pertenezca a un dominio permitido. */
function correoEsValido(correo) {
  const formatoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);
  if (!formatoValido) return false;
  const dominio = correo.split("@")[1].toLowerCase();
  return DOMINIOS_CORREO_VALIDOS.includes(dominio);
}

/**
 * Valida un RUN chileno (sin puntos ni guion, ej: 19011022K).
 * Verifica largo (7 a 9 caracteres) y dígito verificador.
 */
function runEsValido(run) {
  const limpio = (run || "").toUpperCase().trim();
  if (!/^[0-9]+[0-9K]$/.test(limpio)) return false;
  if (limpio.length < 7 || limpio.length > 9) return false;

  const cuerpo = limpio.slice(0, -1);
  const dv = limpio.slice(-1);

  let suma = 0;
  let multiplo = 2;
  for (let i = cuerpo.length - 1; i >= 0; i--) {
    suma += parseInt(cuerpo[i], 10) * multiplo;
    multiplo = multiplo === 7 ? 2 : multiplo + 1;
  }

  const resto = 11 - (suma % 11);
  let dvEsperado;
  if (resto === 11) dvEsperado = "0";
  else if (resto === 10) dvEsperado = "K";
  else dvEsperado = String(resto);

  return dv === dvEsperado;
}

/** Muestra un mensaje de error debajo de un campo y marca el campo como inválido. */
function mostrarError(campo, mensaje) {
  campo.classList.add("invalido");
  const contenedorError = document.getElementById(`error-${campo.id}`);
  if (contenedorError) contenedorError.textContent = mensaje;
}

/** Limpia el mensaje de error de un campo. */
function limpiarError(campo) {
  campo.classList.remove("invalido");
  const contenedorError = document.getElementById(`error-${campo.id}`);
  if (contenedorError) contenedorError.textContent = "";
}

/** Muestra un mensaje global (éxito o error) en el formulario. */
function mostrarMensajeGlobal(idContenedor, mensaje, tipo) {
  const contenedor = document.getElementById(idContenedor);
  if (!contenedor) return;
  contenedor.textContent = mensaje;
  contenedor.className = `mensaje-global ${tipo}`;
  contenedor.classList.remove("oculto");
}

/* ---------------------- Validación: Inicio de sesión ---------------------- */
function inicializarValidacionLogin() {
  const formulario = document.getElementById("form-login");
  if (!formulario) return;

  const correo = document.getElementById("login-correo");
  const clave = document.getElementById("login-clave");

  function validarCorreo() {
    if (!correo.value.trim()) {
      mostrarError(correo, "El correo es requerido.");
      return false;
    }
    if (correo.value.length > 100) {
      mostrarError(correo, "El correo no puede superar los 100 caracteres.");
      return false;
    }
    if (!correoEsValido(correo.value)) {
      mostrarError(correo, "Solo se permiten correos @duoc.cl, @profesor.duoc.cl o @gmail.com.");
      return false;
    }
    limpiarError(correo);
    return true;
  }

  function validarClave() {
    if (!clave.value) {
      mostrarError(clave, "La contraseña es requerida.");
      return false;
    }
    if (clave.value.length < 4 || clave.value.length > 10) {
      mostrarError(clave, "La contraseña debe tener entre 4 y 10 caracteres.");
      return false;
    }
    limpiarError(clave);
    return true;
  }

  correo.addEventListener("input", validarCorreo);
  clave.addEventListener("input", validarClave);

  formulario.addEventListener("submit", (e) => {
    e.preventDefault();
    const ok = [validarCorreo(), validarClave()].every(Boolean);
    if (ok) {
      mostrarMensajeGlobal("mensaje-login", "Inicio de sesión exitoso. ¡Bienvenido/a!", "exito");
      formulario.reset();
    } else {
      mostrarMensajeGlobal("mensaje-login", "Revisa los campos marcados en rojo.", "error");
    }
  });
}

/* ---------------------- Validación: Registro de usuario ---------------------- */
function inicializarValidacionRegistro() {
  const formulario = document.getElementById("form-registro");
  if (!formulario) return;

  const run = document.getElementById("registro-run");
  const nombre = document.getElementById("registro-nombre");
  const apellidos = document.getElementById("registro-apellidos");
  const correo = document.getElementById("registro-correo");
  const clave = document.getElementById("registro-clave");
  const region = document.getElementById("registro-region");
  const comuna = document.getElementById("registro-comuna");
  const direccion = document.getElementById("registro-direccion");
  const fechaNacimiento = document.getElementById("registro-fecha-nacimiento");

  // Poblar regiones
  if (region) {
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
  }

  function validarRun() {
    if (!run.value.trim()) {
      mostrarError(run, "El RUN es requerido.");
      return false;
    }
    if (run.value.length < 7 || run.value.length > 9) {
      mostrarError(run, "El RUN debe tener entre 7 y 9 caracteres, sin puntos ni guion.");
      return false;
    }
    if (!runEsValido(run.value)) {
      mostrarError(run, "El RUN ingresado no es válido.");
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
    if (correo.value.length > 100) {
      mostrarError(correo, "El correo no puede superar los 100 caracteres.");
      return false;
    }
    if (!correoEsValido(correo.value)) {
      mostrarError(correo, "Solo se permiten correos @duoc.cl, @profesor.duoc.cl o @gmail.com.");
      return false;
    }
    limpiarError(correo);
    return true;
  }

  function validarClave() {
    if (!clave.value) {
      mostrarError(clave, "La contraseña es requerida.");
      return false;
    }
    if (clave.value.length < 4 || clave.value.length > 10) {
      mostrarError(clave, "La contraseña debe tener entre 4 y 10 caracteres.");
      return false;
    }
    limpiarError(clave);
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
  clave.addEventListener("input", validarClave);
  direccion.addEventListener("input", validarDireccion);

  formulario.addEventListener("submit", (e) => {
    e.preventDefault();
    const ok = [
      validarRun(),
      validarNombre(),
      validarApellidos(),
      validarCorreo(),
      validarClave(),
      validarDireccion()
    ].every(Boolean);

    if (ok) {
      mostrarMensajeGlobal("mensaje-registro", "¡Registro exitoso! Ya puedes iniciar sesión.", "exito");
      formulario.reset();
      if (comuna) comuna.innerHTML = '<option value="">Selecciona una comuna</option>';
    } else {
      mostrarMensajeGlobal("mensaje-registro", "Revisa los campos marcados en rojo.", "error");
    }
  });
}

/* ---------------------- Validación: Contacto ---------------------- */
function inicializarValidacionContacto() {
  const formulario = document.getElementById("form-contacto");
  if (!formulario) return;

  const nombre = document.getElementById("contacto-nombre");
  const correo = document.getElementById("contacto-correo");
  const comentario = document.getElementById("contacto-comentario");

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

  function validarCorreo() {
    if (correo.value.length > 100) {
      mostrarError(correo, "El correo no puede superar los 100 caracteres.");
      return false;
    }
    if (correo.value.trim() && !correoEsValido(correo.value)) {
      mostrarError(correo, "Solo se permiten correos @duoc.cl, @profesor.duoc.cl o @gmail.com.");
      return false;
    }
    limpiarError(correo);
    return true;
  }

  function validarComentario() {
    if (!comentario.value.trim()) {
      mostrarError(comentario, "El comentario es requerido.");
      return false;
    }
    if (comentario.value.length > 500) {
      mostrarError(comentario, "El comentario no puede superar los 500 caracteres.");
      return false;
    }
    limpiarError(comentario);
    return true;
  }

  nombre.addEventListener("input", validarNombre);
  correo.addEventListener("input", validarCorreo);
  comentario.addEventListener("input", validarComentario);

  formulario.addEventListener("submit", (e) => {
    e.preventDefault();
    const ok = [validarNombre(), validarCorreo(), validarComentario()].every(Boolean);
    if (ok) {
      mostrarMensajeGlobal("mensaje-contacto", "¡Gracias! Tu mensaje fue enviado.", "exito");
      formulario.reset();
    } else {
      mostrarMensajeGlobal("mensaje-contacto", "Revisa los campos marcados en rojo.", "error");
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  inicializarValidacionLogin();
  inicializarValidacionRegistro();
  inicializarValidacionContacto();
});
