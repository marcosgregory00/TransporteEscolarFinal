var configuracionRutas = {
  "todas": {
    titulo: "Mapa General de Cobertura (La Paz y El Alto)",
    limite: "Vista general: Mostrando las 4 rutas y sus límites de calle A a calle B.",
    bbox: "-68.1750,-16.5250,-68.1050,-16.4850",
    mapsUrl: "https://www.google.com/maps?q=-16.5000,-68.1250"
  },
  "Plaza Triangular": {
    titulo: "Ruta 1: Plaza Triangular → Plaza San Francisco",
    limite: "Límite Ruta 1: Desde Plaza Triangular (Av. Busch / C. Díaz Romero) hasta Plaza San Francisco (Av. Mariscal Santa Cruz).",
    bbox: "-68.1420,-16.5120,-68.1140,-16.4920",
    mapsUrl: "https://www.google.com/maps/dir/-16.5065,-68.1208/-16.4959,-68.1372"
  },
  "UNIVALLE": {
    titulo: "Ruta 2: Av. 6 de Agosto → Campus UNIVALLE",
    limite: "Límite Ruta 2: Desde Av. 6 de Agosto / Calle Campos (Sopocachi) hasta Campus UNIVALLE (Av. Argentina / Calle Cuba).",
    bbox: "-68.1320,-16.5150,-68.1150,-16.4980",
    mapsUrl: "https://www.google.com/maps/dir/-16.5115,-68.1265/-16.5038,-68.1214"
  },
  "Terminal de Buses": {
    titulo: "Ruta 3: Terminal de Buses → Plaza del Estudiante",
    limite: "Límite Ruta 3: Desde Terminal de Buses (Av. Perú / Calle Uruguay) hasta Plaza del Estudiante (Av. Villazón).",
    bbox: "-68.1440,-16.5060,-68.1270,-16.4860",
    mapsUrl: "https://www.google.com/maps/dir/-16.4889,-68.1388/-16.5032,-68.1319"
  },
 "Corredor Ceja / Autopista": {
    titulo: "Ruta 4 (En Pruebas): La Ceja El Alto → Plaza San Francisco",
    limite: "Límite Ruta 4 (En Pruebas): Desde La Ceja El Alto (Av. 6 de Marzo / Calle 1) hasta Plaza San Francisco (Av. Montes).",
    bbox: "-68.1720,-16.5100,-68.1320,-16.4880",
    mapsUrl: "https://www.google.com/maps/dir/-16.5048,-68.1636/-16.4959,-68.1372"
  }
};

var paradasPorRuta = [
  // Ruta 1: Plaza Triangular
  { ruta: "Plaza Triangular", orden: 1, parada: "Plaza Triangular", referencia: "Av. Busch y Calle Díaz Romero (Inicio)", limite: "Plaza Triangular → Plaza San Francisco", minutos: "0 min", lat: -16.5065, lng: -68.1208 },
  { ruta: "Plaza Triangular", orden: 2, parada: "Estadio Hernando Siles", referencia: "Calle Hugo Estrada / Miraflores", limite: "Plaza Triangular → Plaza San Francisco", minutos: "6 min", lat: -16.4996, lng: -68.1227 },
  { ruta: "Plaza Triangular", orden: 3, parada: "Av. Camacho", referencia: "Av. Camacho esquina Calle Bueno", limite: "Plaza Triangular → Plaza San Francisco", minutos: "12 min", lat: -16.4983, lng: -68.1326 },
  { ruta: "Plaza Triangular", orden: 4, parada: "Plaza San Francisco", referencia: "Av. Mariscal Santa Cruz (Fin)", limite: "Plaza Triangular → Plaza San Francisco", minutos: "18 min", lat: -16.4959, lng: -68.1372 },

  // Ruta 2: UNIVALLE
  { ruta: "UNIVALLE", orden: 1, parada: "Av. 6 de Agosto y C. Campos", referencia: "Sopocachi (Inicio)", limite: "Av. 6 de Agosto → Campus UNIVALLE", minutos: "0 min", lat: -16.5115, lng: -68.1265 },
  { ruta: "UNIVALLE", orden: 2, parada: "Plaza Isabel la Católica", referencia: "Av. Arce y Calle Goitia", limite: "Av. 6 de Agosto → Campus UNIVALLE", minutos: "5 min", lat: -16.5092, lng: -68.1243 },
  { ruta: "UNIVALLE", orden: 3, parada: "Puente de las Américas", referencia: "Conexión Sopocachi – Miraflores", limite: "Av. 6 de Agosto → Campus UNIVALLE", minutos: "10 min", lat: -16.5068, lng: -68.1221 },
  { ruta: "UNIVALLE", orden: 4, parada: "Campus UNIVALLE", referencia: "Av. Argentina y Calle Cuba (Fin)", limite: "Av. 6 de Agosto → Campus UNIVALLE", minutos: "16 min", lat: -16.5038, lng: -68.1214 },

  // Ruta 3: Terminal de Buses
  { ruta: "Terminal de Buses", orden: 1, parada: "Terminal de Buses La Paz", referencia: "Av. Perú y Calle Uruguay (Inicio)", limite: "Terminal de Buses → Plaza del Estudiante", minutos: "0 min", lat: -16.4889, lng: -68.1388 },
  { ruta: "Terminal de Buses", orden: 2, parada: "Av. Montes", referencia: "Av. Montes altura Calle Bozo", limite: "Terminal de Buses → Plaza del Estudiante", minutos: "7 min", lat: -16.4932, lng: -68.1379 },
  { ruta: "Terminal de Buses", orden: 3, parada: "El Prado", referencia: "Av. 16 de Julio y Calle Campero", limite: "Terminal de Buses → Plaza del Estudiante", minutos: "13 min", lat: -16.4998, lng: -68.1341 },
  { ruta: "Terminal de Buses", orden: 4, parada: "Plaza del Estudiante", referencia: "Av. Villazón (Fin)", limite: "Terminal de Buses → Plaza del Estudiante", minutos: "18 min", lat: -16.5032, lng: -68.1319 },

  // Ruta 4: Corredor Ceja / Autopista (Sugerida)
  { ruta: "Corredor Ceja / Autopista", orden: 1, parada: "La Ceja — Calle 1", referencia: "Av. 6 de Marzo y Calle 1 (Inicio)", limite: "La Ceja El Alto → Plaza San Francisco", minutos: "0 min", lat: -16.5048, lng: -68.1636 },
  { ruta: "Corredor Ceja / Autopista", orden: 2, parada: "Peaje Autopista", referencia: "Autopista La Paz–El Alto", limite: "La Ceja El Alto → Plaza San Francisco", minutos: "8 min", lat: -16.4992, lng: -68.1518 },
  { ruta: "Corredor Ceja / Autopista", orden: 3, parada: "Av. Perú / Viaducto", referencia: "Ingreso zona norte La Paz", limite: "La Ceja El Alto → Plaza San Francisco", minutos: "16 min", lat: -16.4905, lng: -68.1394 },
  { ruta: "Corredor Ceja / Autopista", orden: 4, parada: "Plaza San Francisco", referencia: "Av. Montes / Centro (Fin)", limite: "La Ceja El Alto → Plaza San Francisco", minutos: "22 min", lat: -16.4959, lng: -68.1372 }
];

