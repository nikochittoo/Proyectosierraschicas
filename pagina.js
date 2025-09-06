// Inicializar mapa centrado en Córdoba, Argentina
var map = L.map('mapa', { keyboard: true }).setView([-31.291800373514466, -64.29298712208916], 14);

// Cargar mapa base de OpenStreetMap
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: 'Datos © OpenStreetMap contributors',
}).addTo(map);

document.getElementById('mapa').setAttribute('role', 'region');
document.getElementById('mapa').setAttribute('aria-label', 'Mapa de lugares accesibles en Villa Allende y Córdoba');

const lugares = [];
const markers = []; // Array para guardar marcadores
let leyendo = false;
let indexLectura = 0;
let sintesis = window.speechSynthesis;

// Función para hablar un texto
function hablar(texto) {
  if ('speechSynthesis' in window) {
    sintesis.cancel();
    const msg = new SpeechSynthesisUtterance(texto);
    sintesis.speak(msg);
  }
}

// Función para agregar lugares con color por tipo y TalkBack
function agregarLugar(lat, lng, tipo, descripcion) {
  let colores = {
    rampa: "#28a745",
    bano: "#007bff",
    senal: "#ffc107"
  };

  const marker = L.circleMarker([lat, lng], {
    radius: 8,
    color: colores[tipo] || "#000",
    fillColor: colores[tipo] || "#000",
    fillOpacity: 0.9
  }).addTo(map);

  marker.bindPopup(descripcion);
  marker.tipo = tipo;

  // TalkBack individual
  marker.on('add', () => {
    const icon = marker._icon;
    if (icon) {
      icon.setAttribute('tabindex', '0');
      icon.setAttribute('role', 'button');
      icon.setAttribute('aria-label', descripcion.replace(/<[^>]*>?/gm, ''));
      icon.addEventListener('click', () => hablar(descripcion.replace(/<[^>]*>?/gm, '')));
      icon.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          marker.openPopup();
          hablar(descripcion.replace(/<[^>]*>?/gm, ''));
        }
      });
    }
  });

  lugares.push({ tipo, descripcion: descripcion.replace(/<[^>]*>?/gm, '') });
  markers.push(marker);
}

// Función para leer lugares secuencialmente
function leerLugares() {
  if (!('speechSynthesis' in window)) return;

  if (leyendo) {
    sintesis.cancel();
    leyendo = false;
    return;
  }

  leyendo = true;

  function leerSiguiente() {
    if (!leyendo || indexLectura >= lugares.length) {
      indexLectura = 0;
      leyendo = false;
      return;
    }
    const msg = new SpeechSynthesisUtterance(lugares[indexLectura].descripcion);
    msg.onend = () => {
      indexLectura++;
      setTimeout(leerSiguiente, 1000);
    };
    sintesis.speak(msg);
  }

  leerSiguiente();
}

// Botón flotante para leer lugares
const btnLeer = L.control({ position: 'topright' });
btnLeer.onAdd = function() {
  const div = L.DomUtil.create('div', 'leaflet-bar leaflet-control leaflet-control-custom');
  div.innerHTML = '🔊 Leer Lugares';
  div.style.backgroundColor = '#005bbb';
  div.style.color = 'white';
  div.style.padding = '6px';
  div.style.cursor = 'pointer';
  div.style.borderRadius = '4px';
  div.style.fontSize = '14px';
  div.setAttribute('role', 'button');
  div.setAttribute('aria-label', 'Leer todos los lugares accesibles del mapa');

  div.onclick = () => leerLugares();
  return div;
};
btnLeer.addTo(map);

