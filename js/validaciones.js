// ==========================================
// FACTORY.IO - VALIDACIONES BÁSICAS
// ==========================================


// ==========================================
// CORREO
// ==========================================

function correoValido(correo) {

    if (
        correo.endsWith("@duoc.cl") ||
        correo.endsWith("@profesor.duoc.cl") ||
        correo.endsWith("@gmail.com")
    ) {
        return true;
    }

    return false;
}


// ==========================================
// PRODUCTOS
// ==========================================

const productos = [

    {
        nombre: "Audífonos Bluetooth",
        precio: 19990,
        imagen: "https://placehold.co/200x150?text=Audifonos",
        detalle: "detalle-producto.html#audifonos"
    },

    {
        nombre: "Teclado Gamer",
        precio: 24990,
        imagen: "https://placehold.co/200x150?text=Teclado",
        detalle: "detalle-producto.html#teclado"
    },

    {
        nombre: "Mouse Inalámbrico",
        precio: 12990,
        imagen: "https://placehold.co/200x150?text=Mouse",
        detalle: "detalle-producto.html#mouse"
    },

    {
        nombre: "Parlante Bluetooth",
        precio: 29990,
        imagen: "https://placehold.co/200x150?text=Parlante",
        detalle: "detalle-producto.html#parlante"
    }

];


// MOSTRAR PRODUCTOS

function mostrarProductos() {

    let lista = document.getElementById("lista-productos");

    if (lista == null) {
        return;
    }

    lista.innerHTML = "";

    productos.forEach(function(producto) {

        lista.innerHTML += `

            <article>

                <h3>${producto.nombre}</h3>

                <img
                    src="${producto.imagen}"
                    alt="${producto.nombre}"
                    width="200">

                <p>
                    Precio:
                    $${producto.precio.toLocaleString("es-CL")}
                </p>

                <a href="${producto.detalle}">
                    Ver detalle
                </a>

                <button onclick="agregarAlCarrito('${producto.nombre}', ${producto.precio})">
                    Agregar al carrito
                </button>

            </article>

        `;

    });

}


// ==========================================
// CARRITO
// ==========================================

function agregarAlCarrito(nombre, precio) {

    let carrito =
        JSON.parse(localStorage.getItem("carrito")) || [];

    let producto = {

        nombre: nombre,
        precio: precio

    };

    carrito.push(producto);

    localStorage.setItem(
        "carrito",
        JSON.stringify(carrito)
    );

    alert(nombre + " agregado al carrito");
}


// MOSTRAR CARRITO

function mostrarCarrito() {

    let lista =
        document.getElementById("lista-carrito");

    let totalTexto =
        document.getElementById("total");


    if (lista == null) {
        return;
    }


    let carrito =
        JSON.parse(localStorage.getItem("carrito")) || [];


    lista.innerHTML = "";

    let total = 0;


    carrito.forEach(function(producto, posicion) {

        lista.innerHTML += `

            <article>

                <h3>${producto.nombre}</h3>

                <p>
                    Precio:
                    $${producto.precio.toLocaleString("es-CL")}
                </p>

                <button onclick="eliminarProducto(${posicion})">
                    Eliminar
                </button>

            </article>

        `;

        total = total + producto.precio;

    });


    totalTexto.innerHTML =
        "Total: $" + total.toLocaleString("es-CL");

}


// ELIMINAR PRODUCTO

function eliminarProducto(posicion) {

    let carrito =
        JSON.parse(localStorage.getItem("carrito")) || [];

    carrito.splice(posicion, 1);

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
// LOGIN
// ==========================================

let formularioLogin =
    document.getElementById("form-login");


if (formularioLogin != null) {

    formularioLogin.addEventListener(
        "submit",
        function(evento) {

            evento.preventDefault();


            let correo =
                document
                .getElementById("correo-login")
                .value;


            let password =
                document
                .getElementById("password-login")
                .value;


            let errorCorreo =
                document
                .getElementById("error-correo-login");


            let errorPassword =
                document
                .getElementById("error-password-login");


            errorCorreo.innerHTML = "";

            errorPassword.innerHTML = "";


            let correcto = true;


            // CORREO

            if (correo == "") {

                errorCorreo.innerHTML =
                    "El correo es obligatorio.";

                correcto = false;

            }

            else if (!correoValido(correo)) {

                errorCorreo.innerHTML =
                    "Correo no permitido.";

                correcto = false;

            }


            // CONTRASEÑA

            if (password == "") {

                errorPassword.innerHTML =
                    "La contraseña es obligatoria.";

                correcto = false;

            }

            else if (
                password.length < 4 ||
                password.length > 10
            ) {

                errorPassword.innerHTML =
                    "Debe tener entre 4 y 10 caracteres.";

                correcto = false;

            }


            if (correcto == true) {

                alert("Inicio de sesión correcto.");

                formularioLogin.reset();

            }

        }
    );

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
        "Viña del Mar"
    ],

    "Biobío": [
        "Concepción",
        "Talcahuano"
    ]

};


