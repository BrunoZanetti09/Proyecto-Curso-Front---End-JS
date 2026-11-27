/* ==========================================================
   NAVEGACIÓN ENTRE SECCIONES Y MODAL DE CONTACTO
   ========================================================== */
const overlay = document.getElementById('overlay-contacto');
const enlaceContacto = document.getElementById('abrir-contacto');

function mostrarSeccion(id, e) {
  e.preventDefault();
  document.querySelectorAll('.pagina').forEach(sec => sec.classList.add('oculto'));
  document.getElementById(id).classList.remove('oculto');
  window.scrollTo(0, 0);
}

function toggleContacto(e) {
  e.preventDefault();
  overlay.classList.toggle('oculto');
  if (overlay.classList.contains('oculto')) {
    enlaceContacto.focus();
  } else {
    document.getElementById('nombre').focus();
  }
}

document.querySelectorAll('[data-seccion]').forEach(link => {
  link.addEventListener('click', e => mostrarSeccion(link.dataset.seccion, e));
});

enlaceContacto.addEventListener('click', toggleContacto);
document.getElementById('cerrar-contacto').addEventListener('click', toggleContacto);

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !overlay.classList.contains('oculto')) {
    overlay.classList.add('oculto');
    enlaceContacto.focus();
  }
});

/* ==========================================================
   PRODUCTOS
   ========================================================== */
const API_URL = 'https://fakestoreapi.com/products';
const contenedorProductos = document.getElementById('lista-productos');
let productos = [];

// Productos propios de la tienda. La API no guarda productos nuevos,
// así que los definimos acá con la misma forma que los de la API.
// Los id arrancan en 101 para no pisarse con los de la API (1 a 20).
const misProductos = [
  {
    id: 101,
    title: 'Kit de Transmisión',
    price: 45,
    description: 'Cadena, piñón y corona reforzados, ideales para uso diario.',
    category: 'repuestos',
    image: 'images/346114771220-69b1505304246880b917587243184076-1024-1024.jpeg'
  },
  {
    id: 102,
    title: 'Kit pistón y biela',
    price: 30,
    description: 'Pistón y biela reforzados.',
    category: 'repuestos',
    image: 'images/piston.jpeg'
  },
  {
    id: 103,
    title: 'Kit corta cadenas',
    price: 15,
    description: 'Corta cadenas premium.',
    category: 'repuestos',
    image: 'images/cortacadena.jpeg'
  }
];

function formatearPrecio(numero) {
  return 'US$' + numero.toFixed(2);
}

function mostrarProductos(lista) {
  contenedorProductos.innerHTML = '';
  lista.forEach(producto => {
    const tarjeta = document.createElement('article');
    tarjeta.classList.add('tarjeta-producto');
    tarjeta.innerHTML = `
      <img src="${producto.image}" alt="${producto.title}" loading="lazy">
      <div class="tarjeta-contenido">
        <h3>${producto.title}</h3>
        <p>${producto.description}</p>
        <span class="precio">${formatearPrecio(producto.price)}</span>
        <button type="button" class="btn-carrito" data-id="${producto.id}">
          <i class="fa-solid fa-cart-shopping" aria-hidden="true"></i> Agregar al carrito
        </button>
      </div>`;
    contenedorProductos.appendChild(tarjeta);
  });
}

async function cargarProductos() {
  try {
    const respuesta = await fetch(API_URL);
    if (!respuesta.ok) throw new Error('Error ' + respuesta.status);
    const productosApi = await respuesta.json();
    productos = [...misProductos, ...productosApi];
    mostrarProductos(productos);
  } catch (error) {
    // Si la API falla, mostramos igual los productos propios y avisamos
    productos = [...misProductos];
    mostrarProductos(productos);
    contenedorProductos.insertAdjacentHTML(
      'beforeend',
      '<p class="estado">No pudimos cargar el resto del catálogo.</p>'
    );
  }
}

/* ==========================================================
   CARRITO
   ========================================================== */
const contadorCarrito = document.querySelector('.carrito-contador');
const contenedorCarrito = document.getElementById('carrito-items');
const carritoVacio = document.getElementById('carrito-vacio');
const resumenCarrito = document.querySelector('.carrito-resumen');
const totalCarrito = document.getElementById('carrito-total');
const mensajeCompra = document.getElementById('mensaje-compra');

function leerCarrito() {
  try {
    return JSON.parse(localStorage.getItem('carrito')) || [];
  } catch (error) {
    return [];
  }
}

let carrito = leerCarrito();

function guardarCarrito() {
  localStorage.setItem('carrito', JSON.stringify(carrito));
}

function agregarAlCarrito(id) {
  const producto = productos.find(p => p.id === id);
  if (!producto) return;

  const enCarrito = carrito.find(item => item.id === id);
  if (enCarrito) {
    enCarrito.cantidad++;
  } else {
    carrito.push({
      id: producto.id,
      title: producto.title,
      price: producto.price,
      image: producto.image,
      cantidad: 1
    });
  }
  limpiarMensajeCompra();
  actualizarCarrito();
}

function cambiarCantidad(id, cambio) {
  const item = carrito.find(i => i.id === id);
  if (!item) return;
  item.cantidad += cambio;
  if (item.cantidad <= 0) {
    carrito = carrito.filter(i => i.id !== id);
  }
  actualizarCarrito();
}

function eliminarDelCarrito(id) {
  carrito = carrito.filter(i => i.id !== id);
  actualizarCarrito();
}

function calcularTotal() {
  return carrito.reduce((suma, item) => suma + item.price * item.cantidad, 0);
}

function limpiarMensajeCompra() {
  mensajeCompra.textContent = '';
  mensajeCompra.className = 'mensaje-form';
}