// ----------------------
// Agregar lugares
// ----------------------
agregarLugar(-31.4167, -64.1833, "rampa", "<b>Plaza San Martín</b><br>Acceso con rampa y baños adaptados.");
agregarLugar(-31.4201, -64.1888, "bano", "<b>Patio Olmos</b><br>Accesibilidad para sillas de ruedas.");
agregarLugar(-31.289974436488865, -64.29284337203143, "rampa", "<b>Polideportivo Villa Allende ´Atilio Minoldo´</b><br>Entrada accesible y estacionamiento adaptado.");
agregarLugar(-31.300127784857533, -64.2776128476208, "bano", "<b>Villa Allende Shopping</b><br>Accesibilidad para sillas de ruedas, rampas y baños adaptados.");
agregarLugar(-31.291414125332143, -64.2910800928713, "rampa", "<b>Banco Santander Rio</b><br>Acceso con rampa y baños adaptados.");
agregarLugar(-31.28290063809553, -64.29436664271236, "senal", "<b>Córdoba Golf Club</b><br>Señalización accesible y rampas.");
agregarLugar(-31.295544313813654, -64.2987414176782, "bano", "<b>Hospital Municipal Josefina Prieur</b><br>Entrada, estacionamiento y sanitarios accesibles.");
agregarLugar(-31.293116902731978, -64.29857802299871, "rampa", "<b>Iglesia Nuestra Señora del Carmen</b><br>Entrada y estacionamiento accesibles.");
agregarLugar(-31.291133893003362, -64.2925805789054, "rampa", "<b>Villa Allende Sport Club</b><br>Entrada accesible para personas en silla de ruedas.<br>Estacionamiento accesible para personas en silla de ruedas.");
agregarLugar(-31.29077925460754, -64.29292340881433, "bano", "<b>Rancho Tucumano</b><br>Entrada accesible para personas en silla de ruedas.<br>Espacio accesible para personas en silla de ruedas.<br>Sanitarios accesibles para personas en silla de ruedas.");
agregarLugar(-31.29045930795916, -64.29312640020146, "rampa", "<b>Lo De Jacinto</b><br>Entrada accesible para personas en silla de ruedas.<br>Estacionamiento accesible para personas en silla de ruedas.");
agregarLugar(-31.29109958071694, -64.29278445821521, "rampa", "<b>Macro Villa Allende</b><br>Entrada accesible para personas en silla de ruedas.<br>Estacionamiento accesible para personas en silla de ruedas.");
agregarLugar(-31.291673002201247, -64.29221887048726, "rampa", "<b>Biblioteca Municipal Villa Allende Libro Abierto</b><br>Entrada accesible para personas en silla de ruedas.");
agregarLugar(-31.291493793830607, -64.29172018518243, "rampa", "<b>Banco Santander Río</b><br>Entrada accesible para personas en silla de ruedas.<br>Estacionamiento accesible para personas en silla de ruedas.");
agregarLugar(-31.288954533803903, -64.29276396558546, "bano", "<b>Inmigrantes Restaurante</b><br>Entrada accesible para personas en silla de ruedas.<br>Espacio accesible para personas en silla de ruedas.<br>Sanitarios accesibles para personas en silla de ruedas.");
agregarLugar(-31.29193080221572, -64.29297762734889, "bano", "<b>Casa de la Cultura Villa Allende</b><br>Entrada accesible para personas en silla de ruedas.<br>Estacionamiento accesible para personas en silla de ruedas.<br>Sanitarios accesibles para personas en silla de ruedas.");

// ----------------------
// Modo alto contraste
// ----------------------
const btnAccesible = document.getElementById('btn-accesible');
btnAccesible.addEventListener('click', () => {
  document.body.classList.toggle('alto-contraste');
  document.querySelector('header').classList.toggle('alto-contraste');
  document.querySelector('.nav').classList.toggle('alto-contraste');
  document.querySelector('#mapa').classList.toggle('alto-contraste');
  document.querySelector('form').classList.toggle('alto-contraste');

  // Agregar alto contraste a la sección de filtros
  const infoFiltros = document.getElementById('info');
  if (infoFiltros) infoFiltros.classList.toggle('alto-contraste');

  // Agregar alto contraste a cada tarjeta de accesibilidad
  const tarjetas = document.querySelectorAll('.tarjeta-accesibilidad');
  tarjetas.forEach(tarjeta => tarjeta.classList.toggle('alto-contraste'));
});

// ----------------------
// Filtrado por tarjetas de accesibilidad
// ----------------------
const tarjetas = document.querySelectorAll('.tarjeta-accesibilidad');

tarjetas.forEach(tarjeta => {
  tarjeta.setAttribute('tabindex', '0'); 
  tarjeta.setAttribute('role', 'button');

  function activarFiltro() {
    const tipo = tarjeta.dataset.accesibilidad; // 1, 2, 3
    const tipoMap = { "1": "senal", "2": "bano", "3": "rampa" };
    const tipoSeleccionado = tipoMap[tipo];

    markers.forEach(marker => {
      if (marker.tipo === tipoSeleccionado) {
        marker.addTo(map);
      } else {
        map.removeLayer(marker);
      }
    });

    tarjetas.forEach(t => t.classList.remove('activa'));
    tarjeta.classList.add('activa');
  }

  tarjeta.addEventListener('click', activarFiltro);
  tarjeta.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' || e.key === ' ') activarFiltro();
  });
});

// Función opcional para mostrar todos los marcadores
function mostrarTodos() {
  markers.forEach(marker => marker.addTo(map));
}

console.log("Mapa accesible cargado con filtrado por tarjetas, TalkBack, alto contraste y zoom.");
