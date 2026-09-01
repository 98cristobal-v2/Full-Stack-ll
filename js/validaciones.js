
// ==========================================
// GESTIÓN DE DASHBOARD Y ÓRDENES (ADMIN / VENDEDOR)
// ==========================================
document.addEventListener('DOMContentLoaded', function() {
  var usuarioLogueado = JSON.parse(localStorage.getItem('usuarioLogueado'));

  // 1. Control de Roles (Si es Vendedor, ocultamos la opción de Usuarios)
  if (usuarioLogueado) {
    var saludoAdmin = document.getElementById('saludo-admin');
    if (saludoAdmin) {
      saludoAdmin.textContent = '¡HOLA ' + usuarioLogueado.rol.toUpperCase() + ' (' + usuarioLogueado.nombre + ')!';
    }

    if (usuarioLogueado.rol === 'Vendedor' || usuarioLogueado.rol === 'vendedor') {
      var menuUsuariosLi = document.getElementById('menu-usuarios-li');
      if (menuUsuariosLi) {
        menuUsuariosLi.style.display = 'none'; // Oculta la pestaña de usuarios
      }
    }
  }

  // 2. Renderizar la tabla de órdenes en el Dashboard del Administrador/Vendedor
  var tablaOrdenesBody = document.getElementById('tabla-ordenes-body');
  if (tablaOrdenesBody) {
    renderizarOrdenesAdmin();
  }
});

function renderizarOrdenesAdmin() {
  var tablaOrdenesBody = document.getElementById('tabla-ordenes-body');
  if (!tablaOrdenesBody) return;

  var ordenes = JSON.parse(localStorage.getItem('ordenes')) || [];

  if (ordenes.length === 0) {
    tablaOrdenesBody.innerHTML = '<tr><td colspan="6" style="text-align:center; padding: 20px;">No hay compras registradas todavía.</td></tr>';
    return;
  }

  var html = '';
  ordenes.forEach(function(orden, index) {
    html += '<tr style="border-bottom: 1px solid #eee;">' +
      '<td style="padding: 10px;">#' + orden.id.toString().slice(-5) + '</td>' +
      '<td style="padding: 10px;">' + orden.cliente + '</td>' +
      '<td style="padding: 10px; font-size: 13px;">' + orden.detalle + '</td>' +
      '<td style="padding: 10px; font-weight: bold;">$' + orden.total.toLocaleString('es-CL') + '</td>' +
      '<td style="padding: 10px;">' +
        '<span style="padding: 4px 8px; border-radius: 4px; font-size: 12px; font-weight: bold; ' + 
        (orden.estado === 'Pendiente' ? 'background: #fff3cd; color: #856404;' : 
         orden.estado === 'Enviado' ? 'background: #cce5ff; color: #004085;' : 'background: #d4edda; color: #155724;') + '">' + 
          orden.estado + 
        '</span>' +
      '</td>' +
      '<td style="padding: 10px;">' +
        '<select onchange="cambiarEstadoOrden(' + orden.id + ', this.value)" style="padding: 5px; border-radius: 4px; border: 1px solid #ccc;">' +
          '<option value="Pendiente" ' + (orden.estado === 'Pendiente' ? 'selected' : '') + '>Pendiente</option>' +
          '<option value="Enviado" ' + (orden.estado === 'Enviado' ? 'selected' : '') + '>Enviado</option>' +
          '<option value="Recibido" ' + (orden.estado === 'Recibido' ? 'selected' : '') + '>Recibido</option>' +
        '</select>' +
      '</td>' +
    '</tr>';
  });

  tablaOrdenesBody.innerHTML = html;
}

function cambiarEstadoOrden(idOrden, nuevoEstado) {
  var ordenes = JSON.parse(localStorage.getItem('ordenes')) || [];
  var orden = ordenes.find(function(o) { return o.id === idOrden; });
  
  if (orden) {
    orden.estado = nuevoEstado;
    localStorage.setItem('ordenes', JSON.stringify(ordenes));
    renderizarOrdenesAdmin(); // Recarga la tabla de inmediato
  }
}

// ==========================================
// 1. FUNCIONES UTILITARIAS Y VALIDACIONES
// ==========================================

function emailValido(email) {
  const re = /^[^@\s]+@(?:duoc\.cl|profesor\.duoc\.cl|gmail\.com)$/i;
  return re.test(email);
}

// Validación simplificada: de 8 a 9 caracteres en total, sin puntos ni guion (ej: 19011022 o 19011022K)
function runSinFormatoValido(run) {
  const re = /^[0-9]{7,8}[0-9kK]{1}$/;
  return re.test(run);
}

