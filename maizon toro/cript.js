document.getElementById("formulario").addEventListener("submit", function(e){

    e.preventDefault();

    let usuario = document.getElementById("usuario").value;
    let clave = document.getElementById("clave").value;

    if(usuario === "" || clave === ""){

        alert("Por favor complete todos los campos");

    }else{

        alert("Inicio de sesión exitoso");

        window.location.href = "productos.html";

    }

});

// Función para agregar productos al carrito
function agregarCarrito(nombre, precio){

    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    carrito.push({
        nombre: nombre,
        precio: precio,
        cantidad: 1
    });

    localStorage.setItem("carrito", JSON.stringify(carrito));

    document.getElementById("mensaje").innerHTML =
    "✅ Producto agregado al carrito.";
}