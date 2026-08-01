// Espera a que cargue toda la página
document.addEventListener("DOMContentLoaded", function () {

    // Buscar el formulario
    const formulario = document.getElementById("formulario");

    // Verificar que exista
    if (formulario) {

        formulario.addEventListener("submit", function (e) {

            e.preventDefault();

            let usuario = document.getElementById("usuario").value.trim();
            let clave = document.getElementById("clave").value.trim();

            if (usuario === "" || clave === "") {

                alert("Por favor complete todos los campos");

            } else {

                alert("Inicio de sesión exitoso");

                // Ir a la página de productos
                window.location.href = "productos.html";
            }

        });

    }

});

// Función para agregar productos al carrito
function agregarCarrito(nombre, precio) {

    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    let existe = carrito.find(producto => producto.nombre === nombre);

    if (existe) {
        existe.cantidad++;
    } else {
        carrito.push({
            nombre: nombre,
            precio: precio,
            cantidad: 1
        });
    }

    localStorage.setItem("carrito", JSON.stringify(carrito));

    let mensaje = document.getElementById("mensaje");

    if (mensaje) {
        mensaje.innerHTML = "✅ Producto agregado al carrito.";
    }

}