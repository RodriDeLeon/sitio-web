
// ESPERAR A QUE CARGUE TODO
document.addEventListener("DOMContentLoaded", () => {

    // =========================
    // 📌 MENÚ ACTIVO (PÁGINA)
    // =========================
    const links = document.querySelectorAll("nav a");
    const currentPage = window.location.pathname.split("/").pop();

    links.forEach(link => {
        if (link.getAttribute("href") === currentPage) {
            link.style.color = "#38bdf8";
            link.style.fontWeight = "bold";
        }
    });


    // =========================
    // 📌 VALIDACIÓN FORMULARIO
    // =========================
    const form = document.querySelector("form");

    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();

            const nombre = document.querySelector("input[name='nombre']");
            const email = document.querySelector("input[name='email']");
            const mensaje = document.querySelector("textarea[name='mensaje']");

            if (nombre && !nombre.value.trim()) {
                alert("Ingresa tu nombre");
                nombre.focus();
                return;
            }

            if (email && !email.value.includes("@")) {
                alert("Ingresa un correo válido");
                email.focus();
                return;
            }

            if (mensaje && !mensaje.value.trim()) {
                alert("Escribe un mensaje");
                mensaje.focus();
                return;
            }

            alert("Mensaje enviado correctamente 🚀");
            form.reset();
        });
    }


    // =========================
    // 🔥 ANIMACIÓN SCROLL
    // =========================
    const elementos = document.querySelectorAll(".animar");

    const mostrar = () => {
        elementos.forEach(el => {
            const top = el.getBoundingClientRect().top;

            if (top < window.innerHeight - 50) {
                el.classList.add("visible");
            }
        });
    };

    window.addEventListener("scroll", mostrar);
    window.addEventListener("load", mostrar);


    // =========================
    // 🔥 MENÚ LATERAL ☰ (FIX REAL)
    // =========================
    const btn = document.getElementById("menu-btn");
    const menu = document.getElementById("sideMenu");

    // 👇 IMPORTANTE: validar correctamente
    if (!btn || !menu) return;

    // abrir/cerrar
    btn.addEventListener("click", () => {
        menu.classList.toggle("active");
    });

    // cerrar al hacer click en links
    menu.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            menu.classList.remove("active");
        });
    });

    // ocultar al hacer scroll
    let lastScroll = 0;

    window.addEventListener("scroll", () => {
        let currentScroll = window.pageYOffset;

        if (currentScroll > lastScroll) {
            menu.classList.remove("active");
        }

        lastScroll = currentScroll;
    });

});