// Arreglo de Regiones y Comunas de Chile (Metropolitana, Valparaíso y O'Higgins con todas sus comunas)
var regionesChile = [
  {
    region: "Metropolitana",
    comunas: [
      "Santiago", "Cerrillos", "Cerro Navia", "Conchalí", "El Bosque", "Estación Central", 
      "Huechuraba", "Independencia", "La Cisterna", "La Florida", "La Granja", "La Pintana", 
      "La Reina", "Las Condes", "Lo Barnechea", "Lo Espejo", "Lo Prado", "Macul", "Maipú", 
      "Ñuñoa", "Pedro Aguirre Cerda", "Peñalolén", "Providencia", "Pudahuel", "Quilicura", 
      "Quinta Normal", "Recoleta", "Renca", "San Joaquín", "San Miguel", "San Ramón", 
      "Vitacura", "Puente Alto", "Pirque", "San José de Maipo", "Colina", "Lampa", "Tiltil", 
      "San Bernardo", "Buin", "Calera de Tango", "Paine", "Melipilla", "Alhué", "Curacaví", 
      "María Pinto", "San Pedro", "Talagante", "El Monte", "Isla de Maipo", "Padre Hurtado", "Peñaflor"
    ]
  },
  {
    region: "Valparaiso",
    comunas: [
      "Valparaíso", "Casablanca", "Concón", "Juan Fernández", "Puchuncaví", "Quintero", 
      "Viña del Mar", "Isla de Pascua", "Los Andes", "Calle Larga", "Rinconada", "San Esteban", 
      "La Ligua", "Cabildo", "Papudo", "Petorca", "Zapallar", "Quillota", "Calera", "Hijuelas", 
      "La Cruz", "Nogales", "San Antonio", "Algarrobo", "Cartagena", "El Quisco", "El Tabo", 
      "Santo Domingo", "San Felipe", "Catemu", "Llaillay", "Panquehue", "Putaendo", "Santa María", 
      "Quilpué", "Limache", "Olmué", "Villa Alemana"
    ]
  },
  {
    region: "OHiggins",
    comunas: [
      "Rancagua", "Codegua", "Coinco", "Coltauco", "Doñihue", "Graneros", "Las Cabras", 
      "Machalí", "Malloa", "Mostazal", "Olivar", "Peumo", "Pichidegua", "Quinta de Tilcoco", 
      "Rengo", "Requínoa", "San Vicente", "Pichilemu", "La Estrella", "Litueche", "Marchihue", 
      "Navidad", "Paredones", "San Fernando", "Chépica", "Chimbarongo", "Lolol", "Nancagua", 
      "Palmilla", "Peralillo", "Placilla", "Pumanque", "Santa Cruz"
    ]
  }
];

// ==========================================
// 2. GESTIÓN Y RENDERIZADO DE PRODUCTOS Y USUARIOS (SEED)
// ==========================================

