

const productos = [
    {
        id: 1,
        nombre: 'Martillo',
        precio: 15.99,
        imagen: 'img/martillo.jpg'
    },
    {
        id: 2,
        nombre: 'Destornillador',
        precio: 8.50,
        imagen: 'img/destornillador.jpg'
    },
    {
        id: 3,
        nombre: 'Taladro',
        precio: 89.99,
        imagen: 'img/Taladro.jpg'
    },
    {
        id: 4,
        nombre: 'Clavos (paquete)',
        precio: 4.25,
        imagen: 'img/clavos.jpg'
    },
    {
        id: 5,
        nombre: 'Cinta métrica',
        precio: 12.00,
        imagen: 'img/cinta-metrica.jpg'
    },
    {
        id: 6,
        nombre: 'Alicate',
        precio: 18.75,
        imagen: 'img/Alicate.jpg'
    },
    {
        id: 7,
        nombre: 'Serrucho',
        precio: 22.50,
        imagen: 'img/Serrucho.jpg'
    },
    {
        id: 8,
        nombre: 'Llave Inglesa',
        precio: 15.00,
        imagen: 'img/Llave-Inglesa.jpg'
    },
    {
        id: 9,
        nombre: 'Nivel de Burbuja',
        precio: 18.20,
        imagen: 'img/Nivel.jpg'
    },
    {
        id: 10,
        nombre: 'Pincel 2"',
        precio: 5.50,
        imagen: 'img/Pincel.jpg'
    },
    {
        id: 11,
        nombre: 'Rodillo para Pintar',
        precio: 9.75,
        imagen: 'img/Rodillo.jpg'
    },
    {
        id: 12,
        nombre: 'Caja de Herramientas',
        precio: 45.00,
        imagen: 'img/Caja-herramientas.jpg'
    },
    {
        id: 13,
        nombre: 'Linterna LED',
        precio: 12.99,
        imagen: 'img/Linterna.jpg'
    },
    {
        id: 14,
        nombre: 'Lija de Madera (Pack)',
        precio: 3.50,
        imagen: 'img/Lija-Madera.jpg'
    },
    {
        id: 15,
        nombre: 'Pegamento Universal',
        precio: 4.00,
        imagen: 'img/Pegamento.jpg'
    },
    {
        id: 16,
        nombre: 'Candado Reforzado',
        precio: 10.50,
        imagen: 'img/Candado.jpg'
    },
    {
        id: 17,
        nombre: 'Guantes de Seguridad',
        precio: 7.00,
        imagen: 'img/Guantes.jpg'
    },
    {
        id: 18,
        nombre: 'Antiparras',
        precio: 8.50,
        imagen: 'img/Antiparras.jpg'
    },
    {
        id: 19,
        nombre: 'Escalera de Tijera',
        precio: 120.00,
        imagen: 'img/Escalera.jpg'
    },
    {
        id: 20,
        nombre: 'Carretilla 65L',
        precio: 85.00,
        imagen: 'img/Carretilla.jpg'
    },
    {
        id: 21,
        nombre: 'Pala de Punta',
        precio: 28.00,
        imagen: 'img/Pala.jpg'
    },
    {
        id: 22,
        nombre: 'Picota Carpintera',
        precio: 35.00,
        imagen: 'img/Picota.jpg'
    },
    {
        id: 23,
        nombre: 'Mazo 2lb',
        precio: 25.00,
        imagen: 'img/Mazo.jpg'
    },
    {
        id: 24,
        nombre: 'Tornillos Philips (Caja)',
        precio: 6.50,
        imagen: 'img/Tornillos.jpg'
    },
    {
        id: 25,
        nombre: 'Tarugos 8mm (Pack)',
        precio: 3.00,
        imagen: 'img/Tarugos.jpg'
    },
    {
        id: 26,
        nombre: 'Cinta Aisladora',
        precio: 2.50,
        imagen: 'img/Cinta-Aisladora.jpg'
    }
];


let carrito = [];


