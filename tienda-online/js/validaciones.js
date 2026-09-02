// Lógica y validaciones globales para factory.io (Situación Evaluativa 1)

// Función de escape para prevenir vulnerabilidades de XSS (Cross-Site Scripting)
function escaparHTML(str) {
    if (str === null || str === undefined) return '';
    const s = typeof str === 'string' ? str : String(str);
    return s
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

document.addEventListener('DOMContentLoaded', () => {
    inicializarDatos();
    actualizarContadorCarrito();

    // Enrutar según la página actual
    const path = window.location.pathname;
    
    if (path.endsWith('index.html') || path.endsWith('/')) {
        ejecutarInicio();
    } else if (path.endsWith('productos.html')) {
        if (path.includes('/admin/')) {
            ejecutarAdminProductos();
        } else {
            ejecutarCatalogo();
        }
    } else if (path.endsWith('detalle-producto.html')) {
        ejecutarDetalleProducto();
    } else if (path.endsWith('registro.html')) {
        ejecutarRegistro();
    } else if (path.endsWith('login.html')) {
        ejecutarLogin();
    } else if (path.endsWith('contacto.html')) {
        ejecutarContacto();
    } else if (path.endsWith('carrito.html')) {
        ejecutarCarrito();
    } else if (path.endsWith('admin/index.html') || path.endsWith('/admin/')) {
        ejecutarAdminDashboard();
    } else if (path.endsWith('nuevo-producto.html')) {
        ejecutarAdminNuevoProducto();
    } else if (path.endsWith('usuarios.html')) {
        ejecutarAdminUsuarios();
    } else if (path.endsWith('nuevo-usuario.html')) {
        ejecutarAdminNuevoUsuario();
    }
});

// ==========================================
// 1. INICIALIZACIÓN DE DATOS (LOCALSTORAGE)
// ==========================================
function inicializarDatos() {
    const productosIniciales = [
        { id: 1, nombre: 'Mouse Gamer Pro Stealth', categoria: 'mouses', precio: 45000, stock: 15, descripcion: 'Mouse óptico ultra ligero con sensor de 16.000 DPI, switches ópticos de alta durabilidad y conectividad inalámbrica de baja latencia.', imagen: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=500&q=80' },
        { id: 2, nombre: 'Teclado Mecánico RGB Alloy', categoria: 'teclados', precio: 89000, stock: 10, descripcion: 'Teclado mecánico con formato 60%, switches red lineares súper silenciosos, keycaps de PBT doble inyección e iluminación RGB personalizable por tecla.', imagen: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500&q=80' },
        { id: 3, nombre: 'Monitor Curvo Gamer 27"', categoria: 'pantallas', precio: 249000, stock: 5, descripcion: 'Pantalla curva de 27 pulgadas con panel VA, tasa de refresco de 144Hz, 1ms de tiempo de respuesta y soporte para tecnología FreeSync/G-Sync.', imagen: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&q=80' },
        { id: 4, nombre: 'Audífonos Inalámbricos Void', categoria: 'audifonos', precio: 120000, stock: 8, descripcion: 'Audífonos inalámbricos con sonido envolvente 7.1 virtual, micrófono plegable con cancelación de ruido activa y hasta 20 horas de autonomía.', imagen: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80' },
        { id: 5, nombre: 'Mouse Pro Ergonomic', categoria: 'mouses', precio: 35000, stock: 20, descripcion: 'Diseño ergonómico vertical para evitar la fatiga muscular durante largas jornadas de trabajo o juego. Conexión USB y 4 niveles de DPI.', imagen: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&q=80' },
        { id: 6, nombre: 'Teclado Mecánico TKL Tactile', categoria: 'teclados', precio: 75000, stock: 12, descripcion: 'Formato Tenkeyless (sin teclado numérico), switches brown táctiles, ideal para escribir y jugar. Placa superior de aluminio cepillado.', imagen: 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=500&q=80' }
    ];

    const usuariosIniciales = [
        { run: '12345678-5', nombre: 'Juan Pérez (Admin)', email: 'juan.perez@duoc.cl', rol: 'Administrador', contrasena: 'Admin1234' },
        { run: '87654321-K', nombre: 'María Soto (Vendedora)', email: 'maria.soto@profesor.duoc.cl', rol: 'Vendedor', contrasena: 'Vende1234' },
        { run: '11111111-1', nombre: 'Pedro Gómez', email: 'pedro@gmail.com', rol: 'Cliente', contrasena: 'Clie1234' }
    ];

    if (!localStorage.getItem('productos')) {
        localStorage.setItem('productos', JSON.stringify(productosIniciales));
    }
    if (!localStorage.getItem('usuarios')) {
        localStorage.setItem('usuarios', JSON.stringify(usuariosIniciales));
    }
    if (!localStorage.getItem('carrito')) {
        localStorage.setItem('carrito', JSON.stringify([]));
    }
}

function obtenerProductos() {
    return JSON.parse(localStorage.getItem('productos')) || [];
}

function guardarProductos(productos) {
    localStorage.setItem('productos', JSON.stringify(productos));
}

function obtenerUsuarios() {
    return JSON.parse(localStorage.getItem('usuarios')) || [];
}

function guardarUsuarios(usuarios) {
    localStorage.setItem('usuarios', JSON.stringify(usuarios));
}

function obtenerCarrito() {
    return JSON.parse(localStorage.getItem('carrito')) || [];
}

function guardarCarrito(carrito) {
    localStorage.setItem('carrito', JSON.stringify(carrito));
    actualizarContadorCarrito();
}

function actualizarContadorCarrito() {
    const carrito = obtenerCarrito();
    const totalItems = carrito.reduce((acc, item) => acc + parseInt(item.cantidad), 0);
    const badge = document.getElementById('cart-badge');
    if (badge) {
        badge.textContent = totalItems;
        badge.style.display = totalItems > 0 ? 'inline-block' : 'none';
    }
}

// ==========================================
// 2. VALIDACIONES DE FORMULARIO
// ==========================================
function validarRUN(run) {
    const runLimpio = run.replace(/[\.\-]/g, '').toUpperCase();
    if (runLimpio.length < 8 || runLimpio.length > 9) return false;
    
    const cuerpo = runLimpio.slice(0, -1);
    const dv = runLimpio.slice(-1);
    
    if (!/^\d+$/.test(cuerpo)) return false;

    let suma = 0;
    let multiplo = 2;
    for (let i = cuerpo.length - 1; i >= 0; i--) {
        suma += parseInt(cuerpo.charAt(i)) * multiplo;
        multiplo = multiplo === 7 ? 2 : multiplo + 1;
    }
    const dvEsperado = 11 - (suma % 11);
    let dvCalc = dvEsperado === 11 ? '0' : dvEsperado === 10 ? 'K' : dvEsperado.toString();
    
    return dv === dvCalc;
}

function validarEmail(email) {
    const dominiosPermitidos = ['@duoc.cl', '@profesor.duoc.cl', '@gmail.com'];
    const emailLimpio = email.toLowerCase().trim();
    return dominiosPermitidos.some(dominio => emailLimpio.endsWith(dominio));
}

// Formateador automático de RUN mientras se escribe
function asociarFormateadorRUN(inputElement) {
    if (!inputElement) return;
    inputElement.addEventListener('input', (e) => {
        let valor = e.target.value.replace(/[^0-9kK]/g, '');
        if (valor.length > 1) {
            const dv = valor.slice(-1);
            let cuerpo = valor.slice(0, -1);
            
            // Agregar puntos
            let cuerpoFormateado = '';
            while (cuerpo.length > 3) {
                cuerpoFormateado = '.' + cuerpo.slice(-3) + cuerpoFormateado;
                cuerpo = cuerpo.slice(0, -3);
            }
            cuerpoFormateado = cuerpo + cuerpoFormateado;
            e.target.value = cuerpoFormateado + '-' + dv;
        } else {
            e.target.value = valor;
        }
    });
}

// ==========================================
// 3. PÁGINA INICIO (INDEX)
// ==========================================
function ejecutarInicio() {
    const grid = document.getElementById('featured-products-grid');
    if (!grid) return;

    const productos = obtenerProductos().slice(0, 4); // Mostrar los primeros 4 destacados
    grid.innerHTML = '';

    productos.forEach(p => {
        const article = document.createElement('article');
        article.className = 'product-card';
        article.innerHTML = `
            <figure>
                <img src="${escaparHTML(p.imagen)}" alt="${escaparHTML(p.nombre)}">
            </figure>
            <section class="card-content">
                <h3>${escaparHTML(p.nombre)}</h3>
                <p class="category">${escaparHTML(p.categoria.toUpperCase())}</p>
                <p class="description-short">${escaparHTML(p.descripcion.substring(0, 60))}...</p>
                <p class="price">$${escaparHTML(p.precio.toLocaleString('es-CL'))}</p>
                <section class="card-actions">
                    <a href="detalle-producto.html?id=${escaparHTML(p.id)}" class="btn-secundario">Ver Detalle</a>
                    <button class="btn-primario" onclick="agregarProductoAlCarrito(${escaparHTML(p.id)})">Añadir al Carrito</button>
                </section>
            </section>
        `;
        grid.appendChild(article);
    });
}

// ==========================================
// 4. PÁGINA CATÁLOGO (PRODUCTOS)
// ==========================================
function ejecutarCatalogo() {
    const grid = document.getElementById('products-grid');
    const filtroCategoria = document.getElementById('filtro-categoria');
    const filtroPrecio = document.getElementById('filtro-precio');
    const inputBuscar = document.getElementById('buscar-producto');
    const labelPrecio = document.getElementById('valor-precio');

    if (!grid) return;

    const render = () => {
        const productos = obtenerProductos();
        const catVal = filtroCategoria ? filtroCategoria.value : 'todos';
        const precioMaxVal = filtroPrecio ? parseInt(filtroPrecio.value) : Infinity;
        const buscarVal = inputBuscar ? inputBuscar.value.toLowerCase().trim() : '';

        if (labelPrecio && filtroPrecio) {
            labelPrecio.textContent = `$${parseInt(filtroPrecio.value).toLocaleString('es-CL')}`;
        }

        grid.innerHTML = '';
        
        const filtrados = productos.filter(p => {
            const matchCat = catVal === 'todos' || p.categoria === catVal;
            const matchPrecio = p.precio <= precioMaxVal;
            const matchBuscar = p.nombre.toLowerCase().includes(buscarVal) || p.descripcion.toLowerCase().includes(buscarVal);
            return matchCat && matchPrecio && matchBuscar;
        });

        if (filtrados.length === 0) {
            grid.innerHTML = '<p class="no-results">No se encontraron productos que coincidan con los filtros.</p>';
            return;
        }

        filtrados.forEach(p => {
            const article = document.createElement('article');
            article.className = 'product-card';
            article.innerHTML = `
                <figure>
                    <img src="${escaparHTML(p.imagen)}" alt="${escaparHTML(p.nombre)}">
                </figure>
                <section class="card-content">
                    <h3>${escaparHTML(p.nombre)}</h3>
                    <p class="category">${escaparHTML(p.categoria.toUpperCase())}</p>
                    <p class="description-short">${escaparHTML(p.descripcion.substring(0, 60))}...</p>
                    <p class="price">$${escaparHTML(p.precio.toLocaleString('es-CL'))}</p>
                    <section class="card-actions">
                        <a href="detalle-producto.html?id=${escaparHTML(p.id)}" class="btn-secundario">Ver Detalle</a>
                        <button class="btn-primario" onclick="agregarProductoAlCarrito(${escaparHTML(p.id)})">Añadir al Carrito</button>
                    </section>
                </section>
            `;
            grid.appendChild(article);
        });
    };

    if (filtroCategoria) filtroCategoria.addEventListener('change', render);
    if (filtroPrecio) filtroPrecio.addEventListener('input', render);
    if (inputBuscar) inputBuscar.addEventListener('input', render);

    render();
}

// Función global accesible por atributo onclick
window.agregarProductoAlCarrito = function(id) {
    const productos = obtenerProductos();
    const p = productos.find(prod => prod.id === id);
    if (!p) return;

    if (p.stock <= 0) {
        alert('Lo sentimos, este producto no cuenta con stock disponible.');
        return;
    }

    const carrito = obtenerCarrito();
    const itemIdx = carrito.findIndex(item => item.id === id);

    if (itemIdx > -1) {
        if (carrito[itemIdx].cantidad >= p.stock) {
            alert(`No puedes agregar más unidades. El stock máximo disponible es ${p.stock}.`);
            return;
        }
        carrito[itemIdx].cantidad += 1;
    } else {
        carrito.push({
            id: p.id,
            nombre: p.nombre,
            precio: p.precio,
            imagen: p.imagen,
            cantidad: 1,
            stockMax: p.stock
        });
    }

    guardarCarrito(carrito);
    alert('¡Producto añadido al carrito con éxito!');
};

// ==========================================
// 5. DETALLE DE PRODUCTO
// ==========================================
function ejecutarDetalleProducto() {
    const params = new URLSearchParams(window.location.search);
    const id = parseInt(params.get('id'));
    const infoContainer = document.getElementById('detalle-producto-container');

    if (!infoContainer) return;

    const productos = obtenerProductos();
    const p = productos.find(prod => prod.id === id);

    if (!p) {
        infoContainer.innerHTML = '<p class="error-msg">El producto solicitado no existe.</p>';
        return;
    }

    infoContainer.innerHTML = `
        <figure class="detalle-imagen">
            <img src="${escaparHTML(p.imagen)}" alt="${escaparHTML(p.nombre)}">
        </figure>
        <section class="detalle-info">
            <h1>${escaparHTML(p.nombre)}</h1>
            <p class="categoria-etiqueta">${escaparHTML(p.categoria.toUpperCase())}</p>
            <p class="precio-detalle">$${escaparHTML(p.precio.toLocaleString('es-CL'))}</p>
            <p class="estado-stock">Stock disponible: <strong>${escaparHTML(p.stock)} unidades</strong></p>
            <p class="descripcion-detalle">${escaparHTML(p.descripcion)}</p>
            
            <form id="add-to-cart-form" class="formulario-cantidad">
                <label for="cantidad-item">Cantidad:</label>
                <input type="number" id="cantidad-item" min="1" max="${escaparHTML(p.stock)}" value="1" ${p.stock === 0 ? 'disabled' : ''}>
                <button type="submit" class="btn-primario btn-grande" ${p.stock === 0 ? 'disabled' : ''}>
                    ${p.stock === 0 ? 'Sin Stock' : 'Añadir al Carrito'}
                </button>
            </form>
        </section>
    `;

    const form = document.getElementById('add-to-cart-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const cant = parseInt(document.getElementById('cantidad-item').value);
            if (cant > p.stock) {
                alert(`Error: El stock máximo para este producto es de ${p.stock} unidades.`);
                return;
            }

            const carrito = obtenerCarrito();
            const itemIdx = carrito.findIndex(item => item.id === p.id);

            if (itemIdx > -1) {
                if (carrito[itemIdx].cantidad + cant > p.stock) {
                    alert(`Error: Ya tienes ${carrito[itemIdx].cantidad} en el carro. No puedes exceder el stock disponible de ${p.stock} unidades.`);
                    return;
                }
                carrito[itemIdx].cantidad += cant;
            } else {
                carrito.push({
                    id: p.id,
                    nombre: p.nombre,
                    precio: p.precio,
                    imagen: p.imagen,
                    cantidad: cant,
                    stockMax: p.stock
                });
            }

            guardarCarrito(carrito);
            alert('¡Productos añadidos al carrito con éxito!');
        });
    }
}

// ==========================================
// 6. FORMULARIO REGISTRO
// ==========================================
function ejecutarRegistro() {
    const form = document.getElementById('form-registro');
    const runInput = document.getElementById('run');
    
    asociarFormateadorRUN(runInput);

    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const run = runInput.value.trim();
        const nombre = document.getElementById('nombre').value.trim();
        const email = document.getElementById('email').value.trim();
        const contrasena = document.getElementById('contrasena').value;
        const contrasenaConfirm = document.getElementById('contrasena-confirm').value;
        const terminos = document.getElementById('terminos').checked;

        let errores = [];

        // Validaciones estrictas
        if (!validarRUN(run)) {
            errores.push('El RUN ingresado no es válido o tiene formato incorrecto (ej: 12.345.678-5).');
        }
        if (nombre.length < 3) {
            errores.push('El nombre completo debe tener al menos 3 caracteres.');
        }
        if (!validarEmail(email)) {
            errores.push('El correo debe pertenecer a los dominios permitidos (@duoc.cl, @profesor.duoc.cl o @gmail.com).');
        }
        if (contrasena.length < 6) {
            errores.push('La contraseña debe tener al menos 6 caracteres.');
        }
        if (contrasena !== contrasenaConfirm) {
            errores.push('Las contraseñas ingresadas no coinciden.');
        }
        if (!terminos) {
            errores.push('Debes aceptar los términos y condiciones.');
        }

        // Mostrar errores o proceder
        const errorContainer = document.getElementById('registro-errores');
        if (errorContainer) {
            errorContainer.innerHTML = '';
            if (errores.length > 0) {
                const ul = document.createElement('ul');
                errores.forEach(err => {
                    const li = document.createElement('li');
                    li.textContent = err;
                    ul.appendChild(li);
                });
                errorContainer.appendChild(ul);
                errorContainer.style.display = 'block';
                return;
            } else {
                errorContainer.style.display = 'none';
            }
        } else if (errores.length > 0) {
            alert(errores.join('\n'));
            return;
        }

        // Verificar si el RUN o correo ya existen
        const usuarios = obtenerUsuarios();
        if (usuarios.some(u => u.run.replace(/[\.\-]/g, '') === run.replace(/[\.\-]/g, ''))) {
            alert('Error: Ya existe un usuario registrado con este RUN.');
            return;
        }
        if (usuarios.some(u => u.email.toLowerCase() === email.toLowerCase())) {
            alert('Error: Ya existe un usuario registrado con este correo.');
            return;
        }

        // Agregar usuario con rol Cliente
        const nuevoUsuario = {
            run: run,
            nombre: nombre,
            email: email,
            contrasena: contrasena,
            rol: 'Cliente'
        };

        usuarios.push(nuevoUsuario);
        guardarUsuarios(usuarios);

        alert('¡Registro completado con éxito! Ahora puedes iniciar sesión.');
        window.location.href = 'login.html';
    });
}

// ==========================================
// 7. FORMULARIO LOGIN
// ==========================================
function ejecutarLogin() {
    const form = document.getElementById('form-login');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const email = document.getElementById('email').value.trim();
        const contrasena = document.getElementById('contrasena').value;

        const usuarios = obtenerUsuarios();
        const u = usuarios.find(user => user.email.toLowerCase() === email.toLowerCase() && user.contrasena === contrasena);

        if (!u) {
            alert('Credenciales incorrectas. Inténtalo de nuevo.');
            return;
        }

        // Almacenar usuario activo
        localStorage.setItem('usuarioActivo', JSON.stringify(u));
        alert(`¡Bienvenido de vuelta, ${u.nombre}!`);

        // Redirección condicional según rol
        if (u.rol === 'Administrador' || u.rol === 'Vendedor') {
            window.location.href = 'admin/index.html';
        } else {
            window.location.href = 'index.html';
        }
    });
}

// ==========================================
// 8. FORMULARIO CONTACTO
// ==========================================
function ejecutarContacto() {
    const form = document.getElementById('form-contacto');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const nombre = document.getElementById('nombre').value.trim();
        const email = document.getElementById('email').value.trim();
        const asunto = document.getElementById('asunto').value;
        const mensaje = document.getElementById('mensaje').value.trim();

        if (nombre.length < 3 || !email || !asunto || mensaje.length < 10) {
            alert('Por favor complete todos los campos de forma válida. El mensaje debe poseer al menos 10 caracteres.');
            return;
        }

        alert('¡Mensaje enviado correctamente! Nos pondremos en contacto contigo a la brevedad.');
        form.reset();
    });
}

