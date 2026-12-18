// Número de WhatsApp del negocio (código de país + área sin el 15)
const WHATSAPP = "5491130078006";

// Año actual en el pie de página
document.getElementById("year").textContent = new Date().getFullYear();

// Menú para celulares
const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".nav");

toggle.addEventListener("click", () => {
  const abierto = nav.classList.toggle("is-open");
  toggle.setAttribute("aria-expanded", abierto);
  toggle.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
});

function cerrarMenu() {
  nav.classList.remove("is-open");
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-label", "Abrir menú");
}

nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", cerrarMenu));

// La tecla Escape también cierra el menú
document.addEventListener("keydown", (evento) => {
  if (evento.key === "Escape" && nav.classList.contains("is-open")) {
    cerrarMenu();
    toggle.focus();
  }
});

// Botón "Cotizar este pallet": preselecciona el producto en el formulario
const form = document.getElementById("form-cotizacion");

document.querySelectorAll("[data-producto]").forEach((boton) => {
  boton.addEventListener("click", () => {
    form.producto.value = boton.dataset.producto;
  });
});

// Formulario: arma el mensaje y abre WhatsApp
form.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const error = form.querySelector(".form__error");
  const nombre = form.nombre.value.trim();

  if (!nombre) {
    error.hidden = false;
    form.nombre.focus();
    return;
  }
  error.hidden = true;

  const lineas = [
    "Hola, quisiera pedir una cotización.",
    `Nombre: ${nombre}`,
    form.empresa.value.trim() && `Empresa: ${form.empresa.value.trim()}`,
    `Producto/servicio: ${form.producto.value}`,
    form.cantidad.value.trim() && `Cantidad: ${form.cantidad.value.trim()}`,
    form.mensaje.value.trim() && `Mensaje: ${form.mensaje.value.trim()}`,
  ].filter(Boolean);

  const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(lineas.join("\n"))}`;
  window.open(url, "_blank", "noopener");
});

// Si una foto no carga, se oculta para no dejar un hueco roto
document.querySelectorAll(".product__gallery img").forEach((img) => {
  img.addEventListener("error", () => { img.style.display = "none"; });
});

// Animación suave al aparecer las secciones
const elementos = document.querySelectorAll(".section h2, .split__body, .product, .steps li, .card, .form, .contact__info");
elementos.forEach((el) => el.classList.add("reveal"));

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        entrada.target.classList.add("is-visible");
        observer.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.15 });
  elementos.forEach((el) => observer.observe(el));
} else {
  elementos.forEach((el) => el.classList.add("is-visible"));
}