const seccionProductos = document.getElementById('seccion-productos');
const carritoBadge = document.getElementById('carrito-badge');
const btnComprar = document.getElementById('btn-comprar');
const headerCarrito = document.getElementById('header-carrito');
const modalCompra = document.getElementById('modal-compra');
const modalItems = document.getElementById('modal-items');
const modalTotalValor = document.getElementById('modal-total-valor');
const btnCancelarCompra = document.getElementById('btn-cancelar-compra');
const btnConfirmarCompra = document.getElementById('btn-confirmar-compra');
const popupExito = document.getElementById('popup-exito');
const popupTotal = document.getElementById('popup-total');
const btnCerrarPopup = document.getElementById('btn-cerrar-popup');


 
function inicializarProductos() {
    seccionProductos.innerHTML = '';

    productos.forEach(function (producto) {
        const divProducto = document.createElement('div');
        divProducto.className = 'producto';
        divProducto.dataset.id = producto.id;

        divProducto.innerHTML = `
            <div class="producto__imagen-container">
                <img class="producto__imagen" src="${producto.imagen}" alt="${producto.nombre}" onerror="this.onerror=null; this.src=this.dataset.fallback || '';" data-fallback="${producto.imagenFallback || ''}">
            </div>
            <div class="producto__contenido">
                <h3 class="producto__nombre">${producto.nombre}</h3>
                <p class="producto__precio">$${producto.precio.toFixed(2)}</p>
                <button class="btn-agregar" data-id="${producto.id}">Agregar al carrito</button>
            </div>
        `;

        seccionProductos.appendChild(divProducto);
    });
}





  

function agregarAlCarrito(id) {
    const producto = productos.find(function (p) {
        return p.id === id;
    });

    if (!producto) return;

    const itemExistente = carrito.find(function (item) {
        return item.id === id;
    });

    if (itemExistente) {
        itemExistente.cantidad += 1;
    } else {
        carrito.push({
            id: producto.id,
            nombre: producto.nombre,
            precio: producto.precio,
            cantidad: 1,
            imagen: producto.imagen
        });
    }

    actualizarCarrito();
}




function eliminarDelCarrito(id) {
    carrito = carrito.filter(function (item) {
        return item.id !== id;
    });

    actualizarCarrito();
}


function calcularTotal() {
    return carrito.reduce(function (total, item) {
        return total + item.precio * item.cantidad;
    }, 0);
}


function actualizarCarrito() {
    const cantidadTotal = carrito.reduce(function (sum, item) {
        return sum + item.cantidad;
    }, 0);
    carritoBadge.textContent = cantidadTotal;
    btnComprar.disabled = carrito.length === 0;

    // Actualizar estados visuales de los productos en la cuadrícula
    const todosLosProductosDivs = document.querySelectorAll('.producto');
    todosLosProductosDivs.forEach(div => {
        const id = parseInt(div.dataset.id, 10);
        const estaEnCarrito = carrito.some(item => item.id === id);
        if (estaEnCarrito) {
            div.classList.add('producto--seleccionado');
        } else {
            div.classList.remove('producto--seleccionado');
        }
    });

    if (modalCompra.classList.contains('activo')) {
        actualizarModalContenido();
    }
}


seccionProductos.addEventListener('click', function (e) {
    if (e.target.classList.contains('btn-agregar')) {
        const id = parseInt(e.target.dataset.id, 10);
        agregarAlCarrito(id);
    }
});


function actualizarModalContenido() {
    modalItems.innerHTML = '';

    if (carrito.length === 0) {
        document.querySelector('.modal__total').style.display = 'none';
        btnConfirmarCompra.style.display = 'none';
        const mensajeVacio = document.createElement('p');
        mensajeVacio.className = 'modal__vacio';
        mensajeVacio.textContent = 'El carrito está vacío. Agrega productos para continuar.';
        mensajeVacio.style.cssText = 'color:#888;font-style:italic;padding:1rem 0;';
        modalItems.appendChild(mensajeVacio);
        return;
    }

    document.querySelector('.modal__total').style.display = 'flex';
    btnConfirmarCompra.style.display = 'block';

    carrito.forEach(function (item) {
        const subtotal = item.precio * item.cantidad;
        const divItem = document.createElement('div');
        divItem.className = 'modal__item';
        divItem.innerHTML = `
            <div class="modal__item-info">
                <span>${item.nombre}</span>
                <div class="modal__item-controles">
                    <button class="btn-cantidad btn-restar" data-id="${item.id}">-</button>
                    <span class="modal__item-cantidad">${item.cantidad}</span>
                    <button class="btn-cantidad btn-sumar" data-id="${item.id}">+</button>
                    <span class="modal__item-precio-unitario">x $${item.precio.toFixed(2)}</span>
                </div>
            </div>
            <div class="modal__item-derecha">
                <strong>$${subtotal.toFixed(2)}</strong>
                <button class="btn-eliminar" data-id="${item.id}">Eliminar</button>
            </div>
        `;
        modalItems.appendChild(divItem);
    });

    modalTotalValor.textContent = '$' + calcularTotal().toFixed(2);
}