let region =
    document.getElementById("region");

let comuna =
    document.getElementById("comuna");


if (region != null && comuna != null) {

    for (let nombreRegion in regiones) {

        region.innerHTML += `

            <option value="${nombreRegion}">
                ${nombreRegion}
            </option>

        `;

    }


    region.addEventListener(
        "change",
        function() {

            comuna.innerHTML =
                '<option value="">Seleccione una comuna</option>';


            let regionElegida =
                region.value;


            if (regionElegida != "") {

                regiones[regionElegida].forEach(
                    function(nombreComuna) {

                        comuna.innerHTML += `

                            <option value="${nombreComuna}">
                                ${nombreComuna}
                            </option>

                        `;

                    }
                );

            }

        }
    );

}


// ==========================================
// REGISTRO
// ==========================================

let formularioRegistro =
    document.getElementById("form-registro");


if (formularioRegistro != null) {

    formularioRegistro.addEventListener(
        "submit",
        function(evento) {

            evento.preventDefault();


            let run =
                document.getElementById("run").value;

            let nombre =
                document.getElementById("nombre-registro").value;

            let apellidos =
                document.getElementById("apellidos").value;

            let correo =
                document.getElementById("correo-registro").value;

            let direccion =
                document.getElementById("direccion").value;


            let campoPassword =
                document.getElementById("password-registro");


            let correcto = true;


            // RUN

            if (run == "") {

                document
                .getElementById("error-run")
                .innerHTML =
                "El RUN es obligatorio.";

                correcto = false;

            }

            else if (
                run.length < 7 ||
                run.length > 9
            ) {

                document
                .getElementById("error-run")
                .innerHTML =
                "El RUN debe tener entre 7 y 9 caracteres.";

                correcto = false;

            }

            else if (
                run.includes(".") ||
                run.includes("-")
            ) {

                document
                .getElementById("error-run")
                .innerHTML =
                "Ingresa el RUN sin puntos ni guion.";

                correcto = false;

            }

            else {

                document
                .getElementById("error-run")
                .innerHTML = "";

            }


            // NOMBRE

            if (nombre == "") {

                document
                .getElementById("error-nombre-registro")
                .innerHTML =
                "El nombre es obligatorio.";

                correcto = false;

            }

            else {

                document
                .getElementById("error-nombre-registro")
                .innerHTML = "";

            }


            // APELLIDOS

            if (apellidos == "") {

                document
                .getElementById("error-apellidos")
                .innerHTML =
                "Los apellidos son obligatorios.";

                correcto = false;

            }

            else {

                document
                .getElementById("error-apellidos")
                .innerHTML = "";

            }


            // CORREO

            if (correo == "") {

                document
                .getElementById("error-correo-registro")
                .innerHTML =
                "El correo es obligatorio.";

                correcto = false;

            }

            else if (!correoValido(correo)) {

                document
                .getElementById("error-correo-registro")
                .innerHTML =
                "Correo no permitido.";

                correcto = false;

            }

            else {

                document
                .getElementById("error-correo-registro")
                .innerHTML = "";

            }


            // CONTRASEÑA
            // Solo si existe el campo

            if (campoPassword != null) {

                let password =
                    campoPassword.value;


                if (
                    password.length < 4 ||
                    password.length > 10
                ) {

                    document
                    .getElementById("error-password-registro")
                    .innerHTML =
                    "Debe tener entre 4 y 10 caracteres.";

                    correcto = false;

                }

                else {

                    document
                    .getElementById("error-password-registro")
                    .innerHTML = "";

                }

            }


            // REGIÓN

            if (region.value == "") {

                document
                .getElementById("error-region")
                .innerHTML =
                "Selecciona una región.";

                correcto = false;

            }

            else {

                document
                .getElementById("error-region")
                .innerHTML = "";

            }


            // COMUNA

            if (comuna.value == "") {

                document
                .getElementById("error-comuna")
                .innerHTML =
                "Selecciona una comuna.";

                correcto = false;

            }

            else {

                document
                .getElementById("error-comuna")
                .innerHTML = "";

            }


            // DIRECCIÓN

            if (direccion == "") {

                document
                .getElementById("error-direccion")
                .innerHTML =
                "La dirección es obligatoria.";

                correcto = false;

            }

            else {

                document
                .getElementById("error-direccion")
                .innerHTML = "";

            }


            if (correcto == true) {

                alert(
                    "Usuario registrado correctamente."
                );

                formularioRegistro.reset();

            }

        }
    );

}


