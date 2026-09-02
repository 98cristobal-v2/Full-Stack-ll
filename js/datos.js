/* ==========================================================================
   datos.js - Datos base de la tienda (productos, categorías, regiones)
   ========================================================================== */

// Arreglo de productos de la tienda
const PRODUCTOS = [
  {
    codigo: "P001",
    nombre: "Teclado Mecánico RGB",
    descripcion: "Teclado mecánico retroiluminado con switches rojos, ideal para gaming y trabajo.",
    precio: 29990,
    stock: 25,
    stockCritico: 5,
    categoria: "Perifericos",
    imagen: "img/producto-teclado.svg"
  },
  {
    codigo: "P002",
    nombre: "Mouse Inalámbrico",
    descripcion: "Mouse óptico inalámbrico de alta precisión con batería de larga duración.",
    precio: 14990,
    stock: 40,
    stockCritico: 8,
    categoria: "Perifericos",
    imagen: "img/producto-mouse.svg"
  },
  {
    codigo: "P003",
    nombre: "Monitor 24'' Full HD",
    descripcion: "Monitor LED de 24 pulgadas, resolución Full HD, ideal para oficina y hogar.",
    precio: 119990,
    stock: 12,
    stockCritico: 3,
    categoria: "Monitores",
    imagen: "img/producto-monitor.svg"
  },
  {
    codigo: "P004",
    nombre: "Audífonos Bluetooth",
    descripcion: "Audífonos inalámbricos con cancelación de ruido y micrófono integrado.",
    precio: 24990,
    stock: 30,
    stockCritico: 6,
    categoria: "Audio",
    imagen: "img/producto-audifonos.svg"
  },
  {
    codigo: "P005",
    nombre: "Silla Gamer",
    descripcion: "Silla ergonómica reclinable, ideal para largas jornadas frente al computador.",
    precio: 149990,
    stock: 8,
    stockCritico: 2,
    categoria: "Mobiliario",
    imagen: "img/producto-silla.svg"
  },
  {
    codigo: "P006",
    nombre: "Webcam Full HD",
    descripcion: "Cámara web con resolución 1080p, ideal para videollamadas y streaming.",
    precio: 19990,
    stock: 20,
    stockCritico: 4,
    categoria: "Perifericos",
    imagen: "img/producto-webcam.svg"
  }
];

// Categorías disponibles
const CATEGORIAS = ["Perifericos", "Monitores", "Audio", "Mobiliario"];

// Regiones y comunas de Chile (arreglo complementario para formularios)
const REGIONES = [
  {
    region: "Región Metropolitana",
    comunas: ["Santiago", "Providencia", "Las Condes", "Maipú", "Puente Alto"]
  },
  {
    region: "Valparaíso",
    comunas: ["Valparaíso", "Viña del Mar", "Quilpué", "San Antonio"]
  },
  {
    region: "Biobío",
    comunas: ["Concepción", "Talcahuano", "Los Ángeles", "Chillán"]
  },
  {
    region: "Los Lagos",
    comunas: ["Puerto Montt", "Osorno", "Castro"]
  },
  {
    region: "Antofagasta",
    comunas: ["Antofagasta", "Calama", "Tocopilla"]
  }
];

// Tipos de usuario del sistema
const TIPOS_USUARIO = ["Administrador", "Cliente", "Vendedor"];