function cambiarCantidad(id, cambio) {
    const item = carrito.find(p => p.id === id);
    if (!item) return;

    item.cantidad += cambio;

    if (item.cantidad <= 0) {
        eliminarDelCarrito(id);
    } else {
        actualizarCarrito();
    }
}


function abrirModalCompra() {
    actualizarModalContenido();
    modalCompra.classList.add('activo');
}

function cerrarModalCompra() {
    modalCompra.classList.remove('activo');
}


function mostrarPopupExito(total) {
    popupTotal.textContent = '$' + total.toFixed(2);
    popupExito.classList.add('activo');
}

function cerrarPopupExito() {
    popupExito.classList.remove('activo');
}


function confirmarCompra() {
    const total = calcularTotal();
    const metodoPago = document.querySelector('input[name="metodo-pago"]:checked').value;
    const metodoTexto = metodoPago === 'credito' ? 'Tarjeta de Crédito' : 'Tarjeta de Débito';
    
    carrito = [];
    actualizarCarrito();
    cerrarModalCompra();
    
    popupTotal.textContent = '$' + total.toFixed(2);
    // Podríamos añadir un mensaje extra sobre el método
    const mensajeExito = popupExito.querySelector('p');
    if (mensajeExito) {
        mensajeExito.innerHTML = `Tu pedido por un total de <strong id="popup-total">$${total.toFixed(2)}</strong> ha sido procesado con <strong>${metodoTexto}</strong>.`;
    }
    
    popupExito.classList.add('activo');
}

btnCerrarPopup.addEventListener('click', cerrarPopupExito);

popupExito.addEventListener('click', function (e) {
    if (e.target === popupExito) {
        cerrarPopupExito();
    }
});

headerCarrito.addEventListener('click', abrirModalCompra);
btnComprar.addEventListener('click', abrirModalCompra);

btnCancelarCompra.addEventListener('click', cerrarModalCompra);


modalCompra.addEventListener('click', function (e) {
    const id = parseInt(e.target.dataset.id, 10);
    
    if (e.target.classList.contains('btn-eliminar')) {
        eliminarDelCarrito(id);
        if (carrito.length === 0) {
            cerrarModalCompra();
        }
    } else if (e.target.classList.contains('btn-sumar')) {
        cambiarCantidad(id, 1);
    } else if (e.target.classList.contains('btn-restar')) {
        cambiarCantidad(id, -1);
    }
});

btnConfirmarCompra.addEventListener('click', confirmarCompra);

modalCompra.addEventListener('click', function (e) {
    if (e.target === modalCompra) {
        cerrarModalCompra();
    }
});




// --- Lógica de Navegación ---
const navEnlaces = document.querySelectorAll('.nav__enlace');
const secciones = document.querySelectorAll('.section');

const headerAcciones = document.querySelector('.header__acciones');

function mostrarSeccion(seccionId) {
    secciones.forEach(seccion => {
        if (seccion.id === seccionId) {
            seccion.classList.remove('section--hidden');
        } else {
            seccion.classList.add('section--hidden');
        }
    });

    navEnlaces.forEach(enlace => {
        if (enlace.dataset.section === seccionId) {
            enlace.classList.add('nav__enlace--activo');
        } else {
            enlace.classList.remove('nav__enlace--activo');
        }
    });

    // Ocultar carrito y botón comprar en la página de inicio
    if (seccionId === 'inicio') {
        headerAcciones.style.display = 'none';
    } else {
        headerAcciones.style.display = 'flex';
    }

    // Siempre scrollear hacia arriba al cambiar
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

navEnlaces.forEach(enlace => {
    enlace.addEventListener('click', (e) => {
        e.preventDefault();
        const seccionId = enlace.dataset.section;
        mostrarSeccion(seccionId);
    });
});

// Manejo del formulario de contacto (simulado)
const formContacto = document.getElementById('form-contacto');
if (formContacto) {
    formContacto.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('¡Gracias por tu mensaje! Nos pondremos en contacto contigo pronto.');
        formContacto.reset();
    });
}

document.addEventListener('DOMContentLoaded', function () {
    inicializarProductos();
    actualizarCarrito();
    // Iniciar en la sección de inicio
    mostrarSeccion('inicio');
});
