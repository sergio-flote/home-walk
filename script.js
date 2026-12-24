const prevButton = document.getElementById("prevButton");
const nextButton = document.getElementById("nextButton");
const imagen = document.getElementById("houseImage");
const roomName = document.getElementById("roomName");
const roomCounter = document.getElementById("roomCounter");
const ubicacion = document.getElementById("ubicacion");
const progreso = document.getElementById("progreso");
const porcentaje = document.getElementById("porcentaje");
const fullscreenButton = document.getElementById("fullscreenButton");
const mapa = document.getElementById("mapa");
const descripcion = document.getElementById("descripcion");
const conexiones = document.getElementById("conexiones");

const habitaciones = [
    {
        nombre: "Entrada principal",
        imagen: "Imagenes/casa.jpeg",
        descripcion: "Puerta de madera con vidrios, ventana grande deslizante en la parte de abajo para mascotas, cohcera electrica para un auto."
    },
    {
        nombre: "Sala",    
        imagen: "Imagenes/sala.jpeg",
        descripcion: "Espacio para tres sillones, mesa de centro y una pantalla."
    },
    {
        nombre: "Cocina",    
        imagen: "Imagenes/cocina.jpeg",
        descripcion: "Cocina equipada con barra para desayunar."
    },
    {
        nombre: "Comedor",    
        imagen: "Imagenes/comedor.jpeg",
        descripcion: "Comedor amplio para ocho personas."
    },
    {
        nombre: "Bano",    
        imagen: "Imagenes/bano.jpeg",
        descripcion: "Un bano completo independiente en planta baja."
    },
    {
        nombre: "Escaleras",    
        imagen: "Imagenes/escaleras.jpeg",
        descripcion: "Escaleras con pasamanos de aluminio y vidrio tipo hotel resort."
    }    
];

let indice = 0;

function actualizarHabitacion() {
    imagen.src = habitaciones[indice].imagen;
    const punto = document.getElementById("puntoInteractivo");

    punto.style.display = indice <= 1 ? "block" : "none";
    if (indice === 0) {
        punto.style.top = "55%";
        punto.style.left = "32%";
        punto.textContent = "🚪";

    } else if (indice === 1) {
        punto.style.top = "90%";
        punto.style.left = "50%";
        punto.textContent = "⬇️";
    }

    const flechaSalaCocina = document.getElementById("flechaSalaCocina");

    if (flechaSalaCocina) {
    flechaSalaCocina.style.display = indice === 1 ? "block" : "none";
}


    punto.onclick = function () {
        if (indice === 0) {
            irAHabitacion(1);
        } else if (indice === 1) {
            irAHabitacion(0);
        }
    };
    roomName.textContent = habitaciones[indice].nombre;
    ubicacion.textContent =
        "📍 Te encuentras en: " + habitaciones[indice].nombre;

    descripcion.textContent =
        habitaciones[indice].descripcion;
    
mapa.innerHTML = `
<h3>🏠 Recorrido</h3>

${habitaciones.map((habitacion, i) =>
    `<button
        onclick="irAHabitacion(${i})"
        style="
            display:block;
            width:100%;
            margin:5px 0;
            padding:8px;
            border:none;
            border-radius:6px;
            cursor:pointer;
            text-align:left;
            background:${i === indice ? '#2563eb' : '#f1f5f9'};
            color:${i === indice ? 'white' : 'black'};
            font-weight:${i === indice ? 'bold' : 'normal'};
        "
    >
        ${i === indice ? '➡️ ' : ''}
        ${habitacion.nombre}
    </button>`
).join("")}
`;

    roomCounter.textContent =
        `Habitacion ${indice + 1} de ${habitaciones.length}`;

    let porcentajeActual =
        ((indice + 1) / habitaciones.length) * 100;

    progreso.style.width = porcentajeActual + "%";

    porcentaje.textContent =
        Math.round(porcentajeActual) + "%";
    
    conexiones.innerHTML = `
    <h3>🚪 Conexiones disponibles</h3>
    <button onclick="irAHabitacion(1)">
        🚪 Ir a la Sala
    </button>
`;

document.querySelectorAll(".flecha-cocina").forEach(flecha =>
flecha.remove());

if (indice === 2) {
    const contenedorImagen = document.querySelector(".contenedor-imagen");

    contenedorImagen.querySelectorAll(".flecha-cocina").forEach(flecha => flecha.remove());

    contenedorImagen.insertAdjacentHTML("beforeend", `
        <button class="flecha-cocina" onclick="irAHabitacion(1)">
            ⬇️
        </button>
    `);
}

}

actualizarHabitacion();

nextButton.addEventListener("click", function () {

    indice++;

    if (indice >= habitaciones.length) {
        indice = 0;
    }

    actualizarHabitacion();

});

prevButton.addEventListener("click", function () {

    indice--;

    if (indice < 0) {
        indice = habitaciones.length - 1;
    }

    actualizarHabitacion();

});

fullscreenButton.addEventListener("click", function() {
    if (imagen.requestFullscreen) {
        imagen.requestFullscreen();
    }
});

function irAHabitacion(nuevoIndice) {
    indice = nuevoIndice;
    actualizarHabitacion();
}