// ==========================================
// 9. CARRITO DE COMPRAS
// ==========================================
function ejecutarCarrito() {
    const itemsContainer = document.getElementById('carrito-items');
    const netTotalElem = document.getElementById('neto');
    const taxElem = document.getElementById('iva');
    const totalElem = document.getElementById('total');
    const btnPagar = document.getElementById('btn-pagar');

    if (!itemsContainer) return;

    const renderCarrito = () => {
        const carrito = obtenerCarrito();
        itemsContainer.innerHTML = '';

        if (carrito.length === 0) {
            itemsContainer.innerHTML = '<tr class="cart-empty-row"><td colspan="5" class="cart-empty">El carrito de compras se encuentra vacío.</td></tr>';
            if (netTotalElem) netTotalElem.textContent = '$0';
            if (taxElem) taxElem.textContent = '$0';
            if (totalElem) totalElem.textContent = '$0';
            if (btnPagar) btnPagar.disabled = true;
            return;
        }

        if (btnPagar) btnPagar.disabled = false;

        let total = 0;

        carrito.forEach(item => {
            const subtotal = item.precio * item.cantidad;
            total += subtotal;

            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td class="cart-col-prod">
                    <img src="${escaparHTML(item.imagen)}" alt="${escaparHTML(item.nombre)}" class="cart-img-preview">
                    <span>${escaparHTML(item.nombre)}</span>
                </td>
                <td class="cart-col-price">$${escaparHTML(item.precio.toLocaleString('es-CL'))}</td>
                <td class="cart-col-qty">
                    <input type="number" min="1" max="${escaparHTML(item.stockMax)}" value="${escaparHTML(item.cantidad)}" onchange="cambiarCantidadItem(${escaparHTML(item.id)}, this.value)" class="cart-qty-input">
                </td>
                <td class="cart-col-sub">$${escaparHTML(subtotal.toLocaleString('es-CL'))}</td>
                <td class="cart-col-actions">
                    <button class="btn-eliminar" onclick="eliminarItemDelCarrito(${escaparHTML(item.id)})">Eliminar</button>
                </td>
            `;
            itemsContainer.appendChild(tr);
        });

        // Cálculos chilenos (Neto + IVA = Total)
        const totalNeto = Math.round(total / 1.19);
        const iva = total - totalNeto;

        if (netTotalElem) netTotalElem.textContent = `$${totalNeto.toLocaleString('es-CL')}`;
        if (taxElem) taxElem.textContent = `$${iva.toLocaleString('es-CL')}`;
        if (totalElem) totalElem.textContent = `$${total.toLocaleString('es-CL')}`;
    };

    window.cambiarCantidadItem = function(id, cantidad) {
        const carrito = obtenerCarrito();
        const itemIdx = carrito.findIndex(item => item.id === id);
        
        if (itemIdx > -1) {
            const cantInt = parseInt(cantidad);
            if (cantInt > carrito[itemIdx].stockMax) {
                alert(`Error: No puedes exceder el stock disponible de ${carrito[itemIdx].stockMax} unidades.`);
                renderCarrito();
                return;
            }
            if (cantInt < 1) {
                eliminarItemDelCarrito(id);
                return;
            }
            carrito[itemIdx].cantidad = cantInt;
            guardarCarrito(carrito);
            renderCarrito();
        }
    };

    window.eliminarItemDelCarrito = function(id) {
        let carrito = obtenerCarrito();
        carrito = carrito.filter(item => item.id !== id);
        guardarCarrito(carrito);
        renderCarrito();
    };

    if (btnPagar) {
        btnPagar.addEventListener('click', () => {
            alert('¡Gracias por tu compra! Tu pedido en factory.io se ha procesado con éxito.');
            guardarCarrito([]);
            renderCarrito();
        });
    }

    renderCarrito();
}

// ==========================================
// 10. PANEL DE ADMINISTRACIÓN - DASHBOARD
// ==========================================
function ejecutarAdminDashboard() {
    // Comprobar permisos
    const usuarioActivo = JSON.parse(localStorage.getItem('usuarioActivo'));
    if (!usuarioActivo || (usuarioActivo.rol !== 'Administrador' && usuarioActivo.rol !== 'Vendedor')) {
        alert('Acceso denegado: Se requieren permisos de administrador o vendedor.');
        window.location.href = '../login.html';
        return;
    }

    // Estadísticas
    const totalProdElem = document.getElementById('stat-total-productos');
    const totalUserElem = document.getElementById('stat-total-usuarios');
    const totalStockElem = document.getElementById('stat-total-stock');

    const productos = obtenerProductos();
    const usuarios = obtenerUsuarios();

    if (totalProdElem) totalProdElem.textContent = productos.length;
    if (totalUserElem) totalUserElem.textContent = usuarios.length;
    if (totalStockElem) {
        const stockTotal = productos.reduce((acc, p) => acc + p.stock, 0);
        totalStockElem.textContent = stockTotal;
    }

    // Mostrar saludo al usuario
    const saludo = document.getElementById('saludo-admin');
    if (saludo) {
        saludo.textContent = `Hola, ${usuarioActivo.nombre} (${usuarioActivo.rol})`;
    }

    // Botón cerrar sesión
    const btnLogout = document.getElementById('btn-logout');
    if (btnLogout) {
        btnLogout.addEventListener('click', (e) => {
            e.preventDefault();
            localStorage.removeItem('usuarioActivo');
            alert('Sesión cerrada con éxito.');
            window.location.href = '../login.html';
        });
    }
}

// ==========================================
// 11. PANEL DE ADMINISTRACIÓN - GESTIÓN PRODUCTOS
// ==========================================
function ejecutarAdminProductos() {
    const listado = document.getElementById('admin-productos-lista');
    if (!listado) return;

    const renderProductos = () => {
        const productos = obtenerProductos();
        listado.innerHTML = '';

        if (productos.length === 0) {
            listado.innerHTML = '<tr><td colspan="6" class="tabla-vacia">No hay productos ingresados en el sistema.</td></tr>';
            return;
        }

        productos.forEach(p => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${escaparHTML(p.id)}</td>
                <td class="col-imagen-admin"><img src="${escaparHTML(p.imagen)}" alt="${escaparHTML(p.nombre)}" class="admin-img-preview"></td>
                <td><strong>${escaparHTML(p.nombre)}</strong></td>
                <td>${escaparHTML(p.categoria.toUpperCase())}</td>
                <td>$${escaparHTML(p.precio.toLocaleString('es-CL'))}</td>
                <td>${escaparHTML(p.stock)} u.</td>
                <td class="col-acciones-admin">
                    <a href="nuevo-producto.html?id=${escaparHTML(p.id)}" class="btn-editar">Editar</a>
                    <button class="btn-eliminar" onclick="eliminarProductoAdmin(${escaparHTML(p.id)})">Eliminar</button>
                </td>
            `;
            listado.appendChild(tr);
        });
    };

    window.eliminarProductoAdmin = function(id) {
        if (confirm('¿Estás seguro de que deseas eliminar este producto?')) {
            let productos = obtenerProductos();
            productos = productos.filter(p => p.id !== id);
            guardarProductos(productos);
            renderProductos();
        }
    };

    renderProductos();
}

