// validaciones.js - Factory.io
// Código básico para validaciones, productos y carrito.


// ==========================================
// VALIDAR CORREO
// ==========================================

function emailValido(email) {

    const re =
        /^[^@\s]+@(?:duoc\.cl|profesor\.duoc\.cl|gmail\.com)$/i;

    return re.test(email);
}


// ==========================================
// VALIDAR RUN
// ==========================================

function runValido(run) {

    run = run.toUpperCase().trim();

    // RUN sin puntos ni guion.
    // Entre 7 y 9 caracteres incluyendo dígito verificador.

    if (!/^\d{6,8}[0-9K]$/.test(run)) {
        return false;
    }


    const cuerpo = run.slice(0, -1);
    const dvIngresado = run.slice(-1);

    let suma = 0;
    let multiplicador = 2;


    for (let i = cuerpo.length - 1; i >= 0; i--) {

        suma += Number(cuerpo[i]) * multiplicador;

        multiplicador++;


        if (multiplicador > 7) {

            multiplicador = 2;
        }

    }


    const resto = 11 - (suma % 11);

    let dvCalculado;


    if (resto === 11) {

        dvCalculado = "0";

    } else if (resto === 10) {

        dvCalculado = "K";

    } else {

        dvCalculado = String(resto);

    }


    return dvIngresado === dvCalculado;
}


// ==========================================
// PRODUCTOS
// ==========================================

const productos = [

    {
        nombre: "Audífonos Bluetooth",

        precio: 19990,

        descripcion:
            "Audífonos inalámbricos ideales para escuchar música y realizar llamadas.",

        imagen:
            "https://placehold.co/200x150?text=Audifonos",

        detalle:
            "detalle-producto.html#audifonos"
    },


    {
        nombre: "Teclado Gamer",

        precio: 24990,

        descripcion:
            "Teclado cómodo con iluminación para trabajar y jugar.",

        imagen:
            "https://placehold.co/200x150?text=Teclado",

        detalle:
            "detalle-producto.html#teclado"
    },


    {
        nombre: "Mouse Inalámbrico",

        precio: 12990,

        descripcion:
            "Mouse inalámbrico práctico para computadores y notebooks.",

        imagen:
            "https://placehold.co/200x150?text=Mouse",

        detalle:
            "detalle-producto.html#mouse"
    },


    {
        nombre: "Parlante Bluetooth",

        precio: 29990,

        descripcion:
            "Parlante portátil con conexión Bluetooth y batería recargable.",

        imagen:
            "https://placehold.co/200x150?text=Parlante",

        detalle:
            "detalle-producto.html#parlante"
    }

];


// MOSTRAR PRODUCTOS DESDE JAVASCRIPT

function mostrarProductos() {

    const contenedor =
        document.getElementById("lista-productos");


    if (!contenedor) {

        return;
    }


    contenedor.innerHTML = "";


    productos.forEach(function(producto) {

        const articulo =
            document.createElement("article");


        articulo.innerHTML = `

            <h3>${producto.nombre}</h3>

            <img
                src="${producto.imagen}"
                alt="${producto.nombre}"
                width="200">

            <p>
                ${producto.descripcion}
            </p>

            <p>
                <strong>Precio:</strong>
                $${producto.precio.toLocaleString("es-CL")}
            </p>

            <a href="${producto.detalle}">
                Ver detalle
            </a>

            <button
                type="button"
                onclick="agregarAlCarrito('${producto.nombre}', ${producto.precio})">

                Agregar al carrito

            </button>

        `;


        contenedor.appendChild(articulo);

    });

}


// ==========================================
// CARRITO
// ==========================================

function agregarAlCarrito(nombre, precio) {

    const carrito =
        JSON.parse(localStorage.getItem("carrito")) || [];


    carrito.push({

        nombre: nombre,

        precio: precio

    });


    localStorage.setItem(
        "carrito",
        JSON.stringify(carrito)
    );


    alert(
        nombre + " fue agregado al carrito."
    );

}


// MOSTRAR CARRITO

