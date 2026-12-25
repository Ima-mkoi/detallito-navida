
// NAVEGACIÓN ENTRE PANTALLAS
window.goToScreen = function (screenId) {
    document.querySelectorAll(".screen").forEach(function (screen) {
        screen.classList.remove("active");
    });

    const target = document.getElementById(screenId);

    if (target) {
        target.classList.add("active");
    }
};

window.showScreen = window.goToScreen;


// ABRIR REGALO
window.openGift = function () {
    const gift = document.getElementById("giftBox");
    const hint = document.getElementById("giftHint");

    if (!gift) return;

    gift.classList.add("opened");

    if (hint) {
        hint.textContent = "¡Tu regalito está listo! 💙";
    }

    setTimeout(function () {
        window.goToScreen("letter");
    }, 1000);
};


// MENSAJES SECRETOS
const mensajes = [
    "Que nunca te falten motivos para sonreír. ✨",
    "Espero que cumplas cada meta que te propongas. ❄️",
    "Gracias por las risas y por esta bonita amistad. 💙"
];

window.revealMessage = function (index) {
    const mensaje = document.getElementById("message" + index);
    const tarjeta = mensaje?.closest(".snow-card");

    if (!mensaje || !tarjeta) return;
    if (tarjeta.dataset.revealed === "true") return;

    mensaje.textContent = mensajes[index];
    tarjeta.dataset.revealed = "true";
    tarjeta.classList.add("revealed");

    const descubiertos = document.querySelectorAll(
        ".snow-card[data-revealed='true']"
    ).length;

    const contador = document.getElementById("messageCounter");

    if (contador) {
        contador.textContent =
            descubiertos + " de 3 sorpresas descubiertas";
    }

    const botonFinal = document.getElementById("finalButton");

    if (descubiertos === 3 && botonFinal) {
        botonFinal.disabled = false;
    }
};


// BOLA DE NIEVE
window.shakeGlobe = function () {
    const bola = document.querySelector(".snow-globe");

    if (!bola) return;

    bola.classList.remove("shake");
    void bola.offsetWidth;
    bola.classList.add("shake");
};


// MÚSICA
window.toggleMusic = function () {
    const musica = document.getElementById("christmasMusic");
    const boton = document.getElementById("musicButton");

    if (!musica) return;

    if (musica.paused) {
        musica.play().then(function () {
            if (boton) boton.textContent = "♫ Pausar música";
        }).catch(function (error) {
            console.error("Error al reproducir música:", error);
        });
    } else {
        musica.pause();

        if (boton) {
            boton.textContent = "♫ Activar música";
        }
    }
};


// GENERAR NIEVE
document.addEventListener("DOMContentLoaded", function () {
    const contenedor = document.getElementById("snow");

    if (!contenedor) return;

    for (let i = 0; i < 45; i++) {
        const copo = document.createElement("span");

        copo.className = "snowflake";
        copo.textContent = "❄";
        copo.style.left = Math.random() * 100 + "%";
        copo.style.animationDuration =
            (5 + Math.random() * 10) + "s";
        copo.style.animationDelay =
            Math.random() * 5 + "s";

        contenedor.appendChild(copo);
    }
});

console.log("Christmas for Mai está funcionando ❄️");
