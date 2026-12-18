// ============================================================
// GameStore - lógica de catálogo, filtros y carrito
// Requiere js/productos.js (array "productos") cargado antes.
// ============================================================

// ---------- Estado ----------
const CLAVE_CARRITO = "gamestore_carrito";
let carrito = cargarCarrito();           // [{ id, cantidad }]
let filtro = { genero: "todos", plataforma: "todas", texto: "", orden: "relevancia" };

// ---------- Elementos del DOM ----------
const contenedor   = document.getElementById("listaProductos");
const buscador     = document.getElementById("buscador");
const selectOrden  = document.getElementById("ordenar");
const filtrosBox   = document.getElementById("filtrosGenero");
const resumen      = document.getElementById("resumenResultados");
const listaCarrito = document.getElementById("carritoLista");
const totalCarrito = document.getElementById("carritoTotal");
const btnArriba    = document.getElementById("btnArriba");

// ============================================================
// CARRITO (persistente con localStorage)
// ============================================================
function cargarCarrito() {
  try {
    return JSON.parse(localStorage.getItem(CLAVE_CARRITO)) || [];
  } catch (e) {
    return [];
  }
}

function guardarCarrito() {
  localStorage.setItem(CLAVE_CARRITO, JSON.stringify(carrito));
}

function cantidadTotal() {
  return carrito.reduce((suma, item) => suma + item.cantidad, 0);
}

function totalAcumulado() {
  return carrito.reduce((suma, item) => {
    const juego = productos.find((p) => p.id === item.id);
    return suma + (juego ? juego.precio * item.cantidad : 0);
  }, 0);
}

function agregarAlCarrito(id) {
  const existente = carrito.find((item) => item.id === id);
  if (existente) {
    existente.cantidad++;
  } else {
    carrito.push({ id: id, cantidad: 1 });
  }
  guardarCarrito();
  actualizarCarrito();
}

function cambiarCantidad(id, delta) {
  const item = carrito.find((i) => i.id === id);
  if (!item) return;
  item.cantidad += delta;
  if (item.cantidad <= 0) {
    carrito = carrito.filter((i) => i.id !== id);
  }
  guardarCarrito();
  actualizarCarrito();
}

function vaciarCarrito() {
  carrito = [];
  guardarCarrito();
  actualizarCarrito();
}

function actualizarCarrito() {
  // Contador del navbar
  document.querySelectorAll(".contador-carrito").forEach((el) => {
    el.textContent = cantidadTotal();
  });

  // Lista dentro del panel
  if (carrito.length === 0) {
    listaCarrito.innerHTML =
      '<p class="text-secondary text-center mt-4"><i class="bi bi-cart-x fs-1 d-block"></i>Tu carrito está vacío</p>';
  } else {
    listaCarrito.innerHTML = carrito.map((item) => {
      const juego = productos.find((p) => p.id === item.id);
      return `
        <div class="item-carrito py-2">
          <div class="d-flex justify-content-between">
            <strong>${juego.nombre}</strong>
            <span class="text-success">$${(juego.precio * item.cantidad).toFixed(2)}</span>
          </div>
          <div class="d-flex align-items-center gap-2 mt-1">
            <button class="btn btn-sm btn-outline-purple" data-accion="menos" data-id="${item.id}">-</button>
            <span>${item.cantidad}</span>
            <button class="btn btn-sm btn-outline-purple" data-accion="mas" data-id="${item.id}">+</button>
            <small class="text-secondary ms-auto">$${juego.precio.toFixed(2)} c/u</small>
          </div>
        </div>`;
    }).join("");
  }
  totalCarrito.textContent = "$" + totalAcumulado().toFixed(2);
}

// ============================================================
// CATÁLOGO: dibujar tarjetas
// ============================================================
function crearTarjeta(p) {
  const precioViejo = p.precioAnterior
    ? `<div class="precio-anterior">$${p.precioAnterior.toFixed(2)}</div>` : "";
  const hot = p.popular
    ? '<span class="badge bg-danger badge-hot"><i class="bi bi-fire"></i> Popular</span>' : "";

  return `
    <div class="col">
      <div class="card h-100 bg-dark-2 text-light border-purple">
        ${hot}
        <img src="${p.imagen}" class="card-img-top" alt="${p.nombre}" loading="lazy">
        <div class="card-body d-flex flex-column">
          <div class="mb-2">
            <span class="badge bg-primary">${p.plataforma}</span>
            <span class="badge bg-purple">${p.genero}</span>
          </div>
          <h5 class="card-title">${p.nombre}</h5>
          <p class="card-text text-secondary">${p.descripcion}</p>
          <div class="mt-auto d-flex justify-content-between align-items-center">
            <div>
              ${precioViejo}
              <span class="fs-4 fw-bold text-success">$${p.precio.toFixed(2)}</span>
            </div>
            <button class="btn btn-purple btn-comprar" data-id="${p.id}">
              <i class="bi bi-cart-plus"></i> Comprar
            </button>
          </div>
        </div>
      </div>
    </div>`;
}

