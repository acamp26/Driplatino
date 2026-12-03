// ===== Drip Latino · lógica compartida =====

// Menú móvil
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");
if (menuBtn) menuBtn.addEventListener("click", () => {
  const abierto = navLinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(abierto));
  menuBtn.setAttribute("aria-label", abierto ? "Cerrar menú" : "Abrir menú");
});

// ---------- Catálogo ----------
const PRODUCTOS = [
  { id: 1, nombre: "Kit Premium Drip", precio: 34.99, img: "img/kit-limpieza.jpeg",
    desc: "2 cepillos de madera, limpiador y desodorizante en caja de regalo." },
  { id: 2, nombre: "Kit Completo + Cepillo de detalle", precio: 39.99, img: "img/kit-completo.jpeg",
    desc: "Todo lo del kit premium más cepillo extra para suelas y costuras." },
  { id: 3, nombre: "Sneaker Cleaner 150 ml", precio: 12.5, img: "img/limpiador.jpeg",
    desc: "Limpiador espumoso para cuero, gamuza, malla y lona." },
  { id: 4, nombre: "Servicio de limpieza profunda", precio: 15.0, img: "img/antes-despues.jpeg",
    desc: "Llevamos tus tenis de 'antes' a 'después' en 48 horas." },
];

const fmt = (n) => "$" + n.toFixed(2);

function leerCarrito() {
  try { return JSON.parse(localStorage.getItem("drip-carrito")) || []; } catch { return []; }
}
function guardarCarrito(c) {
  try { localStorage.setItem("drip-carrito", JSON.stringify(c)); } catch {}
}
let carrito = leerCarrito();

function toast(msg) {
  const t = document.querySelector(".toast");
  if (!t) return;
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 1800);
}

function renderCatalogo() {
  const cont = document.getElementById("catalogo");
  if (!cont) return;
  cont.innerHTML = PRODUCTOS.map((p) => `
    <article class="card">
      <img src="${p.img}" alt="${p.nombre}" loading="lazy">
      <div class="body">
        <h3>${p.nombre}</h3>
        <p class="desc">${p.desc}</p>
        <span class="price">${fmt(p.precio)}</span>
        <button class="btn btn-primary" data-id="${p.id}">Agregar al carrito</button>
      </div>
    </article>`).join("");
  cont.addEventListener("click", (e) => {
    const id = Number(e.target.dataset.id);
    if (!id) return;
    const item = carrito.find((i) => i.id === id);
    item ? item.cant++ : carrito.push({ id, cant: 1 });
    guardarCarrito(carrito);
    renderCarrito();
    toast("Producto agregado 🛒");
  });
}

function renderCarrito() {
  const lista = document.querySelector(".cart-items");
  const count = document.getElementById("cart-count");
  const total = document.getElementById("cart-total");
  const unidades = carrito.reduce((s, i) => s + i.cant, 0);
  if (count) count.textContent = unidades;
  if (!lista) return;
  if (!carrito.length) {
    lista.innerHTML = `<li style="color:var(--muted)">Tu carrito está vacío.</li>`;
  } else {
    lista.innerHTML = carrito.map((i) => {
      const p = PRODUCTOS.find((x) => x.id === i.id);
      return `<li>
        <div><strong>${p.nombre}</strong><br><small>${fmt(p.precio)} × ${i.cant}</small></div>
        <div style="display:flex;gap:6px">
          <button data-op="-" data-id="${i.id}">−</button>
          <button data-op="+" data-id="${i.id}">+</button>
        </div></li>`;
    }).join("");
  }
  const suma = carrito.reduce((s, i) => s + PRODUCTOS.find((x) => x.id === i.id).precio * i.cant, 0);
  total.textContent = fmt(suma);
}

const panel = document.querySelector(".cart-panel");
const overlay = document.querySelector(".overlay");
let focoPrevio = null;
function abrirCarrito(abrir) {
  if (!panel) return;
  panel.classList.toggle("open", abrir);
  overlay?.classList.toggle("show", abrir);
  if (abrir) {
    focoPrevio = document.activeElement;
    panel.focus();
  } else {
    focoPrevio?.focus();
  }
}
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && panel?.classList.contains("open")) abrirCarrito(false);
});
document.querySelectorAll("[data-open-cart]").forEach((b) =>
  b.addEventListener("click", (e) => { e.preventDefault(); abrirCarrito(true); }));
document.querySelector(".close-btn")?.addEventListener("click", () => abrirCarrito(false));
overlay?.addEventListener("click", () => abrirCarrito(false));

document.querySelector(".cart-items")?.addEventListener("click", (e) => {
  const id = Number(e.target.dataset.id);
  if (!id) return;
  const item = carrito.find((i) => i.id === id);
  item.cant += e.target.dataset.op === "+" ? 1 : -1;
  carrito = carrito.filter((i) => i.cant > 0);
  guardarCarrito(carrito);
  renderCarrito();
});

document.getElementById("checkout")?.addEventListener("click", () => {
  if (!carrito.length) return toast("Agrega productos primero");
  carrito = [];
  guardarCarrito(carrito);
  renderCarrito();
  abrirCarrito(false);
  toast("¡Pedido registrado! Te contactaremos por WhatsApp ✅");
});

renderCatalogo();
renderCarrito();

// ---------- Formulario de registro ----------
const form = document.getElementById("registro");
if (form) {
  const reglas = {
    usuario: (v) => v.trim().length >= 4 || "Mínimo 4 caracteres.",
    password: (v) => /^(?=.*\d).{8,}$/.test(v) || "Mínimo 8 caracteres y al menos un número.",
    nombre: (v) => v.trim().length >= 3 || "Escribe tu nombre completo.",
    cedula: (v) => /^\d{1,2}-\d{1,4}-\d{1,6}$/.test(v.trim()) || "Formato válido: 8-123-4567.",
    correo: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || "Correo no válido.",
    calificacion: (v) => v !== "" || "Selecciona una opción.",
    consentimiento: (v) => v === true || "Debes aceptar el uso de tus datos para registrarte.",
  };

  function validar(campo) {
    const regla = reglas[campo.name];
    if (!regla) return true;
    const r = regla(campo.type === "checkbox" ? campo.checked : campo.value);
    const err = document.getElementById("err-" + campo.name);
    const ok = r === true;
    campo.classList.toggle("invalid", !ok);
    if (err) err.textContent = ok ? "" : r;
    return ok;
  }

  form.addEventListener("input", (e) => validar(e.target));
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const campos = [...form.elements].filter((c) => reglas[c.name]);
    const todoOk = campos.map(validar).every(Boolean);
    if (!todoOk) return;
    const datos = Object.fromEntries(new FormData(form));
    delete datos.password; // nunca se guarda la contraseña
    try {
      const registros = JSON.parse(localStorage.getItem("drip-registros") || "[]");
      registros.push({ ...datos, fecha: new Date().toISOString() });
      localStorage.setItem("drip-registros", JSON.stringify(registros));
    } catch {}
    document.querySelector(".success").style.display = "block";
    form.reset();
  });
  form.addEventListener("reset", () => {
    form.querySelectorAll(".invalid").forEach((c) => c.classList.remove("invalid"));
    form.querySelectorAll(".error").forEach((e) => (e.textContent = ""));
  });
}