function renderizarTablaRutas(rutaSeleccionada) {
  var cuerpo = document.getElementById("cuerpo-tabla-intro-rutas");
  var contador = document.getElementById("contador-paradas-intro");
  var subtitulo = document.getElementById("subtitulo-tabla-rutas");
  var detalleLimite = document.getElementById("detalle-limite-seleccionado");
  var tituloMapa = document.getElementById("titulo-mapa-ruta");
  var iframeMapa = document.getElementById("iframe-mapa-rutas");
  var enlaceMaps = document.getElementById("enlace-maps-externo");

  if (!cuerpo) {
    return;
  }

  var filtradas = paradasPorRuta.filter(function (item) {
    return rutaSeleccionada === "todas" || item.ruta === rutaSeleccionada;
  });

  cuerpo.innerHTML = "";

  filtradas.forEach(function (item) {
    var fila = document.createElement("tr");
    var esSugerida = item.ruta === "Corredor Ceja / Autopista";
    var badgeRuta = esSugerida
      ? '<span class="badge badge-oro">' + item.ruta + "</span>"
      : '<span class="badge bg-dark">' + item.ruta + "</span>";

    fila.innerHTML =
      "<td>" + badgeRuta + "</td>" +
      "<td><strong>" + item.orden + "</strong></td>" +
      "<td><strong>" + item.parada + "</strong></td>" +
      "<td>" + item.referencia + "</td>" +
      "<td class='small text-muted'>" + item.limite + "</td>" +
      "<td><span class='badge bg-light text-dark border'>" + item.minutos + "</span></td>" +
      "<td><a class='btn btn-sm btn-outline-primary' href='https://www.google.com/maps?q=" +
      item.lat + "," + item.lng + "' target='_blank' rel='noopener noreferrer'>Ver</a></td>";

    cuerpo.appendChild(fila);
  });

  if (contador) {
    contador.textContent = filtradas.length + (filtradas.length === 1 ? " parada mostrada" : " paradas mostradas");
  }
  if (subtitulo) {
    subtitulo.textContent = rutaSeleccionada === "todas"
      ? "Mostrando las 16 paradas de las 4 rutas"
      : "Mostrando paradas de: " + rutaSeleccionada;
  }

  var info = configuracionRutas[rutaSeleccionada] || configuracionRutas["todas"];
  if (detalleLimite) {
    detalleLimite.textContent = info.limite;
  }
  if (tituloMapa) {
    tituloMapa.textContent = info.titulo;
  }
  if (iframeMapa) {
    iframeMapa.src = "https://www.openstreetmap.org/export/embed.html?bbox=" + encodeURIComponent(info.bbox) + "&layer=mapnik";
  }
  if (enlaceMaps) {
    enlaceMaps.href = info.mapsUrl;
  }
}

function inicializarIntroduccion() {
  var enlacesRegistro = document.querySelectorAll('a[href*="modo=registro"]');
  var estado = document.getElementById("estado-introduccion");

  for (var i = 0; i < enlacesRegistro.length; i++) {
    enlacesRegistro[i].addEventListener("click", function () {
      if (estado) {
        estado.textContent = "Redirigiendo al formulario de registro y acceso...";
      }
    });
  }

  var botonesFiltro = document.querySelectorAll(".boton-ruta-filtro");
  for (var j = 0; j < botonesFiltro.length; j++) {
    botonesFiltro[j].addEventListener("click", function () {
      for (var k = 0; k < botonesFiltro.length; k++) {
        botonesFiltro[k].classList.remove("btn-amarillo");
        botonesFiltro[k].classList.add("btn-outline-dark");
      }
      this.classList.remove("btn-outline-dark");
      this.classList.add("btn-amarillo");

      var ruta = this.getAttribute("data-ruta");
      renderizarTablaRutas(ruta);
    });
  }

  renderizarTablaRutas("todas");
}

document.addEventListener("DOMContentLoaded", inicializarIntroduccion);