function sumarContador(idContador, total, palabraSingular, palabraPlural) {
  var contador = document.getElementById(idContador);
  if (!contador) {
    return;
  }
  if (total === 1) {
    contador.textContent = total + " " + palabraSingular;
  } else {
    contador.textContent = total + " " + palabraPlural;
  }
}

// 1. CONDUCTORES
var formConductor = document.getElementById("formulario-conductor");
if (formConductor) {
  formConductor.onsubmit = function (evento) {
    evento.preventDefault();
    var nombre = document.getElementById("conductor-nombre").value;
    var licencia = document.getElementById("conductor-licencia").value;
    var telefono = document.getElementById("conductor-telefono").value;
    var tabla = document.getElementById("cuerpo-tabla-conductores");
    var nuevoId = tabla.rows.length + 1;

    var fila = "<tr>" +
      "<td>" + nuevoId + "</td>" +
      "<td><strong>" + nombre + "</strong></td>" +
      "<td>" + licencia + "</td>" +
      "<td>" + telefono + "</td>" +
      "</tr>";

    tabla.innerHTML += fila;
    sumarContador("contador-conductores", tabla.rows.length, "conductor", "conductores");
    formConductor.reset();
  };
}

// 2. ESTUDIANTES
var formEstudiante = document.getElementById("formulario-estudiante");
if (formEstudiante) {
  formEstudiante.onsubmit = function (evento) {
    evento.preventDefault();
    var nombre = document.getElementById("estudiante-nombre").value;
    var grado = document.getElementById("estudiante-grado").value;
    var parada = document.getElementById("estudiante-parada").value;
    var tabla = document.getElementById("cuerpo-tabla-estudiantes");
    var nuevoId = tabla.rows.length + 1;

    var fila = "<tr>" +
      "<td>" + nuevoId + "</td>" +
      "<td><strong>" + nombre + "</strong></td>" +
      "<td>" + grado + "</td>" +
      "<td>" + parada + "</td>" +
      "</tr>";

    tabla.innerHTML += fila;
    sumarContador("contador-estudiantes", tabla.rows.length, "estudiante", "estudiantes");
    formEstudiante.reset();
  };
}

// 3. PARADAS (con calles/referencia y enlace a Google Maps)
var formParada = document.getElementById("formulario-parada");
if (formParada) {
  formParada.onsubmit = function (evento) {
    evento.preventDefault();
    var nombre = document.getElementById("parada-nombre").value;
    var referencia = document.getElementById("parada-referencia").value;
    var latitud = document.getElementById("parada-latitud").value;
    var longitud = document.getElementById("parada-longitud").value;
    var tabla = document.getElementById("cuerpo-tabla-paradas");
    var nuevoId = tabla.rows.length + 1;

    var fila = "<tr>" +
      "<td>" + nuevoId + "</td>" +
      "<td><strong>" + nombre + "</strong></td>" +
      "<td>" + referencia + "</td>" +
      "<td>" + latitud + "</td>" +
      "<td>" + longitud + "</td>" +
      "<td><a class='btn btn-sm btn-outline-primary' href='https://www.google.com/maps?q=" +
      latitud + "," + longitud + "' target='_blank' rel='noopener noreferrer'>Ver en Maps</a></td>" +
      "</tr>";

    tabla.innerHTML += fila;
    sumarContador("contador-paradas", tabla.rows.length, "parada", "paradas");
    formParada.reset();
  };
}

// 4. RUTA PARADAS (con tramo límite y minutos)
var formRutaParada = document.getElementById("formulario-ruta-parada");
if (formRutaParada) {
  formRutaParada.onsubmit = function (evento) {
    evento.preventDefault();
    var ruta = document.getElementById("rp-ruta").value;
    var parada = document.getElementById("rp-parada").value;
    var orden = document.getElementById("rp-orden").value;
    var minutos = document.getElementById("rp-minutos").value;
    var tabla = document.getElementById("cuerpo-tabla-ruta-paradas");

    var fila = "<tr>" +
      "<td><span class='badge bg-dark'>" + ruta + "</span></td>" +
      "<td><strong>" + orden + "</strong></td>" +
      "<td><strong>" + parada + "</strong></td>" +
      "<td><span class='badge bg-light text-dark border'>" + minutos + " min</span></td>" +
      "</tr>";

    tabla.innerHTML += fila;
    sumarContador("contador-ruta-paradas", tabla.rows.length, "asignación", "asignaciones");
    formRutaParada.reset();
  };
}