function mostrarCarrito() {

    const lista =
        document.getElementById("lista-carrito");

    const totalTexto =
        document.getElementById("total");


    if (!lista || !totalTexto) {

        return;
    }


    const carrito =
        JSON.parse(localStorage.getItem("carrito")) || [];


    lista.innerHTML = "";


    let total = 0;


    if (carrito.length === 0) {

        lista.innerHTML =
            "<p>El carrito está vacío.</p>";

        totalTexto.textContent =
            "Total: $0";

        return;
    }


    carrito.forEach(function(producto, indice) {

        const articulo =
            document.createElement("article");


        articulo.innerHTML = `

            <h3>
                ${producto.nombre}
            </h3>

            <p>
                Precio:
                $${producto.precio.toLocaleString("es-CL")}
            </p>

            <button
                type="button"
                onclick="eliminarProducto(${indice})">

                Eliminar

            </button>

        `;


        lista.appendChild(articulo);


        total =
            total + producto.precio;

    });


    totalTexto.textContent =
        "Total: $" +
        total.toLocaleString("es-CL");

}


// ELIMINAR PRODUCTO

function eliminarProducto(indice) {

    const carrito =
        JSON.parse(localStorage.getItem("carrito")) || [];


    carrito.splice(indice, 1);


    localStorage.setItem(
        "carrito",
        JSON.stringify(carrito)
    );


    mostrarCarrito();

}


// VACIAR CARRITO

function vaciarCarrito() {

    localStorage.removeItem("carrito");

    mostrarCarrito();

}


// ==========================================
// REGIONES Y COMUNAS
// ==========================================

const regiones = {

    "Metropolitana": [

        "Santiago",

        "La Florida",

        "Puente Alto",

        "Maipú"

    ],


    "Valparaíso": [

        "Valparaíso",

        "Viña del Mar",

        "Quilpué"

    ],


    "Biobío": [

        "Concepción",

        "Talcahuano",

        "Los Ángeles"

    ]

};


function cargarRegiones() {

    const regionSelect =
        document.getElementById("region");

    const comunaSelect =
        document.getElementById("comuna");


    if (!regionSelect || !comunaSelect) {

        return;
    }


    if (regionSelect.options.length <= 1) {

        Object.keys(regiones).forEach(
            function(region) {

                const opcion =
                    document.createElement("option");


                opcion.value =
                    region;


                opcion.textContent =
                    region;


                regionSelect.appendChild(opcion);

            }
        );

    }


    regionSelect.addEventListener(
        "change",
        function() {

            comunaSelect.innerHTML =

                '<option value="">Seleccione una comuna</option>';


            const regionElegida =
                regionSelect.value;


            if (!regionElegida) {

                return;
            }


            regiones[regionElegida].forEach(
                function(comuna) {

                    const opcion =
                        document.createElement("option");


                    opcion.value =
                        comuna;


                    opcion.textContent =
                        comuna;


                    comunaSelect.appendChild(opcion);

                }
            );

        }
    );

}


// ==========================================
// LOGIN
// ==========================================

function prepararLogin() {

    const formulario =
        document.getElementById("form-login");


    if (!formulario) {

        return;
    }


    formulario.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            const correo =
                document
                    .getElementById("correo-login")
                    .value
                    .trim();


            const password =
                document
                    .getElementById("password-login")
                    .value
                    .trim();


            const errorCorreo =
                document
                    .getElementById("error-correo-login");


            const errorPassword =
                document
                    .getElementById("error-password-login");


            errorCorreo.textContent = "";

            errorPassword.textContent = "";


            let valido = true;


            if (correo === "") {

                errorCorreo.textContent =
                    "El correo es obligatorio.";

                valido = false;

            } else if (correo.length > 100) {

                errorCorreo.textContent =
                    "El correo no puede superar los 100 caracteres.";

                valido = false;

            } else if (!emailValido(correo)) {

                errorCorreo.textContent =
                    "Solo se permiten correos @duoc.cl, @profesor.duoc.cl o @gmail.com.";

                valido = false;

            }


            if (password === "") {

                errorPassword.textContent =
                    "La contraseña es obligatoria.";

                valido = false;

            } else if (
                password.length < 4 ||
                password.length > 10
            ) {

                errorPassword.textContent =
                    "La contraseña debe tener entre 4 y 10 caracteres.";

                valido = false;

            }


            if (valido) {

                alert(
                    "Inicio de sesión correcto."
                );


                formulario.reset();

            }

        }
    );

}


