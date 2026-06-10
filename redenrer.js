let inventario = [];

function guardarVehiculo() {
    const idEdicion = document.getElementById('editando-id').value;
    const codigo = document.getElementById('codigo').value.trim();
    const marca = document.getElementById('marca').value.trim();
    const modelo = document.getElementById('modelo').value.trim();
    const año = parseInt(document.getElementById('año').value);
    const precio = parseFloat(document.getElementById('precio').value);

    if (codigo === "" || marca === "" || modelo === "" || isNaN(año) || isNaN(precio)) {
        alert("Error: No se permiten campos vacíos.");
        return;
    }
    if (año < 2000) {
        alert("Error: El año no puede ser menor al 2000 :).");
        return;
    }
    if (precio <= 0) {
        alert("Error: El precio debe ser mayor que cero.");
        return;
    }

    if (idEdicion === "") {

        for (let i = 0; i < inventario.length; i++) {
            if (inventario[i].codigo === codigo) {
                alert("Error: Ya existe un vehículo registrado con ese codigo.");
                return;
            }
        }

        const nuevoVehiculo = {
            codigo: codigo,
            marca: marca,
            modelo: modelo,
            año: año,
            precio: precio
        };

        inventario.push(nuevoVehiculo);
    } else {
    
        const indice = parseInt(idEdicion);
        
        inventario[indice].codigo = codigo;
        inventario[indice].marca = marca;
        inventario[indice].modelo = modelo;
        inventario[indice].año = año;
        inventario[indice].precio = precio;

        document.getElementById('editando-id').value = "";
        document.getElementById('form-titulo').innerText = "Registrar Vehículo";
        document.getElementById('btn-accion').innerText = "Registrar";
        document.getElementById('codigo').disabled = false;
    }

    limpiarFormulario();
    actualizarTabla();
    actualizarResumen();
}

function actualizarTabla() {
    const cuerpoTabla = document.getElementById('tabla-vehiculos');
    cuerpoTabla.innerHTML = ""; // Limpiar contenido previo

    for (let i = 0; i < inventario.length; i++) {
        const v = inventario[i];

        const fila = document.createElement('tr');

        fila.innerHTML = `
            <td>${v.codigo}</td>
            <td>${v.marca}</td>
            <td>${v.modelo}</td>
            <td>${v.año}</td>
            <td>L. ${v.precio.toFixed(2)}</td>
            <td>
                <button class="btn-editar" onclick="prepararEdicion(${i})">Editar</button>
                <button class="btn-eliminar" onclick="eliminarVehiculo(${i})">Eliminar</button>
            </td>
        `;

        cuerpoTabla.appendChild(fila);
    }
}

function prepararEdicion(indice) {
    const v = inventario[indice];

    document.getElementById('editando-id').value = indice;
    document.getElementById('codigo').value = v.codigo;
    document.getElementById('marca').value = v.marca;
    document.getElementById('modelo').value = v.modelo;
    document.getElementById('año').value = v.año;
    document.getElementById('precio').value = v.precio;

    document.getElementById('form-titulo').innerText = "Modificar Vehículo";
    document.getElementById('btn-accion').innerText = "Actualizar Cambios";
    
    document.getElementById('codigo').disabled = true;
}

function eliminarVehiculo(indice) {
    if (confirm("¿Está seguro de que desea eliminar este vehículo?")) {
        inventario.splice(indice, 1);
        
        document.getElementById('editando-id').value = "";
        document.getElementById('form-titulo').innerText = "Registrar Vehículo";
        document.getElementById('btn-accion').innerText = "Registrar";
        document.getElementById('codigo').disabled = false;
        limpiarFormulario();

        actualizarTabla();
        actualizarResumen();
    }
}

function actualizarResumen() {
    let totalVehiculos = inventario.length;
    let valorTotal = 0;

    for (let i = 0; i < inventario.length; i++) {
        valorTotal = valorTotal + inventario[i].precio;
    }

    document.getElementById('resumen-cantidad').innerText = totalVehiculos;
    document.getElementById('resumen-valor').innerText = "L. " + valorTotal.toFixed(2);
}

function limpiarFormulario() {
    document.getElementById('codigo').value = "";
    document.getElementById('marca').value = "";
    document.getElementById('modelo').value = "";
    document.getElementById('año').value = "";
    document.getElementById('precio').value = "";
}