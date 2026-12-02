document.addEventListener("DOMContentLoaded", () => {
    // Credenciales válidas (sin base de datos)
    const USUARIO_VALIDO = "admin";
    const PASSWORD_VALIDO = "1234";

    // Referencias al DOM
    const cinta = document.getElementById("cinta");
    const lampara = document.getElementById("lampara");
    const loginVentana = document.getElementById("login-ventana");
    const loginForm = document.getElementById("login-form");
    const mensajeEstado = document.getElementById("mensaje-estado");
    const mensajeError = document.getElementById("mensaje-error");
    const explosionOverlay = document.getElementById("explosion-overlay");
    const btnReiniciar = document.getElementById("btn-reiniciar");

    // Control de estado
    let loginMostrado = false;
    let accesoConcedido = false;
    let lamparaEncendida = false;
    let explotando = false;
    let timerTemblor = null;
    let timerRearme = null;

    // Acción al jalar la cinta
    cinta.addEventListener("click", () => {
        if (explotando) return;

        // Efecto visual de jalar la cinta
        cinta.classList.add("jalando");
        setTimeout(() => {
            cinta.classList.remove("jalando");
        }, 200);

        // 1. Primer jalón: Mostrar ventana Welcome Back al lado
        if (!loginMostrado) {
            loginVentana.classList.remove("oculto");
            mensajeEstado.textContent = "Por favor, inicia sesión para continuar.";
            loginMostrado = true;
            return;
        }

        // Si el usuario aún no inicia sesión correctamente
        if (loginMostrado && !accesoConcedido) {
            mensajeEstado.textContent = "Debes ingresar tus datos correctos primero.";
            return;
        }

        // 2. Segundo jalón (después de login correcto): Encender lámpara
        if (accesoConcedido && !lamparaEncendida) {
            lampara.classList.add("encendida");
            document.body.classList.add("iluminado");
            mensajeEstado.textContent = "¡Lámpara encendida! Bienvenido.";
            lamparaEncendida = true;
        } else if (lamparaEncendida) {
            lampara.classList.toggle("encendida");
            document.body.classList.toggle("iluminado");
            const estaPrendida = lampara.classList.contains("encendida");
            mensajeEstado.textContent = estaPrendida ? "¡Lámpara encendida!" : "Lámpara apagada.";
        }
    });

    // Validación del formulario
    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        if (explotando) return;

        const usuarioIngresado = document.getElementById("usuario").value.trim();
        const passwordIngresado = document.getElementById("password").value.trim();

        if (usuarioIngresado === USUARIO_VALIDO && passwordIngresado === PASSWORD_VALIDO) {
            // Datos correctos
            accesoConcedido = true;
            mensajeError.textContent = "";
            loginVentana.classList.add("oculto");
            
            mensajeEstado.textContent = "¡Datos correctos! Jala la cinta nuevamente para encender la lámpara.";
            mensajeEstado.classList.add("exito");
        } else {
            // Datos incorrectos -> ¡KABUM!
            accesoConcedido = false;
            explotando = true;
            mensajeError.textContent = "¡KABUM! Contraseña incorrecta. La lámpara explotó.";
            mensajeEstado.textContent = "💥 ¡La lámpara voló en pedazos!";

            // Activar explosión gigante, temblor y piezas volando
            explosionOverlay.classList.add("activa");
            document.body.classList.add("temblor");
            lampara.classList.add("explotada");

            timerTemblor = setTimeout(() => {
                document.body.classList.remove("temblor");
            }, 600);

            timerRearme = setTimeout(() => {
                explosionOverlay.classList.remove("activa");
                lampara.classList.remove("explotada");
                mensajeEstado.textContent = "Lámpara rearmada (apagada). Intenta de nuevo.";
                explotando = false;
            }, 1700);
        }
    });

    // Reiniciar todo el programa al estado inicial
    btnReiniciar.addEventListener("click", () => {
        clearTimeout(timerTemblor);
        clearTimeout(timerRearme);

        loginMostrado = false;
        accesoConcedido = false;
        lamparaEncendida = false;
        explotando = false;

        lampara.classList.remove("encendida", "explotada");
        document.body.classList.remove("iluminado", "temblor");
        explosionOverlay.classList.remove("activa");
        loginVentana.classList.add("oculto");

        loginForm.reset();
        mensajeError.textContent = "";
        mensajeEstado.textContent = "Jala la cinta de la lámpara para comenzar";
        mensajeEstado.classList.remove("exito");
    });
});
