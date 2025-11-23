const API = "http://localhost:3000/productos";

let modal = new bootstrap.Modal(document.getElementById("modalProducto"));
let modalEliminar = new bootstrap.Modal(document.getElementById("modalEliminar"));

function cargarProductos() {
    fetch(API)
        .then(res => res.json())
        .then(data => {
            let html = "";
            data.forEach(p => {
                html += `
                <tr>
                    <td>${p.id}</td>
                    <td>${p.nombre}</td>
                    <td>${p.descripcion}</td>
                    <td>${p.precioCompra}</td>
                    <td>${p.precioVenta}</td>
                    <td>
                        <button class="btn btn-warning btn-sm" onclick="editarProducto(${p.id})">Editar</button>
                        <button class="btn btn-danger btn-sm" onclick="confirmarEliminar(${p.id})">Eliminar</button>
                    </td>
                </tr>`;
            });
            document.getElementById("tablaProductos").innerHTML = html;
        });
}

cargarProductos();

function abrirModalAgregar() {
    document.getElementById("tituloModal").innerText = "Agregar Producto";
    document.getElementById("formProducto").reset();
    document.getElementById("id").value = "";
    modal.show();
}

function guardarProducto() {
    const id = document.getElementById("id").value;
    const nombre = document.getElementById("nombre").value;
    const descripcion = document.getElementById("descripcion").value;
    const precioCompra = document.getElementById("precioCompra").value;
    const precioVenta = document.getElementById("precioVenta").value;

    if (!nombre || !descripcion || !precioCompra || !precioVenta) {
        alert("Todos los campos son obligatorios");
        return;
    }

    if (Number(precioVenta) <= Number(precioCompra)) {
        alert("El precio de venta debe ser mayor que el precio de compra");
        return;
    }

    const producto = { nombre, descripcion, precioCompra, precioVenta };

    if (id) {
        fetch(`${API}/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(producto)
        }).then(cargarProductos);
    } else {
        fetch(API, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(producto)
        }).then(cargarProductos);
    }

    modal.hide();
}

function editarProducto(id) {
    fetch(`${API}/${id}`)
        .then(res => res.json())
        .then(p => {
            document.getElementById("tituloModal").innerText = "Editar Producto";
            document.getElementById("id").value = p.id;
            document.getElementById("nombre").value = p.nombre;
            document.getElementById("descripcion").value = p.descripcion;
            document.getElementById("precioCompra").value = p.precioCompra;
            document.getElementById("precioVenta").value = p.precioVenta;
            modal.show();
        });
}

function confirmarEliminar(id) {
    document.getElementById("btnEliminar").onclick = function () {
        fetch(`${API}/${id}`, { method: "DELETE" })
            .then(cargarProductos);
        modalEliminar.hide();
    };
    modalEliminar.show();
}