// ==========================================
// REGISTRO Y NUEVO USUARIO
// ==========================================

function prepararRegistro() {

    const formulario =
        document.getElementById("form-registro");


    if (!formulario) {

        return;
    }


    formulario.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            const run =
                document
                    .getElementById("run")
                    .value
                    .trim();


            const nombre =
                document
                    .getElementById("nombre-registro")
                    .value
                    .trim();


            const apellidos =
                document
                    .getElementById("apellidos")
                    .value
                    .trim();


            const correo =
                document
                    .getElementById("correo-registro")
                    .value
                    .trim();


            const direccion =
                document
                    .getElementById("direccion")
                    .value
                    .trim();


            const region =
                document
                    .getElementById("region")
                    .value;


            const comuna =
                document
                    .getElementById("comuna")
                    .value;


            // La página registro normal tiene contraseña.
            // La página admin/nuevo-usuario no necesariamente.

            const campoPassword =
                document.getElementById(
                    "password-registro"
                );


            const password =
                campoPassword
                    ? campoPassword.value.trim()
                    : "";


            const tipoUsuario =
                document.getElementById(
                    "tipo-usuario"
                );


            // MENSAJES DE ERROR

            const errorRun =
                document.getElementById(
                    "error-run"
                );


            const errorNombre =
                document.getElementById(
                    "error-nombre-registro"
                );


            const errorApellidos =
                document.getElementById(
                    "error-apellidos"
                );


            const errorCorreo =
                document.getElementById(
                    "error-correo-registro"
                );


            const errorPassword =
                document.getElementById(
                    "error-password-registro"
                );


            const errorRegion =
                document.getElementById(
                    "error-region"
                );


            const errorComuna =
                document.getElementById(
                    "error-comuna"
                );


            const errorDireccion =
                document.getElementById(
                    "error-direccion"
                );


            // LIMPIAR ERRORES

            errorRun.textContent = "";

            errorNombre.textContent = "";

            errorApellidos.textContent = "";

            errorCorreo.textContent = "";

            errorRegion.textContent = "";

            errorComuna.textContent = "";

            errorDireccion.textContent = "";


            if (errorPassword) {

                errorPassword.textContent = "";

            }


            let valido = true;


            // RUN

            if (run === "") {

                errorRun.textContent =
                    "El RUN es obligatorio.";

                valido = false;

            } else if (
                run.includes(".") ||
                run.includes("-")
            ) {

                errorRun.textContent =
                    "El RUN debe ingresarse sin puntos ni guion.";

                valido = false;

            } else if (!runValido(run)) {

                errorRun.textContent =
                    "El RUN ingresado no es válido.";

                valido = false;

            }


            // NOMBRE

            if (nombre === "") {

                errorNombre.textContent =
                    "El nombre es obligatorio.";

                valido = false;

            } else if (nombre.length > 50) {

                errorNombre.textContent =
                    "El nombre no puede superar 50 caracteres.";

                valido = false;

            }


            // APELLIDOS

            if (apellidos === "") {

                errorApellidos.textContent =
                    "Los apellidos son obligatorios.";

                valido = false;

            } else if (apellidos.length > 100) {

                errorApellidos.textContent =
                    "Los apellidos no pueden superar 100 caracteres.";

                valido = false;

            }


            // CORREO

            if (correo === "") {

                errorCorreo.textContent =
                    "El correo es obligatorio.";

                valido = false;

            } else if (correo.length > 100) {

                errorCorreo.textContent =
                    "El correo no puede superar 100 caracteres.";

                valido = false;

            } else if (!emailValido(correo)) {

                errorCorreo.textContent =
                    "Solo se permiten correos @duoc.cl, @profesor.duoc.cl o @gmail.com.";

                valido = false;

            }


            // CONTRASEÑA
            // Solo se valida si existe el campo.

            if (campoPassword) {

                if (password === "") {

                    errorPassword.textContent =
                        "La contraseña es obligatoria.";

                    valido = false;

                } else if (
                    password.length < 4 ||
                    password.length > 10
                ) {

                    errorPassword.textContent =
                        "La contraseña debe tener entre 4 y 10 caracteres.";

                    valido = false;

                }

            }


            // TIPO DE USUARIO ADMIN

            if (
                tipoUsuario &&
                tipoUsuario.value === ""
            ) {

                alert(
                    "Debe seleccionar un tipo de usuario."
                );

                valido = false;

            }


            // REGIÓN

            if (region === "") {

                errorRegion.textContent =
                    "Debe seleccionar una región.";

                valido = false;

            }


            // COMUNA

            if (comuna === "") {

                errorComuna.textContent =
                    "Debe seleccionar una comuna.";

                valido = false;

            }


            // DIRECCIÓN

            if (direccion === "") {

                errorDireccion.textContent =
                    "La dirección es obligatoria.";

                valido = false;

            } else if (
                direccion.length > 300
            ) {

                errorDireccion.textContent =
                    "La dirección no puede superar 300 caracteres.";

                valido = false;

            }


            // TODO CORRECTO

            if (valido) {

                alert(
                    "Usuario registrado correctamente."
                );


                formulario.reset();


                const comunaSelect =
                    document.getElementById(
                        "comuna"
                    );


                if (comunaSelect) {

                    comunaSelect.innerHTML =

                        '<option value="">Seleccione una comuna</option>';

                }

            }

        }
    );

}