// Agregar/Editar Producto
function ejecutarAdminNuevoProducto() {
    const form = document.getElementById('form-admin-producto');
    if (!form) return;

    const tituloPagina = document.getElementById('titulo-formulario-producto');
    const params = new URLSearchParams(window.location.search);
    const id = parseInt(params.get('id'));

    let productos = obtenerProductos();
    let productoEditando = null;

    if (id) {
        productoEditando = productos.find(p => p.id === id);
        if (productoEditando) {
            if (tituloPagina) tituloPagina.textContent = 'Editar Producto';
            document.getElementById('nombre-prod').value = productoEditando.nombre;
            document.getElementById('categoria-prod').value = productoEditando.categoria;
            document.getElementById('precio-prod').value = productoEditando.precio;
            document.getElementById('stock-prod').value = productoEditando.stock;
            document.getElementById('imagen-prod').value = productoEditando.imagen;
            document.getElementById('descripcion-prod').value = productoEditando.descripcion;
        }
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const nombre = document.getElementById('nombre-prod').value.trim();
        const categoria = document.getElementById('categoria-prod').value;
        const precio = parseInt(document.getElementById('precio-prod').value);
        const stock = parseInt(document.getElementById('stock-prod').value);
        const imagen = document.getElementById('imagen-prod').value.trim();
        const descripcion = document.getElementById('descripcion-prod').value.trim();

        if (nombre.length < 3 || !categoria || isNaN(precio) || precio < 0 || isNaN(stock) || stock < 0 || !imagen || descripcion.length < 10) {
            alert('Por favor complete todos los campos de forma correcta. Los valores no pueden ser negativos y la descripción debe poseer al menos 10 caracteres.');
            return;
        }

        if (productoEditando) {
            // Actualización
            productoEditando.nombre = nombre;
            productoEditando.categoria = categoria;
            productoEditando.precio = precio;
            productoEditando.stock = stock;
            productoEditando.imagen = imagen;
            productoEditando.descripcion = descripcion;
            alert('¡Producto actualizado con éxito!');
        } else {
            // Creación
            const nuevoId = productos.length > 0 ? Math.max(...productos.map(p => p.id)) + 1 : 1;
            const nuevoProd = {
                id: nuevoId,
                nombre,
                categoria,
                precio,
                stock,
                imagen,
                descripcion
            };
            productos.push(nuevoProd);
            alert('¡Producto creado con éxito!');
        }

        guardarProductos(productos);
        window.location.href = 'productos.html';
    });
}

