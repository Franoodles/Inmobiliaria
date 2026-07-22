// =============================
// Arreglos de propiedades
// =============================
const propiedades_venta = [
  {
    nombre: "Casona Francia 390",
    src: "./assets/img/Temuco 390.jpg",
    descripcion: "Mítica casona ubicada en el corazón de Temuco",
    ubicacion: "Francia 390, Temuco",
    habitaciones: 8,
    costo: 350000000,
    smoke: false,
    pets: true
  },
  {
    nombre: "Magna arquitectura de los 80's",
    src: "./assets/img/Chillan 1939.jpg",
    descripcion: "Casa con un diseño trepidante en su interior",
    ubicacion: "Chillán 193, Chillán",
    habitaciones: 5,
    costo: 120000000,
    smoke: true,
    pets: false
  },
  {
    nombre: "Parcela en Colchagua de terror",
    src: "./assets/img/Colchagua 12.jpg",
    descripcion: "Gran terreno con piscina de aguas dudodas.",
    ubicacion: "Colchagua, San Fernando",
    habitaciones: 6,
    costo: 450000000,
    smoke: true,
    pets: true
  },
  {
    nombre: "Casona colonial embrujada",
    src: "./assets/img/Bulnes 100.webp",
    descripcion: "Sé parte del 1800 y adéntrate en esta misteriosa propiedad",
    ubicacion: "Bulnes, Ñuble",
    habitaciones: 5,
    costo: 95000000,
    smoke: false,
    pets: false
  }
];

const propiedades_alquiler = [
  {
    nombre: "Casa abandonada del terror",
    src: "./assets/img/Quillota 3.webp",
    descripcion: "Anímate a conocer una nueva dimensión de terror",
    ubicacion: "Quillota, Valparaíso",
    habitaciones: 3,
    costo: 550000,
    smoke: false,
    pets: true
  },
  {
    nombre: "Mítica casa abandonada de Santiago",
    src: "./assets/img/Santiago X.avif",
    descripcion: "Casa de 2 pisos, muchas habitaciones para perderse.",
    ubicacion: "Santiago, Santiago",
    habitaciones: 4,
    costo: 680000,
    smoke: true,
    pets: false
  },
  {
    nombre: "Casa milenaria en pleno Concepción",
    src: "./assets/img/PDV.jpg",
    descripcion: "Ideal para los que buscan cazar misterios en la noche.",
    ubicacion: "Pedro de Valdivia, Concepción",
    habitaciones: 5,
    costo: 400000,
    smoke: false,
    pets: false
  },
  {
    nombre: "Casa en La Reina",
    src: "./assets/img/LaReina.jpg",
    descripcion: "Amplios espacios para descubrir hasta el último misterio de esta propiedad",
    ubicacion: "La Reina, Santiago",
    habitaciones: 6,
    costo: 800000,
    smoke: true,
    pets: true
  }
];

// =============================
// Función para renderizar propiedades
// =============================
function renderizarPropiedades(lista, contenedorId, limite = null) {
  const contenedor = document.getElementById(contenedorId);
  if (!contenedor) return; // seguridad por si el id no existe
  contenedor.innerHTML = "";

  const propiedades = limite ? lista.slice(0, limite) : lista;

  propiedades.forEach(prop => {
    const template = `
      <div class="propiedad">
        <img src="${prop.src}" alt="${prop.nombre}">
        <h3>${prop.nombre}</h3>
        <p>${prop.descripcion}</p>
        <p><strong>Ubicación:</strong> ${prop.ubicacion}</p>
        <p><strong>Habitaciones:</strong> ${prop.habitaciones}</p>
        <p><strong>Precio:</strong> $${prop.costo.toLocaleString()}</p>
        <p>${prop.smoke ? "🚬 Se permite fumar" : "🚭 No se permite fumar"}</p>
        <p>${prop.pets ? "🐶 Se permiten mascotas" : "❌ No se permiten mascotas"}</p>
      </div>
    `;
    contenedor.innerHTML += template;
  });
}

// Ejecutar renderizado al cargar la página
renderizarPropiedades(propiedades_venta, "venta", 3);
renderizarPropiedades(propiedades_alquiler, "alquiler", 3);