// ==========================================
// CONTACTO
// ==========================================

function prepararContacto() {

    const formulario =
        document.getElementById("form-contacto");


    if (!formulario) {

        return;
    }


    formulario.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            const nombre =
                document
                    .getElementById("nombre-contacto")
                    .value
                    .trim();


            const correo =
                document
                    .getElementById("correo-contacto")
                    .value
                    .trim();


            const comentario =
                document
                    .getElementById("comentario-contacto")
                    .value
                    .trim();


            const errorNombre =
                document.getElementById(
                    "error-nombre-contacto"
                );


            const errorCorreo =
                document.getElementById(
                    "error-correo-contacto"
                );


            const errorComentario =
                document.getElementById(
                    "error-comentario-contacto"
                );


            errorNombre.textContent = "";

            errorCorreo.textContent = "";

            errorComentario.textContent = "";


            let valido = true;


            // NOMBRE

            if (nombre === "") {

                errorNombre.textContent =
                    "El nombre es obligatorio.";

                valido = false;

            } else if (nombre.length > 100) {

                errorNombre.textContent =
                    "El nombre no puede superar los 100 caracteres.";

                valido = false;

            }


            // CORREO
            // En contacto puede quedar vacío.

            if (correo !== "") {

                if (correo.length > 100) {

                    errorCorreo.textContent =
                        "El correo no puede superar los 100 caracteres.";

                    valido = false;

                } else if (
                    !emailValido(correo)
                ) {

                    errorCorreo.textContent =
                        "Solo se permiten correos @duoc.cl, @profesor.duoc.cl o @gmail.com.";

                    valido = false;

                }

            }


            // COMENTARIO

            if (comentario === "") {

                errorComentario.textContent =
                    "El comentario es obligatorio.";

                valido = false;

            } else if (
                comentario.length > 500
            ) {

                errorComentario.textContent =
                    "El comentario no puede superar los 500 caracteres.";

                valido = false;

            }


            if (valido) {

                alert(
                    "Mensaje enviado correctamente."
                );


                formulario.reset();

            }

        }
    );

}


// ==========================================
// NUEVO PRODUCTO ADMIN
// ==========================================