function obtenerProductos() {
  var productosGuardados = localStorage.getItem('productos');
  if (!productosGuardados) {
    var productosBase = [
      { id: 1, codigo: 'AUD-01', nombre: 'Audífonos Bluetooth', descripcion: 'Audífonos inalámbricos con cancelación de ruido.', precio: 19990, stock: 10, categoria: 'Audio', img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500' },
      { id: 2, codigo: 'TEC-02', nombre: 'Teclado Gamer RGB', descripcion: 'Teclado mecánico con retroiluminación RGB.', precio: 24990, stock: 15, categoria: 'Periféricos', img: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500' },
      { id: 3, codigo: 'MOU-03', nombre: 'Mouse Inalámbrico', descripcion: 'Mouse ergonómico óptico de alta precisión.', precio: 12990, stock: 20, categoria: 'Periféricos', img: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500' },
      { id: 4, codigo: 'MON-04', nombre: 'Monitor LED 24"', descripcion: 'Monitor IPS Full HD 75Hz para estudio u oficina.', precio: 129990, stock: 8, categoria: 'Pantallas', img: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500' }
    ];
    localStorage.setItem('productos', JSON.stringify(productosBase));
    return productosBase;
  }
  return JSON.parse(productosGuardados);
}

function obtenerUsuarios() {
  var usuariosGuardados = localStorage.getItem('usuarios');
  if (!usuariosGuardados) {
    var usuariosBase = [
      {
        id: 1,
        run: '19011022K',
        nombre: 'Cristóbal',
        apellidos: 'Oñate',
        correo: 'cristobal@gmail.com',
        pass: 'admin123',
        rol: 'Administrador',
        region: 'Metropolitana',
        comuna: 'Santiago',
        direccion: 'Av. Principal 123'
      },
      {
        id: 2,
        run: '197175702',
        nombre: 'Admin',
        apellidos: 'Sistema',
        correo: 'admin@duoc.cl',
        pass: 'admin123',
        rol: 'Administrador',
        region: 'Metropolitana',
        comuna: 'San Joaquín',
        direccion: 'Campus Duoc UC'
      }
    ];
    localStorage.setItem('usuarios', JSON.stringify(usuariosBase));
    return usuariosBase;
  }
  return JSON.parse(usuariosGuardados);
}

function renderizarProductosCatálogo() {
  var productos = obtenerProductos();

  var contenedorProductos = document.getElementById('lista-productos');
  if (contenedorProductos) {
    if (productos.length === 0) {
      contenedorProductos.innerHTML = '<p style="text-align:center; grid-column: 1/-1;">No hay productos disponibles.</p>';
    } else {
      var html = '';
      productos.forEach(function(p) {
        html += '<article class="card-producto">' +
          '<div class="card-img" onclick="verDetalle(' + p.id + ')" style="cursor:pointer;">' +
            '<img src="' + p.img + '" alt="' + p.nombre + '">' +
          '</div>' +
          '<div class="card-body" style="text-align:center;">' +
            '<h3 onclick="verDetalle(' + p.id + ')" style="cursor:pointer; color:#0066cc;">' + p.nombre + '</h3>' +
            '<p style="font-weight:bold; margin: 8px 0;">$' + p.precio.toLocaleString('es-CL') + '</p>' +
            '<button onclick="agregarAlCarrito(' + p.id + ')" class="btn-hero" style="width:100%; cursor:pointer;">Añadir</button>' +
          '</div>' +
        '</article>';
      });
      contenedorProductos.innerHTML = html;
    }
  }

  var contenedorIndex = document.getElementById('grid-productos-index');
  if (contenedorIndex) {
    var destacados = productos.slice(0, 4);
    var htmlIndex = '';
    destacados.forEach(function(p) {
      htmlIndex += '<article class="card-producto">' +
        '<div class="card-img">' +
          '<img src="' + p.img + '" alt="' + p.nombre + '">' +
        '</div>' +
        '<div class="card-body">' +
          '<h3>' + p.nombre + '</h3>' +
          '<div class="card-footer-info">' +
            '<span>' + (p.categoria || 'Electrónica') + '</span>' +
            '<strong>$' + p.precio.toLocaleString('es-CL') + '</strong>' +
          '</div>' +
          '<a href="detalle-producto.html?id=' + p.id + '" class="btn-ver">Ver detalle</a>' +
        '</div>' +
      '</article>';
    });
    contenedorIndex.innerHTML = htmlIndex;
  }
}

function verDetalle(id) {
  window.location.href = 'detalle-producto.html?id=' + id;
}

function agregarAlCarrito(id, cantidadParam) {
  var productos = obtenerProductos();
  var prod = productos.find(function(p) { return p.id === id; });
  if (!prod) return;

  var cantAAdd = cantidadParam || 1;
  var carrito = JSON.parse(localStorage.getItem('carrito')) || [];
  var itemIndex = carrito.findIndex(function(item) { return item.id === id; });

  if (itemIndex > -1) {
    carrito[itemIndex].cantidad += cantAAdd;
  } else {
    carrito.push({
      id: prod.id,
      nombre: prod.nombre,
      descripcion: prod.descripcion,
      precio: prod.precio,
      img: prod.img,
      cantidad: cantAAdd
    });
  }

  localStorage.setItem('carrito', JSON.stringify(carrito));
  alert('¡Producto añadido al carrito!');
  
  var cartCount = document.getElementById('cart-count');
  if (cartCount) {
    var totalUnidades = carrito.reduce(function(acc, item) { return acc + item.cantidad; }, 0);
    cartCount.textContent = totalUnidades;
  }
}

function cambiarCantidad(index, cambio) {
  var carrito = JSON.parse(localStorage.getItem('carrito')) || [];
  if (carrito[index]) {
    carrito[index].cantidad += cambio;
    if (carrito[index].cantidad <= 0) {
      carrito.splice(index, 1);
    }
    localStorage.setItem('carrito', JSON.stringify(carrito));
    location.reload();
  }
}

// ==========================================
// 3. EVENTOS PRINCIPALES Y FORMULARIOS (ADMIN & CLIENTE)
// ==========================================

document.addEventListener('DOMContentLoaded', function() {

  renderizarProductosCatálogo();

  var carritoInit = JSON.parse(localStorage.getItem('carrito')) || [];
  var cartCountInit = document.getElementById('cart-count');
  if (cartCountInit) {
    var totalUnidadesInit = carritoInit.reduce(function(acc, item) { return acc + item.cantidad; }, 0);
    cartCountInit.textContent = totalUnidadesInit;
  }

  var selectRegionAdmin = document.getElementById('usr-region');
  var selectComunaAdmin = document.getElementById('usr-comuna');

  if (selectRegionAdmin && selectComunaAdmin) {
    regionesChile.forEach(function(r) {
      var opt = document.createElement('option');
      opt.value = r.region;
      opt.textContent = r.region;
      selectRegionAdmin.appendChild(opt);
    });

    selectRegionAdmin.addEventListener('change', function() {
      var regSeleccionada = this.value;
      selectComunaAdmin.innerHTML = '<option value="">-- Seleccione Comuna --</option>';

      if (regSeleccionada === "") {
        selectComunaAdmin.disabled = true;
        return;
      }

      var objetoRegion = regionesChile.find(function(item) {
        return item.region === regSeleccionada;
      });

      if (objetoRegion) {
        objetoRegion.comunas.forEach(function(c) {
          var opt = document.createElement('option');
          opt.value = c;
          opt.textContent = c;
          selectComunaAdmin.appendChild(opt);
        });
        selectComunaAdmin.disabled = false;
      }
    });
  }

  const selectRegionReg = document.getElementById('region');
  const selectComunaReg = document.getElementById('comuna');

  if (selectRegionReg && selectComunaReg) {
    selectRegionReg.innerHTML = '<option value="">-- Selecciona --</option>';
    regionesChile.forEach(function(item) {
      let option = document.createElement('option');
      option.value = item.region;
      option.textContent = "Región de " + item.region;
      selectRegionReg.appendChild(option);
    });

    selectRegionReg.addEventListener('change', function() {
      const regionSeleccionada = this.value;
      selectComunaReg.value = "";
      
      const datalistComunas = document.getElementById('opciones-comunas');
      if (datalistComunas) {
        datalistComunas.innerHTML = '';
        if (regionSeleccionada) {
          const encontrada = regionesChile.find(r => r.region === regionSeleccionada);
          if (encontrada) {
            encontrada.comunas.forEach(function(comuna) {
              let opt = document.createElement('option');
              opt.value = comuna;
              datalistComunas.appendChild(opt);
            });
          }
        }
      }
    });
  }

  var formNuevoUsuario = document.getElementById('form-nuevo-usuario');
  if (formNuevoUsuario) {
    const params = new URLSearchParams(window.location.search);
    const runEdicion = params.get('run');
    const tituloUsuarioHeader = document.querySelector('.form-wireframe-header h2') || document.getElementById('titulo-usuario');

    if (runEdicion) {
      if (tituloUsuarioHeader) tituloUsuarioHeader.textContent = 'EDITAR USUARIO';
      var usuariosList = obtenerUsuarios();
      var usuarioAEditar = usuariosList.find(u => u.run === runEdicion);

      if (usuarioAEditar) {
        var inputRun = document.getElementById('usr-run');
        if (inputRun) {
          inputRun.value = usuarioAEditar.run || '';
          inputRun.readOnly = true;
        }
        if (document.getElementById('usr-nombre')) document.getElementById('usr-nombre').value = usuarioAEditar.nombre || '';
        if (document.getElementById('usr-apellidos')) document.getElementById('usr-apellidos').value = usuarioAEditar.apellidos || '';
        if (document.getElementById('usr-correo')) document.getElementById('usr-correo').value = usuarioAEditar.correo || '';
        if (document.getElementById('usr-fnac')) document.getElementById('usr-fnac').value = usuarioAEditar.fnac || '';
        if (document.getElementById('usr-rol')) document.getElementById('usr-rol').value = usuarioAEditar.rol || 'Cliente';
        
        if (selectRegionAdmin && usuarioAEditar.region) {
          selectRegionAdmin.value = usuarioAEditar.region;
          selectRegionAdmin.dispatchEvent(new Event('change'));
          if (selectComunaAdmin && usuarioAEditar.comuna) {
            selectComunaAdmin.value = usuarioAEditar.comuna;
          }
        }
        if (document.getElementById('usr-direccion')) document.getElementById('usr-direccion').value = usuarioAEditar.direccion || '';
      }
    }

    formNuevoUsuario.addEventListener('submit', function(e) {
      e.preventDefault();

      var run = document.getElementById('usr-run').value.trim();
      var nombre = document.getElementById('usr-nombre').value.trim();
      var apellidos = document.getElementById('usr-apellidos') ? document.getElementById('usr-apellidos').value.trim() : '';
      var correo = document.getElementById('usr-correo').value.trim();
      var fnac = document.getElementById('usr-fnac') ? document.getElementById('usr-fnac').value : '';
      var rol = document.getElementById('usr-rol').value;
      var region = document.getElementById('usr-region') ? document.getElementById('usr-region').value : '';
      var comuna = document.getElementById('usr-comuna') ? document.getElementById('usr-comuna').value : '';
      var direccion = document.getElementById('usr-direccion') ? document.getElementById('usr-direccion').value.trim() : '';

      if (!run || !runSinFormatoValido(run)) {
        alert('RUN inválido. Ingrésalo de 8 a 9 dígitos en total, sin puntos ni guion (Ej: 19011022K).');
        return;
      }
      if (!nombre || nombre.length > 50) {
        alert('El Nombre es obligatorio (máx 50 caracteres).');
        return;
      }
      if (!correo || correo.length > 100 || !emailValido(correo)) {
        alert('Correo inválido. Debe usar @duoc.cl, @profesor.duoc.cl o @gmail.com.');
        return;
      }
      if (!rol) {
        alert('Debe seleccionar un Tipo de Usuario.');
        return;
      }

      var usuarios = obtenerUsuarios();

   var formNuevoUsuario = document.getElementById('form-nuevo-usuario');
  if (formNuevoUsuario) {
    const params = new URLSearchParams(window.location.search);
    const runEdicion = params.get('run');
    const tituloUsuarioHeader = document.querySelector('.form-wireframe-header h2') || document.getElementById('titulo-usuario');

    if (runEdicion) {
      if (tituloUsuarioHeader) tituloUsuarioHeader.textContent = 'EDITAR USUARIO';
      var usuariosList = obtenerUsuarios();
      var usuarioAEditar = usuariosList.find(u => u.run === runEdicion);

      if (usuarioAEditar) {
        var inputRun = document.getElementById('usr-run');
        if (inputRun) {
          inputRun.value = usuarioAEditar.run || '';
          inputRun.readOnly = true;
        }
        if (document.getElementById('usr-nombre')) document.getElementById('usr-nombre').value = usuarioAEditar.nombre || '';
        if (document.getElementById('usr-apellidos')) document.getElementById('usr-apellidos').value = usuarioAEditar.apellidos || '';
        if (document.getElementById('usr-correo')) document.getElementById('usr-correo').value = usuarioAEditar.correo || '';
        // Cargar contraseña si existe
        if (document.getElementById('usr-pass')) document.getElementById('usr-pass').value = usuarioAEditar.pass || '';
        if (document.getElementById('usr-fnac')) document.getElementById('usr-fnac').value = usuarioAEditar.fnac || '';
        if (document.getElementById('usr-rol')) document.getElementById('usr-rol').value = usuarioAEditar.rol || 'Cliente';
        
        if (selectRegionAdmin && usuarioAEditar.region) {
          selectRegionAdmin.value = usuarioAEditar.region;
          selectRegionAdmin.dispatchEvent(new Event('change'));
          if (selectComunaAdmin && usuarioAEditar.comuna) {
            selectComunaAdmin.value = usuarioAEditar.comuna;
          }
        }
        if (document.getElementById('usr-direccion')) document.getElementById('usr-direccion').value = usuarioAEditar.direccion || '';
      }
    }

    formNuevoUsuario.addEventListener('submit', function(e) {
      e.preventDefault();

      var run = document.getElementById('usr-run').value.trim();
      var nombre = document.getElementById('usr-nombre').value.trim();
      var apellidos = document.getElementById('usr-apellidos') ? document.getElementById('usr-apellidos').value.trim() : '';
      var correo = document.getElementById('usr-correo').value.trim();
      var pass = document.getElementById('usr-pass') ? document.getElementById('usr-pass').value.trim() : ''; // <-- Capturamos la contraseña
      var fnac = document.getElementById('usr-fnac') ? document.getElementById('usr-fnac').value : '';
      var rol = document.getElementById('usr-rol').value;
      var region = document.getElementById('usr-region') ? document.getElementById('usr-region').value : '';
      var comuna = document.getElementById('usr-comuna') ? document.getElementById('usr-comuna').value : '';
      var direccion = document.getElementById('usr-direccion') ? document.getElementById('usr-direccion').value.trim() : '';

      if (!run || !runSinFormatoValido(run)) {
        alert('RUN inválido. Ingrésalo de 8 a 9 dígitos en total, sin puntos ni guion (Ej: 19011022K).');
        return;
      }
      if (!nombre || nombre.length > 50) {
        alert('El Nombre es obligatorio (máx 50 caracteres).');
        return;
      }
      if (!correo || correo.length > 100 || !emailValido(correo)) {
        alert('Correo inválido. Debe usar @duoc.cl, @profesor.duoc.cl o @gmail.com.');
        return;
      }
      // Validar contraseña obligatoria y de al menos 6 caracteres
      if (!pass || pass.length < 6) {
        alert('La contraseña es obligatoria y debe tener al menos 6 caracteres.');
        return;
      }
      if (!rol) {
        alert('Debe seleccionar un Tipo de Usuario.');
        return;
      }

      var usuarios = obtenerUsuarios();

      if (runEdicion) {
        var indexUsr = usuarios.findIndex(u => u.run === runEdicion);
        if (indexUsr !== -1) {
          usuarios[indexUsr] = {
            id: usuarios[indexUsr].id || Date.now(),
            run: run,
            nombre: nombre,
            apellidos: apellidos,
            correo: correo,
            pass: pass, // <-- Guardamos la contraseña actualizada
            fnac: fnac,
            rol: rol,
            region: region,
            comuna: comuna,
            direccion: direccion
          };
          localStorage.setItem('usuarios', JSON.stringify(usuarios));
          alert('¡Usuario actualizado exitosamente!');
          window.location.href = 'usuarios.html';
        }
      } else {
        var existeRun = usuarios.some(u => u.run === run);
        if (existeRun) {
          alert('El RUN ingresado ya se encuentra registrado.');
          return;
        }

        usuarios.push({
          id: Date.now(),
          run: run,
          nombre: nombre,
          apellidos: apellidos,
          correo: correo,
          pass: pass, // <-- Guardamos la contraseña del nuevo usuario
          fnac: fnac,
          rol: rol,
          region: region,
          comuna: comuna,
          direccion: direccion
        });

        localStorage.setItem('usuarios', JSON.stringify(usuarios));
        alert('¡Usuario registrado exitosamente!');
        window.location.href = 'usuarios.html';
      }
    });
  }


  var tablaUsuariosBody = document.getElementById('tabla-usuarios-body');
  if (tablaUsuariosBody) {
    var usuarios = obtenerUsuarios();

    if (usuarios.length === 0) {
      tablaUsuariosBody.innerHTML = '<tr><td colspan="6" style="text-align:center;">No hay usuarios registrados.</td></tr>';
    } else {
      var htmlUsr = '';
      usuarios.forEach(function(u) {
        var ubicacion = (u.comuna && u.region) ? (u.comuna + ', ' + u.region) : 'N/A';
        htmlUsr += '<tr>' +
          '<td>' + (u.run || 'S/N') + '</td>' +
          '<td>' + u.nombre + ' ' + (u.apellidos || '') + '</td>' +
          '<td>' + u.correo + '</td>' +
          '<td><strong>' + (u.rol || 'Cliente') + '</strong></td>' +
          '<td>' + ubicacion + '</td>' +
          '<td><a href="nuevo-usuario.html?run=' + u.run + '" class="btn-accion editar">Editar</a></td>' +
        '</tr>';
      });
      tablaUsuariosBody.innerHTML = htmlUsr;
    }
  }

  const registroForm = document.getElementById('registro-form');
  const mensajeError = document.getElementById('mensaje-error');

  if (registroForm) {
    registroForm.addEventListener('submit', function(e) {
      e.preventDefault();

      const nombre = document.getElementById('nombre').value.trim();
      const correo = document.getElementById('correo').value.trim();
      const confirmarCorreo = document.getElementById('confirmar-correo').value.trim();
      const password = document.getElementById('password').value;
      const confirmarPassword = document.getElementById('confirmar-password').value;
      const telefono = document.getElementById('telefono') ? document.getElementById('telefono').value.trim() : '';
      const region = selectRegionReg ? selectRegionReg.value : '';
      const comuna = selectComunaReg ? selectComunaReg.value.trim() : '';

      if (!nombre) {
        mostrarAlertaRegistro("Por favor ingresa tu nombre completo.");
        return;
      }
      if (!emailValido(correo)) {
        mostrarAlertaRegistro("Correo no válido. Debe usar dominios permitidos (@duoc.cl, @profesor.duoc.cl o @gmail.com).");
        return;
      }
      if (correo !== confirmarCorreo) {
        mostrarAlertaRegistro("Los correos electrónicos no coinciden.");
        return;
      }
      if (password.length < 6) {
        mostrarAlertaRegistro("La contraseña debe tener al menos 6 caracteres.");
        return;
      }
      if (password !== confirmarPassword) {
        mostrarAlertaRegistro("Las contraseñas no coinciden.");
        return;
      }
      if (!region) {
        mostrarAlertaRegistro("Debes seleccionar una región.");
        return;
      }
      if (!comuna) {
        mostrarAlertaRegistro("Debes indicar una comuna válida.");
        return;
      }

      var usuarios = obtenerUsuarios();
      var existe = usuarios.some(u => u.correo.toLowerCase() === correo.toLowerCase());
      if (existe) {
        mostrarAlertaRegistro("El correo electrónico ya se encuentra registrado.");
        return;
      }

      usuarios.push({
        id: Date.now(),
        nombre: nombre,
        correo: correo,
        pass: password,
        telefono: telefono,
        region: region,
        comuna: comuna,
        rol: 'Cliente'
      });

      localStorage.setItem('usuarios', JSON.stringify(usuarios));
      mostrarAlertaRegistro("¡Registro exitoso! Redirigiendo...", "exito");

      setTimeout(() => {
        window.location.href = 'index.html';
      }, 1500);
    });
  }

  function mostrarAlertaRegistro(texto, tipo = "error") {
    if (mensajeError) {
      mensajeError.textContent = texto;
      mensajeError.style.display = "block";
      mensajeError.style.padding = "10px";
      mensajeError.style.marginTop = "15px";
      mensajeError.style.borderRadius = "4px";
      mensajeError.style.fontWeight = "bold";
      mensajeError.style.textAlign = "center";
      
      if (tipo === "error") {
        mensajeError.style.background = "#f8d7da";
        mensajeError.style.color = "#721c24";
        mensajeError.style.border = "1px solid #f5c6cb";
      } else {
        mensajeError.style.background = "#d4edda";
        mensajeError.style.color = "#155724";
        mensajeError.style.border = "1px solid #c3e6cb";
      }
    } else {
      alert(texto);
    }
  }

  const contacto = document.getElementById('contacto-form');
  if (contacto) {
    contacto.addEventListener('submit', function(e) {
      e.preventDefault();
      const nombre = contacto.querySelector('#nombre').value.trim();
      const email = contacto.querySelector('#email').value.trim();
      const mensaje = contacto.querySelector('#mensaje').value.trim();

      if (!nombre || !email || !mensaje) { alert('Por favor completa todos los campos.'); return; }
      if (!emailValido(email)) { alert('Correo no válido.'); return; }

      alert('Mensaje enviado. Gracias por contactarnos.');
      contacto.reset();
    });
  }

  // ==========================================
  // FORMULARIO DE LOGIN CORREGIDO (VERIFICA CORREO Y CONTRASEÑA)
  // ==========================================
  var formLogin = document.getElementById('form-login') || document.getElementById('login-form');
  if (formLogin) {
    formLogin.addEventListener('submit', function(e) {
      e.preventDefault();

      var correoInput = (document.getElementById('correo-login') || document.getElementById('email')).value.trim().toLowerCase();
      var passInput = (document.getElementById('pass-login') || document.getElementById('password')).value.trim();

      var usuarios = obtenerUsuarios();
      
      // Validamos que tanto el correo como la contraseña coincidan con un usuario registrado
      var usuarioEncontrado = usuarios.find(function(u) {
        return u.correo.toLowerCase() === correoInput && u.pass === passInput;
      });

      if (usuarioEncontrado) {
        localStorage.setItem('usuarioLogueado', JSON.stringify(usuarioEncontrado));
        
        if (usuarioEncontrado.rol === 'Administrador' || usuarioEncontrado.rol === 'admin') {
          alert('¡Bienvenido Administrador ' + usuarioEncontrado.nombre + '!');
          window.location.href = 'admin/index-admin.html';
        } else {
          alert('¡Bienvenido ' + usuarioEncontrado.nombre + '!');
          window.location.href = 'index.html';
        }
      } else {
        alert('Correo o contraseña incorrectos. Por favor verifique sus datos.');
      }
    });
  }

  var formNuevoProd = document.getElementById('form-nuevo-producto') || document.getElementById('form-producto');
  if (formNuevoProd) {
    const params = new URLSearchParams(window.location.search);
    const idEdicion = params.get('id');
    const tituloVista = document.getElementById('titulo-vista');

    if (idEdicion) {
      if (tituloVista) tituloVista.textContent = 'EDITAR PRODUCTO';
      var productos = obtenerProductos();
      var productoAEditar = productos.find(p => p.id == idEdicion);

      if (productoAEditar) {
        document.getElementById('codigo').value = productoAEditar.codigo || '';
        document.getElementById('nombre').value = productoAEditar.nombre || '';
        if (document.getElementById('descripcion')) document.getElementById('descripcion').value = productoAEditar.descripcion || '';
        document.getElementById('precio').value = productoAEditar.precio || 0;
        document.getElementById('stock').value = productoAEditar.stock || 0;
        if (document.getElementById('stock-critico')) document.getElementById('stock-critico').value = productoAEditar.stockCritico || 0;
        if (document.getElementById('categoria')) document.getElementById('categoria').value = productoAEditar.categoria || '';
        if (document.getElementById('imagen')) document.getElementById('imagen').value = productoAEditar.img || '';
      }
    }

    formNuevoProd.addEventListener('submit', function(e) {
      e.preventDefault();

      var codigo = document.getElementById('codigo').value.trim();
      var nombre = (document.getElementById('nombre') || document.getElementById('nombre-prod')).value.trim();
      var descripcion = document.getElementById('descripcion') ? document.getElementById('descripcion').value.trim() : '';
      var precioInput = document.getElementById('precio').value;
      var stockInput = document.getElementById('stock').value;
      var stockCriticoInput = document.getElementById('stock-critico') ? document.getElementById('stock-critico').value : '0';
      var categoria = document.getElementById('categoria') ? document.getElementById('categoria').value : 'General';
      var imagen = document.getElementById('imagen') ? document.getElementById('imagen').value.trim() : '';

      if (!codigo || codigo.length < 3) { alert('El código debe tener al menos 3 caracteres.'); return; }
      if (!nombre || nombre.length > 100) { alert('El nombre es obligatorio (máx 100 caracteres).'); return; }

      var precio = parseFloat(precioInput);
      if (isNaN(precio) || precio < 0) { alert('El precio debe ser un número mayor o igual a 0.'); return; }

      var stock = Number(stockInput);
      if (isNaN(stock) || stock < 0 || !Number.isInteger(stock)) { alert('El stock debe ser un número entero válido.'); return; }

      var productos = obtenerProductos();

      if (idEdicion) {
        var index = productos.findIndex(p => p.id == idEdicion);
        if (index !== -1) {
          productos[index] = {
            id: Number(idEdicion),
            codigo: codigo,
            nombre: nombre,
            descripcion: descripcion,
            precio: precio,
            stock: stock,
            stockCritico: Number(stockCriticoInput) || 0,
            categoria: categoria,
            img: imagen !== '' ? imagen : productos[index].img
          };
          localStorage.setItem('productos', JSON.stringify(productos));
          alert('¡Producto actualizado con éxito!');
          window.location.href = 'productos.html';
        }
      } else {
        productos.push({
          id: Date.now(),
          codigo: codigo,
          nombre: nombre,
          descripcion: descripcion,
          precio: precio,
          stock: stock,
          stockCritico: Number(stockCriticoInput) || 0,
          categoria: categoria,
          img: imagen !== '' ? imagen : 'https://placehold.co/200x150?text=Producto'
        });

        localStorage.setItem('productos', JSON.stringify(productos));
        alert('¡Producto registrado con éxito!');
        window.location.href = 'productos.html';
      }
    });
  }

  var tablaBody = document.getElementById('tabla-productos-body');
  if (tablaBody) {
    var productos = obtenerProductos();
    if (productos.length === 0) {
      tablaBody.innerHTML = '<tr><td colspan="6" style="text-align:center;">No hay productos registrados.</td></tr>';
    } else {
      var html = '';
      productos.forEach(function(p) {
        html += '<tr>' +
          '<td>' + p.codigo + '</td>' +
          '<td>' + p.nombre + '</td>' +
          '<td>' + (p.categoria || 'General') + '</td>' +
          '<td>$' + p.precio.toLocaleString('es-CL') + '</td>' +
          '<td>' + p.stock + '</td>' +
          '<td><a href="nuevo-producto.html?id=' + p.id + '" class="btn-accion editar">Editar</a></td>' +
        '</tr>';
      });
      tablaBody.innerHTML = html;
    }
  }

  var listaCarrito = document.getElementById('lista-carrito');
  var cartTotal = document.getElementById('cart-total');
  var btnPagar = document.getElementById('btn-pagar');

  function renderizarCarrito() {
    var carrito = JSON.parse(localStorage.getItem('carrito')) || [];
    var cartCountElem = document.getElementById('cart-count');
    
    var totalUnidades = carrito.reduce(function(acc, item) { return acc + item.cantidad; }, 0);
    if (cartCountElem) cartCountElem.textContent = totalUnidades;

    if (!listaCarrito) return;

    if (carrito.length === 0) {
      listaCarrito.innerHTML = '<p>El carrito está vacío.</p>';
      if (cartTotal) cartTotal.textContent = '$0';
      return;
    }

    var html = '';
    var totalPagar = 0;

    carrito.forEach(function(item, idx) {
      var subtotal = item.precio * item.cantidad;
      totalPagar += subtotal;

      html += '<div class="item-carrito">' +
        '<div class="item-img"><img src="' + item.img + '" alt="prod" style="max-width:80px; max-height:80px;"></div>' +
        '<div class="item-info">' +
          '<h3>' + item.nombre + '</h3>' +
          '<p>' + (item.descripcion || 'Sin descripción') + '</p>' +
        '</div>' +
        '<div class="item-controles">' +
          '<span class="item-precio">$' + item.precio.toLocaleString('es-CL') + '</span>' +
          '<div class="cantidad-box">' +
            '<button class="btn-cant" onclick="cambiarCantidad(' + idx + ', -1)">-</button>' +
            '<input type="text" class="cant-val" value="' + item.cantidad + '" readonly>' +
            '<button class="btn-cant" onclick="cambiarCantidad(' + idx + ', 1)">+</button>' +
          '</div>' +
        '</div>' +
      '</div>';
    });

    listaCarrito.innerHTML = html;
    if (cartTotal) cartTotal.textContent = '$' + totalPagar.toLocaleString('es-CL');
  }

    if (btnPagar) {
    btnPagar.addEventListener('click', function() {
      var carrito = JSON.parse(localStorage.getItem('carrito')) || [];
      if (carrito.length === 0) {
        alert('Tu carrito está vacío.');
        return;
      }

      var usuarioLogueado = JSON.parse(localStorage.getItem('usuarioLogueado'));
      if (!usuarioLogueado) {
        alert('Debes iniciar sesión o registrarte para realizar la compra.');
        window.location.href = 'login.html';
        return;
      }

      var productos = obtenerProductos();
      var totalPagar = 0;
      var resumenItems = [];

      carrito.forEach(function(itemCarrito) {
        var productoEnInventario = productos.find(function(p) { return p.id === itemCarrito.id; });
        if (productoEnInventario) {
          productoEnInventario.stock -= itemCarrito.cantidad;
          if (productoEnInventario.stock < 0) productoEnInventario.stock = 0;
        }
        totalPagar += itemCarrito.precio * itemCarrito.cantidad;
        resumenItems.push(itemCarrito.nombre + ' (x' + itemCarrito.cantidad + ')');
      });

      localStorage.setItem('productos', JSON.stringify(productos));

      // --- GUARDAR LA ORDEN EN EL LOCALSTORAGE ---
      var ordenes = JSON.parse(localStorage.getItem('ordenes')) || [];
      var nuevaOrden = {
        id: Date.now(),
        cliente: usuarioLogueado.nombre + ' (' + usuarioLogueado.correo + ')',
        detalle: resumenItems.join(', '),
        total: totalPagar,
        estado: 'Pendiente', // Estado inicial por defecto
        fecha: new Date().toLocaleDateString()
      };
      ordenes.push(nuevaOrden);
      localStorage.setItem('ordenes', JSON.stringify(ordenes));
      // -------------------------------------------

      alert('¡Gracias por tu compra, ' + usuarioLogueado.nombre + '! Tu orden ha sido procesada.');
      localStorage.removeItem('carrito');
      window.location.href = 'index.html';
    });
  }



  renderizarCarrito();
});

// ==========================================
// 4. LÓGICA DE DETALLE DE PRODUCTO
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  if (!document.getElementById('prod-nombre')) return;

  const params = new URLSearchParams(window.location.search);
  const idProducto = params.get('id');

  const productos = JSON.parse(localStorage.getItem('productos')) || [];
  const producto = productos.find(p => p.id == idProducto) || productos[0];

  if (producto) {
    const breadNombre = document.getElementById('bread-nombre');
    const breadCategoria = document.getElementById('bread-categoria');
    if (breadNombre) breadNombre.textContent = producto.nombre;
    if (breadCategoria) breadCategoria.textContent = producto.categoria || 'Electrónica';

    document.getElementById('prod-nombre').textContent = producto.nombre;
    document.getElementById('prod-precio').textContent = `$${Number(producto.precio).toLocaleString('es-CL')}`;
    document.getElementById('prod-descripcion').textContent = producto.descripcion || 'Sin descripción disponible.';

    const imgContainer = document.getElementById('img-principal-container');
    if (producto.img && imgContainer) {
      imgContainer.innerHTML = `<img src="${producto.img}" alt="${producto.nombre}" style="width:100%; height:100%; object-fit:contain;">`;
    }

    const btnCart = document.getElementById('btn-agregar-carrito');
    if (btnCart) {
      btnCart.addEventListener('click', () => {
        const cantidadInput = document.getElementById('cantidad-prod');
        const cantidad = cantidadInput ? parseInt(cantidadInput.value) : 1;
        agregarAlCarrito(producto.id, cantidad);
      });
    }

    const relacionados = productos.filter(p => p.id != producto.id).slice(0, 3);
    const gridRel = document.getElementById('grid-relacionados-container');
    
    if (gridRel) {
      gridRel.innerHTML = relacionados.map(rel => `
        <div class="card-relacionado" onclick="window.location.href='detalle-producto.html?id=${rel.id}'" style="cursor:pointer; border:1px solid #ccc; padding:10px; text-align:center;">
          ${rel.img ? `<img src="${rel.img}" alt="${rel.nombre}" style="width:100%; height:120px; object-fit:contain;">` : '<span class="placeholder-icon">☒</span>'}
          <p style="margin:5px 0 0 0; font-size:14px; font-weight:bold;">${rel.nombre}</p>
        </div>
      `).join('');
    }
  }
});

var userMenuContainer = document.getElementById('user-menu');
if (userMenuContainer) {
  var usuarioLogueado = JSON.parse(localStorage.getItem('usuarioLogueado'));

  if (usuarioLogueado) {
    userMenuContainer.innerHTML = `
      <span style="font-weight: bold; margin-right: 10px;">👤 Hola, ${usuarioLogueado.nombre}</span>
      <a href="#" id="btn-cerrar-sesion" style="color: #d9534f; font-weight: bold; cursor: pointer;">Cerrar Sesión</a>
    `;

    var btnCerrarSesion = document.getElementById('btn-cerrar-sesion');
    if (btnCerrarSesion) {
      btnCerrarSesion.addEventListener('click', function(e) {
        e.preventDefault();
        localStorage.removeItem('usuarioLogueado');
        alert('Has cerrado sesión correctamente.');
        window.location.href = 'index.html';
      });
    }
  }
}
