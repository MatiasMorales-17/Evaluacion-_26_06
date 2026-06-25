const formulario = document.getElementById("formulario");
const usuario = document.getElementById("usuario");
const correo = document.getElementById("correo");
const password = document.getElementById("password");
const confirmarPassword = document.getElementById("confirmarPassword");
const boton = document.getElementById("btnEnviar");
const botonCargar = document.getElementById("btnCargar");

const usuarioError = document.getElementById("usuarioError");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const confirmarPasswordError = document.getElementById("confirmarPasswordError");
const confirmationMessage = document.getElementById("confirmationMessage");
const infoCargada = document.getElementById("infoCargada");

usuario.addEventListener("input", () => {
    const valido = validarUsuario(usuario.value);
    actualizarEstado(usuario, valido);
    usuarioError.textContent = valido ? "" : "Usuario requerido, mínimo 4 caracteres y sin espacios.";
    validarFormulario();
});

correo.addEventListener("input", () => {
    const valido = validarCorreo(correo.value);
    actualizarEstado(correo, valido);
    emailError.textContent = valido ? "" : "Correo válido sin espacios y con @ + dominio.";
    validarFormulario();
});

password.addEventListener("input", () => {
    const valido = validarPassword(password.value);
    actualizarEstado(password, valido);
    passwordError.textContent = valido ? "" : "Contraseña mínimo 8 caracteres, con letras y números sin espacios.";
    validarFormulario();
});

confirmarPassword.addEventListener("input", () => {
    const valido = validarConfirmPassword(password.value, confirmarPassword.value);
    actualizarEstado(confirmarPassword, valido);
    confirmarPasswordError.textContent = valido ? "" : "Las contraseñas deben coincidir.";
    validarFormulario();
});

function actualizarEstado(input, esValido) {
    input.classList.toggle("correcto", esValido);
    input.classList.toggle("incorrecto", !esValido);
}

function validarFormulario() {
    const usuarioValido = validarUsuario(usuario.value);
    const correoValido = validarCorreo(correo.value);
    const passwordValido = validarPassword(password.value);
    const confirmarValido = validarConfirmPassword(password.value, confirmarPassword.value);
    boton.disabled = !(usuarioValido && correoValido && passwordValido && confirmarValido);
}

function limpiarMensajes() {
    confirmationMessage.textContent = "";
    infoCargada.innerHTML = "";
}

function limpiarInfoCargada() {
    while (infoCargada.firstChild) {
        infoCargada.removeChild(infoCargada.firstChild);
    }
}

function crearInfoCargada(data) {
    limpiarInfoCargada();

    const card = document.createElement("div");
    card.className = "info-card";

    const titulo = document.createElement("h2");
    titulo.textContent = "Último inicio de sesión cargado";
    card.appendChild(titulo);

    const usuarioElemento = document.createElement("p");
    usuarioElemento.textContent = `Usuario: ${data.usuario}`;
    card.appendChild(usuarioElemento);

    const correoElemento = document.createElement("p");
    correoElemento.textContent = `Correo: ${data.correo}`;
    card.appendChild(correoElemento);

    if (data.fecha) {
        const fechaElemento = document.createElement("p");
        fechaElemento.textContent = `Guardado en: ${new Date(data.fecha).toLocaleString()}`;
        card.appendChild(fechaElemento);
    }

    infoCargada.appendChild(card);
}

async function enviarFormulario(event) {
    event.preventDefault();
    if (boton.disabled) return;

    const payload = {
        usuario: usuario.value.trim(),
        correo: correo.value.trim(),
        password: password.value.trim(),
    };

    try {
        const response = await fetch("/guardar", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
        });

        const result = await response.json();
        if (result.success) {
            confirmationMessage.textContent = "Inicio de sesión exitoso.";
            formulario.reset();
            usuario.classList.remove("correcto", "incorrecto");
            correo.classList.remove("correcto", "incorrecto");
            password.classList.remove("correcto", "incorrecto");
            confirmarPassword.classList.remove("correcto", "incorrecto");
            validarFormulario();
        } else {
            confirmationMessage.textContent = `Error: ${result.message || "No se pudo procesar"}`;
        }
    } catch (error) {
        confirmationMessage.textContent = "Error en la conexión con el servidor.";
        console.error(error);
    }
}

async function cargarUltimoRegistro() {
    limpiarMensajes();
    try {
        const response = await fetch("/ultimo");
        const result = await response.json();

        if (result.success && result.data) {
            usuario.value = result.data.usuario || "";
            correo.value = result.data.correo;
            actualizarEstado(usuario, true);
            actualizarEstado(correo, true);
            password.value = "";
            confirmarPassword.value = "";
            actualizarEstado(password, false);
            actualizarEstado(confirmarPassword, false);
            crearInfoCargada(result.data);
            confirmationMessage.textContent = "Información cargada del último inicio de sesión.";
        } else {
            confirmationMessage.textContent = result.message || "No hay datos guardados aún.";
        }
        validarFormulario();
    } catch (error) {
        confirmationMessage.textContent = "Error al cargar información del servidor.";
        console.error(error);
    }
}

formulario.addEventListener("submit", enviarFormulario);
botonCargar.addEventListener("click", cargarUltimoRegistro);
validarFormulario();