// 5. RUTAS (con límite de calle A a calle B y estado)
var formRuta = document.getElementById("formulario-ruta");
if (formRuta) {
  formRuta.onsubmit = function (evento) {
    evento.preventDefault();
    var nombre = document.getElementById("ruta-nombre").value;
    var limiteInicio = document.getElementById("ruta-limite-inicio").value;
    var limiteFin = document.getElementById("ruta-limite-fin").value;
    var turno = document.getElementById("ruta-turno").value;
    var tipo = document.getElementById("ruta-tipo").value;
    var tabla = document.getElementById("cuerpo-tabla-rutas");
    var nuevoId = tabla.rows.length + 1;

    var badgeTipo = tipo === "En Pruebas"
      ? "<span class='badge bg-warning text-dark'>Ruta en Pruebas</span>"
      : "<span class='badge bg-dark'>Base</span>";

    var fila = "<tr>" +
      "<td>" + nuevoId + "</td>" +
      "<td><strong>" + nombre + "</strong> " + badgeTipo + "</td>" +
      "<td class='small'><strong>Desde:</strong> " + limiteInicio + "<br><strong>Hasta:</strong> " + limiteFin + "</td>" +
      "<td>" + turno + "</td>" +
      "</tr>";

    tabla.innerHTML += fila;
    sumarContador("contador-rutas", tabla.rows.length, "ruta", "rutas");
    formRuta.reset();
  };
}

// 6. USUARIOS
var formUsuario = document.getElementById("formulario-usuario");
if (formUsuario) {
  formUsuario.onsubmit = function (evento) {
    evento.preventDefault();
    var usuario = document.getElementById("usuario-nombre").value;
    var conductor = document.getElementById("usuario-conductor").value;
    var activo = document.getElementById("usuario-activo").checked ? "Activo" : "Inactivo";
    var tabla = document.getElementById("cuerpo-tabla-usuarios");
    var nuevoId = tabla.rows.length + 1;

    var fila = "<tr>" +
      "<td>" + nuevoId + "</td>" +
      "<td><strong>" + usuario + "</strong></td>" +
      "<td>" + conductor + "</td>" +
      "<td>" + activo + "</td>" +
      "</tr>";

    tabla.innerHTML += fila;
    sumarContador("contador-usuarios", tabla.rows.length, "usuario", "usuarios");
    formUsuario.reset();
  };
}

// 7. VIAJES (Validación de capacidad máxima de 15 estudiantes)
var formViaje = document.getElementById("formulario-viaje");
if (formViaje) {
  formViaje.onsubmit = function (evento) {
    evento.preventDefault();
    var pasajeros = parseInt(document.getElementById("viaje-pasajeros").value, 10);

    if (pasajeros > 15) {
      alert("Cada minibús escolar admite como máximo 15 estudiantes.");
      return;
    }

    var ruta = document.getElementById("viaje-ruta").value;
    var conductor = document.getElementById("viaje-conductor").value;
    var placa = document.getElementById("viaje-placa").value;
    var fecha = document.getElementById("viaje-fecha").value;
    var hora = document.getElementById("viaje-hora").value;
    var retraso = document.getElementById("viaje-retraso").value;
    var tabla = document.getElementById("cuerpo-tabla-viajes");
    var nuevoId = tabla.rows.length + 1;

    var fila = "<tr>" +
      "<td>" + nuevoId + "</td>" +
      "<td><strong>" + ruta + "</strong></td>" +
      "<td>" + conductor + "</td>" +
      "<td>" + placa + "</td>" +
      "<td>" + fecha + "</td>" +
      "<td>" + hora + "</td>" +
      "<td>" + pasajeros + " / 15</td>" +
      "<td>" + retraso + " min</td>" +
      "</tr>";

    tabla.innerHTML += fila;
    sumarContador("contador-viajes", tabla.rows.length, "viaje", "viajes");
    formViaje.reset();
  };
}