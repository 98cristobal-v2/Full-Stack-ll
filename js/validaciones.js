// validaciones.js - validaciones sencillas de nivel principiante

function emailValido(email) {
  // Aceptar solo dominios permitidos: @duoc.cl, @profesor.duoc.cl, @gmail.com
  const re = /^[^@\s]+@(?:duoc\.cl|profesor\.duoc\.cl|gmail\.com)$/i;
  return re.test(email);
}

function runBasicoValido(run) {
  // Validación simple de formato: 7-8 dígitos, guion y dígito verificador (0-9 o K)
  // Ejemplo: 12345678-9 o 1234567-K
  const re = /^\d{7,8}-[\dKk]$/;
  return re.test(run);
}

document.addEventListener('DOMContentLoaded', function() {
  // Registro
  const registro = document.getElementById('registro-form');
  if (registro) {
    registro.addEventListener('submit', function(e) {
      e.preventDefault();

      const nombre = registro.querySelector('#nombre').value.trim();
      const email = registro.querySelector('#email').value.trim();
      const run = (registro.querySelector('#run') && registro.querySelector('#run').value.trim()) || '';

      if (!nombre) {
        alert('Por favor ingresa tu nombre.');
        return;
      }

      if (!emailValido(email)) {
        alert('Correo no válido. Usa @duoc.cl, @profesor.duoc.cl o @gmail.com.');
        return;
      }

      if (run && !runBasicoValido(run)) {
        alert('RUN con formato incorrecto. Debe ser 12345678-9 o similar.');
        return;
      }

      // Simulación de registro: guardar en localStorage
      const usuario = { nombre, email, run };
      localStorage.setItem('usuario_registrado', JSON.stringify(usuario));
      alert('Registro exitoso (simulado).');
      registro.reset();
    });
  }

  // Login
  const login = document.getElementById('login-form');
  if (login) {
    login.addEventListener('submit', function(e) {
      e.preventDefault();
      const email = login.querySelector('#email').value.trim();
      const password = login.querySelector('#password').value.trim();

      if (!email || !password) {
        alert('Por favor completa correo y contraseña.');
        return;
      }

      if (!emailValido(email)) {
        alert('Correo no válido. Usa @duoc.cl, @profesor.duoc.cl o @gmail.com.');
        return;
      }

      // Simulación de login
      alert('Inicio de sesión simulado.');
      login.reset();
    });
  }

  // Contacto
  const contacto = document.getElementById('contacto-form');
  if (contacto) {
    contacto.addEventListener('submit', function(e) {
      e.preventDefault();
      const nombre = contacto.querySelector('#nombre').value.trim();
      const email = contacto.querySelector('#email').value.trim();
      const mensaje = contacto.querySelector('#mensaje').value.trim();

      if (!nombre || !email || !mensaje) {
        alert('Por favor completa todos los campos del formulario de contacto.');
        return;
      }

      if (!emailValido(email)) {
        alert('Correo no válido. Usa @duoc.cl, @profesor.duoc.cl o @gmail.com.');
        return;
      }

      alert('Mensaje enviado (simulado). Gracias por contactarnos.');
      contacto.reset();
    });
  }
});