function actualizarContador() {
  const unidades = carrito.reduce((suma, item) => suma + item.cantidad, 0);
  contadorCarrito.textContent = unidades;
}

function renderCarrito() {
  contenedorCarrito.innerHTML = '';
  carritoVacio.hidden = carrito.length > 0;
  resumenCarrito.hidden = carrito.length === 0;

  carrito.forEach(item => {
    const fila = document.createElement('article');
    fila.classList.add('carrito-item');
    fila.innerHTML = `
      <img src="${item.image}" alt="${item.title}">
      <div class="carrito-item-info">
        <h3>${item.title}</h3>
        <span class="carrito-precio-unit">${formatearPrecio(item.price)} c/u</span>
      </div>
      <div class="carrito-cantidad">
        <button type="button" class="btn-cantidad" data-accion="restar" data-id="${item.id}" aria-label="Restar una unidad">−</button>
        <span>${item.cantidad}</span>
        <button type="button" class="btn-cantidad" data-accion="sumar" data-id="${item.id}" aria-label="Sumar una unidad">+</button>
      </div>
      <span class="carrito-subtotal">${formatearPrecio(item.price * item.cantidad)}</span>
      <button type="button" class="btn-eliminar" data-id="${item.id}" aria-label="Eliminar ${item.title} del carrito">
        <i class="fa-solid fa-trash" aria-hidden="true"></i>
      </button>`;
    contenedorCarrito.appendChild(fila);
  });

  totalCarrito.textContent = formatearPrecio(calcularTotal());
}

// Siempre que cambia el carrito: guardar, actualizar contador y redibujar
function actualizarCarrito() {
  guardarCarrito();
  actualizarContador();
  renderCarrito();
}

// Botón "Agregar al carrito" de las tarjetas (las tarjetas se crean después,
// por eso escuchamos el clic en el contenedor y no en cada botón)
contenedorProductos.addEventListener('click', e => {
  const boton = e.target.closest('.btn-carrito');
  if (!boton) return;
  agregarAlCarrito(Number(boton.dataset.id));
});

// Botones + / − y eliminar dentro del carrito
contenedorCarrito.addEventListener('click', e => {
  const botonCantidad = e.target.closest('.btn-cantidad');
  const botonEliminar = e.target.closest('.btn-eliminar');

  if (botonCantidad) {
    const cambio = botonCantidad.dataset.accion === 'sumar' ? 1 : -1;
    cambiarCantidad(Number(botonCantidad.dataset.id), cambio);
  } else if (botonEliminar) {
    eliminarDelCarrito(Number(botonEliminar.dataset.id));
  }
});

document.getElementById('vaciar-carrito').addEventListener('click', () => {
  carrito = [];
  limpiarMensajeCompra();
  actualizarCarrito();
});

document.getElementById('finalizar-compra').addEventListener('click', () => {
  const total = calcularTotal();
  carrito = [];
  actualizarCarrito();
  mensajeCompra.textContent = `¡Gracias por tu compra! Total abonado: ${formatearPrecio(total)}.`;
  mensajeCompra.className = 'mensaje-form ok';
});

/* ==========================================================
   FORMULARIO DE CONTACTO
   ========================================================== */
const formContacto = document.getElementById('form-contacto');
const mensajeForm = document.getElementById('mensaje-form');

// Cada campo tiene su input, el lugar donde va el error y una función
// que devuelve el texto del error (o '' si está todo bien)
const campos = [
  {
    input: document.getElementById('nombre'),
    error: document.getElementById('error-nombre'),
    validar: valor => valor.trim().length >= 2 ? '' : 'Ingresá tu nombre (mínimo 2 letras).'
  },
  {
    input: document.getElementById('email'),
    error: document.getElementById('error-email'),
    validar: valor => {
      if (!valor.trim()) return 'Ingresá tu correo electrónico.';
      const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return formatoEmail.test(valor.trim()) ? '' : 'El correo no tiene un formato válido.';
    }
  },
  {
    input: document.getElementById('mensaje'),
    error: document.getElementById('error-mensaje'),
    validar: valor => valor.trim().length >= 10 ? '' : 'El mensaje debe tener al menos 10 caracteres.'
  }
];

function validarCampo(campo) {
  const textoError = campo.validar(campo.input.value);
  campo.error.textContent = textoError;
  campo.input.classList.toggle('invalido', textoError !== '');
  campo.input.setAttribute('aria-invalid', textoError !== '');
  return textoError === '';
}

// Si un campo tenía error, se revalida mientras el usuario lo corrige
campos.forEach(campo => {
  campo.input.addEventListener('input', () => {
    if (campo.input.classList.contains('invalido')) validarCampo(campo);
  });
});

formContacto.addEventListener('submit', async e => {
  e.preventDefault();
  mensajeForm.textContent = '';
  mensajeForm.className = 'mensaje-form';

  // map valida todos los campos a la vez, así se marcan todos los errores juntos
  const resultados = campos.map(validarCampo);
  if (resultados.includes(false)) {
    campos.find(campo => campo.input.classList.contains('invalido')).input.focus();
    return;
  }

  try {
    const respuesta = await fetch(formContacto.action, {
      method: 'POST',
      body: new FormData(formContacto),
      headers: { Accept: 'application/json' }
    });
    if (!respuesta.ok) throw new Error('Error ' + respuesta.status);
    formContacto.reset();
    mensajeForm.textContent = '¡Mensaje enviado! Te respondemos a la brevedad.';
    mensajeForm.classList.add('ok');
  } catch (error) {
    mensajeForm.textContent = 'No pudimos enviar el mensaje. Probá de nuevo en unos minutos.';
    mensajeForm.classList.add('fallo');
  }
});

/* ==========================================================
   INICIO
   ========================================================== */
actualizarContador();
renderCarrito();
cargarProductos();