function obtenerProductosFiltrados() {
  let lista = productos.filter((p) => {
    const okGenero = filtro.genero === "todos" || p.genero === filtro.genero;
    const okPlataforma = filtro.plataforma === "todas" || p.plataforma === filtro.plataforma;
    const okTexto = p.nombre.toLowerCase().includes(filtro.texto.toLowerCase());
    return okGenero && okPlataforma && okTexto;
  });

  if (filtro.orden === "menor") lista.sort((a, b) => a.precio - b.precio);
  if (filtro.orden === "mayor") lista.sort((a, b) => b.precio - a.precio);
  if (filtro.orden === "relevancia") lista.sort((a, b) => (b.popular ? 1 : 0) - (a.popular ? 1 : 0));
  return lista;
}

function renderizarProductos() {
  const lista = obtenerProductosFiltrados();

  if (lista.length === 0) {
    contenedor.innerHTML =
      '<div class="col-12 text-center text-secondary py-5"><i class="bi bi-emoji-frown fs-1 d-block"></i>No encontramos juegos con esos filtros.</div>';
  } else {
    contenedor.innerHTML = lista.map(crearTarjeta).join("");
  }

  let texto = `Mostrando ${lista.length} juego(s)`;
  if (filtro.plataforma !== "todas") texto += ` en ${filtro.plataforma}`;
  resumen.textContent = texto;
}

function crearBotonesGenero() {
  const generos = ["todos", ...new Set(productos.map((p) => p.genero))];
  filtrosBox.innerHTML = generos.map((g) => `
    <button class="btn btn-sm btn-outline-purple ${g === filtro.genero ? "active" : ""}" data-genero="${g}">
      ${g === "todos" ? "Todos" : g}
    </button>`).join("");
}

function aplicarFiltro(cambios) {
  filtro = { ...filtro, ...cambios };
  crearBotonesGenero();
  renderizarProductos();
}

// ============================================================
// NOTIFICACIÓN
// ============================================================
function mostrarToast(mensaje, color = "success") {
  const toastEl = document.getElementById("toastCompra");
  toastEl.className = `toast text-bg-${color} border-0`;
  document.getElementById("toastTexto").innerHTML = mensaje;
  bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 3500 }).show();
}

// ============================================================
// EVENTOS
// ============================================================

// Botón "Comprar" (delegación de eventos: funciona aunque las tarjetas se redibujen)
contenedor.addEventListener("click", (e) => {
  const boton = e.target.closest(".btn-comprar");
  if (!boton) return;

  const id = parseInt(boton.dataset.id);
  const juego = productos.find((p) => p.id === id);
  agregarAlCarrito(id);

  mostrarToast(
    `<strong>${juego.nombre}</strong> agregado<br>` +
    `Precio: $${juego.precio.toFixed(2)} | Cantidad en carrito: ${cantidadTotal()} | ` +
    `Total: $${totalAcumulado().toFixed(2)}`
  );

  // El botón cambia a "Agregado" en verde por 1.5 segundos
  const original = boton.innerHTML;
  boton.innerHTML = '<i class="bi bi-check-circle"></i> Agregado';
  boton.classList.replace("btn-purple", "btn-success");
  boton.disabled = true;
  setTimeout(() => {
    boton.innerHTML = original;
    boton.classList.replace("btn-success", "btn-purple");
    boton.disabled = false;
  }, 1500);
});

// + / - dentro del carrito
listaCarrito.addEventListener("click", (e) => {
  const boton = e.target.closest("button[data-accion]");
  if (!boton) return;
  cambiarCantidad(parseInt(boton.dataset.id), boton.dataset.accion === "mas" ? 1 : -1);
});

document.getElementById("btnVaciar").addEventListener("click", vaciarCarrito);

document.getElementById("btnFinalizar").addEventListener("click", () => {
  if (carrito.length === 0) {
    mostrarToast("Tu carrito está vacío.", "warning");
    return;
  }
  const total = totalAcumulado().toFixed(2);
  vaciarCarrito();
  mostrarToast(`¡Gracias por tu compra! Total pagado: $${total}`);
});

// Filtros por género (botones)
filtrosBox.addEventListener("click", (e) => {
  const boton = e.target.closest("button[data-genero]");
  if (boton) aplicarFiltro(boton.dataset.genero === "todos"
    ? { genero: "todos", plataforma: "todas" }
    : { genero: boton.dataset.genero });
});

// Filtros desde el menú del navbar
document.querySelectorAll(".filtro-nav").forEach((link) => {
  link.addEventListener("click", () => {
    if (link.dataset.genero) aplicarFiltro({ genero: link.dataset.genero, plataforma: "todas" });
    if (link.dataset.plataforma) aplicarFiltro({ plataforma: link.dataset.plataforma, genero: "todos" });
  });
});

// Buscador y orden
buscador.addEventListener("input", () => aplicarFiltro({ texto: buscador.value }));
selectOrden.addEventListener("change", () => aplicarFiltro({ orden: selectOrden.value }));

// Botón volver arriba
window.addEventListener("scroll", () => {
  btnArriba.style.display = window.scrollY > 400 ? "block" : "none";
});
btnArriba.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// ============================================================
// INICIO
// ============================================================
crearBotonesGenero();
renderizarProductos();
actualizarCarrito();
