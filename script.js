let pendientes = document.getElementById("pendientes");
let completadas = document.getElementById("completadas");

function agregarTarea() {

    let tarea = document.getElementById("tarea");

    if (tarea.value === "") {
        return;
    }

    crearTarea(tarea.value, false);

    tarea.value = "";

    guardarTareas();
    actualizarContador();
}

function crearTarea(texto, estaCompletada) {

    let nuevaTarea = document.createElement("li");

    let fecha = new Date().toLocaleDateString();

    nuevaTarea.innerHTML = `
        <div>
            <span>${texto}</span>
            <small>Creada: ${fecha}</small>
        </div>
        <button onclick="
            if (confirm('¿Eliminar esta tarea?')) {
                this.parentElement.remove();
                guardarTareas();
                actualizarContador();
            }
        ">
            ❌
        </button>
    `;

    if (estaCompletada) {
        nuevaTarea.classList.add("completada");
        completadas.appendChild(nuevaTarea);
    } else {
        pendientes.appendChild(nuevaTarea);
    }

    nuevaTarea.addEventListener("click", function(event) {

        if (event.target.tagName !== "BUTTON") {

            if (nuevaTarea.classList.contains("completada")) {
                nuevaTarea.classList.remove("completada");
                pendientes.appendChild(nuevaTarea);
            } else {
                nuevaTarea.classList.add("completada");
                completadas.appendChild(nuevaTarea);
            }

            guardarTareas();
            actualizarContador();
        }

    });
}

function guardarTareas() {

    localStorage.setItem("pendientes", pendientes.innerHTML);
    localStorage.setItem("completadas", completadas.innerHTML);

}

function cargarTareas() {

    pendientes.innerHTML = localStorage.getItem("pendientes") || "";
    completadas.innerHTML = localStorage.getItem("completadas") || "";

    let tareasPendientes = pendientes.querySelectorAll("li");
    let tareasCompletadas = completadas.querySelectorAll("li");

    pendientes.innerHTML = "";
    completadas.innerHTML = "";

    tareasPendientes.forEach(function(tarea) {
        crearTarea(tarea.querySelector("span").textContent.trim(), false);
    });

    tareasCompletadas.forEach(function(tarea) {
        crearTarea(tarea.querySelector("span").textContent.trim(), true);
    });

    actualizarContador();
}

function actualizarContador() {

    let totalPendientes = pendientes.querySelectorAll("li").length;

    document.getElementById("contador").textContent =
        "Tareas pendientes: " + totalPendientes;

}

function borrarTodo() {

    if (confirm("¿Seguro que quieres borrar todas las tareas?")) {
        pendientes.innerHTML = "";
        completadas.innerHTML = "";
        guardarTareas();
        actualizarContador();
    }

}

document.getElementById("tarea").addEventListener("keypress", function(event) {

    if (event.key === "Enter") {
        agregarTarea();
    }

});

cargarTareas();
if (localStorage.getItem("modoOscuro") === "true") {

    document.body.classList.add("oscuro");

}

function cambiarModo() {

    document.body.classList.toggle("oscuro");

    localStorage.setItem(
        "modoOscuro",
        document.body.classList.contains("oscuro")
    );

}