function prepararNuevoProducto() {

    const formulario =
        document.getElementById("form-producto");


    if (!formulario) {

        return;
    }


    formulario.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            const codigo =
                document
                    .getElementById("codigo-producto")
                    .value
                    .trim();


            const nombre =
                document
                    .getElementById("nombre-producto")
                    .value
                    .trim();


            const descripcion =
                document
                    .getElementById("descripcion-producto")
                    .value
                    .trim();


            const precio =
                document
                    .getElementById("precio-producto")
                    .value;


            const stock =
                document
                    .getElementById("stock-producto")
                    .value;


            const stockCritico =
                document
                    .getElementById("stock-critico")
                    .value;


            const categoria =
                document
                    .getElementById("categoria-producto")
                    .value;


            const errorCodigo =
                document.getElementById(
                    "error-codigo-producto"
                );


            const errorNombre =
                document.getElementById(
                    "error-nombre-producto"
                );


            const errorDescripcion =
                document.getElementById(
                    "error-descripcion-producto"
                );


            const errorPrecio =
                document.getElementById(
                    "error-precio-producto"
                );


            const errorStock =
                document.getElementById(
                    "error-stock-producto"
                );


            const errorStockCritico =
                document.getElementById(
                    "error-stock-critico"
                );


            const errorCategoria =
                document.getElementById(
                    "error-categoria-producto"
                );


            // LIMPIAR ERRORES

            errorCodigo.textContent = "";

            errorNombre.textContent = "";

            errorDescripcion.textContent = "";

            errorPrecio.textContent = "";

            errorStock.textContent = "";

            errorStockCritico.textContent = "";

            errorCategoria.textContent = "";


            let valido = true;


            // CÓDIGO

            if (codigo === "") {

                errorCodigo.textContent =
                    "El código es obligatorio.";

                valido = false;

            } else if (
                codigo.length < 3
            ) {

                errorCodigo.textContent =
                    "El código debe tener mínimo 3 caracteres.";

                valido = false;

            }


            // NOMBRE

            if (nombre === "") {

                errorNombre.textContent =
                    "El nombre es obligatorio.";

                valido = false;

            } else if (
                nombre.length > 100
            ) {

                errorNombre.textContent =
                    "El nombre no puede superar 100 caracteres.";

                valido = false;

            }


            // DESCRIPCIÓN

            if (
                descripcion.length > 500
            ) {

                errorDescripcion.textContent =
                    "La descripción no puede superar 500 caracteres.";

                valido = false;

            }


            // PRECIO

            if (precio === "") {

                errorPrecio.textContent =
                    "El precio es obligatorio.";

                valido = false;

            } else if (
                Number(precio) < 0
            ) {

                errorPrecio.textContent =
                    "El precio no puede ser negativo.";

                valido = false;

            }


            // STOCK

            if (stock === "") {

                errorStock.textContent =
                    "El stock es obligatorio.";

                valido = false;

            } else if (
                Number(stock) < 0 ||
                !Number.isInteger(Number(stock))
            ) {

                errorStock.textContent =
                    "El stock debe ser un número entero igual o mayor a 0.";

                valido = false;

            }


            // STOCK CRÍTICO

            if (
                stockCritico !== "" &&
                (
                    Number(stockCritico) < 0 ||
                    !Number.isInteger(
                        Number(stockCritico)
                    )
                )
            ) {

                errorStockCritico.textContent =
                    "El stock crítico debe ser un número entero igual o mayor a 0.";

                valido = false;

            }


            // CATEGORÍA

            if (categoria === "") {

                errorCategoria.textContent =
                    "Debe seleccionar una categoría.";

                valido = false;

            }


            if (valido) {

                alert(
                    "Producto registrado correctamente."
                );


                formulario.reset();

            }

        }
    );

}


// ==========================================
// CARGAR FUNCIONES AL ABRIR LA PÁGINA
// ==========================================

document.addEventListener(
    "DOMContentLoaded",
    function() {

        mostrarProductos();

        mostrarCarrito();

        cargarRegiones();

        prepararLogin();

        prepararRegistro();

        prepararContacto();

        prepararNuevoProducto();

    }
);