// ==========================================
// 12. PANEL DE ADMINISTRACIÓN - GESTIÓN USUARIOS
// ==========================================
function ejecutarAdminUsuarios() {
    const listado = document.getElementById('admin-usuarios-lista');
    if (!listado) return;

    const renderUsuarios = () => {
        const usuarios = obtenerUsuarios();
        listado.innerHTML = '';

        usuarios.forEach(u => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${escaparHTML(u.run)}</td>
                <td><strong>${escaparHTML(u.nombre)}</strong></td>
                <td>${escaparHTML(u.email)}</td>
                <td><span class="badge-rol rol-${escaparHTML(u.rol.toLowerCase())}">${escaparHTML(u.rol)}</span></td>
                <td class="col-acciones-admin">
                    <a href="nuevo-usuario.html?run=${escaparHTML(u.run)}" class="btn-editar">Editar</a>
                    <button class="btn-eliminar" onclick="eliminarUsuarioAdmin('${escaparHTML(u.run)}')" ${u.email === 'juan.perez@duoc.cl' ? 'disabled' : ''}>Eliminar</button>
                </td>
            `;
            listado.appendChild(tr);
        });
    };

    window.eliminarUsuarioAdmin = function(run) {
        if (confirm('¿Estás seguro de que deseas eliminar este usuario?')) {
            let usuarios = obtenerUsuarios();
            usuarios = usuarios.filter(u => u.run !== run);
            guardarUsuarios(usuarios);
            renderUsuarios();
        }
    };

    renderUsuarios();
}

function ejecutarAdminNuevoUsuario() {
    const form = document.getElementById('form-admin-usuario');
    const runInput = document.getElementById('run-user');

    asociarFormateadorRUN(runInput);

    if (!form) return;

    const tituloPagina = document.getElementById('titulo-formulario-usuario');
    const params = new URLSearchParams(window.location.search);
    const runParam = params.get('run');

    let usuarios = obtenerUsuarios();
    let usuarioEditando = null;

    if (runParam) {
        usuarioEditando = usuarios.find(u => u.run === runParam);
        if (usuarioEditando) {
            if (tituloPagina) tituloPagina.textContent = 'Editar Usuario';
            runInput.value = usuarioEditando.run;
            runInput.readOnly = true; // No permitir cambiar RUN al editar
            document.getElementById('nombre-user').value = usuarioEditando.nombre;
            document.getElementById('email-user').value = usuarioEditando.email;
            document.getElementById('rol-user').value = usuarioEditando.rol;
            document.getElementById('contrasena-user').value = usuarioEditando.contrasena;
        }
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const run = runInput.value.trim();
        const nombre = document.getElementById('nombre-user').value.trim();
        const email = document.getElementById('email-user').value.trim();
        const rol = document.getElementById('rol-user').value;
        const contrasena = document.getElementById('contrasena-user').value;

        // Validaciones
        if (!validarRUN(run)) {
            alert('El RUN ingresado no es válido o tiene formato incorrecto.');
            return;
        }
        if (nombre.length < 3) {
            alert('El nombre debe tener al menos 3 caracteres.');
            return;
        }
        if (!validarEmail(email)) {
            alert('El correo debe pertenecer a los dominios permitidos (@duoc.cl, @profesor.duoc.cl, @gmail.com).');
            return;
        }
        if (contrasena.length < 6) {
            alert('La contraseña debe tener al menos 6 caracteres.');
            return;
        }

        if (usuarioEditando) {
            // Actualización
            usuarioEditando.nombre = nombre;
            usuarioEditando.email = email;
            usuarioEditando.rol = rol;
            usuarioEditando.contrasena = contrasena;
            alert('¡Usuario actualizado con éxito!');
        } else {
            // Creación
            // Verificar duplicados
            if (usuarios.some(u => u.run.replace(/[\.\-]/g, '') === run.replace(/[\.\-]/g, ''))) {
                alert('Error: Ya existe un usuario registrado con este RUN.');
                return;
            }
            if (usuarios.some(u => u.email.toLowerCase() === email.toLowerCase())) {
                alert('Error: Ya existe un usuario registrado con este correo.');
                return;
            }

            const nuevoUsuario = {
                run,
                nombre,
                email,
                rol,
                contrasena
            };
            usuarios.push(nuevoUsuario);
            alert('¡Usuario creado con éxito!');
        }

        guardarUsuarios(usuarios);
        window.location.href = 'usuarios.html';
    });
}
