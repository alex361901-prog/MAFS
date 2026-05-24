let carrito =
JSON.parse(localStorage.getItem("carrito"))
|| [];

let total = 0;

/* CALCULAR TOTAL */

carrito.forEach(producto => {

    if(!producto.cantidad){

        producto.cantidad = 1;
    }

    total +=
    producto.precio *
    producto.cantidad;
});

/* MOSTRAR CARRITO */

actualizarCarrito();

/* OBTENER TALLA */

function agregarProducto(
    boton,
    nombre,
    precio,
    imagen
){

    const producto =
    boton.parentElement;

    const talla =
    producto.querySelector("select").value;

    agregarAlCarrito(
        nombre,
        precio,
        talla,
        imagen
    );
}

/* AGREGAR PRODUCTOS */

function agregarAlCarrito(
    nombre,
    precio,
    talla,
    imagen
){

    carrito.push({
        nombre,
        precio,
        talla,
        imagen,
        cantidad:1
    });

    guardarCarrito();

    actualizarCarrito();
}

/* ACTUALIZAR CARRITO */

function actualizarCarrito(){

    const lista =
    document.getElementById("lista-carrito");

    if(!lista) return;

    lista.innerHTML = "";

    total = 0;

    carrito.forEach((producto,index) => {

        total +=
        producto.precio *
        producto.cantidad;

        lista.innerHTML += `

        <div class="item-carrito">

            <img
            src="${producto.imagen}"
            class="img-carrito"
            >

            <div class="item-info">

                <strong>
                ${producto.nombre}
                </strong>

                <small>
                Talla: ${producto.talla}
                </small>

                <small>
                Cantidad: ${producto.cantidad}
                </small>

            </div>

            <div class="acciones-carrito">

                <span>
                $${producto.precio * producto.cantidad}
                </span>

                <div class="cantidad">

                    <button onclick="
                    disminuirCantidad(${index})
                    ">
                    -
                    </button>

                    <button onclick="
                    aumentarCantidad(${index})
                    ">
                    +
                    </button>

                </div>

                <button onclick="
                eliminarProducto(${index})
                ">
                X
                </button>

            </div>

        </div>

        `;
    });

    document.getElementById("total")
    .innerText = total;

    const contador =
    document.getElementById(
    "contador-carrito"
    );

    if(contador){

        contador.innerText =
        carrito.length;
    }
}

/* AUMENTAR CANTIDAD */

function aumentarCantidad(index){

    carrito[index].cantidad++;

    guardarCarrito();

    actualizarCarrito();
}

/* DISMINUIR CANTIDAD */

function disminuirCantidad(index){

    if(carrito[index].cantidad > 1){

        carrito[index].cantidad--;

    }else{

        carrito.splice(index,1);
    }

    guardarCarrito();

    actualizarCarrito();
}

/* ELIMINAR PRODUCTO */

function eliminarProducto(index){

    carrito.splice(index,1);

    guardarCarrito();

    actualizarCarrito();
}

/* GUARDAR EN NAVEGADOR */

function guardarCarrito(){

    localStorage.setItem(
        "carrito",
        JSON.stringify(carrito)
    );
}

/* ENVIAR WHATSAPP */

function enviarWhatsApp(){

    let mensaje =
    "Hola, quiero hacer este pedido:%0A%0A";

    carrito.forEach(producto => {

        mensaje +=
        `• ${producto.nombre}%0A
Talla: ${producto.talla}%0A
Cantidad: ${producto.cantidad}%0A
Precio: $${producto.precio * producto.cantidad}%0A%0A`;

    });

    mensaje +=
    `Total: $${total} MXN`;

    const numero =
    "5217331551152";

    window.open(
    `https://wa.me/${numero}?text=${mensaje}`,
    "_blank"
    );
}

/* ABRIR Y CERRAR CARRITO */

function toggleCarrito(){

    const carritoUI =
    document.querySelector(".carrito");

    const overlay =
    document.querySelector(".overlay");

    carritoUI.classList.toggle("oculto");

    overlay.classList.toggle("activo");
}