// ==========================================
// CONTACTO
// ==========================================

let formularioContacto =
    document.getElementById("form-contacto");


if (formularioContacto != null) {

    formularioContacto.addEventListener(
        "submit",
        function(evento) {

            evento.preventDefault();


            let nombre =
                document
                .getElementById("nombre-contacto")
                .value;


            let correo =
                document
                .getElementById("correo-contacto")
                .value;


            let comentario =
                document
                .getElementById("comentario-contacto")
                .value;


            let correcto = true;


            // NOMBRE

            if (nombre == "") {

                document
                .getElementById("error-nombre-contacto")
                .innerHTML =
                "El nombre es obligatorio.";

                correcto = false;

            }

            else {

                document
                .getElementById("error-nombre-contacto")
                .innerHTML = "";

            }


            // CORREO

            if (
                correo != "" &&
                !correoValido(correo)
            ) {

                document
                .getElementById("error-correo-contacto")
                .innerHTML =
                "Correo no permitido.";

                correcto = false;

            }

            else {

                document
                .getElementById("error-correo-contacto")
                .innerHTML = "";

            }


            // COMENTARIO

            if (comentario == "") {

                document
                .getElementById("error-comentario-contacto")
                .innerHTML =
                "El comentario es obligatorio.";

                correcto = false;

            }

            else {

                document
                .getElementById("error-comentario-contacto")
                .innerHTML = "";

            }


            if (correcto == true) {

                alert(
                    "Mensaje enviado correctamente."
                );

                formularioContacto.reset();

            }

        }
    );

}


// ==========================================
// NUEVO PRODUCTO ADMIN
// ==========================================

let formularioProducto =
    document.getElementById("form-producto");


if (formularioProducto != null) {

    formularioProducto.addEventListener(
        "submit",
        function(evento) {

            evento.preventDefault();


            let codigo =
                document
                .getElementById("codigo-producto")
                .value;


            let nombre =
                document
                .getElementById("nombre-producto")
                .value;


            let precio =
                document
                .getElementById("precio-producto")
                .value;


            let stock =
                document
                .getElementById("stock-producto")
                .value;


            let categoria =
                document
                .getElementById("categoria-producto")
                .value;


            let correcto = true;


            if (codigo.length < 3) {

                document
                .getElementById("error-codigo-producto")
                .innerHTML =
                "El código debe tener mínimo 3 caracteres.";

                correcto = false;

            }


            if (nombre == "") {

                document
                .getElementById("error-nombre-producto")
                .innerHTML =
                "El nombre es obligatorio.";

                correcto = false;

            }


            if (precio == "") {

                document
                .getElementById("error-precio-producto")
                .innerHTML =
                "El precio es obligatorio.";

                correcto = false;

            }


            if (stock == "") {

                document
                .getElementById("error-stock-producto")
                .innerHTML =
                "El stock es obligatorio.";

                correcto = false;

            }


            if (categoria == "") {

                document
                .getElementById("error-categoria-producto")
                .innerHTML =
                "Selecciona una categoría.";

                correcto = false;

            }


            if (correcto == true) {

                alert(
                    "Producto registrado correctamente."
                );

                formularioProducto.reset();

            }

        }
    );

}


// ==========================================
// CARGAR PÁGINA
// ==========================================

document.addEventListener(
    "DOMContentLoaded",
    function() {

        mostrarProductos();

        mostrarCarrito();

    }
);