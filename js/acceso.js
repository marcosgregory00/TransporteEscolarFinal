var modoActual = "login";

function verContrasena() {
  var campo = document.getElementById("contrasena");
  var boton = document.getElementById("boton-ver-clave");

  if (!campo || !boton) {
    return;
  }

  if (campo.type === "password") {
    campo.type = "text";
    boton.textContent = "🙈";
  } else {
    campo.type = "password";
    boton.textContent = "👁";
  }
}

function cambiarModo(nuevoModo) {
  modoActual = nuevoModo;
  var formulario = document.getElementById("formulario-acceso");
  var pestanaLogin = document.getElementById("pestana-login");
  var pestanaRegistro = document.getElementById("pestana-registro");
  var textoBoton = document.getElementById("texto-boton-acceso");
  var tituloBienvenida = document.getElementById("titulo-bienvenida");
  var correo = document.getElementById("correo-gmail");
  var confirmarClave = document.getElementById("confirmar-contrasena");
  var mensaje = document.getElementById("mensaje-estado");

  var esRegistro = nuevoModo === "registro";

  if (formulario) {
    formulario.classList.toggle("modo-registro", esRegistro);
  }
  if (pestanaLogin) {
    pestanaLogin.classList.toggle("activa", !esRegistro);
  }
  if (pestanaRegistro) {
    pestanaRegistro.classList.toggle("activa", esRegistro);
  }
  if (textoBoton) {
    textoBoton.textContent = esRegistro ? "REGISTRAR Y ENTRAR" : "INGRESAR AL PANEL";
  }
  if (tituloBienvenida) {
    tituloBienvenida.textContent = esRegistro ? "Crear Cuenta" : "¡Bienvenido!";
  }
  if (correo) {
    correo.required = esRegistro;
  }
  if (confirmarClave) {
    confirmarClave.required = esRegistro;
  }
  if (mensaje) {
    mensaje.textContent = "";
  }
}

function ingresarSistema(evento) {
  evento.preventDefault();

  var usuario = document.getElementById("usuario").value.trim();
  var contrasena = document.getElementById("contrasena").value;
  var mensaje = document.getElementById("mensaje-estado");

  if (usuario === "") {
    mensaje.textContent = "Por favor, ingresa tu usuario.";
    return;
  }

  if (modoActual === "registro") {
    var correo = document.getElementById("correo-gmail").value.trim();
    var confirmarClave = document.getElementById("confirmar-contrasena").value;
    var institucion = document.getElementById("tipo-institucion").value;
    var ruta = document.getElementById("ruta-interes").value;

    if (correo === "") {
      mensaje.textContent = "Ingresa un correo Gmail o institucional válido.";
      return;
    }

    if (contrasena !== confirmarClave) {
      mensaje.textContent = "Las contraseñas no coinciden.";
      return;
    }

    localStorage.setItem("usuarioActivo", usuario);
    localStorage.setItem("correoUsuario", correo);
    localStorage.setItem("perfilUsuario", institucion);
    localStorage.setItem("rutaInteres", ruta);

    mensaje.textContent = "Registro completado (" + correo + "). Entrando al panel...";
    window.location.href = "dashboard.html";
    return;
  }

  localStorage.setItem("usuarioActivo", usuario);
  mensaje.textContent = "Bienvenido " + usuario + ", entrando...";
  window.location.href = "dashboard.html";
}

function inicializarAcceso() {
  var botonVer = document.getElementById("boton-ver-clave");
  var formulario = document.getElementById("formulario-acceso");
  var pestanaLogin = document.getElementById("pestana-login");
  var pestanaRegistro = document.getElementById("pestana-registro");

  if (botonVer) {
    botonVer.onclick = verContrasena;
  }
  if (formulario) {
    formulario.onsubmit = ingresarSistema;
  }
  if (pestanaLogin) {
    pestanaLogin.onclick = function () {
      cambiarModo("login");
    };
  }
  if (pestanaRegistro) {
    pestanaRegistro.onclick = function () {
      cambiarModo("registro");
    };
  }

  var params = new URLSearchParams(window.location.search);
  if (params.get("modo") === "registro") {
    cambiarModo("registro");
  }
}

document.addEventListener("DOMContentLoaded", inicializarAcceso);